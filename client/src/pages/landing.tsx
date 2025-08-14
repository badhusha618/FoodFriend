import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Search, MapPin, Calendar, Clock, Star, CheckCircle, Shield, Phone, Award } from "lucide-react";

export default function Landing() {
  const [searchForm, setSearchForm] = useState({
    location: "",
    date: "",
    time: "",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to search page with query params
    const params = new URLSearchParams();
    if (searchForm.location) params.set('location', searchForm.location);
    if (searchForm.date) params.set('date', searchForm.date);
    if (searchForm.time) params.set('time', searchForm.time);
    
    window.location.href = `/search?${params.toString()}`;
  };

  const featuredSpaces = [
    {
      id: "1",
      name: "Rooftop Garden Restaurant",
      location: "Downtown, San Francisco",
      description: "Beautiful rooftop dining with city views. Perfect for romantic dinners or business meetings.",
      price: 25,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      id: "2",
      name: "Central Food Court",
      location: "Mission District, San Francisco",
      description: "Spacious food court with variety of nearby food vendors. Great for groups and families.",
      price: 15,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      id: "3",
      name: "Garden Patio Lounge",
      location: "Castro, San Francisco",
      description: "Cozy outdoor dining space with beautiful garden views. Perfect for casual dining.",
      price: 20,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      id: "4",
      name: "Community Table Hall",
      location: "SOMA, San Francisco",
      description: "Large communal dining space perfect for group events, celebrations, and corporate meetings.",
      price: 45,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      id: "5",
      name: "Urban Bistro Space",
      location: "Nob Hill, San Francisco",
      description: "Modern bistro setting with contemporary design. Ideal for business lunches and casual dining.",
      price: 30,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      id: "6",
      name: "Skyline Terrace",
      location: "Financial District, San Francisco",
      description: "Stunning terrace with panoramic city views. Perfect for special occasions and sunset dining.",
      price: 40,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary" data-testid="logo">PickFoodPlace</h1>
            </div>
            <div className="hidden md:flex items-baseline space-x-8">
              <a href="#how-it-works" className="text-neutral-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors" data-testid="link-how-it-works">How it works</a>
              <a href="#host" className="text-neutral-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors" data-testid="link-become-host">Become a Host</a>
              <a href="#help" className="text-neutral-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors" data-testid="link-help">Help</a>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild data-testid="button-login">
                <a href="/api/login">Log in</a>
              </Button>
              <Button asChild data-testid="button-signup">
                <a href="/api/login">Sign up</a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-accent text-white">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
              Your Spot, Your Time,<br />Your Taste.
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
              Book dining spaces by the hour. No food ordering required – just reserve your perfect spot to eat and enjoy.
            </p>
            
            {/* Search Bar */}
            <Card className="bg-white rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto">
              <CardContent className="p-0">
                <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4" data-testid="form-search">
                  <div className="relative">
                    <label className="block text-sm font-medium text-neutral-900 mb-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-4 w-4" />
                      <Input
                        type="text"
                        placeholder="Where are you going?"
                        className="pl-10"
                        value={searchForm.location}
                        onChange={(e) => setSearchForm({ ...searchForm, location: e.target.value })}
                        data-testid="input-location"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-neutral-900 mb-2">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-4 w-4" />
                      <Input
                        type="date"
                        className="pl-10"
                        value={searchForm.date}
                        onChange={(e) => setSearchForm({ ...searchForm, date: e.target.value })}
                        data-testid="input-date"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-medium text-neutral-900 mb-2">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-4 w-4" />
                      <Select
                        value={searchForm.time}
                        onValueChange={(value) => setSearchForm({ ...searchForm, time: value })}
                      >
                        <SelectTrigger className="pl-10" data-testid="select-time">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12:00">12:00 PM</SelectItem>
                          <SelectItem value="13:00">1:00 PM</SelectItem>
                          <SelectItem value="14:00">2:00 PM</SelectItem>
                          <SelectItem value="18:00">6:00 PM</SelectItem>
                          <SelectItem value="19:00">7:00 PM</SelectItem>
                          <SelectItem value="20:00">8:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-end">
                    <Button type="submit" className="w-full" data-testid="button-search">
                      <Search className="mr-2 h-4 w-4" />
                      Search
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4" data-testid="text-how-it-works-title">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="text-how-it-works-subtitle">
              Book dining spaces in three simple steps. No food ordering required.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid="text-step-1-title">1. Search & Discover</h3>
              <p className="text-gray-600" data-testid="text-step-1-description">
                Find available dining spaces near you. Filter by location, price, amenities, and time slots.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid="text-step-2-title">2. Book Your Spot</h3>
              <p className="text-gray-600" data-testid="text-step-2-description">
                Select your preferred time slot and duration. Pay for the space, not the food. Secure your reservation instantly.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid="text-step-3-title">3. Enjoy Your Meal</h3>
              <p className="text-gray-600" data-testid="text-step-3-description">
                Check in with your QR code. Bring your own food or order from nearby places. Enjoy your reserved space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Spaces */}
      <section className="py-16 lg:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4" data-testid="text-featured-spaces-title">Featured Dining Spaces</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="text-featured-spaces-subtitle">
              Discover amazing places to dine in your city
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredSpaces.map((space) => (
              <Card key={space.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow" data-testid={`card-space-${space.id}`}>
                <img 
                  src={space.image} 
                  alt={space.name}
                  className="w-full h-48 object-cover"
                  data-testid={`img-space-${space.id}`}
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold" data-testid={`text-space-name-${space.id}`}>{space.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />
                      <span className="text-sm font-medium" data-testid={`text-space-rating-${space.id}`}>{space.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3" data-testid={`text-space-location-${space.id}`}>{space.location}</p>
                  <p className="text-gray-700 mb-4" data-testid={`text-space-description-${space.id}`}>{space.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-primary font-semibold" data-testid={`text-space-price-${space.id}`}>
                      ${space.price}/hour
                    </div>
                    <Button asChild data-testid={`button-view-details-${space.id}`}>
                      <Link href={`/space/${space.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" data-testid="button-view-all-spaces">
              <Link href="/search">View All Spaces</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* For Hosts */}
      <section id="host" className="py-16 lg:py-24 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-host-title">Earn Money with Your Space</h2>
              <p className="text-xl mb-8 opacity-90" data-testid="text-host-subtitle">
                Turn your restaurant's empty seats or unused dining space into a revenue stream. List your space and start earning today.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-accent bg-opacity-20 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-accent text-xl">$</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2" data-testid="text-host-feature-1-title">Flexible Pricing</h3>
                    <p className="opacity-90" data-testid="text-host-feature-1-description">
                      Set your own hourly rates and availability. Adjust pricing based on demand and special events.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-accent bg-opacity-20 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Calendar className="text-accent h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2" data-testid="text-host-feature-2-title">Easy Management</h3>
                    <p className="opacity-90" data-testid="text-host-feature-2-description">
                      Simple dashboard to manage bookings, track earnings, and update your space availability.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-accent bg-opacity-20 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Shield className="text-accent h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2" data-testid="text-host-feature-3-title">Secure Payments</h3>
                    <p className="opacity-90" data-testid="text-host-feature-3-description">
                      Get paid automatically through our secure payment system. Track all transactions in your dashboard.
                    </p>
                  </div>
                </div>
              </div>
              
              <Button className="bg-accent hover:bg-orange-400 text-secondary" size="lg" asChild data-testid="button-start-hosting">
                <a href="/api/login">Start Hosting Today</a>
              </Button>
            </div>
            
            <div className="lg:text-right">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Restaurant owner managing their business" 
                className="rounded-2xl shadow-2xl w-full max-w-lg ml-auto"
                data-testid="img-host-dashboard"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4" data-testid="text-trust-title">Trusted by Thousands</h2>
            <p className="text-xl text-gray-600" data-testid="text-trust-subtitle">Join our growing community of diners and space providers</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-bookings">50,000+</div>
              <div className="text-gray-600">Bookings Made</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-spaces">1,200+</div>
              <div className="text-gray-600">Listed Spaces</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-cities">25+</div>
              <div className="text-gray-600">Cities</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2" data-testid="text-stat-rating">4.8★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
          
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 opacity-60">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium" data-testid="text-badge-ssl">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium" data-testid="text-badge-pci">PCI Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium" data-testid="text-badge-support">24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium" data-testid="text-badge-quality">Quality Assured</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-primary mb-4" data-testid="text-footer-logo">PickFoodPlace</h3>
              <p className="text-gray-300 mb-6 max-w-md" data-testid="text-footer-description">
                Your Spot, Your Time, Your Taste. The easiest way to book dining spaces by the hour.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-diners-title">For Diners</h4>
              <ul className="space-y-2">
                <li><a href="#how-it-works" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-how-it-works">How it works</a></li>
                <li><a href="/search" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-find-spaces">Find spaces</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-help">Help center</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-hosts-title">For Hosts</h4>
              <ul className="space-y-2">
                <li><a href="/api/login" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-list-space">List your space</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-host-resources">Host resources</a></li>
                <li><a href="#" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-footer-pricing-guide">Pricing guide</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm" data-testid="text-footer-copyright">© 2024 PickFoodPlace. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors" data-testid="link-footer-privacy">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors" data-testid="link-footer-terms">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors" data-testid="link-footer-cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
