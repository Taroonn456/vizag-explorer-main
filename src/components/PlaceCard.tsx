import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Star, Sun, Cloud, CloudRain } from "lucide-react";
interface Weather {
  temperature: number;  // Temperature in Celsius
  condition: string;    // Weather condition, e.g., "Sunny", "Cloudy", "Rainy"
}

interface PlaceCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  location: string;
  timings: string;
  category: string;
  
}

const PlaceCard = ({
  id,
  name,
  description,
  image,
  rating,
  location,
  timings,
  category,
}: PlaceCardProps) => {
  const renderWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return <Sun className="h-5 w-5 text-yellow-500" />;
      case "cloudy":
        return <Cloud className="h-5 w-5 text-gray-500" />;
      case "rainy":
        return <CloudRain className="h-5 w-5 text-blue-500" />;
      default:
        return <Sun className="h-5 w-5 text-yellow-500" />;
    }
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="aspect-video relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full text-xs font-medium text-vizag-dark">
          {category}
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg line-clamp-1">{name}</h3>
          <div className="flex items-center bg-yellow-100 px-2 py-1 rounded text-sm">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500 mr-1" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>
        
        <CardDescription className="line-clamp-2 mb-3 text-sm">
          {description}
        </CardDescription>
        
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-start">
            <MapPin className="h-4 w-4 mr-2 shrink-0 mt-0.5" />
            <span className="line-clamp-1">{location}</span>
          </div>
          <div className="flex items-start">
            <Clock className="h-4 w-4 mr-2 shrink-0 mt-0.5" />
            <span>{timings}</span>
          </div>
         
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex justify-end">
        <Button asChild>
          <Link to={`/place/${id}`} className="w-full sm:w-auto">View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PlaceCard;
