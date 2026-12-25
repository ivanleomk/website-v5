"use client";

import { useState, type ReactNode } from "react";

type SidenoteProps = {
  children: ReactNode;
  note: ReactNode;
};

export function Sidenote({ children, note }: SidenoteProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="underline decoration-dotted decoration-[#9a9a9a] underline-offset-4 hover:decoration-[#282828] cursor-pointer transition-colors"
      >
        {children}
      </span>
      <span
        role="note"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`
          ${open ? "block my-3" : "hidden"}
          xl:block xl:float-right xl:clear-right
          xl:w-[200px] xl:mr-[-232px] 2xl:w-[230px] 2xl:mr-[-270px] xl:my-0 xl:mb-4 xl:mt-0.5
          pl-3 border-l-[1.5px] text-[13.5px] leading-[1.55] not-italic font-normal
          transition-colors duration-150
          ${
            hovered
              ? "border-[#282828] text-[#282828]"
              : "border-[#e5e5e5] text-[#676767]"
          }
        `}
      >
        {note}
      </span>
    </>
  );
}
