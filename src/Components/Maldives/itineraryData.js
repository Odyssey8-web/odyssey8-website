const itineraryData = {
  title: "Maldives Packages",
  tripTypes: {
    Maldives: {
      price: "₹49,999 per person",
      duration: "5 Days / 4 Nights",
      dailyItinerary: [
        {
          day: 1,
          title: "Arrival in Maldives – Transfer to Resort",
          activities: [
            "Arrive at Malé International Airport",
            "Meet & greet followed by speedboat/seaplane transfer to the resort",
            "Welcome drink & check-in at resort",
            "Spend the rest of the day at leisure, enjoying the beach or villa",
            "Dinner & overnight stay at the resort"
          ]
        },
        {
          day: 2,
          title: "Leisure Day – Water Activities (Optional)",
          activities: [
            "Breakfast at the resort",
            "Day at leisure or enjoy optional water sports: snorkeling, scuba diving, jet skiing",
            "Relax at the beach or by the infinity pool",
            "Dinner & overnight stay at the resort"
          ]
        },
        {
          day: 3,
          title: "Sunset Cruise & Spa",
          activities: [
            "Breakfast at the resort",
            "Morning free – optional spa session or yoga class",
            "Evening sunset cruise experience on a traditional dhoni boat",
            "Dinner under the stars at the beach (resort arranged)",
            "Overnight stay at the resort"
          ]
        },
        {
          day: 4,
          title: "Explore Local Island (Optional) or Full Leisure Day",
          activities: [
            "Breakfast at the resort",
            "Optional half-day local island tour to experience Maldivian culture",
            "Free time to enjoy the private beach or book a candlelight dinner",
            "Dinner & overnight stay at the resort"
          ]
        },
        {
          day: 5,
          title: "Departure from Maldives",
          activities: [
            "Post breakfast, check out from resort",
            "Transfer via speedboat/seaplane to Malé Airport",
            "Fly back home with tropical memories"
          ]
        }
      ],
      inclusions: [
        "4 nights accommodation in beachfront or overwater villa",
        "Daily breakfast & dinner (MAP plan)",
        "Round-trip airport transfers by speedboat/seaplane",
        "Sunset cruise activity included",
        "All applicable resort taxes & GST"
      ],
      exclusions: [
        "International airfare to/from Maldives",
        "Lunches, beverages, and water sports (unless specified)",
        "Spa treatments, excursions, and special dining",
        "Travel insurance and personal expenses",
        "Any item not mentioned in the inclusions"
      ],
      forceMajeure: [
        "Weather or sea conditions may affect speedboat/seaplane operations",
        "Operator reserves the right to reschedule activities for safety reasons"
      ],
      importantNotes: [
        "Passport must be valid for at least 6 months",
        "Tourism visa for Maldives is free on arrival",
        "Carry resort booking confirmation for immigration",
        "Unused services are non-refundable after arrival"
      ]
    }
  }
};

export default itineraryData;
