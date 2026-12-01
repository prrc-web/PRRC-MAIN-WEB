import React from 'react';
import StaffHeader from '../headers/StaffHeader';
import StaffCard from '../StaffCard';
import { STAFF_MEMBERS } from '../../data/staff';

// Both sections render from STAFF_MEMBERS; the split is the isAdmin flag.
const ADMIN_MEMBERS = STAFF_MEMBERS.filter((member) => member.isAdmin);
const STAFF_MEMBERS_LIST = STAFF_MEMBERS.filter((member) => !member.isAdmin);

export default function Staff() {
  return (
    <>
      <div>
        <StaffHeader />

        {/* Category 1 — Administration. Heading uses the primary header weight
            (.type-header, Montserrat 800) and is centred, using the same size and
            tracking as the category heading on the research index. */}
        <section
          aria-labelledby="administration-heading"
          className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center lg:mb-7">
            <h2
              id="administration-heading"
              className="type-header text-2xl tracking-widest text-whiteSands sm:text-4xl">
              Administration
            </h2>

            {/* Body copy sits under the heading, in the subheading weight
                (.type-subheader, 500). */}
            <p className="type-subheader mx-auto mt-4 max-w-2xl text-base text-pretty text-cloudCircuit sm:text-lg/relaxed">
              Behind every success at the PRRC is our dedicated admin. By
              supporting efficient operations through coordination of workflows,
              they lay the foundation for transformative research advancements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 py-10">
            {ADMIN_MEMBERS.map((member) => (
              <div className="h-full" key={member.id}>
                <StaffCard member={member} />
              </div>
            ))}
          </div>

        </section>

        {/* Category 2 — Staff. Unchanged: same heading, same card order. */}
        <div className="max-w-screen-xl mx-auto px-4 py-15 sm:px-6 lg:px-8 lg:py-14">
          <div className="max-w-2xl mx-auto text-center lg:mb-7">
            <p className="type-header text-2xl tracking-widest text-whiteSands sm:text-4xl">
              Staff
            </p>
          </div>

          {/* Responsive grid with consistent spacing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 py-10">
            {STAFF_MEMBERS_LIST.map((member) => (
              <div className="h-full" key={member.id}>
                <StaffCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
