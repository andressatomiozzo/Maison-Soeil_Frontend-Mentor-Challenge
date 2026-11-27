import React from "react";
import KeyIcon from "../../assets/images/icon-key.svg?react";
import useMedia from "../../hooks/useMedia";

type props = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: string;
  number: string;
  title: string;
  subtitle: string;
  color: string;
} & React.PropsWithChildren;

const MoreInformationCard = ({ icon: Icon, description, number, title, subtitle, color, children }: props) => {
  const media70rem = useMedia("(max-width: 70rem)");

  return (
    <div className={`w-100 bg-color-neutral-0 br-lg border p-3 pt-4 pb-4 column gap-1 ${!media70rem && "min-h-250px "}`}>
      <div className="containerFlex gap-1">
        <Icon className={`w-40px h-40px p-1 br-xs bg-${color}`} />
        <h3 className={`t-transform-uppercase weight-600 lspacing-14 text-${color} fs-14 display-b mr-auto`}>
          {description}
        </h3>
        <span className={`text-highlight-sm text-${color} `}>{number}</span>
      </div>
      <span className="text-highlight-md text-color-neutral-900 mt-2">{title}</span>
      <span className="fs-12 text-color-neutral-600 lspacing-3 mb-1">{subtitle}</span>
      {children}
    </div>
  );
};

export default MoreInformationCard;
