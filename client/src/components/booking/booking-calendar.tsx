import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import { Clock } from "lucide-react";

interface BookingCalendarProps {
  spaceId: string;
  onSlotSelect: (slot: {
    date: string;
    startTime: string;
    endTime: string;
    duration: number;
  }) => void;
}

export default function BookingCalendar({ spaceId, onSlotSelect }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

  // Generate time slots (9 AM to 10 PM, 1-hour slots)
  const timeSlots = [
    "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00",
    "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"
  ];

  // Check availability for selected date
  const { data: availability = [], isLoading } = useQuery({
    queryKey: ['/api/bookings/check-availability', spaceId, selectedDate ? format(selectedDate, 'yyyy-MM-dd') : ''],
    queryFn: async () => {
      if (!selectedDate) return [];
      
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const availabilityChecks = await Promise.all(
        timeSlots.map(async (startTime) => {
          const endTime = `${parseInt(startTime.split(':')[0]) + 1}:00`;
          const response = await fetch('/api/bookings/check-availability', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              spaceId,
              date: dateStr,
              startTime,
              endTime,
            }),
          });
          
          if (!response.ok) return { startTime, isAvailable: false };
          
          const data = await response.json();
          return { startTime, isAvailable: data.isAvailable };
        })
      );
      
      return availabilityChecks;
    },
    enabled: !!selectedDate && !!spaceId,
  });

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTimeSlot("");
  };

  const handleTimeSlotSelect = (startTime: string) => {
    if (!selectedDate) return;
    
    setSelectedTimeSlot(startTime);
    
    const endTime = `${parseInt(startTime.split(':')[0]) + 1}:00`;
    onSlotSelect({
      date: format(selectedDate, 'yyyy-MM-dd'),
      startTime,
      endTime,
      duration: 1,
    });
  };

  const formatTimeSlot = (time: string) => {
    const hour = parseInt(time.split(':')[0]);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${ampm}`;
  };

  const isSlotAvailable = (startTime: string) => {
    const slot = availability.find(a => a.startTime === startTime);
    return slot?.isAvailable ?? false;
  };

  const disabledDays = (date: Date) => {
    return isBefore(date, startOfDay(new Date()));
  };

  return (
    <Card className="w-full" data-testid="booking-calendar">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="h-5 w-5 mr-2" />
          Select Date & Time
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Calendar */}
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            disabled={disabledDays}
            className="rounded-md border"
            data-testid="date-picker"
          />
        </div>

        {/* Time Slots */}
        {selectedDate && (
          <div>
            <h4 className="font-medium mb-3" data-testid="text-available-times">
              Available Times for {format(selectedDate, 'MMM dd, yyyy')}
            </h4>
            
            {isLoading ? (
              <div className="grid grid-cols-2 gap-2">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                {timeSlots.map((startTime) => {
                  const available = isSlotAvailable(startTime);
                  const isSelected = selectedTimeSlot === startTime;
                  
                  return (
                    <Button
                      key={startTime}
                      variant={isSelected ? "default" : available ? "outline" : "secondary"}
                      size="sm"
                      disabled={!available}
                      onClick={() => handleTimeSlotSelect(startTime)}
                      className={`justify-start ${!available ? 'opacity-50' : ''}`}
                      data-testid={`time-slot-${startTime}`}
                    >
                      <span className="flex items-center">
                        {formatTimeSlot(startTime)}
                        {!available && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            Booked
                          </Badge>
                        )}
                      </span>
                    </Button>
                  );
                })}
              </div>
            )}
            
            {availability.length > 0 && availability.every(slot => !slot.isAvailable) && (
              <p className="text-center text-gray-600 py-4" data-testid="text-no-slots-available">
                No available time slots for this date. Please select another date.
              </p>
            )}
          </div>
        )}

        {!selectedDate && (
          <p className="text-center text-gray-600" data-testid="text-select-date">
            Please select a date to view available time slots
          </p>
        )}
      </CardContent>
    </Card>
  );
}
