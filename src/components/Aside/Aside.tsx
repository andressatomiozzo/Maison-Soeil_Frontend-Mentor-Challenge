import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import NavBar from "./NavBar";
import ClimateCard from "./ClimateCard";
import Footer from "./Footer";

import useMedia from "../../hooks/useMedia";

import LogoIcon from "../../assets/images/logo.svg?react";

const Aside = () => {
  const media40rem = useMedia("(max-width: 40rem)");
  const [menuBtn, setMenuBtn] = React.useState<boolean>(false);

  if (media40rem)
    return (
      <header className={`position-rel p-3 column`}>
        <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} className="containerFlex border-b pb-1" />
        {menuBtn && (
          <div className="bgModal">
            <div className="menu40rem bg-color-neutral-100 pt-2 pb-2 column h-100">
              <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} className="containerFlex border-b pb-1" />
              <NavBar />
              <ClimateCard />
              <Footer />
            </div>
          </div>
        )}
      </header>
    );

  return (
    <aside className={`position-rel p-3 column h-100vh`}>
      <header className="flex-1">
        <span className="display-i-b w-100 border-b pb-1">
          <Link to="/" aria-label="Go to initial page">
            <LogoIcon/>
          </Link>
        </span>
        <NavBar />
      </header>
      <ClimateCard />
      <Footer />
    </aside>
  );
};

export default Aside;
