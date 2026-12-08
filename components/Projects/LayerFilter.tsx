"use client";

import { cn } from "@/libs/cn";
import { FILTER_LABELS, type LayerFilter as Filter } from "@/libs/project-layers";

type LayerFilterProps = {
  filters: Filter[];
  value: Filter;
  onChange: (value: Filter) => void;
};

/** Pixel chip row to filter projects by stack layer. */
export const LayerFilter = ({ filters, value, onChange }: LayerFilterProps) => (
  <div role="radiogroup" aria-label="Filter projects by stack" className="flex flex-wrap gap-3 p-0.5">
    {filters.map((filter) => {
      const checked = filter === value;
      return (
        <button
          key={filter}
          type="button"
          role="radio"
          aria-checked={checked}
          onClick={() => onChange(filter)}
          className={cn(
            "pixel-tag cursor-pointer uppercase",
            checked ? "bg-primary-dim text-white hover:text-white" : "text-on-surface-variant",
          )}>
          {FILTER_LABELS[filter]}
        </button>
      );
    })}
  </div>
);
