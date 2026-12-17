"use client";

import { useState } from "react";
import QuickAccess, {
  quickAccessCategories,
} from "@/components/resources/QuickAccess";
import ResourceSearch from "@/components/resources/ResourceSearch";

export default function ResourcesExplorer() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = quickAccessCategories.filter(({ title, description }) =>
    `${title} ${description}`.toLowerCase().includes(term),
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
      <ResourceSearch value={query} onChange={setQuery} />
      <p role="status" className="sr-only">
        {term ? `${matches.length} categories found` : ""}
      </p>
      <QuickAccess categories={matches} />
    </div>
  );
}
