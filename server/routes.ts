import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertSpaceSchema, insertBookingSchema, insertReviewSchema } from "@shared/schema";
import { randomBytes } from "crypto";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-07-30.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Space routes
  app.get('/api/spaces/search', async (req, res) => {
    try {
      const { location, date, minCapacity, maxPrice } = req.query;
      const spaces = await storage.searchSpaces({
        location: location as string,
        date: date as string,
        minCapacity: minCapacity ? parseInt(minCapacity as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
      });
      res.json(spaces);
    } catch (error) {
      console.error("Error searching spaces:", error);
      res.status(500).json({ message: "Failed to search spaces" });
    }
  });

  app.get('/api/spaces/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const space = await storage.getSpace(id);
      if (!space) {
        return res.status(404).json({ message: "Space not found" });
      }
      res.json(space);
    } catch (error) {
      console.error("Error fetching space:", error);
      res.status(500).json({ message: "Failed to fetch space" });
    }
  });

  app.post('/api/spaces', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const spaceData = insertSpaceSchema.parse({
        ...req.body,
        hostId: userId,
      });
      
      const space = await storage.createSpace(spaceData);
      res.status(201).json(space);
    } catch (error) {
      console.error("Error creating space:", error);
      res.status(400).json({ message: "Failed to create space" });
    }
  });

  app.get('/api/spaces/:id/reviews', async (req, res) => {
    try {
      const { id } = req.params;
      const reviews = await storage.getReviewsBySpace(id);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Host routes
  app.get('/api/host/spaces', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const spaces = await storage.getSpacesByHost(userId);
      res.json(spaces);
    } catch (error) {
      console.error("Error fetching host spaces:", error);
      res.status(500).json({ message: "Failed to fetch host spaces" });
    }
  });

  app.get('/api/host/bookings/:spaceId', isAuthenticated, async (req: any, res) => {
    try {
      const { spaceId } = req.params;
      const bookings = await storage.getBookingsBySpace(spaceId);
      res.json(bookings);
    } catch (error) {
      console.error("Error fetching space bookings:", error);
      res.status(500).json({ message: "Failed to fetch space bookings" });
    }
  });

  // Booking routes
  app.get('/api/bookings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookings = await storage.getBookingsByUser(userId);
      res.json(bookings);
    } catch (error) {
      console.error("Error fetching user bookings:", error);
      res.status(500).json({ message: "Failed to fetch user bookings" });
    }
  });

  app.get('/api/bookings/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const booking = await storage.getBooking(id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      console.error("Error fetching booking:", error);
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  app.post('/api/bookings/check-availability', async (req, res) => {
    try {
      const { spaceId, date, startTime, endTime } = req.body;
      const isAvailable = await storage.checkAvailability(spaceId, date, startTime, endTime);
      res.json({ isAvailable });
    } catch (error) {
      console.error("Error checking availability:", error);
      res.status(500).json({ message: "Failed to check availability" });
    }
  });

  app.post('/api/bookings/:id/checkin', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { code } = req.body;
      const success = await storage.checkInBooking(id, code);
      
      if (!success) {
        return res.status(400).json({ message: "Invalid check-in code" });
      }
      
      res.json({ message: "Successfully checked in" });
    } catch (error) {
      console.error("Error checking in:", error);
      res.status(500).json({ message: "Failed to check in" });
    }
  });

  // Review routes
  app.post('/api/reviews', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const reviewData = insertReviewSchema.parse({
        ...req.body,
        userId,
      });
      
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(400).json({ message: "Failed to create review" });
    }
  });

  // Payment routes
  app.post("/api/create-payment-intent", isAuthenticated, async (req: any, res) => {
    try {
      const { spaceId, date, startTime, endTime, duration } = req.body;
      const userId = req.user.claims.sub;
      
      // Get space details
      const space = await storage.getSpace(spaceId);
      if (!space) {
        return res.status(404).json({ message: "Space not found" });
      }

      // Check availability
      const isAvailable = await storage.checkAvailability(spaceId, date, startTime, endTime);
      if (!isAvailable) {
        return res.status(400).json({ message: "Space is not available for the selected time" });
      }

      // Calculate total amount
      const hourlyRate = parseFloat(space.hourlyRate);
      const subtotal = hourlyRate * duration;
      const serviceFee = subtotal * 0.1; // 10% service fee
      const totalAmount = subtotal + serviceFee;

      // Generate check-in code
      const checkInCode = randomBytes(3).toString('hex').toUpperCase();

      // Create booking record
      const booking = await storage.createBooking({
        userId,
        spaceId,
        date,
        startTime,
        endTime,
        duration,
        totalAmount: totalAmount.toString(),
        serviceFee: serviceFee.toString(),
        status: 'pending',
        checkInCode,
      });

      // Create payment intent
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100), // Convert to cents
        currency: "usd",
        metadata: {
          bookingId: booking.id,
          userId,
          spaceId,
        },
      });

      // Update booking with payment intent ID
      await storage.updateBookingStatus(booking.id, 'pending');

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        bookingId: booking.id,
      });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Webhook for handling payment success
  app.post("/api/webhook/stripe", async (req, res) => {
    try {
      const event = req.body;

      if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object;
        const bookingId = paymentIntent.metadata.bookingId;

        if (bookingId) {
          await storage.updateBookingStatus(bookingId, 'confirmed');
        }
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Webhook error:", error);
      res.status(400).send('Webhook error');
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
