"use client";

import { createContext, useContext, useState } from "react";
import { PROPERTIES, Property } from "@/data/properties";

interface ShortlistContextValue {
  savedSlugs: string[];
  toggleSave: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  clearShortlist: () => void;
  savedProperties: Property[];
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleSave = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const isSaved = (slug: string) => savedSlugs.includes(slug);

  const clearShortlist = () => {
    setSavedSlugs([]);
    setCompareOpen(false);
  };

  const savedProperties = PROPERTIES.filter((p) => savedSlugs.includes(p.slug));

  return (
    <ShortlistContext.Provider
      value={{
        savedSlugs,
        toggleSave,
        isSaved,
        clearShortlist,
        savedProperties,
        compareOpen,
        setCompareOpen,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error("useShortlist must be used within a ShortlistProvider");
  }
  return ctx;
}
