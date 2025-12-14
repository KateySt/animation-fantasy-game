import React from "react";

type Props = {
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  onClick?: () => void;
};

const Button = ({ type = "button", children, onClick }: Props) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="group relative px-12 py-5 mt-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-110 active:scale-95 bg-gradient-to-r from-yellow-600 via-orange-500 to-pink-600 hover:from-yellow-500 hover:to-pink-500 text-white overflow-hidden border-2 border-yellow-400/50"
    >
      {children}
    </button>
  );
};

export default Button;
