import React from 'react';
import type { StaffMember } from '../data/staff';

/**
 * One staff card, driven entirely by a `StaffMember`.
 *
 * The markup is the card that `components/StaffCards/*` and
 * `components/AdminCards/*` each duplicated by hand (both folders since
 * deleted) — same classes, same backdrop, same hover reveal — so replacing
 * nineteen copies with this changed no pixels. The only intended difference is
 * that `description` is optional: a member without hover copy renders an empty
 * reveal instead of "undefined".
 */
interface StaffCardProps {
  member: StaffMember;
}

const StaffCard: React.FC<StaffCardProps> = ({ member }) => {
  const { name, role, description } = member;

  return (
    <div className="h-[30rem] w-full border-0">
      <a
        href={`/StaffPage/${member.id}`}
        className="group relative block h-full bg-whiteSands">
        <div className="relative h-full w-full overflow-hidden">
          {/* Card backdrop: PRRC logo (WhiteBG) fills the card behind the text. */}
          <img
            src="/PRRC-Logo-WhiteBG.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
          />
          {/* 85% black scrim over the backdrop, fades in on hover. */}
          <div className="pointer-events-none absolute inset-0 bg-black/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="relative flex h-full flex-col p-2 sm:p-6 lg:p-2">
            <p className="shrink-0 text-sm font-medium uppercase tracking-widest text-switch2">
              {role}
            </p>

            <p className="shrink-0 text-l font-bold text-oreBlue transition-colors duration-300 group-hover:text-white sm:text-2xl">
              {name}
            </p>

            <div className="mt-auto pb-1 pt-8">
              <div className="translate-y-2 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <div className="group mt-4 inline-flex items-center gap-1 text-sm font-medium text-switch2">
                  See more
                  <span
                    aria-hidden="true"
                    className="block transition-all group-hover:ms-0.5 rtl:rotate-180">
                    &rarr;
                  </span>
                </div>
                {description && (
                  <p className="line-clamp-2 pt-1 text-sm text-oreBlue transition-colors duration-300 group-hover:text-white">
                    {description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

export default StaffCard;
