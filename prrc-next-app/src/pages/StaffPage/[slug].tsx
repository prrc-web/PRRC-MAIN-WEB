import React from 'react';
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import TopoField from '../../components/backgrounds/TopoField';
import { STAFF_MEMBERS } from '../../data/staff';
import type { StaffMember } from '../../data/staff';
import { RESEARCH_GROUPS } from '../../data/researchGroups';

/**
 * /StaffPage/[slug] — one profile per entry in STAFF_MEMBERS.
 *
 * Statically generated at build time, `fallback: false`, exactly like
 * /ResearchPage/[slug]: an unknown slug is a 404, not a runtime render. The
 * profile reads the same record the index card does, so a person's name, role
 * and group links are stated once.
 *
 * Sections without data are not rendered at all — most records only carry
 * contact details today, and an empty "Education" card reads as a mistake.
 */

const BOTTOM_FADE_MASK = 'linear-gradient(to bottom, #000 75%, transparent 100%)';

/** Cards share one surface: Ore Blue on the topographic field, hairline border. */
const CARD = 'rounded-xl border border-cloudCircuit/20 bg-oreBlue p-6 sm:p-8';

/** Every interactive element in the page uses this ring. */
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whiteSands focus-visible:ring-offset-2 focus-visible:ring-offset-oreBlue rounded';

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true" className="h-4 w-4 shrink-0">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true" className="h-4 w-4 shrink-0">
    <path
      d="M6.2 3.5h2.6l1.3 4-2 1.4a12 12 0 0 0 6.9 6.9l1.4-2 4 1.3v2.6a2.3 2.3 0 0 1-2.5 2.3A17.5 17.5 0 0 1 3.9 6a2.3 2.3 0 0 1 2.3-2.5Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const OfficeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true" className="h-4 w-4 shrink-0">
    <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h7A1.5 1.5 0 0 1 14 5.5V21" strokeLinejoin="round" />
    <path d="M14 10h4.5A1.5 1.5 0 0 1 20 11.5V21M2.5 21h19" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 8h4M7 12h4M7 16h4M17 14h.01M17 18h.01" strokeLinecap="round" />
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true" className="h-4 w-4 shrink-0">
    <path d="M12 3v11m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
  </svg>
);

const SectionCard = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section aria-labelledby={id} className={CARD}>
    <h2 id={id} className="type-header text-xl text-whiteSands sm:text-2xl">
      {title}
    </h2>
    <div className="mt-5">{children}</div>
  </section>
);

