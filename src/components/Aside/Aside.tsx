import React from "react";
import Logo from "./Logo";
import useMedia from "../../hooks/useMedia";

const Aside = () => {
  const media40rem = useMedia("(max-width: 40rem)");
  const [menuBtn, setMenuBtn] = React.useState<boolean>(true);

  return (
    <aside>
      {media40rem} <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} />
      {!media40rem || menuBtn && (
        <div>
          <Logo setMenuBtn={setMenuBtn} menuBtn={menuBtn} />
        </div>
      )}
    </aside>
  );
};

export default Aside;
