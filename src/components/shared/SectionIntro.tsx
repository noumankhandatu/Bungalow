import Image from "next/image";
import React from "react";

type SectionIntroProps = {
  eyebrow?: string;
  headingLines: string[];
  description?: string;
  className?: string;
  containerClassName?: string;
  headingClassName?: string;
  descriptionClassName?: string;
  showBirds?: boolean;
  birdsSrc?: string;
  birdsWidth?: number;
  birdsHeight?: number;
  birdsClassName?: string;
  birdsStyle?: React.CSSProperties;
  showDonut?: boolean;
  donutSrc?: string;
  donutWidth?: number;
  donutHeight?: number;
  donutClassName?: string;
  donutStyle?: React.CSSProperties;
};

const SectionIntro: React.FC<SectionIntroProps> = ({
  eyebrow,
  headingLines,
  description,
  className,
  containerClassName,
  headingClassName,
  descriptionClassName,
  showBirds = false,
  birdsSrc = "/all/birds.png",
  birdsWidth = 260,
  birdsHeight = 170,
  birdsClassName,
  birdsStyle,
  showDonut = false,
  donutSrc = "/svg/donut.svg",
  donutWidth = 200,
  donutHeight = 200,
  donutClassName,
  donutStyle,
}) => {
  const sectionClassName = `relative py-16 md:py-24${className ? ` ${className}` : ''}`;
  const containerClasses = `container max-w-6xl mx-auto px-5 text-center relative z-20${containerClassName ? ` ${containerClassName}` : ''}`;
  const headingClasses = `mt-6 mb-6 font-semibold text-dark dark:text-white leading-[1.15] heading-2 sm:heading-1${headingClassName ? ` ${headingClassName}` : ''}`;
  const descriptionClasses = `mx-auto max-w-3xl text-[13px] md:text-sm leading-6 text-dark/70 dark:text-white/70${descriptionClassName ? ` ${descriptionClassName}` : ''}`;
  const headingLineClasses = `block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.02em] font-["Playfair_Display",serif]`;

  return (
    <section className={sectionClassName}> 
      {showBirds && (
        <div className="absolute top-0 right-30 z-10 pointer-events-none" style={birdsStyle}>
          <Image
            src={birdsSrc}
            alt="decorative birds"
            width={birdsWidth}
            height={birdsHeight}
            className={birdsClassName ?? "object-contain"}
            priority
          />
        </div>
      )}

      {showDonut && (
        <div className="absolute left-[30%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none" style={donutStyle}>
          <Image
            src={donutSrc}
            alt="decorative donut"
            width={donutWidth}
            height={donutHeight}
            className={donutClassName ?? "object-contain"}
            priority
          />
        </div>
      )}

      <div className={containerClasses}>
        {eyebrow && (
          <h5 className="text-sm md:text-base font-medium text-dark/70 dark:text-white/70">{eyebrow}</h5>
        )}

        <h2 className={headingClasses}>
          {headingLines.map((line, index) => (
            <span
              key={index}
              className={headingLineClasses}
            >
              {index > 0 ? <span className="block mt-4">{line}</span> : line}
            </span>
          ))}
        </h2>

        {description && (
          <p className={descriptionClasses}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default SectionIntro;


