import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Navbar from "@/components/layout/navbar";
import EarningsDashboard from "@/components/host/earnings-dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Calendar, MapPin, Users, DollarSign } from "lucide-react";
import { Link } from "wouter";
import { Space } from "@shared/schema";

export default function HostDashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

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

  const { data: spaces = [], isLoading: spacesLoading, error: spacesError } = useQuery<Space[]>({
    queryKey: ['/api/host/spaces'],
    retry: false,
  });

  // Handle unauthorized errors at endpoint level
  useEffect(() => {
    if (spacesError && isUnauthorizedError(spacesError as Error)) {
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
  }, [spacesError, toast]);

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

  const approvedSpaces = spaces.filter((space: any) => space.isApproved);
  const pendingSpaces = spaces.filter((space: any) => !space.isApproved);
  
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900" data-testid="text-dashboard-title">Host Dashboard</h1>
            <p className="text-gray-600" data-testid="text-dashboard-subtitle">Manage your spaces and track your earnings</p>
          </div>
          <Button asChild data-testid="button-add-space">
            <Link href="/host/onboarding">
              <Plus className="h-4 w-4 mr-2" />
              Add New Space
            </Link>
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-primary bg-opacity-10 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="text-stat-total-spaces">{spaces.length}</div>
                  <div className="text-sm text-gray-600">Total Spaces</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                  <MapPin className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="text-stat-active-spaces">{approvedSpaces.length}</div>
                  <div className="text-sm text-gray-600">Active Spaces</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                  <Calendar className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="text-stat-bookings">0</div>
                  <div className="text-sm text-gray-600">This Month</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-accent bg-opacity-20 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                  <DollarSign className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="text-stat-earnings">$0</div>
                  <div className="text-sm text-gray-600">This Month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="spaces" className="space-y-6">
          <TabsList data-testid="tabs-dashboard">
            <TabsTrigger value="spaces">My Spaces</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
          </TabsList>

          <TabsContent value="spaces">
            {spacesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="h-48 bg-gray-200"></div>
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded mb-4 w-3/4"></div>
                      <div className="h-8 bg-gray-200 rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : spaces.length > 0 ? (
              <div className="space-y-6">
                {pendingSpaces.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4" data-testid="text-pending-spaces-title">
                      Pending Approval ({pendingSpaces.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pendingSpaces.map((space: any) => (
                        <Card key={space.id} className="border-yellow-200" data-testid={`card-pending-space-${space.id}`}>
                          {space.images?.[0] && (
                            <img 
                              src={space.images[0]} 
                              alt={space.name}
                              className="w-full h-48 object-cover rounded-t-lg"
                              data-testid={`img-space-${space.id}`}
                            />
                          )}
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold" data-testid={`text-space-name-${space.id}`}>{space.name}</h4>
                              <Badge variant="secondary" data-testid={`badge-space-status-${space.id}`}>Pending</Badge>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mb-2">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span data-testid={`text-space-location-${space.id}`}>{space.location}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mb-4">
                              <Users className="h-4 w-4 mr-1" />
                              <span data-testid={`text-space-capacity-${space.id}`}>Up to {space.capacity} people</span>
                            </div>
                            <div className="text-primary font-semibold" data-testid={`text-space-rate-${space.id}`}>
                              ${space.hourlyRate}/hour
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {approvedSpaces.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4" data-testid="text-active-spaces-title">
                      Active Spaces ({approvedSpaces.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {approvedSpaces.map((space: any) => (
                        <Card key={space.id} className="hover:shadow-lg transition-shadow" data-testid={`card-active-space-${space.id}`}>
                          {space.images?.[0] && (
                            <img 
                              src={space.images[0]} 
                              alt={space.name}
                              className="w-full h-48 object-cover rounded-t-lg"
                              data-testid={`img-space-${space.id}`}
                            />
                          )}
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold" data-testid={`text-space-name-${space.id}`}>{space.name}</h4>
                              <Badge variant="default" data-testid={`badge-space-status-${space.id}`}>Active</Badge>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mb-2">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span data-testid={`text-space-location-${space.id}`}>{space.location}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mb-4">
                              <Users className="h-4 w-4 mr-1" />
                              <span data-testid={`text-space-capacity-${space.id}`}>Up to {space.capacity} people</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="text-primary font-semibold" data-testid={`text-space-rate-${space.id}`}>
                                ${space.hourlyRate}/hour
                              </div>
                              <Button variant="outline" size="sm" asChild data-testid={`button-view-space-${space.id}`}>
                                <Link href={`/space/${space.id}`}>View</Link>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" data-testid="text-no-spaces-title">No spaces yet</h3>
                  <p className="text-gray-600 mb-6" data-testid="text-no-spaces-description">
                    Start earning by listing your first dining space
                  </p>
                  <Button asChild data-testid="button-add-first-space">
                    <Link href="/host/onboarding">Add Your First Space</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="earnings">
            <EarningsDashboard data-testid="component-earnings-dashboard" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
