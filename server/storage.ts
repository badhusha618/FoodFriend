import {
  users,
  spaces,
  bookings,
  reviews,
  spaceAvailability,
  type User,
  type UpsertUser,
  type Space,
  type InsertSpace,
  type Booking,
  type InsertBooking,
  type Review,
  type InsertReview,
  type SpaceAvailability,
  type InsertSpaceAvailability,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc, asc, like, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Space operations
  createSpace(space: InsertSpace): Promise<Space>;
  getSpace(id: string): Promise<Space | undefined>;
  getSpacesByHost(hostId: string): Promise<Space[]>;
  searchSpaces(query: {
    location?: string;
    date?: string;
    minCapacity?: number;
    maxPrice?: number;
  }): Promise<Space[]>;
  updateSpace(id: string, updates: Partial<InsertSpace>): Promise<Space>;
  approveSpace(id: string): Promise<Space>;

  // Booking operations
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  getBookingsBySpace(spaceId: string): Promise<Booking[]>;
  updateBookingStatus(id: string, status: string): Promise<Booking>;
  checkInBooking(id: string, code: string): Promise<boolean>;

  // Review operations
  createReview(review: InsertReview): Promise<Review>;
  getReviewsBySpace(spaceId: string): Promise<Review[]>;

  // Space availability operations
  createSpaceAvailability(availability: InsertSpaceAvailability): Promise<SpaceAvailability>;
  getSpaceAvailability(spaceId: string, date: string): Promise<SpaceAvailability[]>;
  checkAvailability(spaceId: string, date: string, startTime: string, endTime: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Space operations
  async createSpace(space: InsertSpace): Promise<Space> {
    const [newSpace] = await db.insert(spaces).values(space).returning();
    return newSpace;
  }

  async getSpace(id: string): Promise<Space | undefined> {
    const [space] = await db.select().from(spaces).where(eq(spaces.id, id));
    return space;
  }

  async getSpacesByHost(hostId: string): Promise<Space[]> {
    return await db.select().from(spaces).where(eq(spaces.hostId, hostId)).orderBy(desc(spaces.createdAt));
  }

  async searchSpaces(query: {
    location?: string;
    date?: string;
    minCapacity?: number;
    maxPrice?: number;
  }): Promise<Space[]> {
    let whereConditions = [eq(spaces.isApproved, true), eq(spaces.isActive, true)];

    if (query.location) {
      whereConditions.push(like(spaces.location, `%${query.location}%`));
    }

    if (query.minCapacity) {
      whereConditions.push(gte(spaces.capacity, query.minCapacity));
    }

    if (query.maxPrice) {
      whereConditions.push(lte(spaces.hourlyRate, query.maxPrice.toString()));
    }

    return await db.select().from(spaces).where(and(...whereConditions)).orderBy(desc(spaces.createdAt));
  }

  async updateSpace(id: string, updates: Partial<InsertSpace>): Promise<Space> {
    const [updatedSpace] = await db
      .update(spaces)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(spaces.id, id))
      .returning();
    return updatedSpace;
  }

  async approveSpace(id: string): Promise<Space> {
    const [approvedSpace] = await db
      .update(spaces)
      .set({ isApproved: true, updatedAt: new Date() })
      .where(eq(spaces.id, id))
      .returning();
    return approvedSpace;
  }

  // Booking operations
  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId)).orderBy(desc(bookings.createdAt));
  }

  async getBookingsBySpace(spaceId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.spaceId, spaceId)).orderBy(desc(bookings.createdAt));
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking> {
    const [updatedBooking] = await db
      .update(bookings)
      .set({ status, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return updatedBooking;
  }

  async checkInBooking(id: string, code: string): Promise<boolean> {
    const [booking] = await db.select().from(bookings).where(and(eq(bookings.id, id), eq(bookings.checkInCode, code)));
    
    if (!booking) return false;

    await db
      .update(bookings)
      .set({ isCheckedIn: true, checkedInAt: new Date() })
      .where(eq(bookings.id, id));

    return true;
  }

  // Review operations
  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }

  async getReviewsBySpace(spaceId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.spaceId, spaceId)).orderBy(desc(reviews.createdAt));
  }

  // Space availability operations
  async createSpaceAvailability(availability: InsertSpaceAvailability): Promise<SpaceAvailability> {
    const [newAvailability] = await db.insert(spaceAvailability).values(availability).returning();
    return newAvailability;
  }

  async getSpaceAvailability(spaceId: string, date: string): Promise<SpaceAvailability[]> {
    return await db
      .select()
      .from(spaceAvailability)
      .where(and(eq(spaceAvailability.spaceId, spaceId), eq(spaceAvailability.date, date)))
      .orderBy(asc(spaceAvailability.startTime));
  }

  async checkAvailability(spaceId: string, date: string, startTime: string, endTime: string): Promise<boolean> {
    // Check if there are any overlapping bookings
    const overlappingBookings = await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.spaceId, spaceId),
          eq(bookings.date, date),
          eq(bookings.status, 'confirmed'),
          // Check for time overlap
          sql`NOT (${endTime} <= ${bookings.startTime} OR ${startTime} >= ${bookings.endTime})`
        )
      );

    return overlappingBookings.length === 0;
  }
}

export const storage = new DatabaseStorage();
