import React from "react";

import styles from "./ClimateCard.module.css";

const pageContent = {
  city: "Cassis",
  temperature: "27",
  code: "Sunny",
  description: "light breeze",
};

const ClimateCard = () => {
  return (
    <div className={`column gap-1 p-2 mb-2 br-lg bg-color-sun-200 ${styles.climateCard}`}>
      <span className="text-detail-sm text-color-neutral-700">Today in {pageContent.city}</span>
      <span className="text-highlight fs-title-32">{pageContent.temperature}º</span>
      <span className="fs-12 text-color-neutral-700">
        {pageContent.code} &middot; {pageContent.description}
      </span>
    </div>
  );
};

export default ClimateCard;
