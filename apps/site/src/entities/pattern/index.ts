import type { PatternSlug } from "@/shared/config/patterns";
import { HEADER_FIRST_PATTERN } from "./entries/header-first";
import { SIDEBAR_FIRST_PATTERN } from "./entries/sidebar-first";
import type { PatternEntry } from "./model/types";

export const PATTERN_ENTRIES: Readonly<Record<PatternSlug, PatternEntry>> = {
  "layouts/header-first": HEADER_FIRST_PATTERN,
  "layouts/sidebar-first": SIDEBAR_FIRST_PATTERN,
};

export type { PatternEntry } from "./model/types";
