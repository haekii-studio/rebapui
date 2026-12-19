import type { LayoutSlug } from "@/shared/config/layouts";
import { MACRO_HEADER_FIRST_LAYOUT } from "./entries/macro-header-first";
import { MACRO_SIDEBAR_FIRST_LAYOUT } from "./entries/macro-sidebar-first";
import { MACRO_SINGLE_LAYOUT } from "./entries/macro-single";
import type { LayoutEntry } from "./model/types";

export const LAYOUT_ENTRIES: Readonly<Record<LayoutSlug, LayoutEntry>> = {
  "macro/single": MACRO_SINGLE_LAYOUT,
  "macro/header-first": MACRO_HEADER_FIRST_LAYOUT,
  "macro/sidebar-first": MACRO_SIDEBAR_FIRST_LAYOUT,
};

export type { LayoutEntry } from "./model/types";
