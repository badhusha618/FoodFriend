import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Users, DollarSign, Calendar, Filter } from "lucide-react";

interface SearchFiltersProps {
  filters: {
    location: string;
    date: string;
    time: string;
    minCapacity: string;
    maxPrice: string;
  };
  onFiltersChange: (filters: any) => void;
}

export default function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [priceRange, setPriceRange] = useState([parseFloat(filters.maxPrice) || 100]);
  const [capacityRange, setCapacityRange] = useState([parseFloat(filters.minCapacity) || 1]);

  const handleInputChange = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
    onFiltersChange({ ...filters, maxPrice: value[0].toString() });
  };

  const handleCapacityChange = (value: number[]) => {
    setCapacityRange(value);
    onFiltersChange({ ...filters, minCapacity: value[0].toString() });
  };

  const clearFilters = () => {
    const clearedFilters = {
      location: '',
      date: '',
      time: '',
      minCapacity: '',
      maxPrice: '',
    };
    setPriceRange([100]);
    setCapacityRange([1]);
    onFiltersChange(clearedFilters);
  };

  return (
    <Card className="sticky top-24" data-testid="search-filters">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Filter className="h-5 w-5 mr-2" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location" className="flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            Location
          </Label>
          <Input
            id="location"
            placeholder="Enter location"
            value={filters.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            data-testid="filter-location"
          />
        </div>

        <Separator />

        {/* Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={filters.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            data-testid="filter-date"
          />
        </div>

        <Separator />

        {/* Capacity */}
        <div className="space-y-3">
          <Label className="flex items-center">
            <Users className="h-4 w-4 mr-2" />
            Minimum Capacity
          </Label>
          <div className="px-3">
            <Slider
              value={capacityRange}
              onValueChange={handleCapacityChange}
              max={50}
              min={1}
              step={1}
              className="w-full"
              data-testid="filter-capacity-slider"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>1</span>
              <span className="font-medium" data-testid="capacity-value">
                {capacityRange[0]} people
              </span>
              <span>50</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Price */}
        <div className="space-y-3">
          <Label className="flex items-center">
            <DollarSign className="h-4 w-4 mr-2" />
            Maximum Price per Hour
          </Label>
          <div className="px-3">
            <Slider
              value={priceRange}
              onValueChange={handlePriceChange}
              max={200}
              min={10}
              step={5}
              className="w-full"
              data-testid="filter-price-slider"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>$10</span>
              <span className="font-medium" data-testid="price-value">
                ${priceRange[0]}
              </span>
              <span>$200</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Clear Filters */}
        <Button 
          variant="outline" 
          onClick={clearFilters} 
          className="w-full"
          data-testid="button-clear-filters"
        >
          Clear All Filters
        </Button>

        {/* Active Filters Summary */}
        {(filters.location || filters.date || filters.minCapacity || filters.maxPrice) && (
          <>
            <Separator />
            <div className="space-y-2">
              <Label className="text-sm font-medium">Active Filters:</Label>
              <div className="space-y-1 text-sm text-gray-600">
                {filters.location && (
                  <div data-testid="active-filter-location">📍 {filters.location}</div>
                )}
                {filters.date && (
                  <div data-testid="active-filter-date">📅 {filters.date}</div>
                )}
                {filters.minCapacity && (
                  <div data-testid="active-filter-capacity">👥 Min {filters.minCapacity} people</div>
                )}
                {filters.maxPrice && (
                  <div data-testid="active-filter-price">💰 Under ${filters.maxPrice}/hour</div>
                )}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
