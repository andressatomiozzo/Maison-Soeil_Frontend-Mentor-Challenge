import React from "react";

const content = {
  status: "confirmed",
  guestName: "Lucia",
  host: {
    name: "Margaux",
    note: "We're so glad you're coming. The shutters will be open, the lemonade cold, and the cat - Poicre - pretending not to notice you.",
    room: "La Garrigue",
  },
  receipt: {
    number: ["MS-2026", "0421-AH"],
    checkIn: "2026-04-25",
    checkOut: "2026-04-29",
    roomPrice: 620,
    breakfastPrice: 96,
    touristTax: 14.4,
    totalPaid: 730.4,
  },
  moreInfo: {
    arrival: {
      description:
        "Ring the brass bell by the blue door. If we're at the market, the key is in the terracotta pot by the olive tree.",
    },
    wifi: {
      network: "Le soleil &middot; · Guest",
      passdowd: "soleil-2026",
    },
    breakfast: {
      time: "8 - 10:30",
      place: "On the terrace",
      description:
        "Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before.",
    },
  },
};

const YourStay = () => {
  return (
    <main className="p-3 pt-0">
      <div>
        <span>Booking &middot; </span>
      </div>
    </main>
  );
};

export default YourStay;
