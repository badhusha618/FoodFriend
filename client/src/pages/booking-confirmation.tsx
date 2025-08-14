import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import Navbar from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Calendar, Clock, MapPin, QrCode } from "lucide-react";
import { Link } from "wouter";
import { Booking } from "@shared/schema";

export default function BookingConfirmation() {
  const { id } = useParams();

  const { data: booking, isLoading } = useQuery<Booking>({
    queryKey: ['/api/bookings', id],
    enabled: !!id,
  });

  useEffect(() => {
    // Clear booking details from session storage
    sessionStorage.removeItem('bookingDetails');
  }, []);

  if (isLoading) {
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

  if (!booking) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <h1 className="text-2xl font-bold mb-4" data-testid="text-booking-not-found">Booking not found</h1>
              <p className="text-gray-600 mb-6" data-testid="text-booking-not-found-description">
                The booking you're looking for doesn't exist or has been removed.
              </p>
              <Button asChild data-testid="button-back-to-home">
                <Link href="/">Back to Home</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2" data-testid="text-confirmation-title">
            Booking Confirmed!
          </h1>
          <p className="text-gray-600" data-testid="text-confirmation-subtitle">
            Your dining space has been successfully reserved
          </p>
        </div>

        <div className="space-y-6">
          {/* Booking Details */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle data-testid="text-booking-details-title">Booking Details</CardTitle>
                <Badge 
                  variant={booking.status === 'confirmed' ? 'default' : 'secondary'}
                  data-testid="badge-booking-status"
                >
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <div className="font-medium" data-testid="text-booking-date">{booking.date}</div>
                    <div className="text-sm text-gray-600">Date</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <div className="font-medium" data-testid="text-booking-time">
                      {booking.startTime} - {booking.endTime} ({booking.duration} hour{booking.duration !== 1 ? 's' : ''})
                    </div>
                    <div className="text-sm text-gray-600">Time & Duration</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <div className="font-medium" data-testid="text-space-location">Space Location</div>
                    <div className="text-sm text-gray-600">Check your email for exact address</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="font-medium">Total Paid:</span>
                  <span className="text-xl font-bold text-primary" data-testid="text-total-paid">
                    ${booking.totalAmount}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Check-in Code */}
          {booking.checkInCode && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center" data-testid="text-checkin-title">
                  <QrCode className="h-5 w-5 mr-2" />
                  Check-in Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="bg-gray-100 p-8 rounded-lg mb-4">
                    <div className="text-3xl font-mono font-bold tracking-widest" data-testid="text-checkin-code">
                      {booking.checkInCode}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600" data-testid="text-checkin-instructions">
                    Show this code when you arrive at the location to check in
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-next-steps-title">What's Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 w-8 h-8 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-primary font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <div className="font-medium" data-testid="text-step-1">Check your email</div>
                    <div className="text-sm text-gray-600">We've sent you a confirmation email with all the details</div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 w-8 h-8 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-primary font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <div className="font-medium" data-testid="text-step-2">Arrive on time</div>
                    <div className="text-sm text-gray-600">Please arrive at your scheduled time to enjoy your reserved space</div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary bg-opacity-10 w-8 h-8 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-primary font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <div className="font-medium" data-testid="text-step-3">Check in with your code</div>
                    <div className="text-sm text-gray-600">Use the check-in code above when you arrive</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1" data-testid="button-view-bookings">
              <Link href="/profile">View All Bookings</Link>
            </Button>
            <Button variant="outline" asChild className="flex-1" data-testid="button-find-more-spaces">
              <Link href="/search">Find More Spaces</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
