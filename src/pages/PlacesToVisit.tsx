
import Layout from "@/components/Layout";
import PlaceCard from "@/components/PlaceCard";
import { places } from "@/data/places";

const PlacesToVisit = () => {
  // Filter nature spots (beaches and hills)
  const naturalSpots = places.filter(place => 
    ["Beach", "Hill"].includes(place.category)
  );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Places to Visit in Vizag</h1>
        <p className="text-gray-600 mb-8">
          Experience the natural beauty of Visakhapatnam's beaches and hills
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {naturalSpots.map((place) => (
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
    </Layout>
  );
};

export default PlacesToVisit;
