"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const svglist = ['amphora', 'ancient', 'galaxy', 'horse', 'microbe', 'planet', 'diamond'];

export function Landing() {
  const [randSvg, setRandSvg] = useState("amphora");

  useEffect(() => {
    setRandSvg(svglist[Math.floor(Math.random() * svglist.length)]);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-10 animate-in fade-in duration-700">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative p-6 bg-background rounded-full ring-1 ring-slate-900/5 dark:ring-slate-100/10">
          <Image
            src={`/assets/${randSvg}.svg`}
            width={100}
            height={100}
            alt="Etymology Icon"
            className="drop-shadow-xl"
            priority
          />
        </div>
      </div>
    </div>
  );
}
