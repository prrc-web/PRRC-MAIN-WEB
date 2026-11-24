import React from 'react';
import type { ResearchTag } from '../../data/researchTags';

export interface ResearchTagFilterProps {
  tags: ResearchTag[];
  selectedTagSlugs: string[];
  onToggle: (slug: string) => void;
  /** Renders a "Clear tags" affordance once something is selected. */
  onClear?: () => void;
  className?: string;
}

/**
 * Tag chips for the research groups index.
 *
 * Multi-select and AND-ed: a group must carry every selected tag. Picking two
 * unrelated tags can therefore legitimately return nothing — the page shows an
 * empty state for that rather than silently widening the search.
 *
 * Labels come straight from ResearchTag.name and are upper-cased by .type-title;
 * nothing else is shown. Deliberately no per-tag group count: a visitor browsing
 * by topic has no use for "1 group", and a count on a chip reads as a result set
 * they have to interpret before clicking.
 *
 * The vocabulary is broader than the current group list (see researchTags.ts);
 * the caller passes only tags attached to a group, so no chip is a dead end.
 */
const ResearchTagFilter: React.FC<ResearchTagFilterProps> = ({
  tags,
  selectedTagSlugs,
  onToggle,
  onClear,
  className = '',
}) => {
  const selected = new Set(selectedTagSlugs);
  const hasSelection = selectedTagSlugs.length > 0;

  return (
    <div
      role="group"
      aria-label="Filter research groups by tag"
      className={`flex flex-wrap items-center gap-2 ${className}`}>
      {tags.map((tag) => {
        const isSelected = selected.has(tag.slug);

        return (
          <button
            key={tag.slug}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onToggle(tag.slug)}
            className={[
              // Contrast on the Ore Blue canvas, measured:
              //   resting   border cloudCircuit/60 = 5.55:1, text cloudCircuit = 13.6:1
              //             (was border graphiteSky/50 = 2.04:1 — invisible)
              //   hover     white boundary + white label = 15.6:1
              //   selected  quantumBlue fill with #fff label = 4.92:1
              //             (was White Sands on quantumBlue = 4.28:1 — just under AA)
              // The selected fill against the canvas is 3.64:1, which satisfies
              // the 3:1 non-text minimum for a component boundary.
              'type-title rounded-full border px-3 py-1.5 text-sm transition-colors',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
              'focus-visible:outline-quantumBlue',
              isSelected
                ? 'border-quantumBlue bg-quantumBlue text-white'
                : 'border-cloudCircuit/60 text-cloudCircuit hover:border-whiteSands hover:text-whiteSands',
            ].join(' ')}>
            {tag.name}
          </button>
        );
      })}

      {/* graphiteSky sits at 4.42:1 on Ore Blue — under AA. cloudCircuit is 13.6:1. */}
      {hasSelection && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="rounded-full px-3 py-1.5 text-sm font-medium text-cloudCircuit underline underline-offset-2 transition-colors hover:text-whiteSands">
          Clear tags
        </button>
      )}
    </div>
  );
};

export default ResearchTagFilter;
