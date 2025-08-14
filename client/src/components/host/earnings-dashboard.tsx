import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Calendar, Users } from "lucide-react";

export default function EarningsDashboard() {
  // Mock data - in a real app, this would come from API
  const mockEarnings = {
    thisMonth: 0,
    lastMonth: 0,
    totalEarnings: 0,
    pendingPayouts: 0,
  };

  const mockBookings = [];

  const mockStats = [
    {
      title: "This Month",
      value: `$${mockEarnings.thisMonth}`,
      change: "+0%",
      icon: DollarSign,
      trend: "up" as const,
    },
    {
      title: "Total Bookings",
      value: mockBookings.length.toString(),
      change: "0",
      icon: Calendar,
      trend: "neutral" as const,
    },
    {
      title: "Avg. Rating",
      value: "0.0",
      change: "No reviews yet",
      icon: Users,
      trend: "neutral" as const,
    },
    {
      title: "Pending Payouts",
      value: `$${mockEarnings.pendingPayouts}`,
      change: "Available soon",
      icon: TrendingUp,
      trend: "neutral" as const,
    },
  ];

  return (
    <div className="space-y-6" data-testid="earnings-dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600" data-testid={`stat-title-${index}`}>
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold" data-testid={`stat-value-${index}`}>
                      {stat.value}
                    </p>
                    <div className="flex items-center space-x-2">
                      {stat.trend === "up" && (
                        <Badge variant="default" className="text-xs">
                          {stat.change}
                        </Badge>
                      )}
                      {stat.trend === "neutral" && (
                        <span className="text-xs text-gray-500">{stat.change}</span>
                      )}
                    </div>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-full">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Earnings Details */}
      <Card>
        <CardHeader>
          <CardTitle data-testid="earnings-details-title">Earnings Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="monthly" className="w-full">
            <TabsList className="grid w-full grid-cols-3" data-testid="earnings-tabs">
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="daily">Daily</TabsTrigger>
            </TabsList>
            
            <TabsContent value="monthly" className="mt-6">
              <div className="space-y-4">
                <div className="text-center py-12">
                  <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <DollarSign className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" data-testid="no-earnings-title">
                    No earnings yet
                  </h3>
                  <p className="text-gray-600" data-testid="no-earnings-description">
                    Start accepting bookings to see your earnings appear here
                  </p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="weekly" className="mt-6">
              <div className="text-center py-12">
                <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid="no-weekly-earnings-title">
                  No weekly data
                </h3>
                <p className="text-gray-600" data-testid="no-weekly-earnings-description">
                  Weekly earnings will appear here once you have bookings
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="daily" className="mt-6">
              <div className="text-center py-12">
                <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2" data-testid="no-daily-earnings-title">
                  No daily data
                </h3>
                <p className="text-gray-600" data-testid="no-daily-earnings-description">
                  Daily earnings breakdown will appear here once you have bookings
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Payout Information */}
      <Card>
        <CardHeader>
          <CardTitle data-testid="payout-info-title">Payout Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium" data-testid="next-payout-title">Next Payout</h4>
                <p className="text-sm text-gray-600" data-testid="next-payout-description">
                  Payouts are processed weekly on Fridays
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold" data-testid="next-payout-amount">$0.00</div>
                <Badge variant="secondary" data-testid="payout-status">No pending earnings</Badge>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 space-y-2">
              <p data-testid="payout-info-1">• Payouts are automatically processed every Friday</p>
              <p data-testid="payout-info-2">• Minimum payout amount is $10.00</p>
              <p data-testid="payout-info-3">• We charge a 10% service fee on each booking</p>
              <p data-testid="payout-info-4">• Funds are typically available in 1-2 business days</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
