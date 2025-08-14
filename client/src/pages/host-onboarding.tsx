import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useEffect } from "react";
import Navbar from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MapPin, Camera, DollarSign, Users, Plus, X, CheckCircle } from "lucide-react";
import { insertSpaceSchema } from "@shared/schema";
import { z } from "zod";

// Form validation schema
const spaceFormSchema = insertSpaceSchema.extend({
  images: z.array(z.string()).optional(),
  amenities: z.array(z.string()).optional(),
});

type SpaceFormData = z.infer<typeof spaceFormSchema>;

export default function HostOnboarding() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();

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

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<SpaceFormData>>({
    name: "",
    description: "",
    location: "",
    address: "",
    capacity: 0,
    hourlyRate: "0",
    amenities: [],
    images: [],
  });

  const [newAmenity, setNewAmenity] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  // Create space mutation
  const createSpaceMutation = useMutation({
    mutationFn: async (spaceData: SpaceFormData) => {
      const response = await apiRequest("POST", "/api/spaces", spaceData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Space Listed Successfully!",
        description: "Your space has been submitted for approval. You'll be notified once it's approved.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/host/spaces'] });
      window.location.href = '/host/dashboard';
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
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
      toast({
        title: "Error",
        description: "Failed to create space listing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: keyof SpaceFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addAmenity = () => {
    if (newAmenity.trim()) {
      const amenities = [...(formData.amenities || []), newAmenity.trim()];
      handleInputChange('amenities', amenities);
      setNewAmenity("");
    }
  };

  const removeAmenity = (index: number) => {
    const amenities = formData.amenities?.filter((_, i) => i !== index) || [];
    handleInputChange('amenities', amenities);
  };

  const addImage = () => {
    if (imageUrl.trim()) {
      const images = [...(formData.images || []), imageUrl.trim()];
      handleInputChange('images', images);
      setImageUrl("");
    }
  };

  const removeImage = (index: number) => {
    const images = formData.images?.filter((_, i) => i !== index) || [];
    handleInputChange('images', images);
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    try {
      const validatedData = spaceFormSchema.parse(formData);
      createSpaceMutation.mutate(validatedData);
    } catch (error) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly.",
        variant: "destructive",
      });
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.description;
      case 2:
        return formData.location && formData.address;
      case 3:
        return formData.capacity && parseFloat(formData.hourlyRate || "0") > 0;
      case 4:
        return true; // Optional step
      default:
        return false;
    }
  };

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

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2" data-testid="text-onboarding-title">
            List Your Space
          </h1>
          <p className="text-gray-600" data-testid="text-onboarding-subtitle">
            Turn your dining space into a source of income
          </p>
        </div>

        {/* Progress */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium" data-testid="progress-text">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm text-gray-600" data-testid="progress-percentage">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <Progress value={progress} className="w-full" data-testid="progress-bar" />
          </CardContent>
        </Card>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center" data-testid={`step-${currentStep}-title`}>
              {currentStep === 1 && <><Camera className="h-5 w-5 mr-2" />Space Details</>}
              {currentStep === 2 && <><MapPin className="h-5 w-5 mr-2" />Location</>}
              {currentStep === 3 && <><Users className="h-5 w-5 mr-2" />Capacity & Pricing</>}
              {currentStep === 4 && <><Plus className="h-5 w-5 mr-2" />Amenities & Photos</>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" data-testid="label-space-name">
                    Space Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g., Cozy Downtown Restaurant"
                    value={formData.name || ""}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    data-testid="input-space-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" data-testid="label-space-description">
                    Description *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your dining space, atmosphere, and what makes it special..."
                    className="h-32"
                    value={formData.description || ""}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    data-testid="input-space-description"
                  />
                  <p className="text-sm text-gray-600" data-testid="description-help">
                    Help guests understand what to expect from your space
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Location */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="location" data-testid="label-location">
                    City/Area *
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., Downtown San Francisco"
                    value={formData.location || ""}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    data-testid="input-location"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" data-testid="label-address">
                    Full Address *
                  </Label>
                  <Textarea
                    id="address"
                    placeholder="Enter the complete address of your space"
                    value={formData.address || ""}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    data-testid="input-address"
                  />
                  <p className="text-sm text-gray-600" data-testid="address-help">
                    This will be shared with guests after booking confirmation
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Capacity & Pricing */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="capacity" data-testid="label-capacity">
                      Maximum Capacity *
                    </Label>
                    <Input
                      id="capacity"
                      type="number"
                      min="1"
                      placeholder="e.g., 20"
                      value={formData.capacity || ""}
                      onChange={(e) => handleInputChange('capacity', parseInt(e.target.value) || 0)}
                      data-testid="input-capacity"
                    />
                    <p className="text-sm text-gray-600" data-testid="capacity-help">
                      Number of people your space can accommodate
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hourlyRate" data-testid="label-hourly-rate">
                      Hourly Rate (USD) *
                    </Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="hourlyRate"
                        type="number"
                        min="1"
                        step="0.01"
                        placeholder="25.00"
                        className="pl-10"
                        value={formData.hourlyRate || ""}
                        onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
                        data-testid="input-hourly-rate"
                      />
                    </div>
                    <p className="text-sm text-gray-600" data-testid="rate-help">
                      How much you want to charge per hour
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2" data-testid="pricing-info-title">
                    Pricing Information
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li data-testid="pricing-info-1">• We charge a 10% service fee per booking</li>
                    <li data-testid="pricing-info-2">• Payouts are processed weekly on Fridays</li>
                    <li data-testid="pricing-info-3">• You can adjust your rates anytime</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Step 4: Amenities & Photos */}
            {currentStep === 4 && (
              <div className="space-y-8">
                {/* Amenities */}
                <div className="space-y-4">
                  <Label data-testid="label-amenities">Amenities (Optional)</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add an amenity (e.g., WiFi, Parking)"
                      value={newAmenity}
                      onChange={(e) => setNewAmenity(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())}
                      data-testid="input-new-amenity"
                    />
                    <Button 
                      type="button" 
                      onClick={addAmenity} 
                      disabled={!newAmenity.trim()}
                      data-testid="button-add-amenity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {formData.amenities && formData.amenities.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.amenities.map((amenity, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="flex items-center gap-1"
                          data-testid={`amenity-${index}`}
                        >
                          {amenity}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-4 w-4 p-0 hover:bg-transparent"
                            onClick={() => removeAmenity(index)}
                            data-testid={`remove-amenity-${index}`}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />

                {/* Photos */}
                <div className="space-y-4">
                  <Label data-testid="label-photos">Photos (Optional)</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add photo URL"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
                      data-testid="input-image-url"
                    />
                    <Button 
                      type="button" 
                      onClick={addImage} 
                      disabled={!imageUrl.trim()}
                      data-testid="button-add-image"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600" data-testid="photos-help">
                    Add photos to showcase your space. Great photos help attract more bookings!
                  </p>
                  
                  {formData.images && formData.images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative group" data-testid={`image-preview-${index}`}>
                          <img
                            src={image}
                            alt={`Space photo ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                            data-testid={`remove-image-${index}`}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            data-testid="button-previous"
          >
            Previous
          </Button>

          {currentStep < totalSteps ? (
            <Button
              onClick={nextStep}
              disabled={!isStepValid(currentStep)}
              data-testid="button-next"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={createSpaceMutation.isPending || !isStepValid(currentStep)}
              data-testid="button-submit"
            >
              {createSpaceMutation.isPending ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Creating...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Submit for Review
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
