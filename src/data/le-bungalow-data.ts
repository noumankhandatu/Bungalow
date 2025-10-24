import { SimplifiedProperty } from "@/../utils/apis/properties";

export const leBungalowData: SimplifiedProperty = {
  id: "le-bungalow-st-barth",
  title: "Le Bungalow St Barth",
  slug: "le-bungalow-st-barth",
  imageUrl: "/images/properties/le-bungalow/hero.jpg",
  imageUrls: [
    "/images/properties/le-bungalow/hero.jpg",
    "/images/properties/le-bungalow/exterior.jpg",
    "/images/properties/le-bungalow/interior.jpg",
    "/images/properties/le-bungalow/bedroom.jpg",
    "/images/properties/le-bungalow/kitchen.jpg",
    "/images/properties/le-bungalow/deck.jpg",
  ],
  price: "Contact for pricing",
  bedrooms: 2,
  bathrooms: 1,
  maxGuests: 4,
  city: "Grand Cul de Sac",
  areaName: "Grand Cul de Sac",
  description:
    "Le Bungalow is located in a very quiet area away from the main road surrounded by nature, in Grand Cul de Sac, between Toiny's beach (famous surf spot) and the Lagoon of Cul de Sac, a natural reserve (the ideal spot for kitesurfing, snorkeling, and swim with the turtles). 10 min drive from St Jean and 15 min from Gustavia. Nearby restaurants & hôtels : Ti Corail, Yo Sushi, Le Sereno, Rosewood, Le Toiny, Le Barthélemy, Les Ondines, Le Christopher Hôtel & Spa.",
  description_fr:
    "Le Bungalow est situé dans une zone très calme, loin de la route principale, entouré de nature, à Grand Cul de Sac, entre la plage de Toiny (spot de surf célèbre) et le Lagon de Cul de Sac, une réserve naturelle (l'endroit idéal pour le kitesurf, la plongée avec tuba et nager avec les tortues). 10 min en voiture de St Jean et 15 min de Gustavia. Restaurants et hôtels à proximité : Ti Corail, Yo Sushi, Le Sereno, Rosewood, Le Toiny, Le Barthélemy, Les Ondines, Le Christopher Hôtel & Spa.",
  amenities: [
    { id: "1", name: "Air Conditioning", icon: "ph:snowflake" },
    { id: "2", name: "WiFi", icon: "ph:wifi-high" },
    { id: "3", name: "TV Screen", icon: "ph:tv" },
    { id: "4", name: "Washing Machine", icon: "ph:washing-machine" },
    { id: "5", name: "Kitchen", icon: "ph:cooking-pot" },
    { id: "6", name: "Covered Deck", icon: "ph:house" },
    { id: "7", name: "Parking (2 spaces)", icon: "ph:car" },
    { id: "8", name: "Towels & Bed Linens", icon: "ph:bed" },
  ],
};

