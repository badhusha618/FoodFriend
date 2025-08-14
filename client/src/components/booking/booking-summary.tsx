import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

interface BookingSummaryProps {
  booking: {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    duration: number;
    totalAmount: string;
    serviceFee: string;
    status: string;
    checkInCode?: string;
  };
  space?: {
    name: string;
    location: string;
    capacity: number;
    hourlyRate: string;
  };
}

export default function BookingSummary({ booking, space }: BookingSummaryProps) {
  const subtotal = parseFloat(booking.totalAmount) - parseFloat(booking.serviceFee);
  
  const getStatusColor = (status: string) => {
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

  const formatTime = (time: string) => {
    const [hours] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${ampm}`;
  };

  return (
    <Card className="w-full" data-testid="booking-summary">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle data-testid="booking-summary-title">Booking Details</CardTitle>
          <Badge variant={getStatusColor(booking.status)} data-testid={`booking-status-${booking.id}`}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Space Information */}
        {space && (
          <div className="space-y-2">
            <h3 className="font-semibold text-lg" data-testid="space-name">{space.name}</h3>
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin className="h-4 w-4 mr-1" />
              <span data-testid="space-location">{space.location}</span>
            </div>
            <div className="flex items-center text-gray-600 text-sm">
              <Users className="h-4 w-4 mr-1" />
              <span data-testid="space-capacity">Up to {space.capacity} people</span>
            </div>
          </div>
        )}

        <Separator />

        {/* Booking Details */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <div className="font-medium" data-testid="booking-date">{booking.date}</div>
              <div className="text-sm text-gray-600">Date</div>
            </div>
          </div>

          <div className="flex items-center">
            <Clock className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <div className="font-medium" data-testid="booking-time">
                {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
              </div>
              <div className="text-sm text-gray-600">
                {booking.duration} hour{booking.duration !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Pricing Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span data-testid="booking-subtotal">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Service fee:</span>
            <span data-testid="booking-service-fee">${parseFloat(booking.serviceFee).toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold text-base">
            <span>Total:</span>
            <span data-testid="booking-total">${parseFloat(booking.totalAmount).toFixed(2)}</span>
          </div>
        </div>

        {/* Check-in Code */}
        {booking.checkInCode && booking.status === 'confirmed' && (
          <>
            <Separator />
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Check-in Code</div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="text-2xl font-mono font-bold tracking-widest" data-testid="checkin-code">
                  {booking.checkInCode}
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2" data-testid="checkin-instructions">
                Show this code when you arrive at the location
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
