import React from "react";
import clsx from "clsx";

export default function Button({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={clsx(
        "px-4 py-2 rounded-md font-medium shadow-sm disabled:opacity-60",
        "bg-blue-600 text-white hover:bg-blue-700",
        className
      )}
    >
      {children}
    </button>
  );
}
