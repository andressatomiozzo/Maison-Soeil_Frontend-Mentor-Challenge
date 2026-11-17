import React from "react";
import Logo from "./Logo";
import PagesListItem from "./PagesListItem";

import bedIcon from "../../assets/images/icon-bed.svg?react";
import houseIcon from "../../assets/images/icon-house.svg?react";
import pinIcon from "../../assets/images/icon-pin.svg?react";
import breakfastIcon from "../../assets/images/icon-breakfast-outline.svg?react";
import mailIcon from "../../assets/images/icon-mail.svg?react";

const pagesList = [
  { icon: bedIcon, title: "Your stay", path: "/" },
  { icon: houseIcon, title: "The house", path: "thehouse" },
  { icon: pinIcon, title: "Around town", path: "aroundtown" },
  { icon: breakfastIcon, title: "Breakfast", path: "breakfast" },
  { icon: mailIcon, title: "Messages", path: "messages" },
];

const NavBar = () => {
  const [activePage, setActivePage] = React.useState<number>(0);

  return (
    <nav className="flex-1" aria-label="Page Navigation">
      <ul className="pt-2">
        {pagesList.map((item, i) => (
          <PagesListItem
            key={item.title}
            icon={item.icon}
            title={item.title}
            path={item.path}
            active={i === activePage}
            onClick={() => setActivePage(i)}
            notification={i === 0}
          />
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
