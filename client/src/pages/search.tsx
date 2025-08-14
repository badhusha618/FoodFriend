import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navbar from "@/components/layout/navbar";
import SearchFilters from "@/components/search/search-filters";
import SpaceCard from "@/components/space/space-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function Search() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  
  const [filters, setFilters] = useState({
    location: urlParams.get('location') || '',
    date: urlParams.get('date') || '',
    time: urlParams.get('time') || '',
    minCapacity: '',
    maxPrice: '',
  });

  const { data: spaces = [], isLoading } = useQuery({
    queryKey: ['/api/spaces/search', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      
      const response = await fetch(`/api/spaces/search?${params}`);
      if (!response.ok) throw new Error('Failed to search spaces');
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFilters 
              filters={filters} 
              onFiltersChange={setFilters}
              data-testid="component-search-filters"
            />
          </div>
          
          {/* Results */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-neutral-900" data-testid="text-search-title">
                {filters.location ? `Dining Spaces in ${filters.location}` : 'All Dining Spaces'}
              </h1>
              <div className="text-gray-600" data-testid="text-results-count">
                {isLoading ? 'Searching...' : `${spaces.length} spaces found`}
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="h-48 bg-gray-200"></div>
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded mb-4 w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded mb-4"></div>
                      <div className="flex justify-between">
                        <div className="h-4 bg-gray-200 rounded w-20"></div>
                        <div className="h-8 bg-gray-200 rounded w-24"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : spaces.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {spaces.map((space: any) => (
                  <SpaceCard key={space.id} space={space} data-testid={`card-space-${space.id}`} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" data-testid="text-no-results-title">No spaces found</h3>
                  <p className="text-gray-600 mb-6" data-testid="text-no-results-description">
                    Try adjusting your search criteria or browse all available spaces
                  </p>
                  <Button 
                    onClick={() => setFilters({ location: '', date: '', time: '', minCapacity: '', maxPrice: '' })}
                    data-testid="button-clear-filters"
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
