import BarCode from "../../assets/images/icon-barcode.svg?react";
import useMedia from "../../hooks/useMedia";

import styles from "./MainInformationCards.module.scss";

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
    checkIn: new Date("2026-04-25T15:00:00"),
    checkOut: new Date("2026-04-26T11:00:00"),
    nights: 4,
    roomPrice: 155,
    guests: 2,
    breakfastPriceTotal: 96,
    touristTaxTotal: 14.4,
    totalPaid: 730.4,
    paymentStatus: "Paid",
    paymentType: ["Wise", "GBP"],
  },
};

// ============================ FORMATAR A DATA =================================

const dayMonthFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
});

const weekHourFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function dateFormater(date: Date | string | number) {
  const data = date instanceof Date ? date : new Date(date);

  // Valida se a data passada é válida
  if (isNaN(data.getTime())) {
    return null;
  }

  return {
    dayMonth: dayMonthFormatter.format(data), // ex: "25 Apr"
    dayWeekHour: weekHourFormatter.format(data).toLowerCase(), // ex: "saturday 15:00"
  };
}

// ============================ FORMATAR A MOEDA =================================

const currencyFormatter = new Intl.NumberFormat("nl-NL", {
  style: "currency",
  currency: "EUR",
});

function formatCurrency(valor: number): string {
  return currencyFormatter.format(valor);
}

// ============================ React =================================
const MainInformationCards = () => {
  const checkIn = dateFormater(content.receipt.checkIn);
  const checkOut = dateFormater(content.receipt.checkOut);
  const roomPrice = formatCurrency(content.receipt.roomPrice * content.receipt.nights);
  const breakfastPrice = formatCurrency(content.receipt.breakfastPriceTotal);
  const touristTax = formatCurrency(content.receipt.touristTaxTotal);
  const totalPaid = formatCurrency(content.receipt.totalPaid);

  const media1100px = useMedia("(min-width: 1100px)")

  return (
    <section className={`${styles.wrapper}`}>
      {/* Welcome card */}
      <div className={styles.mainCard1}>
        <h2 className="text-detail-sm-sun weight-400 border-t-dashed-sun-color pt-2">Welcome card</h2>
        <h3 className="text-highlight-xs text-color-sun-300 fstyle-italic column pt-4">
          A note from your host, <span className="text-highlight-xl text-color-sun-50">{content.host.name}.</span>
        </h3>
        <p className="fs-14 flex-1 pt-1">{content.host.note}</p>
        <h3 className="text-detail-sm-sun weight-400">Room</h3>
        <span className="text-highlight-xs">{content.host.room}</span>
      </div>

      {/* Receipt card */}
      <div className={styles.mainCard2}>
        <div className="containerFlex mb-1">
          <h2 className="column weight-400">
            <span className="text-detail-sm column">Receipt </span>
            <span className="text-highlight-xs text-color-neutral-900 pt-1">Your stay</span>
          </h2>
          <div className="text-detail-sm column align-flex-end">
            <span>Nº {content.receipt.number[0]}</span>
            <span>{content.receipt.number[1]}</span>
          </div>
        </div>
        <div className="containerFlex pt-2 pb-2 border-b-dotted border-t-dotted">
          <div className="column align-center gap-1 m-auto">
            <h3 className="text-detail-sm weight-400">Check in</h3>
            <span className="text-highlight-lg text-color-neutral-900">{checkIn?.dayMonth}</span>
            <span className="fs-12 t-transform-capitalize">{checkIn?.dayWeekHour}</span>
          </div>
          <div className="column align-center gap-1 m-auto">
            <h3 className="text-detail-sm weight-400">Check out</h3>
            <span className="text-highlight-lg text-color-neutral-900">{checkOut?.dayMonth}</span>
            <span className="fs-12 t-transform-capitalize">{checkOut?.dayWeekHour}</span>
          </div>
        </div>
        <ul className="pt-2 pb-2 column gap-1 border-b-solid-dark flex-1">
          <li className="containerFlex text-color-neutral-800 fs-14">
            <span>
              Room &middot; {content.host.room} &times; {content.receipt.nights} nights
            </span>
            <span>{roomPrice}</span>
          </li>
          <li className="containerFlex text-color-neutral-800 fs-14">
            <span>Breakfast &times; {content.receipt.guests} guests</span>
            <span>{breakfastPrice}</span>
          </li>
          <li className="containerFlex fs-14">
            <span>Tourist tax</span>
            <span>{touristTax}</span>
          </li>
        </ul>
        <div className="pt-2 display-g gtc-2 justify-space-between gap-3">
          <h3 className="text-detail-md weight-400">Total paid</h3>
          <span className="text-highlight-md talign-right text-color-neutral-900">{totalPaid}</span>
          <span className="text-detail-sm">
            {content.receipt.paymentStatus} &middot; {content.receipt.paymentType[0]} &middot;
            {" " + content.receipt.paymentType[1]}
          </span>
          <BarCode aria-label="barcode" className="ml-auto" />
        </div>
      </div>
      {media1100px && <span className={`text-detail-sm ${styles.hoverText}`}>Hover to fan</span>}
    </section>
  );
};

export default MainInformationCards;
