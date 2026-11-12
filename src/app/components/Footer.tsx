"use client";
import { useEffect, useState } from "react";

const Footer = () => {
  const [year, setYear] = useState<number | string>("2026");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p>© {year} UastJi. Учёт клиентов и абонементов для тренеров.</p>
      </div>
    </footer>
  );
};

export default Footer;
