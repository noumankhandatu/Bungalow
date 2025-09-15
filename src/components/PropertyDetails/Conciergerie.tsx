"use client";
import React from "react";
import Image from "next/image";

const Conciergerie: React.FC = () => {
  return (
    <div className="w-full  py-8 my-8 ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Column - Text Content */}
        <div className="space-y-6">
          <div className="text-sm uppercase tracking-wider text-gray-600 dark:text-gray-400 font-medium">
            CONCIERGERIE
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-dark dark:text-white leading-tight">
            Un univers de soin et de beauté
          </h2>
          
          <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              Nous vous offrons des moments de pure détente et de bien-être lors de votre séjour à St-Barths. 
              L&apos;excellence de nos spas locaux et la qualité de notre personnel hautement qualifié vous 
              garantissent des soins précis et personnalisés.
            </p>
            
            <p>
              Nos masseurs professionnels, kinésithérapeutes et ostéopathes certifiés peuvent vous 
              offrir des soins sur mesure dans une atmosphère relaxante et douce, en accord avec 
              l&apos;esprit spirituel de l&apos;île.
            </p>
            
            <p>
              Laissez-vous tenter par un lâcher-prise extraordinaire lors de séances de massage 
              effectuées dans votre villa.
            </p>
          </div>
          
          <button className="bg-primary text-white px-6 py-3  font-medium hover:bg-primary/90 transition-colors">
            View properties
          </button>
        </div>
        
        {/* Right Column - Image */}
        <div className="relative flex justify-center">
            <Image
              src="/all/r1.PNG"
              alt="Conciergerie professionals"
              unoptimized={true}
              height={500}
              width={500}
            />
        </div>
      </div>
    </div>
  );
};

export default Conciergerie;
