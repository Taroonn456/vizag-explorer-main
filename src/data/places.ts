export interface Place {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  location: string;
  timings: string;
  category: 'Beach' | 'Hill' | 'Temple' | 'Park' | 'Museum' | 'Restaurant';
  address: string;
  reviews: {
    id: string;
    user: string;
    rating: number;
    comment: string;
    date: string;
  }[];
  amenities?: string[];
  cuisine?: string;
  priceRange?: string;
}

export const places: Place[] = [
  {
    id: "1",
    name: "RK Beach",
    description: "Popular beach with golden sands and beautiful sunrises",
    fullDescription: "Ramakrishna Beach, commonly known as RK Beach, is one of the most popular beaches in Visakhapatnam. It offers a panoramic view of the Bay of Bengal and is known for its golden sands and beautiful sunrises. The beach is well-maintained and features a number of attractions including the Kali Temple, the Submarine Museum, and various statues and monuments. It's a great place for morning walks, evening strolls, and enjoying the sea breeze.",
    image: "https://saichintala.com/wp-content/uploads/2024/01/dji_fly_20240105_153110_708_1704514124071_photo.jpg?w=1024",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      "https://www.seawatersports.com/images/places/r-k-beach.png",
      "https://indiamap.com/images/unparalleled-beauty-of-indian-sunsets-and-sunrises01.webp"
    ],
    rating: 4.5,
    reviewCount: 120,
    location: "Beach Road, Visakhapatnam",
    timings: "Open 24 hours",
    category: "Beach",
    address: "Beach Road, Visakhapatnam, Andhra Pradesh 530002",
    reviews: [
      {
        id: "r1",
        user: "Raj Kumar",
        rating: 5,
        comment: "Beautiful beach with clean sands and amazing sunrise views. Must visit early morning for the best experience.",
        date: "2023-12-15"
      },
      {
        id: "r2",
        user: "Priya Singh",
        rating: 4,
        comment: "Great place for evening walks. The beach is generally clean, though it can get crowded on weekends.",
        date: "2024-01-20"
      }
    ]
  },
  {
    id: "2",
    name: "Kailasagiri",
    description: "Hilltop park with panoramic views of the city and sea",
    fullDescription: "Kailasagiri is a beautiful hilltop park situated on a 360-foot-high hill in Visakhapatnam. It offers breathtaking panoramic views of the city, the coastline, and the Bay of Bengal. The main attraction is the massive statues of Lord Shiva and Goddess Parvati. The park also features a ropeway, toy train, gardens, viewing points, and several recreational facilities. It's an ideal spot for family outings and for enjoying spectacular sunsets.",
    image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/13/c4/1d/62.jpg",
    images: [
      "https://vizagtourism.org.in/images/places-to-visit/header/kailasagiri-park-vizag-tourism-entry-fee-timings-holidays-reviews-header.jpg",
      "https://s7ap1.scene7.com/is/image/incredibleindia/kailasagiri-visakhapatnam-andhra-pradesh-1-attr-hero?qlt=82&ts=1726744356686",
      "https://nevertiredoftravelling.wordpress.com/wp-content/uploads/2015/05/kailashigiri16.jpg"
    ],
    rating: 4.7,
    reviewCount: 200,
    location: "Kailasagiri Road, Visakhapatnam",
    timings: "9:00 AM - 8:00 PM",
    category: "Hill",
    address: "Kailasagiri, Visakhapatnam, Andhra Pradesh 530003",
    reviews: [
      {
        id: "r3",
        user: "Arun Patel",
        rating: 5,
        comment: "Amazing views from the top! The ropeway ride is an experience in itself. Beautiful landscaping and well-maintained.",
        date: "2024-02-05"
      },
      {
        id: "r4",
        user: "Meera Reddy",
        rating: 4,
        comment: "Perfect place to watch the sunset. The toy train is fun for kids. Gets a bit crowded on holidays.",
        date: "2024-01-10"
      }
    ]
  },
  {
    id: "3",
    name: "INS Kursura Submarine Museum",
    description: "India's first submarine museum, showcasing naval history",
    fullDescription: "The INS Kursura Submarine Museum is India's first submarine museum and a major tourist attraction in Visakhapatnam. The submarine was decommissioned and converted into a museum in 2001. Visitors can explore the interior of the submarine and learn about its operations, living conditions, and historical significance. It offers a fascinating glimpse into the life of naval personnel and the technical aspects of submarine warfare. The museum is located on the RK Beach road and is popular among both history enthusiasts and curious tourists.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUu7tTPIqRZRANEP_EB1kIZPnuWij6WvR6sQ&s",
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AB5caB-6A5Z_atq2WucRN9C0rDgs33Bm2uKDk8qbfnQfWFRzd7k5ZDzwvN7eZ7aUjyzFRZWN1QWqVtLT9yZFREAJUKKCa_gIcw4XxGWGxMPsRlU3cPGtNcyyG5afFviAw-xzxYkgj6vI=s1360-w1360-h1020",
      "https://images.unsplash.com/photo-1598968693854-7c511d710e2d",
      "https://images.unsplash.com/photo-1560260240-c6ef90a163a4"
    ],
    rating: 4.6,
    reviewCount: 150,
    location: "Beach Road, Visakhapatnam",
    timings: "10:00 AM - 8:00 PM (Closed on Mondays)",
    category: "Museum",
    address: "Beach Road, Visakhapatnam, Andhra Pradesh 530002",
    reviews: [
      {
        id: "r5",
        user: "Sameer Khan",
        rating: 5,
        comment: "Fascinating experience! It's amazing to see how submariners lived and worked in such confined spaces. Very educational for both adults and children.",
        date: "2023-11-20"
      },
      {
        id: "r6",
        user: "Lakshmi Prasad",
        rating: 4,
        comment: "Unique museum that gives a real insight into submarine operations. The guided tour is informative, though it can feel a bit cramped inside.",
        date: "2024-03-05"
      }
    ]
  },
  {
    id: "4",
    name: "Simhachalam Temple",
    description: "Ancient Hindu temple dedicated to Lord Narasimha",
    fullDescription: "Simhachalam Temple is an ancient Hindu temple located on a hill about 16 km from the city center of Visakhapatnam. The temple is dedicated to Lord Narasimha, an incarnation of Lord Vishnu. The architecture of the temple is a blend of Oriya, Dravidian and Chalukyan styles. The main deity is covered with sandalwood paste throughout the year and is revealed only once during the Chandana Yatra festival. The temple complex offers beautiful views of the surrounding hills and valleys and is an important pilgrimage site.",
    image: "https://tripxl.com/blog/wp-content/uploads/2024/08/Varaha-Lakshmi-Narasimha.jpg",
    images: [
      "https://assets.thehansindia.com/h-upload/2021/05/09/1075349-simhachalam-temple.webp",
      "https://images.unsplash.com/photo-1519818187420-8e49de7adeef",
      "https://images.unsplash.com/photo-1524492514790-8c0b57c0b2f2"
    ],
    rating: 4.8,
    reviewCount: 180,
    location: "Simhachalam, Visakhapatnam",
    timings: "6:00 AM - 8:30 PM",
    category: "Temple",
    address: "Simhachalam, Visakhapatnam, Andhra Pradesh 530028",
    reviews: [
      {
        id: "r7",
        user: "Ramesh Rao",
        rating: 5,
        comment: "Peaceful and spiritually uplifting place. The architecture is magnificent and the hill location adds to the divine atmosphere.",
        date: "2023-12-10"
      },
      {
        id: "r8",
        user: "Anjali Sharma",
        rating: 5,
        comment: "One of the most sacred temples in Andhra. The climb up the steps is worth it. Try to avoid peak hours to have a better darshan experience.",
        date: "2024-02-15"
      }
    ]
  },
  {
    id: "5",
    name: "Araku Valley",
    description: "Scenic hill station known for coffee plantations and tribal culture",
    fullDescription: "Araku Valley is a picturesque hill station located about 115 km from Visakhapatnam. Famous for its breathtaking landscapes, waterfalls, and coffee plantations, Araku Valley is also home to various tribal communities. The journey to Araku through the Eastern Ghats, especially by train, is an experience in itself with numerous tunnels and beautiful vistas. Visitors can explore the Tribal Museum, Padmapuram Gardens, Coffee Museum, and Chaparai Waterfalls. The valley is also known for its organic coffee, honey, and spices that make for great souvenirs.",
    image: "https://india-itinerary.com/wp-content/uploads/2020/12/feature.jpg",
    images: [
      "https://blogs.tripzygo.in/wp-content/uploads/2025/03/things-to-do-in-araku-valley-1024x683.jpg",
      "https://vizagtourism.org.in/images/places-to-visit/header/araku-valley-vizag-tourism-entry-fee-timings-holidays-reviews-header.jpg",
      "https://images.unsplash.com/photo-1431794062232-2a99a5431c6c"
    ],
    rating: 4.9,
    reviewCount: 220,
    location: "Araku Valley, Visakhapatnam District",
    timings: "Best visited during daytime",
    category: "Hill",
    address: "Araku Valley, Visakhapatnam District, Andhra Pradesh 531151",
    reviews: [
      {
        id: "r9",
        user: "Vikram Malhotra",
        rating: 5,
        comment: "A paradise for nature lovers! The train journey is spectacular, and the valley itself is refreshingly green and peaceful. Don't miss the coffee plantations.",
        date: "2024-01-05"
      },
      {
        id: "r10",
        user: "Shalini Gupta",
        rating: 5,
        comment: "Beautiful place away from the city hustle. The tribal museum is very informative, and the local cuisine is a must-try. Great for a weekend getaway.",
        date: "2023-11-12"
      }
    ]
  },
  {
    id: "6",
    name: "Novotel",
    description: "Popular restaurant known for authentic Andhra cuisine",
    fullDescription: "Bay of Spices is a renowned restaurant in Visakhapatnam that specializes in authentic Andhra cuisine. Known for its spicy and flavorful dishes, the restaurant offers a wide range of vegetarian and non-vegetarian options. Some of the must-try dishes include Andhra-style biryani, gongura mutton, royyala vepudu (prawn fry), and traditional thalis. The restaurant has a warm and inviting ambiance with traditional decor elements. It's a favorite among locals and tourists alike for experiencing the true flavors of Andhra Pradesh.",
    image: "https://www.ahstatic.com/photos/7535_ho_00_p_1024x768.jpg",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
    ],
    rating: 4.6,
    reviewCount: 320,
    location: "Waltair Uplands, Visakhapatnam",
    timings: "11:30 AM - 11:00 PM",
    category: "Restaurant",
    address: "Plot No. 32, Waltair Uplands, Visakhapatnam, Andhra Pradesh 530003",
    reviews: [
      {
        id: "r11",
        user: "Karthik Rajan",
        rating: 5,
        comment: "Amazing Andhra food! The spice levels are perfect and the seafood dishes are incredibly fresh. Their biryani is one of the best in the city.",
        date: "2024-03-01"
      },
      {
        id: "r12",
        user: "Neha Tiwari",
        rating: 4,
        comment: "Great place for traditional Andhra cuisine. The ambiance is nice, service is prompt, and the food is delicious. Be prepared for the spice though!",
        date: "2024-02-18"
      }
    ],
    cuisine: "Andhra, South Indian",
    priceRange: "₹₹ - ₹₹₹"
  },
  {
    id: "7",
    name: "Rushikonda Beach",
    description: "Clean, golden beach known for water sports and scenic beauty",
    fullDescription: "Rushikonda Beach is one of the cleanest and most beautiful beaches in Visakhapatnam. Located about 8 km from the city center, it's known for its golden sands, clear waters, and various water sports activities. Visitors can enjoy jet skiing, surfing, swimming (in designated areas), and beach volleyball. The beach is surrounded by green hills on one side and the vast Bay of Bengal on the other, offering spectacular views. There are several food stalls and small restaurants nearby serving fresh seafood and local snacks. Rushikonda Beach is less crowded than RK Beach and is perfect for those seeking a more peaceful beach experience.",
    image: "https://www.seawatersports.com/images/places/rishikonda-beach.jpg",
    images: [
      "https://images.unsplash.com/photo-1520942702018-0862200e6873",
      "https://images.unsplash.com/photo-1505118380757-91f5f5632de0",
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda"
    ],
    rating: 4.7,
    reviewCount: 190,
    location: "Rushikonda, Visakhapatnam",
    timings: "Open 24 hours (Water sports: 8:00 AM - 6:00 PM)",
    category: "Beach",
    address: "Rushikonda, Visakhapatnam, Andhra Pradesh 530045",
    reviews: [
      {
        id: "r13",
        user: "Sahil Verma",
        rating: 5,
        comment: "Beautiful clean beach! Less crowded than city beaches and the water sports are really fun. The view during sunset is absolutely stunning.",
        date: "2024-01-25"
      },
      {
        id: "r14",
        user: "Ananya Das",
        rating: 4,
        comment: "Lovely beach with golden sand. Good for swimming in designated areas. The surrounding hills make it more scenic than other beaches in Vizag.",
        date: "2023-12-30"
      }
    ],
    amenities: ["Water Sports", "Changing Rooms", "Food Stalls", "Parking"]
  },
  {
    id: "8",
    name: "Arabian Nights Family Restaurant",
    description: "Seafood restaurant with panoramic views of the bay",
    fullDescription: "Arabian Nights  is a popular dining spot in Visakhapatnam known for its exceptional seafood and stunning panoramic views of the Bay of Bengal. Located near the beach, this restaurant offers a relaxed dining experience with both indoor and outdoor seating options. Their menu features a variety of freshly caught seafood prepared in local Andhra style as well as continental preparations. Some of their signature dishes include prawn curry, fish tikka, crab masala, and seafood platters. Apart from seafood, they also serve Indian, Chinese, and Continental cuisines. The restaurant's ambiance, especially at sunset, makes it a favorite for special occasions and romantic dinners.",
    image: "https://lh3.googleusercontent.com/p/AF1QipPhuKipRF0s4ZQK2-Gvc_aQq_sxsAMoqRsLLupr=w243-h304-n-k-no-nu",
    images: [
      "https://images.unsplash.com/photo-1599458252573-56635b32260f",
      "https://images.unsplash.com/photo-1579027989536-b7b1f875659b",
      "https://images.unsplash.com/photo-1574966739987-65e38cf66d42"
    ],
    rating: 4.5,
    reviewCount: 280,
    location: "Beach Road, Visakhapatnam",
    timings: "12:00 PM - 11:00 PM",
    category: "Restaurant",
    address: "Beach Road, Near RK Beach, Visakhapatnam, Andhra Pradesh 530002",
    reviews: [
      {
        id: "r15",
        user: "Rahul Menon",
        rating: 5,
        comment: "Amazing seafood with an even better view! We tried their seafood platter and it was exceptionally fresh and delicious. Perfect for a dinner with a view.",
        date: "2024-02-10"
      },
      {
        id: "r16",
        user: "Divya Krishnan",
        rating: 4,
        comment: "Great location with a beautiful view of the bay. The seafood is fresh and well-prepared. Service was a bit slow during peak hours, but the food made up for it.",
        date: "2024-01-15"
      }
    ],
    cuisine: "Seafood, Andhra, Multi-cuisine",
    priceRange: "₹₹₹"
  }
];

export const categories = [
  { id: "beaches", name: "Beaches", count: places.filter(p => p.category === "Beach").length },
  { id: "hills", name: "Hills & Valleys", count: places.filter(p => p.category === "Hill").length },
  { id: "temples", name: "Temples", count: places.filter(p => p.category === "Temple").length },
  { id: "museums", name: "Museums", count: places.filter(p => p.category === "Museum").length },
  { id: "restaurants", name: "Restaurants", count: places.filter(p => p.category === "Restaurant").length },
  { id: "parks", name: "Parks", count: places.filter(p => p.category === "Park").length },
];
