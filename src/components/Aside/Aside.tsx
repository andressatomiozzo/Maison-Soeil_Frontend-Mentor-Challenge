import React from "react";
import Logo from "./Logo";
import useMedia from "../../hooks/useMedia";

import LogoIcon from "../../assets/images/logo.svg?react";
import bedIcon from "../../assets/images/icon-bed.svg?react";
import houseIcon from "../../assets/images/icon-house.svg?react";
import pinIcon from "../../assets/images/icon-pin.svg?react";
import breakfastIcon from "../../assets/images/icon-breakfast.svg?react";
import mailIcon from "../../assets/images/icon-mail.svg?react";
import PagesListItem from "./PagesListItem";

const pagesList = [
  { icon: bedIcon, title: "Your stay", path: "/" },
  { icon: houseIcon, title: "The house", path: "thehouse" },
  { icon: pinIcon, title: "Around town", path: "aroundtown" },
  { icon: breakfastIcon, title: "Breakfast", path: "breakfast" },
  { icon: mailIcon, title: "Messages", path: "messages" },
];

const Aside = () => {
  const media40rem = useMedia("(max-width: 40rem)");
  const [menuBtn, setMenuBtn] = React.useState<boolean>(true);
  const [activePage, setActivePage] = React.useState<number>(0);

  return (
    <aside className="position-rel container pt-2">
      {media40rem && <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} className="containerFlex" />}
      {media40rem && menuBtn && (
        <div className="bgModal ">
          <div className="menu40rem bg-color-neutral-100 pt-2 pb-2 ">
            <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} className="containerFlex bb pb-1" />
            <nav>
              <ul className="pt-1">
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
          </div>
        </div>
      )}
      {!media40rem && (
        <nav>
          <ul>
            <li>
              <a href="#">
                <LogoIcon />
              </a>
            </li>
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
      )}
    </aside>
  );
};

export default Aside;
