import type { PatternSlug } from "@/shared/config/patterns";
import { INDEX_LIST_PATTERN } from "./entries/index-list";
import { PAGE_HEADER_TOOLBAR_PATTERN } from "./entries/page-header-toolbar";
import { SIDEBAR_FIRST_PATTERN } from "./entries/sidebar-first";
import type { PatternEntry } from "./model/types";

export const PATTERN_ENTRIES: Readonly<Record<PatternSlug, PatternEntry>> = {
  "shells/sidebar-first": SIDEBAR_FIRST_PATTERN,
  "regions/page-header-toolbar": PAGE_HEADER_TOOLBAR_PATTERN,
  "pages/index-list": INDEX_LIST_PATTERN,
};

export type { PatternEntry } from "./model/types";
