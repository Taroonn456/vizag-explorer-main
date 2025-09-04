import { useState } from "react";
import Layout from "@/components/Layout";
import PlaceCard from "@/components/PlaceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Search } from "lucide-react";
import { places, categories } from "@/data/places";
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'bootstrap/dist/css/bootstrap.min.css';


const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          place.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeTab === "all" || 
                          (activeTab === "beaches" && place.category === "Beach") ||
                          (activeTab === "hills" && place.category === "Hill") ||
                          (activeTab === "temples" && place.category === "Temple") ||
                          (activeTab === "museums" && place.category === "Museum") ||
                          (activeTab === "restaurants" && place.category === "Restaurant") ||
                          (activeTab === "parks" && place.category === "Park");
    
    return matchesSearch && matchesCategory;
  });
  
  const featuredPlaces = places.slice(0, 4);
  
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] bg-cover bg-center flex items-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover <br className="hidden md:block" />
            Visakhapatnam
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mb-8">
            Explore the jewel of Andhra Pradesh with its pristine beaches, scenic hills, and rich cultural heritage
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-vizag-primary hover:bg-vizag-secondary text-white px-8 py-6 text-lg">
              Explore Places
            </Button>
            <Button variant="outline" className="bg-white text-vizag-primary hover:bg-gray-100 border-white px-8 py-6 text-lg">
              <MapPin className="mr-2 h-5 w-5" /> Plan Your Trip
            </Button>
          </div>
        </div>
      </section>
      
      {/* Search Section */}
      <section className="bg-white py-8 shadow-md">
        <div className="container mx-auto px-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search places, restaurants, temples..."
              className="pl-10 py-6 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>
      
      {/* Featured Attractions */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Attractions</h2>
            <Button variant="link" className="text-vizag-primary">
              View All →
            </Button>
          </div>
          
          <p className="text-gray-600 max-w-3xl mb-8">
            Discover the best places to visit in Visakhapatnam, from beautiful beaches to historic sites
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                id={place.id}
                name={place.name}
                description={place.description}
                image={place.image}
                rating={place.rating}
                location={place.location}
                timings={place.timings}
                category={place.category}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* All Attractions */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Explore Vizag</h2>
          
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="mb-8">
              <TabsTrigger value="all">All</TabsTrigger>
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </TabsTrigger>
              ))}
            </TabsList>
            
            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlaces.map((place) => (
                  <PlaceCard
                    key={place.id}
                    id={place.id}
                    name={place.name}
                    description={place.description}
                    image={place.image}
                    rating={place.rating}
                    location={place.location}
                    timings={place.timings}
                    category={place.category}
                  />
                ))}
              </div>
            </TabsContent>
            
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPlaces.map((place) => (
                    <PlaceCard
                      key={place.id}
                      id={place.id}
                      name={place.name}
                      description={place.description}
                      image={place.image}
                      rating={place.rating}
                      location={place.location}
                      timings={place.timings}
                      category={place.category}
                    />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
