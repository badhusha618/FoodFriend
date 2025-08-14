import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ bookingDetails }: { bookingDetails: any }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/booking-confirmation/${bookingDetails.bookingId}`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    }
    
    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="form-payment">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle data-testid="text-payment-title">Payment Details</CardTitle>
        </CardHeader>
        <CardContent>
          <PaymentElement />
        </CardContent>
      </Card>

      <Button 
        type="submit" 
        className="w-full" 
        disabled={!stripe || isProcessing}
        data-testid="button-complete-booking"
      >
        {isProcessing ? 'Processing...' : `Pay $${bookingDetails.totalAmount}`}
      </Button>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    const details = sessionStorage.getItem('bookingDetails');
    if (!details) {
      toast({
        title: "No booking details found",
        description: "Please select a space and time slot first.",
        variant: "destructive",
      });
      window.location.href = '/search';
      return;
    }

    const parsedDetails = JSON.parse(details);
    setBookingDetails(parsedDetails);

    // Create payment intent
    apiRequest("POST", "/api/create-payment-intent", parsedDetails)
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
        setBookingDetails((prev: any) => ({ ...prev, bookingId: data.bookingId }));
      })
      .catch((error) => {
        toast({
          title: "Error",
          description: "Failed to create payment. Please try again.",
          variant: "destructive",
        });
        console.error("Payment intent error:", error);
      });
  }, [toast]);

  if (!clientSecret || !bookingDetails) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" data-testid="loading-spinner"/>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = parseFloat(bookingDetails.hourlyRate) * bookingDetails.duration;
  const serviceFee = subtotal * 0.1;
  const totalAmount = subtotal + serviceFee;

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6" data-testid="button-back">
          <Link href={`/space/${bookingDetails.spaceId}`}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to space
          </Link>
        </Button>

        <div className="space-y-6">
          {/* Booking Summary */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-booking-summary-title">Booking Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg" data-testid="text-space-name">{bookingDetails.spaceName}</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <div className="font-medium" data-testid="text-booking-date">{bookingDetails.date}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Time:</span>
                    <div className="font-medium" data-testid="text-booking-time">
                      {bookingDetails.startTime} - {bookingDetails.endTime}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <div className="font-medium" data-testid="text-booking-duration">
                      {bookingDetails.duration} hour{bookingDetails.duration !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Rate:</span>
                    <div className="font-medium" data-testid="text-hourly-rate">${bookingDetails.hourlyRate}/hour</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service fee (10%):</span>
                    <span data-testid="text-service-fee">${serviceFee.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span data-testid="text-total-amount">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm bookingDetails={bookingDetails} />
          </Elements>
        </div>
      </div>
    </div>
  );
}
