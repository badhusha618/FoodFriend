import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/layout/navbar";
import SpaceGallery from "@/components/space/space-gallery";
import BookingCalendar from "@/components/booking/booking-calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Users, Star, Wifi, Car, Coffee, Shield } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Space, Review } from "@shared/schema";

export default function SpaceDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [selectedSlot, setSelectedSlot] = useState<{
    date: string;
    startTime: string;
    endTime: string;
    duration: number;
  } | null>(null);

  const { data: space, isLoading } = useQuery<Space>({
    queryKey: ['/api/spaces', id],
    enabled: !!id,
  });

  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: ['/api/spaces', id, 'reviews'],
    enabled: !!id,
  });

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : '0';

  const amenityIcons: { [key: string]: any } = {
    'wifi': Wifi,
    'parking': Car,
    'coffee': Coffee,
    'security': Shield,
  };

  const handleBooking = () => {
    if (!selectedSlot || !user || !space) return;
    
    // Store booking details in sessionStorage for checkout
    sessionStorage.setItem('bookingDetails', JSON.stringify({
      spaceId: space.id,
      spaceName: space.name,
      hourlyRate: space.hourlyRate,
      ...selectedSlot,
    }));
    
    window.location.href = '/checkout';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-64 bg-gray-200 rounded-lg mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-8 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
              <div className="h-96 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!space) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <h1 className="text-2xl font-bold mb-4" data-testid="text-space-not-found">Space not found</h1>
              <p className="text-gray-600" data-testid="text-space-not-found-description">
                The space you're looking for doesn't exist or has been removed.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery */}
        <div className="mb-8">
          <SpaceGallery images={space.images || []} spaceName={space.name} data-testid="component-space-gallery" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Space Details */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h1 className="text-3xl font-bold text-neutral-900" data-testid="text-space-name">{space.name}</h1>
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 mr-1 fill-current" />
                    <span className="font-medium" data-testid="text-space-rating">{averageRating}</span>
                    <span className="text-gray-600 ml-1" data-testid="text-space-review-count">({reviews.length} reviews)</span>
                  </div>
                </div>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span data-testid="text-space-location">{space.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-4 w-4 mr-1" />
                  <span data-testid="text-space-capacity">Up to {space.capacity} people</span>
                </div>
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h2 className="text-xl font-semibold mb-3" data-testid="text-about-title">About this space</h2>
                <p className="text-gray-700 leading-relaxed" data-testid="text-space-description">
                  {space.description}
                </p>
              </div>

              <Separator />

              {/* Amenities */}
              {space.amenities && space.amenities.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-3" data-testid="text-amenities-title">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {space.amenities.map((amenity: string, index: number) => {
                      const IconComponent = amenityIcons[amenity.toLowerCase()] || Shield;
                      return (
                        <div key={index} className="flex items-center" data-testid={`text-amenity-${index}`}>
                          <IconComponent className="h-5 w-5 text-primary mr-2" />
                          <span className="capitalize">{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <Separator />

              {/* Reviews */}
              <div>
                <h2 className="text-xl font-semibold mb-6" data-testid="text-reviews-title">
                  Reviews ({reviews.length})
                </h2>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.slice(0, 5).map((review: any) => (
                      <Card key={review.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-medium" data-testid={`text-review-user-${review.id}`}>
                              {review.user?.firstName} {review.user?.lastName}
                            </div>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          {review.comment && (
                            <p className="text-gray-700" data-testid={`text-review-comment-${review.id}`}>
                              {review.comment}
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600" data-testid="text-no-reviews">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span data-testid="text-booking-title">Book this space</span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary" data-testid="text-hourly-rate">
                      ${space.hourlyRate}
                    </div>
                    <div className="text-sm text-gray-600">per hour</div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BookingCalendar
                  spaceId={space.id}
                  onSlotSelect={setSelectedSlot}
                  data-testid="component-booking-calendar"
                />
                
                {selectedSlot && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2" data-testid="text-booking-summary-title">Booking Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Date:</span>
                        <span data-testid="text-selected-date">{selectedSlot.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time:</span>
                        <span data-testid="text-selected-time">{selectedSlot.startTime} - {selectedSlot.endTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span data-testid="text-selected-duration">{selectedSlot.duration} hour{selectedSlot.duration !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span data-testid="text-subtotal">${(parseFloat(space.hourlyRate) * selectedSlot.duration).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Service fee:</span>
                        <span data-testid="text-service-fee">${(parseFloat(space.hourlyRate) * selectedSlot.duration * 0.1).toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold">
                        <span>Total:</span>
                        <span data-testid="text-total-amount">${(parseFloat(space.hourlyRate) * selectedSlot.duration * 1.1).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button 
                  className="w-full mt-6" 
                  disabled={!selectedSlot || !user}
                  onClick={handleBooking}
                  data-testid="button-book-now"
                >
                  {!user ? 'Sign in to book' : !selectedSlot ? 'Select a time slot' : 'Book Now'}
                </Button>

                {!user && (
                  <p className="text-sm text-gray-600 text-center mt-2" data-testid="text-signin-prompt">
                    <a href="/api/login" className="text-primary hover:underline">Sign in</a> to book this space
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