const StaffProfilePage = ({ member }: { member: StaffMember }) => {
  const { name, role, imageUrl, bio, description, email, phone, office, resumeUrl } = member;

  // Group chips: resolve the slugs against the same records /ResearchPage
  // renders, and drop any slug that no longer exists rather than showing a
  // label that links nowhere.
  const groups = (member.associatedGroupSlugs ?? [])
    .map((slug) => RESEARCH_GROUPS.find((group) => group.slug === slug))
    .filter((group): group is (typeof RESEARCH_GROUPS)[number] => Boolean(group));

  const biography = bio ?? description;
  const education = member.education ?? [];
  const publications = member.publications ?? [];

  return (
    <div className="min-h-screen bg-transparent">
      {/* ── Hero: same Topo Field, wash and bottom-fade as a research group,
          with the person's name as the page's only h1. ───────────────────── */}
      <section
        className="relative w-full"
        style={{ WebkitMaskImage: BOTTOM_FADE_MASK, maskImage: BOTTOM_FADE_MASK }}>
        <TopoField className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-16 pt-40 sm:px-6 sm:pb-20 sm:pt-52 lg:px-8 lg:pb-24 lg:pt-40">
          <Link
            href="/StaffPage"
            className={`type-subheader inline-flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-whiteSands ${FOCUS}`}>
            <span aria-hidden="true">&larr;</span>
            All staff
          </Link>

          <p className="type-title mt-6 text-sm tracking-widest text-white sm:text-base">
            Staff <strong className="font-medium text-indigo-300">Profile</strong>
          </p>

          <h1 className="type-header mt-3 max-w-4xl text-3xl text-balance text-whiteSands sm:text-4xl lg:text-5xl">
            {name}
          </h1>

          <p className="type-subheader mt-4 max-w-2xl text-base text-pretty text-gray-300 sm:text-lg/relaxed">
            {role}
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-4 sm:px-6 sm:pt-8 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* ── Sidebar ─────────────────────────────────────────────────── */}
          <aside aria-label="Contact details" className={`${CARD} self-start`}>
            {/* Fixed square frame. `contain`, not `cover`: placeholders are
                wide/tall logos of varying aspect and cropping them reads as a
                broken image. Swap to `object-cover` once every record carries a
                real square headshot. */}
            <img
              src={imageUrl}
              alt={name}
              className="aspect-square w-full rounded-lg object-contain"
            />

            <h2 className="type-header mt-6 text-2xl text-whiteSands">{name}</h2>
            <p className="type-title mt-2 text-sm text-switch2">{role}</p>

            <dl className="mt-6 space-y-3 border-t border-cloudCircuit/20 pt-6 text-sm">
              {email && (
                <div className="flex items-start gap-3">
                  <dt className="mt-0.5 text-switch2">
                    <MailIcon />
                    <span className="sr-only">Email</span>
                  </dt>
                  <dd className="min-w-0">
                    <a
                      href={`mailto:${email}`}
                      className={`break-words text-cloudCircuit transition-colors hover:text-whiteSands ${FOCUS}`}>
                      {email}
                    </a>
                  </dd>
                </div>
              )}

              {phone && (
                <div className="flex items-start gap-3">
                  <dt className="mt-0.5 text-switch2">
                    <PhoneIcon />
                    <span className="sr-only">Phone</span>
                  </dt>
                  <dd>
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                      className={`text-cloudCircuit transition-colors hover:text-whiteSands ${FOCUS}`}>
                      {phone}
                    </a>
                  </dd>
                </div>
              )}

              {office && (
                <div className="flex items-start gap-3">
                  <dt className="mt-0.5 text-switch2">
                    <OfficeIcon />
                    <span className="sr-only">Office</span>
                  </dt>
                  <dd className="text-cloudCircuit">{office}</dd>
                </div>
              )}
            </dl>

            {resumeUrl && (
              <a
                href={resumeUrl}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-switch2-dark px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-switch2 ${FOCUS}`}>
                <DownloadIcon />
                Download Resume
              </a>
            )}
          </aside>

          {/* ── Main column ─────────────────────────────────────────────── */}
          <div className="space-y-6 lg:col-span-2">
            {biography && (
              <SectionCard id="biography" title="Biography">
                <p className="type-body text-pretty leading-relaxed text-whiteSands">{biography}</p>
              </SectionCard>
            )}

            {education.length > 0 && (
              <SectionCard id="education" title="Education">
                <ul className="space-y-3">
                  {education.map((entry) => (
                    <li key={entry} className="flex gap-3 text-whiteSands">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-switch2" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            )}

            {groups.length > 0 && (
              <SectionCard id="research-groups" title="Research Groups">
                <ul className="flex flex-wrap gap-3">
                  {groups.map((group) => (
                    <li key={group.slug}>
                      <Link
                        href={`/ResearchPage/${group.slug}`}
                        className={`inline-flex items-center rounded-full bg-switch2 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-switch2-dark ${FOCUS}`}>
                        {group.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            )}

            {publications.length > 0 && (
              <SectionCard id="publications" title="Selected Publications">
                <ul className="space-y-5">
                  {publications.map((publication) => (
                    <li key={publication.title} className="border-l-2 border-cloudCircuit/20 pl-4">
                      <p className="text-whiteSands">
                        {publication.url ? (
                          <a
                            href={publication.url}
                            className={`underline decoration-switch2 decoration-2 underline-offset-4 transition-colors hover:text-switch2 ${FOCUS}`}>
                            {publication.title}
                          </a>
                        ) : (
                          publication.title
                        )}
                      </p>
                      <p className="mt-1 text-sm text-cloudCircuit">
                        {publication.authors} <span aria-hidden="true">·</span> {publication.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: STAFF_MEMBERS.map((member) => ({ params: { slug: member.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ member: StaffMember }> = async ({ params }) => {
  const member = STAFF_MEMBERS.find((item) => item.id === params?.slug);

  if (!member) return { notFound: true };

  return { props: { member } };
};

export default function StaffProfileRoute({
  member,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{`${member.name} | PRRC`}</title>
        <meta name="description" content={`${member.name} — ${member.role} at the PRRC.`} />
      </Head>
      <StaffProfilePage member={member} />
    </>
  );
}
