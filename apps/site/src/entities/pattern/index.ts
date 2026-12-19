import type { PatternSlug } from "@/shared/config/patterns";
import { HEADER_FIRST_PATTERN } from "./entries/header-first";
import { SIDEBAR_FIRST_PATTERN } from "./entries/sidebar-first";
import { SINGLE_PATTERN } from "./entries/single";
import type { PatternEntry } from "./model/types";

export const PATTERN_ENTRIES: Readonly<Record<PatternSlug, PatternEntry>> = {
  "macro-layout/single": SINGLE_PATTERN,
  "macro-layout/header-first": HEADER_FIRST_PATTERN,
  "macro-layout/sidebar-first": SIDEBAR_FIRST_PATTERN,
};

export type { PatternEntry } from "./model/types";
