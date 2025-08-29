import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export default function Input(props: Props) {
  return (
    <input
      {...props}
      className={`w-full p-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-300 ${props.className || ""}`}
    />
  );
}
