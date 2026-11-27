import React from "react";
import Button from "../../components/ui/Button";
import useMedia from "../../hooks/useMedia";
import MainInformationCards from "./MainInformationCards";
import MoreInformationCards from "./MoreInformationCards";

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
  const media40rem = useMedia("(max-width: 40rem)");
  const media55rem = useMedia("(max-width: 55rem)");

  return (
    <main className={`p-3 ${media40rem && "pt-0"}`}>
      <div className={`${!media55rem && "containerFlex"}`}>
        <div >
          <span className="text-detail-md">Booking &middot; {content.status}</span>
          <h1 className="text-highlight-xl pt-1">
            Bienvenue, <span className="text-color-terracotta-500 fstyle-italic">{content.guestName}.</span>
          </h1>
        </div>
        <div className={`pt-2 ${media55rem ? "containerGrid" : "display-f justify-flex-end"} gap-2`}>
          <Button className="bg-color-neutral-100 border text-color-neutral-900 weight-600 bg-hover-color-neutral-200 cursor">
            Print receipt
          </Button>
          <Button className="bg-color-neutral-900 border-none text-color-neutral-400 weight-600 text-hover-color-neutral-100 cursor">
            Add to calendar
          </Button>
        </div>
      </div>
      <MainInformationCards/>
      <MoreInformationCards/>
    </main>
  );
};

export default YourStay;
