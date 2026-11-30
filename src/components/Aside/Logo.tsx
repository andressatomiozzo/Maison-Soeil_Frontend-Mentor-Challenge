import React from "react";
import { Link } from "react-router-dom";
import useMedia from "../../hooks/useMedia";

import LogoIcon from "../../assets/images/logo.svg?react";
import MenuIcon from "../../assets/images/icon-menu.svg?react";
import CloseIcon from "../../assets/images/icon-close.svg?react";

type ILogo = {
  menuBtn: boolean;
  setMenuBtn: React.Dispatch<React.SetStateAction<boolean>>;
  className?: string;
};

const Logo = ({ setMenuBtn, menuBtn, className }: ILogo) => {
  const media40rem = useMedia("(max-width: 40rem)");
  return (
    <div className={className}>
      <Link to="/" aria-label="Ir para a página inicial">
        <LogoIcon aria-label="Logo" />
      </Link>

      <button className="w-2 h-2 p-05 cursor border br-xs bg-color-neutral-100">
        {media40rem &&
          (menuBtn ? (
            <CloseIcon aria-label="Close menu" onClick={() => setMenuBtn(false)} />
          ) : (
            <MenuIcon aria-label="Open menu" onClick={() => setMenuBtn(true)} />
          ))}
      </button>
    </div>
  );
};

export default Logo;
