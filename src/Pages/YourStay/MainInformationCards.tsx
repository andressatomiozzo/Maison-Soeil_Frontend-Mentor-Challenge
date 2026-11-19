import BarCode from "../../assets/images/icon-barcode.svg?react";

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

  return (
    <section>
      <div>
        <h2>Welcome card</h2>
        <h3>
          A note from your host, <span>{content.host.name}.</span>
        </h3>
        <p>{content.host.note}</p>
        <h3>Room</h3>
        <span>{content.host.room}</span>
      </div>

      <div>
        <div>
          <h2>Receipt</h2>
          <div>
            <span>Nº {content.receipt.number[0]}</span>
            <span>{content.receipt.number[1]}</span>
          </div>
          <span>Your stay</span>
        </div>
        <div>
          <div>
            <h3>Check in</h3>
            <span>{checkIn?.dayMonth}</span>
            <span>{checkIn?.dayWeekHour}</span>
          </div>
          <div>
            <h3>Check out</h3>
            <span>{checkOut?.dayMonth}</span>
            <span>{checkOut?.dayWeekHour}</span>
          </div>
        </div>
        <ul>
          <li>
            <span>
              Room &middot; {content.host.room} &times; {content.receipt.nights} nights
            </span>
            <span>{roomPrice}</span>
          </li>
          <li>
            <span>Breakfast &times; {content.receipt.guests} guests</span>
            <span>{breakfastPrice}</span>
          </li>
          <li>
            <span>Tourist tax</span>
            <span>{touristTax}</span>
          </li>
        </ul>
        <div>
          <h2>Total paid</h2>
          <span>{totalPaid}</span>
          <span>
            {content.receipt.paymentStatus} &middot; {content.receipt.paymentType[0]} &middot;
            {" " + content.receipt.paymentType[1]}
          </span>
          <BarCode aria-label="barcode" />
        </div>
      </div>
    </section>
  );
};

export default MainInformationCards;
