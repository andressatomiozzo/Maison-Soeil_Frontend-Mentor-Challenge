import type { ComponentPropsWithRef } from "react";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  className?: string;
};

const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button type="button" className={`p-1 pr-2 pl-2 br-xl ff-font-parag ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
