const itineraryData = {
  title: "Singapore Packages",
  tripTypes: {
    Singapore: {
      price: "₹39,999 per person",
      duration: "4 Days / 3 Nights",
      dailyItinerary: [
        {
          day: 1,
          title: "Arrival & Marina Bay Exploration",
          activities: [
            "Arrive at Changi Airport and transfer to hotel",
            "Relax and freshen up",
            "Evening visit to Marina Bay Sands SkyPark & Gardens by the Bay",
            "Watch the Garden Rhapsody light show",
            "Dinner and overnight stay at hotel"
          ]
        },
        {
          day: 2,
          title: "Sentosa Island Adventure",
          activities: [
            "Breakfast at hotel",
            "Full day at Sentosa Island: Universal Studios Singapore, S.E.A. Aquarium, Adventure Cove Waterpark (choose any)",
            "Relax on Siloso Beach",
            "Return to hotel for dinner and overnight stay"
          ]
        },
        {
          day: 3,
          title: "City Highlights & Shopping",
          activities: [
            "Breakfast at hotel",
            "Visit Chinatown, Little India, and Merlion Park",
            "Shopping at Orchard Road",
            "Evening river cruise at Clarke Quay",
            "Dinner and overnight stay"
          ]
        },
        {
          day: 4,
          title: "Departure",
          activities: [
            "Breakfast and check-out",
            "Transfer to Changi Airport for departure"
          ]
        }
      ],
      inclusions: [
        "3 nights accommodation in 3-4 star hotel",
        "Daily breakfast",
        "Private transfers between airport and hotel",
        "Sentosa Island day pass",
        "Entrance tickets as per itinerary",
        "English speaking guide for sightseeing"
      ],
      exclusions: [
        "International airfare",
        "Meals other than breakfast",
        "Personal expenses and optional activities",
        "Travel insurance and tips"
      ],
      forceMajeure: [
        "Tours may be rescheduled or canceled due to government regulations or unforeseen events",
        "Alternative arrangements or refunds will be provided"
      ],
      importantNotes: [
        "Carry valid passport with minimum 6 months validity",
        "Singapore requires a visa for certain nationalities – check before travel",
        "Unused services are non-refundable",
        "Local SIM card recommended for connectivity"
      ]
    }
  }
};

export default itineraryData;
