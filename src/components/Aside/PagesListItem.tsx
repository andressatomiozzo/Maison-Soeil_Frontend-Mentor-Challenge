import React from "react";
import { Link } from "react-router-dom";

type IPagesListItem = React.ComponentProps<"li"> & {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  path: string;
  active: boolean;
  notification: boolean;
};

const PagesListItem = ({ icon: Icon, title, path, active, notification, ...props }: IPagesListItem) => {
  return (
    <li
      className={`${active ? "bg-color-neutral-0 text-color-neutral-900" : "text-color-neutral-800"} bg-hover-color-neutral-0 br-md`}
      {...props}
    >
      <Link to={path} className={`row justify-flex-start gap-1 p-2 fs-14`}>
        <Icon />
        <span className="flex-1">{title}</span>
        {notification && (
          <span className="w-1 h-1 row justify-center br-full bg-color-terracotta-600 text-color-neutral-50 fs-10">
            1
          </span>
        )}
      </Link>
    </li>
  );
};

export default PagesListItem;
