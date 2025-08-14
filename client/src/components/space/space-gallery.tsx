import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

interface SpaceGalleryProps {
  images: string[];
  spaceName: string;
}

export default function SpaceGallery({ images, spaceName }: SpaceGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Default images if none provided
  const defaultImages = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    "https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
  ];
  
  const displayImages = images.length > 0 ? images : defaultImages;
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  if (displayImages.length === 1) {
    return (
      <div className="relative">
        <img
          src={displayImages[0]}
          alt={spaceName}
          className="w-full h-64 md:h-96 object-cover rounded-2xl"
          data-testid="space-main-image"
        />
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              className="absolute top-4 right-4 bg-white/80 hover:bg-white"
              data-testid="button-expand-gallery"
            >
              <Expand className="h-4 w-4 mr-2" />
              View
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <img
              src={displayImages[0]}
              alt={spaceName}
              className="w-full h-auto max-h-[80vh] object-contain"
              data-testid="gallery-modal-image"
            />
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 h-64 md:h-96">
      {/* Main Image */}
      <div className="col-span-2 row-span-2 relative">
        <img
          src={displayImages[0]}
          alt={spaceName}
          className="w-full h-full object-cover rounded-l-2xl cursor-pointer"
          onClick={() => setCurrentImageIndex(0)}
          data-testid="gallery-main-image"
        />
      </div>
      
      {/* Side Images */}
      {displayImages.slice(1, 5).map((image, index) => {
        const isLast = index === 3 && displayImages.length > 5;
        return (
          <div key={index} className="relative">
            <img
              src={image}
              alt={`${spaceName} ${index + 2}`}
              className={`w-full h-full object-cover cursor-pointer ${
                index === 1 || index === 3 ? 'rounded-tr-2xl md:rounded-r-2xl' : ''
              } ${index === 2 || index === 3 ? 'rounded-br-2xl' : ''}`}
              onClick={() => setCurrentImageIndex(index + 1)}
              data-testid={`gallery-thumb-${index}`}
            />
            {isLast && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-br-2xl">
                <span className="text-white font-semibold" data-testid="gallery-more-count">
                  +{displayImages.length - 5} more
                </span>
              </div>
            )}
          </div>
        );
      })}
      
      {/* View All Button */}
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="secondary"
            size="sm"
            className="absolute top-4 right-4 bg-white/80 hover:bg-white z-10"
            data-testid="button-view-all-photos"
          >
            <Expand className="h-4 w-4 mr-2" />
            View all {displayImages.length} photos
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl">
          <div className="relative">
            <img
              src={displayImages[currentImageIndex]}
              alt={`${spaceName} ${currentImageIndex + 1}`}
              className="w-full h-auto max-h-[80vh] object-contain"
              data-testid="gallery-modal-current-image"
            />
            
            {displayImages.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                  onClick={prevImage}
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                  onClick={nextImage}
                  data-testid="button-next-image"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full">
                  <span className="text-sm font-medium" data-testid="gallery-counter">
                    {currentImageIndex + 1} / {displayImages.length}
                  </span>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
