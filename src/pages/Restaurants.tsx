
import Layout from "@/components/Layout";
import PlaceCard from "@/components/PlaceCard";
import { places } from "@/data/places";

const Restaurants = () => {
  const restaurants = places.filter(place => place.category === "Restaurant");

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Restaurants in Vizag</h1>
        <p className="text-gray-600 mb-8">
          Discover the best dining experiences and local cuisines
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((place) => (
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

export default Restaurants;