export const leBungalowDetails = {
  ...leBungalowData,
  // Additional details for the property details page
  startingPrice: "Contact for pricing",
  categories: "Luxury Villa",
  propertyType: "Villa",
  featuresAmenities: [
    "Air Conditioning",
    "WiFi",
    "TV Screen",
    "Washing Machine",
    "Kitchen",
    "Covered Deck",
    "Parking (2 spaces)",
    "Towels & Bed Linens",
    "Car Rental Included",
    "Quiet Location",
    "Nature Surroundings",
  ],
  location: {
    address: "Grand Cul de Sac, 97133 Saint Barthelemy",
    state: "Saint-Barthélemy",
    country: "France",
    city: "Grand Cul de Sac",
    lat: 17.8969,
    lng: -62.8497,
    mapUrl: "https://maps.google.com/?q=Grand+Cul+de+Sac,+St+Barth",
  },
  importantInfo: {
    en: {
      accommodation:
        "2 bedrooms, 1 bathroom, kitchen, covered deck, 2 parking spaces, quietness and nature.",
      amenities:
        "Air condition, fan, wifi, tv screen, washing machine. Towels and bed linens provided.",
      capacity:
        "Can accommodate 4 people, 1 double bed (180), 2 twins (which can be set as a double bed, 180).",
      minimumStay:
        "Minimum 3 nights stay, minimum 10 nights stay between dec 20th and jan 5th.",
      touristTax: "Tourist tax 5% not included.",
      payment:
        "50% of deposit when booking, 100% to be paid 1 month before the arrival. Rate is for the entire bungalow (4 pers). A security deposit of 400€ will be hold on arrival but not debited (by credit card).",
      checkInOut:
        "Check in 4pm, check out 11am. Any earlier arrival or later check out : +50€ (if available).",
      cleaning:
        "Cleaning fee 70€ for 10 days or less. If more than 10 days stay, a cleaning time will be added every week for 50€ per week, with a change of bed linens and towels.",
      carRental: "Car rental included, delivered at the ferry dock or airport.",
      cancellation:
        "Cancellation policy : any cancellation within 30 days of the arrival will be fully charged, unless we can rebook your nights with another client. Cancellation more than 30 days of arrival : the deposit 50% is non refundable.",
    },
    fr: {
      accommodation:
        "2 chambres, 1 salle de bain, cuisine, terrasse couverte, 2 places de parking, calme et nature.",
      amenities:
        "Climatisation, ventilateur, wifi, écran tv, machine à laver. Serviettes et draps fournis.",
      capacity:
        "Peut accueillir 4 personnes, 1 lit double (180), 2 lits jumeaux (qui peuvent être transformés en lit double, 180).",
      minimumStay:
        "Séjour minimum 3 nuits, séjour minimum 10 nuits entre le 20 décembre et le 5 janvier.",
      touristTax: "Taxe de séjour 5% non incluse.",
      payment:
        "50% d'acompte lors de la réservation, 100% à payer 1 mois avant l'arrivée. Tarif pour tout le bungalow (4 pers). Une caution de 400€ sera retenue à l'arrivée mais non débitée (par carte de crédit).",
      checkInOut:
        "Arrivée 16h, départ 11h. Toute arrivée plus tôt ou départ plus tard : +50€ (si disponible).",
      cleaning:
        "Frais de ménage 70€ pour 10 jours ou moins. Si plus de 10 jours de séjour, un temps de ménage sera ajouté chaque semaine pour 50€ par semaine, avec changement de draps et serviettes.",
      carRental:
        "Location de voiture incluse, livrée au quai du ferry ou à l'aéroport.",
      cancellation:
        "Politique d'annulation : toute annulation dans les 30 jours de l'arrivée sera entièrement facturée, sauf si nous pouvons reprogrammer vos nuits avec un autre client. Annulation plus de 30 jours avant l'arrivée : l'acompte de 50% n'est pas remboursable.",
    },
  },
};

// Additional dummy properties for demonstration
export const dummyProperties = [
  {
    id: "villa-serenity",
    title: "Villa Serenity — Luxury Beachfront Villa",
    slug: "villa-serenity",
    imageUrl: "/images/properties/property1/property1.jpg",
    imageUrls: [
      "/images/properties/property1/property1.jpg",
      "/images/properties/property1/image-2.jpg",
      "/images/properties/property1/image-3.jpg",
      "/images/properties/property1/image-4.jpg",
    ],
    price: "Contact for pricing",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    city: "St Jean",
    areaName: "St Barth",
    description:
      "A stunning beachfront villa with panoramic ocean views, perfect for a luxury getaway in St Barth.",
    amenities: [
      { id: "1", name: "Ocean View", icon: "ph:eye" },
      { id: "2", name: "Private Pool", icon: "ph:swimming-pool" },
      { id: "3", name: "Beach Access", icon: "ph:waves" },
      { id: "4", name: "Air Conditioning", icon: "ph:wind" },
      { id: "5", name: "WiFi", icon: "ph:wifi-high" },
    ],
  },
  {
    id: "villa-paradise",
    title: "Villa Paradise — Hillside Retreat",
    slug: "villa-paradise",
    imageUrl: "/images/properties/property2/property2.jpg",
    imageUrls: [
      "/images/properties/property2/property2.jpg",
      "/images/properties/property2/image-2.jpg",
      "/images/properties/property2/image-3.jpg",
      "/images/properties/property2/image-4.jpg",
    ],
    price: "Contact for pricing",
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    city: "Gustavia",
    areaName: "St Barth",
    description:
      "An elegant hillside villa offering breathtaking views of Gustavia harbor and the surrounding hills.",
    amenities: [
      { id: "1", name: "Harbor View", icon: "ph:eye" },
      { id: "2", name: "Infinity Pool", icon: "ph:swimming-pool" },
      { id: "3", name: "Garden", icon: "ph:leaf" },
      { id: "4", name: "Air Conditioning", icon: "ph:wind" },
      { id: "5", name: "WiFi", icon: "ph:wifi-high" },
    ],
  },
];
