import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Star } from "lucide-react";
import { Link } from "wouter";

interface SpaceCardProps {
  space: {
    id: string;
    name: string;
    description: string;
    location: string;
    capacity: number;
    hourlyRate: string;
    images?: string[];
    amenities?: string[];
    isApproved?: boolean;
  };
}

export default function SpaceCard({ space }: SpaceCardProps) {
  const defaultImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
  
  return (
    <Card className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow" data-testid={`card-space-${space.id}`}>
      <img
        src={space.images?.[0] || defaultImage}
        alt={space.name}
        className="w-full h-48 object-cover"
        data-testid={`img-space-${space.id}`}
      />
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold" data-testid={`text-space-name-${space.id}`}>
            {space.name}
          </h3>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />
            <span className="text-sm font-medium" data-testid={`text-space-rating-${space.id}`}>
              4.8
            </span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span data-testid={`text-space-location-${space.id}`}>{space.location}</span>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <Users className="h-4 w-4 mr-1" />
          <span data-testid={`text-space-capacity-${space.id}`}>Up to {space.capacity} people</span>
        </div>
        
        <p className="text-gray-700 mb-4 line-clamp-2" data-testid={`text-space-description-${space.id}`}>
          {space.description}
        </p>
        
        {/* Amenities */}
        {space.amenities && space.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {space.amenities.slice(0, 3).map((amenity, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs"
                data-testid={`badge-amenity-${space.id}-${index}`}
              >
                {amenity}
              </Badge>
            ))}
            {space.amenities.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{space.amenities.length - 3} more
              </Badge>
            )}
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="text-primary font-semibold" data-testid={`text-space-price-${space.id}`}>
            ${parseFloat(space.hourlyRate).toFixed(0)}/hour
          </div>
          <Button asChild data-testid={`button-view-details-${space.id}`}>
            <Link href={`/space/${space.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
