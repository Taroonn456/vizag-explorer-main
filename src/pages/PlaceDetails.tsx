
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Layout from "@/components/Layout";
import { places } from "@/data/places";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Star, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

const PlaceDetails = () => {
  const { id } = useParams<{ id: string }>();
  const place = places.find(p => p.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!place) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Place not found</h1>
          <p className="mb-8">The place you are looking for does not exist.</p>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === place.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? place.images.length - 1 : prevIndex - 1
    );
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center mb-6 text-sm">
          <Link to="/" className="text-vizag-primary hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/places" className="text-vizag-primary hover:underline">Places</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{place.name}</span>
        </div>
        
        {/* Back button */}
        <Button asChild variant="outline" className="mb-6">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to all places
          </Link>
        </Button>
        
        {/* Place header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-3">{place.name}</h1>
            <div className="flex items-center mb-2 text-sm">
              <MapPin className="h-4 w-4 mr-1 text-vizag-primary" />
              <span>{place.location}</span>
            </div>
            <div className="flex items-center text-sm">
              <Clock className="h-4 w-4 mr-1 text-vizag-primary" />
              <span>{place.timings}</span>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center bg-yellow-100 px-3 py-2 rounded">
            <Star className="h-5 w-5 fill-yellow-500 text-yellow-500 mr-1" />
            <span className="text-lg font-medium">{place.rating.toFixed(1)}</span>
            <span className="text-sm text-gray-500 ml-1">({place.reviewCount} reviews)</span>
          </div>
        </div>
        
        {/* Image gallery */}
        <div className="relative mb-10 rounded-lg overflow-hidden">
          <img 
            src={place.images[currentImageIndex]} 
            alt={place.name}
            className="w-full h-96 object-cover"
          />
          
          <button 
            onClick={prevImage}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md text-gray-800 hover:text-vizag-primary"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          
          <button 
            onClick={nextImage}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md text-gray-800 hover:text-vizag-primary"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {place.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
        
        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-10">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            {place.category === "Restaurant" && (
              <TabsTrigger value="menu">Menu</TabsTrigger>
            )}
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-2xl font-bold mb-4">About {place.name}</h2>
              <p className="text-gray-700 mb-6">{place.fullDescription}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Address</h3>
                  <p className="text-gray-700">{place.address}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3">Opening Hours</h3>
                  <p className="text-gray-700">{place.timings}</p>
                </div>
                
                {place.category === "Restaurant" && (
                  <>
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Cuisine</h3>
                      <p className="text-gray-700">{place.cuisine}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Price Range</h3>
                      <p className="text-gray-700">{place.priceRange}</p>
                    </div>
                  </>
                )}
                
                {place.amenities && (
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold mb-3">Amenities</h3>
                    <div className="flex flex-wrap gap-2">
                      {place.amenities.map((amenity) => (
                        <span 
                          key={amenity} 
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Reviews</h2>
              
              <div className="space-y-6">
                {place.reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">{review.user}</p>
                          <p className="text-sm text-gray-500">{review.date}</p>
                        </div>
                        <div className="flex items-center bg-yellow-100 px-2 py-1 rounded">
                          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500 mr-1" />
                          <span className="text-sm">{review.rating}</span>
                        </div>
                      </div>
                      <p className="mt-3 text-gray-700">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
          
          {place.category === "Restaurant" && (
            <TabsContent value="menu" className="mt-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">Menu</h2>
                <p className="text-gray-700">
                  Menu information is currently being updated. Please check back later or contact the restaurant directly for the latest menu.
                </p>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </Layout>
  );
};

export default PlaceDetails;
