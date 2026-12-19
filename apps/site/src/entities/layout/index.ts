import type { LayoutSlug } from "@/shared/config/layouts";
import { MACRO_HEADER_FIRST_LAYOUT } from "./entries/macro-header-first";
import { MACRO_SIDEBAR_FIRST_LAYOUT } from "./entries/macro-sidebar-first";
import { MACRO_SINGLE_LAYOUT } from "./entries/macro-single";
import { REGION_ASIDE_LAYOUT } from "./entries/region-aside";
import { REGION_HEADER_LAYOUT } from "./entries/region-header";
import { REGION_SIDEBAR_LAYOUT } from "./entries/region-sidebar";
import { VIEW_DETAIL_DOC_LAYOUT } from "./entries/view-detail-doc";
import { VIEW_HEADER_TOOLBAR_LAYOUT } from "./entries/view-header-toolbar";
import { VIEW_LIST_LAYOUT } from "./entries/view-list";
import { VIEW_LIST_DETAIL_LAYOUT } from "./entries/view-list-detail";
import type { LayoutEntry } from "./model/types";

export const LAYOUT_ENTRIES: Readonly<Record<LayoutSlug, LayoutEntry>> = {
  "macro/single": MACRO_SINGLE_LAYOUT,
  "macro/header-first": MACRO_HEADER_FIRST_LAYOUT,
  "macro/sidebar-first": MACRO_SIDEBAR_FIRST_LAYOUT,
  "region/header": REGION_HEADER_LAYOUT,
  "region/sidebar": REGION_SIDEBAR_LAYOUT,
  "region/aside": REGION_ASIDE_LAYOUT,
  "view/header-toolbar": VIEW_HEADER_TOOLBAR_LAYOUT,
  "view/list": VIEW_LIST_LAYOUT,
  "view/list-detail": VIEW_LIST_DETAIL_LAYOUT,
  "view/detail-doc": VIEW_DETAIL_DOC_LAYOUT,
};

export type { LayoutEntry } from "./model/types";
