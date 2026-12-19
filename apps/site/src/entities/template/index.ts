import type { TemplateSlug } from "@/shared/config/templates";
import { AUTH_LOGIN_TEMPLATE } from "./entries/auth-login";
import { DATA_TABLE_TEMPLATE } from "./entries/data-table";
import { SETTINGS_ACCOUNT_TEMPLATE } from "./entries/settings-account";
import { WORKSPACE_APP_SHELL_TEMPLATE } from "./entries/workspace-app-shell";
import { WORKSPACE_INBOX_SPLIT_TEMPLATE } from "./entries/workspace-inbox-split";
import type { TemplateEntry } from "./model/types";

export const TEMPLATE_ENTRIES: Readonly<Record<TemplateSlug, TemplateEntry>> = {
  "auth/login": AUTH_LOGIN_TEMPLATE,
  "data/table": DATA_TABLE_TEMPLATE,
  "workspace/app-shell": WORKSPACE_APP_SHELL_TEMPLATE,
  "workspace/inbox-split": WORKSPACE_INBOX_SPLIT_TEMPLATE,
  "settings/account": SETTINGS_ACCOUNT_TEMPLATE,
};

export type { TemplateEntry } from "./model/types";
