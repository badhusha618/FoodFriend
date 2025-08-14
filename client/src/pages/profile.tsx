import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navbar from "@/components/layout/navbar";
import BookingSummary from "@/components/booking/booking-summary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { User, Calendar, Star, Settings } from "lucide-react";
import { Link } from "wouter";
import { Booking } from "@shared/schema";

export default function Profile() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: bookings = [], isLoading: bookingsLoading, error: bookingsError } = useQuery<Booking[]>({
    queryKey: ['/api/bookings'],
    retry: false,
  });

  // Handle unauthorized errors at endpoint level
  useEffect(() => {
    if (bookingsError && isUnauthorizedError(bookingsError as Error)) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [bookingsError, toast]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" data-testid="loading-spinner"/>
        </div>
      </div>
    );
  }

  const upcomingBookings = bookings.filter((booking: any) => 
    booking.status === 'confirmed' && new Date(`${booking.date} ${booking.startTime}`) > new Date()
  );
  
  const pastBookings = bookings.filter((booking: any) => 
    booking.status === 'completed' || 
    (booking.status === 'confirmed' && new Date(`${booking.date} ${booking.startTime}`) <= new Date())
  );

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'cancelled':
        return 'destructive';
      case 'completed':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center space-x-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || 'User'} />
                <AvatarFallback className="text-2xl">
                  {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-neutral-900 mb-2" data-testid="profile-name">
                  {user?.firstName} {user?.lastName}
                </h1>
                <p className="text-gray-600 mb-4" data-testid="profile-email">{user?.email}</p>
                <div className="flex items-center space-x-4">
                  <Badge variant="secondary" className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
                  </Badge>
                  <Badge variant="secondary" className="flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Member since {new Date(user?.createdAt || Date.now()).getFullYear()}
                  </Badge>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" asChild data-testid="button-edit-profile">
                  <a href="#" onClick={(e) => { e.preventDefault(); toast({ title: "Coming Soon", description: "Profile editing will be available soon!" }); }}>
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </a>
                </Button>
                <Button asChild data-testid="button-host-dashboard">
                  <Link href="/host/dashboard">
                    <User className="h-4 w-4 mr-2" />
                    Host Dashboard
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-neutral-900" data-testid="bookings-title">My Bookings</h2>
          
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-3" data-testid="bookings-tabs">
              <TabsTrigger value="upcoming">Upcoming ({upcomingBookings.length})</TabsTrigger>
              <TabsTrigger value="past">Past ({pastBookings.length})</TabsTrigger>
              <TabsTrigger value="all">All ({bookings.length})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upcoming" className="space-y-4">
              {bookingsLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded mb-4 w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : upcomingBookings.length > 0 ? (
                upcomingBookings.map((booking: any) => (
                  <BookingSummary 
                    key={booking.id} 
                    booking={booking} 
                    data-testid={`booking-upcoming-${booking.id}`}
                  />
                ))
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Calendar className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2" data-testid="no-upcoming-title">No upcoming bookings</h3>
                    <p className="text-gray-600 mb-6" data-testid="no-upcoming-description">
                      Ready to find your next dining spot?
                    </p>
                    <Button asChild data-testid="button-browse-spaces">
                      <Link href="/search">Browse Spaces</Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="past" className="space-y-4">
              {pastBookings.length > 0 ? (
                pastBookings.map((booking: any) => (
                  <BookingSummary 
                    key={booking.id} 
                    booking={booking} 
                    data-testid={`booking-past-${booking.id}`}
                  />
                ))
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Star className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2" data-testid="no-past-title">No past bookings</h3>
                    <p className="text-gray-600" data-testid="no-past-description">
                      Your completed bookings will appear here
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="all" className="space-y-4">
              {bookingsLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded mb-4 w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.map((booking: any) => (
                    <Card key={booking.id} data-testid={`booking-all-${booking.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="bg-primary bg-opacity-10 w-12 h-12 rounded-lg flex items-center justify-center">
                              <Calendar className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-semibold" data-testid={`booking-date-${booking.id}`}>
                                {booking.date} at {booking.startTime}
                              </h4>
                              <p className="text-sm text-gray-600" data-testid={`booking-duration-${booking.id}`}>
                                {booking.duration} hour{booking.duration !== 1 ? 's' : ''} • ${booking.totalAmount}
                              </p>
                            </div>
                          </div>
                          <Badge 
                            variant={getStatusBadgeVariant(booking.status)}
                            data-testid={`booking-status-badge-${booking.id}`}
                          >
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </div>
                        
                        {booking.checkInCode && booking.status === 'confirmed' && (
                          <>
                            <Separator className="my-4" />
                            <div className="text-center">
                              <div className="text-sm text-gray-600 mb-2">Check-in Code</div>
                              <div className="bg-gray-100 p-2 rounded font-mono text-lg font-bold" data-testid={`checkin-code-${booking.id}`}>
                                {booking.checkInCode}
                              </div>
                            </div>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Calendar className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2" data-testid="no-bookings-title">No bookings yet</h3>
                    <p className="text-gray-600 mb-6" data-testid="no-bookings-description">
                      Start exploring amazing dining spaces and make your first reservation
                    </p>
                    <Button asChild data-testid="button-start-booking">
                      <Link href="/search">Find Spaces</Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
