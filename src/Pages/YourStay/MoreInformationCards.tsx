import React from "react";

import KeyIcon from "../../assets/images/icon-key.svg?react";
import WifiIcon from "../../assets/images/icon-wifi.svg?react";
import BreakfastIcon from "../../assets/images/icon-breakfast.svg?react";
import MoreInformationCard from "./MoreInformationCard";
import useMedia from "../../hooks/useMedia";

// ============================ FORMATAR A DATA =================================

const weekFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
});

const dayMonthFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
});

function dateFormater(date: Date | string | number) {
  const data = date instanceof Date ? date : new Date(date);

  // Valida se a data passada é válida
  if (isNaN(data.getTime())) {
    return null;
  }

  return {
    week: weekFormatter.format(data), // ex: "Sat"
    dayMonth: dayMonthFormatter.format(data), // ex: "25 Apr"
  };
}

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
      network: "Le soleil · Guest",
      password: "soleil-2026",
    },
    breakfast: {
      time: "8 - 10:30",
      place: "On the terrace",
      description:
        "Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before.",
    },
  },
};

const MoreInformationCards = () => {
  const date = dateFormater(content.receipt.checkIn);
  const password = "soleil-2026";
  const [copied, setCopied] = React.useState(false);

  const media70rem = useMedia("(max-width: 70rem)");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Falha ao copiar:", error);
    }
  }

  return (
    <section className={`mt-3 gap-2 ${media70rem ? "column" : "containerFlex"}`}>
      <span className="bg-color-terracotta-600 text-color-terracotta-600 bg-color-blue-500 text-color-blue-500 bg-color-rose-500 text-color-rose-500 display-n"></span>
      <h2 className="display-n">More information</h2>
      <MoreInformationCard
        icon={KeyIcon}
        description="Arrival"
        number="01"
        title="Check-in from 15:00"
        subtitle={`${date?.week}, ${date?.dayMonth}`}
        color="color-terracotta-600"
      >
        <p>{content.moreInfo.arrival.description}</p>
      </MoreInformationCard>

      <MoreInformationCard
        icon={WifiIcon}
        description="Wifi"
        number="02"
        title={content.moreInfo.wifi.network}
        subtitle="Password below"
        color="color-blue-500"
      >
        <ul className="column gap-1">
          <li className="containerFlex bg-color-neutral-200 br-xs p-1">
            <span className="t-transform-uppercase text-color-neutral-600 fs-12 lspacing-16">Network</span>
            <span className="text-color-neutral-800 fs-13">{content.moreInfo.wifi.network}</span>
          </li>
          <li className="containerFlex bg-color-neutral-200 br-xs p-1 gap-1">
            <span className="t-transform-uppercase text-color-neutral-600 fs-12 lspacing-16">Password</span>
            <span className="text-color-neutral-800 fs-13 ml-auto">{content.moreInfo.wifi.password}</span>
            <button
              className="t-transform-uppercase text-color-neutral-600 fs-10 lspacing-10 ff-font-parag border bg-color-neutral-200 p-05 br-lg cursor bg-hover-color-neutral-400"
              onClick={handleCopy}
            >
              {copied? "Copied" : "Copy"}
            </button>
          </li>
        </ul>
      </MoreInformationCard>

      <MoreInformationCard
        icon={BreakfastIcon}
        description="Breakfast"
        number="03"
        title={`Served at ${content.moreInfo.breakfast.time}`}
        subtitle={content.moreInfo.breakfast.place}
        color="color-rose-500"
      >
        <p>{content.moreInfo.breakfast.description}</p>
      </MoreInformationCard>
    </section>
  );
};

export default MoreInformationCards;
