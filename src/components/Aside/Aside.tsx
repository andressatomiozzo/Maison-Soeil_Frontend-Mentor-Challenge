import React from "react";
import Logo from "./Logo";
import useMedia from "../../hooks/useMedia";
import NavBar from "./NavBar";

import LogoIcon from "../../assets/images/logo.svg?react";
import ClimateCard from "./ClimateCard";
import Footer from "./Footer";

const Aside = () => {
  const media40rem = useMedia("(max-width: 40rem)");
  const [menuBtn, setMenuBtn] = React.useState<boolean>(true);

  return (
    <aside className={`position-rel container p-3 column ${!media40rem && "h-100vh"}`}>
      {media40rem && <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} className="containerFlex border-b pb-1" />}

      {media40rem && menuBtn && (
        <div className="bgModal">
          <div className="menu40rem bg-color-neutral-100 pt-2 pb-2 column h-100">
            <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} className="containerFlex border-b pb-1" />
            <NavBar />
            <ClimateCard />
            <Footer />
          </div>
        </div>
      )}

      {!media40rem && (
        <>
          <span className="display-i-b w-100 border-b pb-1">
            <a href="#">
              <LogoIcon />
            </a>
          </span>
          <NavBar />
          <ClimateCard />
          <Footer />
        </>
      )}
    </aside>
  );
};

export default Aside;
