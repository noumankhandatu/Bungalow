"use client";
import React from "react";
import Image from "next/image";

export type FeatureItem = {
  iconLight: string;
  iconDark: string;
  title: string;
  description: string;
};

const FeatureList: React.FC<{ items: FeatureItem[] }> = ({ items }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="py-8 my-8 border-y border-dark/10 dark:border-white/20 flex flex-col gap-8">
      {items.map((f, idx) => (
        <div key={idx} className="flex items-center gap-6">
          <div>
            <Image src={f.iconLight} width={400} height={500} alt="" className='w-8 h-8 dark:hidden' unoptimized={true} />
            <Image src={f.iconDark} width={400} height={500} alt="" className='w-8 h-8 dark:block hidden' unoptimized={true} />
          </div>
          <div>
            <h4 className='text-dark dark:text-white text-xm'>{f.title}</h4>
            <p className='text-base text-dark/50 dark:text-white/50'>
              {f.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureList;


