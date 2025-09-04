import Layout from "@/components/Layout";
import PlaceCard from "@/components/PlaceCard";
import { places } from "@/data/places";

const TouristSpots = () => {
  // Filter tourist spots (temples, museums, parks)
  const touristSpots = places.filter(place => 
    ["Temple", "Museum", "Park"].includes(place.category)
  );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Tourist Spots in Vizag</h1>
        <p className="text-gray-600 mb-8">
          Explore the cultural and historical attractions of Visakhapatnam
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {touristSpots.map((place) => (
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

export default TouristSpots;
