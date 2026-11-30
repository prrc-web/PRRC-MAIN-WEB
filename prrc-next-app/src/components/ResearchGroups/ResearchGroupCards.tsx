import React from 'react';

interface ResearchGroupCardsProps {
  name: string;
  title: string;
  imageUrl: string;
  description: string;
  href?: string;
}

const ResearchGroupCards: React.FC<ResearchGroupCardsProps> = ({
  name,
  title,
  description,
  href = '#',
}) => {
  return (
    <div className="h-[30rem] w-full border-0">
      <a
        href={href}
        // Added focus-visible classes for keyboard navigation
        className="group relative block h-full bg-whiteSands focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-switch2">
        <div className="relative h-full w-full overflow-hidden">
          {/* Card backdrop: PRRC logo (WhiteBG) fills the card behind the text. */}
          <img
            src="/PRRC-Logo-WhiteBG.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
          />
          {/* 85% black scrim over the backdrop, fades in on hover. */}
          <div className="pointer-events-none absolute inset-0 bg-black/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />

          <div className="relative flex h-full flex-col p-2 sm:p-6 lg:p-2">
            {/* switch2 is 3.26:1 on White Sands; switch2-dark is 4.73:1. On hover
                the black scrim takes over, so the brand turquoise comes back. */}
            <p className="shrink-0 type-title text-sm tracking-widest text-switch2-dark group-hover:text-switch2 group-focus-visible:text-switch2">
              {title}
            </p>

            {/* Changed from <p> to <h3> for screen reader navigation */}
            <h3 className="shrink-0 text-lg font-extrabold text-oreBlue transition-colors duration-300 group-hover:text-white sm:text-2xl">
              {name}
            </h3>

            <div className="mt-auto pb-1 pt-8">
              {/* Added group-focus-visible so the text appears if tabbed to */}
              <div className="translate-y-2 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <div className="group mt-4 inline-flex items-center gap-1 text-sm font-medium text-switch2-dark group-hover:text-switch2 group-focus-visible:text-switch2">
                  <span>See more</span>
                  <span
                    aria-hidden="true"
                    className="block transition-all group-hover:ms-0.5 rtl:rotate-180">
                    &rarr;
                  </span>
                </div>
                <p className="line-clamp-2 text-sm text-oreBlue transition-colors duration-300 group-hover:text-white pt-1">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

export default ResearchGroupCards;
