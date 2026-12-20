"use client";

import { cn } from "@/libs/cn";
import { FILTER_LABELS, type LayerFilter as Filter } from "@/libs/project-layers";

type LayerFilterProps = {
  filters: Filter[];
  value: Filter;
  onChange: (value: Filter) => void;
};

/** Pixel chip row to filter projects by stack layer. Toggle buttons (aria-pressed), one tab stop each. */
export const LayerFilter = ({ filters, value, onChange }: LayerFilterProps) => (
  <div role="group" aria-label="Filter projects by stack" className="flex flex-wrap gap-3 p-0.5">
    {filters.map((filter) => {
      const checked = filter === value;
      return (
        <button
          key={filter}
          type="button"
          aria-pressed={checked}
          onClick={() => onChange(filter)}
          className={cn(
            "pixel-tag cursor-pointer uppercase focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-primary",
            checked ? "bg-primary-dim text-white hover:text-white" : "text-on-surface-variant",
          )}>
          {FILTER_LABELS[filter]}
        </button>
      );
    })}
  </div>
);
