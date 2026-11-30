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

  return (
    <aside className={`position-rel p-3 column ${!media40rem && "h-100vh"}`}>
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
            <Link to="/" aria-label="Ir para a página inicial">
              <LogoIcon aria-label="Logo"/>
            </Link>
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
