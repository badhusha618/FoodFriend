import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import Navbar from "@/components/layout/navbar";
import { useQuery } from "@tanstack/react-query";
import { Calendar, MapPin, Clock, Plus } from "lucide-react";
import { Booking } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();

  const { data: recentBookings = [] } = useQuery<Booking[]>({
    queryKey: ["/api/bookings"],
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2" data-testid="text-welcome">
            Welcome back, {user?.firstName || 'there'}!
          </h1>
          <p className="text-gray-600" data-testid="text-welcome-subtitle">
            Find your perfect dining spot or manage your bookings
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-action-search-title">Find Spaces</h3>
              <p className="text-gray-600 mb-4" data-testid="text-action-search-description">
                Discover amazing dining spaces near you
              </p>
              <Button asChild className="w-full" data-testid="button-search-spaces">
                <Link href="/search">Search Spaces</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="bg-accent bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-action-bookings-title">My Bookings</h3>
              <p className="text-gray-600 mb-4" data-testid="text-action-bookings-description">
                View and manage your reservations
              </p>
              <Button variant="outline" asChild className="w-full" data-testid="button-view-bookings">
                <Link href="/profile">View Bookings</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="bg-secondary bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-action-host-title">Become a Host</h3>
              <p className="text-gray-600 mb-4" data-testid="text-action-host-description">
                List your space and start earning
              </p>
              <Button variant="outline" asChild className="w-full" data-testid="button-become-host">
                <Link href="/host/onboarding">Start Hosting</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Bookings */}
        {recentBookings.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-recent-bookings-title">Recent Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentBookings.slice(0, 3).map((booking: any) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`item-booking-${booking.id}`}>
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary bg-opacity-10 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium" data-testid={`text-booking-space-${booking.id}`}>Space Booking</h4>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-1" />
                          <span data-testid={`text-booking-time-${booking.id}`}>{booking.date} at {booking.startTime}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium" data-testid={`text-booking-status-${booking.id}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </div>
                      <div className="text-sm text-gray-600" data-testid={`text-booking-amount-${booking.id}`}>
                        ${booking.totalAmount}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {recentBookings.length > 3 && (
                <div className="text-center mt-6">
                  <Button variant="outline" asChild data-testid="button-view-all-bookings">
                    <Link href="/profile">View All Bookings</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {recentBookings.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2" data-testid="text-no-bookings-title">No bookings yet</h3>
              <p className="text-gray-600 mb-6" data-testid="text-no-bookings-description">
                Start exploring amazing dining spaces and make your first reservation
              </p>
              <Button asChild data-testid="button-start-exploring">
                <Link href="/search">Start Exploring</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
