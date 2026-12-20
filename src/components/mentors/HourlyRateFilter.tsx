"use client";

import { useId } from "react";

export type HourlyRateRange = {
  minRate: number;
  maxRate: number;
};

export type HourlyRateFilterProps = {
  minRate: number;
  maxRate: number;
  boundMin?: number;
  boundMax?: number;
  step?: number;
  currencySymbol?: string;
  onChange: (range: HourlyRateRange) => void;
  onReset?: () => void;
  className?: string;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export default function HourlyRateFilter({
  minRate,
  maxRate,
  boundMin = 0,
  boundMax = 300,
  step = 5,
  currencySymbol = "$",
  onChange,
  onReset,
  className = "",
}: HourlyRateFilterProps) {
  const minInputId = useId();
  const maxInputId = useId();
  const minSliderId = useId();
  const maxSliderId = useId();

  const safeBoundMin = Math.min(boundMin, boundMax);
  const safeBoundMax = Math.max(boundMin, boundMax);
  const safeMin = clamp(Math.min(minRate, maxRate), safeBoundMin, safeBoundMax);
  const safeMax = clamp(Math.max(minRate, maxRate), safeBoundMin, safeBoundMax);
  const isFiltered = safeMin > safeBoundMin || safeMax < safeBoundMax;

  const handleMinChange = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      return;
    }
    const nextMin = clamp(parsed, safeBoundMin, safeMax);
    onChange({ minRate: nextMin, maxRate: safeMax });
  };

  const handleMaxChange = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      return;
    }
    const nextMax = clamp(parsed, safeMin, safeBoundMax);
    onChange({ minRate: safeMin, maxRate: nextMax });
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
      return;
    }
    onChange({ minRate: safeBoundMin, maxRate: safeBoundMax });
  };

  return (
    <fieldset
      className={`rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <legend className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
          Hourly rate
        </legend>
        {isFiltered && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
          >
            Reset
          </button>
        )}
      </div>

      <p
        aria-live="polite"
        className="mt-2 text-xs font-medium text-zinc-600 dark:text-zinc-400"
      >
        {currencySymbol}
        {safeMin} &ndash; {currencySymbol}
        {safeMax} / hr
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={minInputId}
            className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Min ({currencySymbol})
          </label>
          <input
            id={minInputId}
            type="number"
            inputMode="numeric"
            min={safeBoundMin}
            max={safeMax}
            step={step}
            value={safeMin}
            onChange={(event) => handleMinChange(event.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-teal-400"
          />
        </div>
        <div>
          <label
            htmlFor={maxInputId}
            className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Max ({currencySymbol})
          </label>
          <input
            id={maxInputId}
            type="number"
            inputMode="numeric"
            min={safeMin}
            max={safeBoundMax}
            step={step}
            value={safeMax}
            onChange={(event) => handleMaxChange(event.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-teal-400"
          />
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <label htmlFor={minSliderId}>Minimum rate slider</label>
            <span>
              {currencySymbol}
              {safeMin}
            </span>
          </div>
          <input
            id={minSliderId}
            type="range"
            min={safeBoundMin}
            max={safeBoundMax}
            step={step}
            value={safeMin}
            onChange={(event) => handleMinChange(event.target.value)}
            className="mt-1 w-full accent-teal-700 dark:accent-teal-400"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <label htmlFor={maxSliderId}>Maximum rate slider</label>
            <span>
              {currencySymbol}
              {safeMax}
            </span>
          </div>
          <input
            id={maxSliderId}
            type="range"
            min={safeBoundMin}
            max={safeBoundMax}
            step={step}
            value={safeMax}
            onChange={(event) => handleMaxChange(event.target.value)}
            className="mt-1 w-full accent-teal-700 dark:accent-teal-400"
          />
        </div>
      </div>
    </fieldset>
  );
}
