# 컴포넌트 32종 카탈로그

모든 컴포넌트는 **웹 컴포넌트(`<rbui-*>`) · React(`@rebap-ui/react`) · Angular(`@rebap-ui/angular`)** 세 구현을 동시 제공하며, 동일한 `.rbui-<slug>` 클래스와 `data-*` 속성을 공유합니다.

## 공통 속성 규칙

- **color**: `neutral`(기본) \| `brand` \| `success` \| `warning` \| `danger`
- **variant** (버튼·카드·콜아웃·배지): `accent` \| `filled` \| `outlined` \| `filled-outlined` \| `plain` (배지는 `plain` 제외)
- **size**: 조작 요소 `xs` \| `s` \| `m`(기본) \| `l` \| `xl`, 구조/표시 요소는 주로 `s` \| `m` \| `l`
- **material**: `solid` \| `frost` \| `glass` (지원 면에 한해 개별 덮어쓰기)

## 1. 동작 · 선택 (8종)

| slug                | Web Component              | React              | Angular                | 핵심 속성 · 비고                                                                                                                           |
| ------------------- | -------------------------- | ------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `button`            | `<rbui-button>`            | `Button`           | `RbuiButton`           | `color`, `variant`(기본 `accent`), `size`, `material`, `loading`, `with-caret`, `href`(링크 전환), `popovertarget`, `command`/`commandfor` |
| `segmented-control` | `<rbui-segmented-control>` | `SegmentedControl` | `RbuiSegmentedControl` | 네이티브 라디오 기반 보기 전환. `size`, `value`, `change` 이벤트                                                                           |
| `popover`           | `<rbui-popover>`           | `Popover`          | `RbuiPopover`          | 네이티브 Popover API. `material`, `label`. 버튼의 `popovertarget`으로 연결                                                                 |
| `drawer`            | `<rbui-drawer>`            | `Drawer`           | `RbuiDrawer`           | `<dialog>` 기반 사이드 패널. `placement="end\|start"`, `material`, `command="show-modal"`                                                  |
| `bottom-sheet`      | `<rbui-bottom-sheet>`      | `BottomSheet`      | `RbuiBottomSheet`      | 드래그 닫기 지원 `<dialog>`. `backdrop="dimmed\|transparent"`, `non-modal`, `material`                                                     |
| `select`            | `<rbui-select>`            | `Select`           | `RbuiSelect`           | 네이티브 `<select>` 스타일링. `variant="outlined\|filled"`, `size`                                                                         |
| `combobox`          | `<rbui-combobox>`          | `Combobox`         | `RbuiCombobox`         | Zag.js 자동완성(`<input list>` + `<datalist>`). `variant`, `size`, `value`, `change`                                                       |
| `dropdown-menu`     | `<rbui-dropdown-menu>`     | `DropdownMenu`     | `RbuiDropdownMenu`     | Zag.js 메뉴. `<option data-shortcut data-color="danger" data-icon>`, `<hr>`, `select` 이벤트                                               |

## 2. 입력 · 폼 (7종)

| slug          | Web Component                        | React                 | Angular                                 | 핵심 속성 · 비고                                                                                                   |
| ------------- | ------------------------------------ | --------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `text-field`  | `<rbui-text-field>`                  | `TextField`           | `RbuiTextField`, `RbuiTextFieldControl` | 네이티브 `<input>` 래핑. `slot="start"\|"end"`, `variant="outlined\|filled"`, `size`, `invalid`                    |
| `textarea`    | `<rbui-textarea>`                    | `Textarea`            | `RbuiTextarea`                          | 네이티브 `<textarea>`. `resize="vertical\|none\|auto"`, `variant`, `size`, `invalid`                               |
| `field`       | `<rbui-field>`, `<rbui-field-group>` | `Field`, `FieldGroup` | `RbuiField`, `RbuiFieldGroup`           | 라벨·도움말·오류 자동 ARIA 연결. `label`, `description`, `error`, `required`, `orientation="vertical\|horizontal"` |
| `checkbox`    | `<rbui-checkbox>`                    | `Checkbox`            | `RbuiCheckbox`                          | 네이티브 `<input type="checkbox">`. `size`, `indeterminate`, `invalid`                                             |
| `switch`      | `<rbui-switch>`                      | `Switch`              | `RbuiSwitch`                            | 즉시 반영 설정용 `role="switch"`. `size`                                                                           |
| `radio-group` | `<rbui-radio-group>`                 | `RadioGroup`          | `RbuiRadioGroup`                        | `orientation="vertical\|horizontal"`, `size`, `value`, `change`                                                    |
| `date-picker` | `<rbui-date-picker>`                 | `DatePicker`          | `RbuiDatePicker`                        | `value`/`min`/`max`(`YYYY-MM-DD`), `locale`(기본 `ko-KR`), `inline`, `variant`, `material`, `slot="icon"`          |

## 3. 대화상자 · 피드백 (9종)

| slug           | Web Component                | React                       | Angular                           | 핵심 속성 · 비고                                                                                       |
| -------------- | ---------------------------- | --------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `modal-dialog` | `<rbui-modal-dialog>`        | `ModalDialog`               | `RbuiModalDialog`                 | 네이티브 `<dialog>`. `size="s\|m\|l\|xl"`, `material`, `close` 이벤트                                  |
| `alert-dialog` | `<rbui-alert-dialog>`        | `AlertDialog`               | `RbuiAlertDialog`                 | 파괴적 확인용(`role="alertdialog"`, 백드롭 클릭 닫기 불가). `material`                                 |
| `tooltip`      | `<rbui-tooltip>`             | `Tooltip`                   | `RbuiTooltip`                     | Zag.js 호버/포커스 툴팁. `content` 속성                                                                |
| `toast`        | `<rbui-toaster>` + `toast()` | `ToastProvider`, `useToast` | `RbuiToaster`, `RbuiToastService` | Zag.js 대기열, `aria-live="polite"`, `color`, `icon`                                                   |
| `spinner`      | `<rbui-spinner>`             | `Spinner`                   | `RbuiSpinner`                     | `role="status"`, `size="s\|m\|l"`, `label`                                                             |
| `progress-bar` | `<rbui-progress-bar>`        | `ProgressBar`               | `RbuiProgressBar`                 | 네이티브 `<progress>`. `value` 생략 시 불확정 애니메이션                                               |
| `skeleton`     | `<rbui-skeleton>`            | `Skeleton`                  | `RbuiSkeleton`                    | `shape="text\|circle\|rect"`, `width`, `height` (감싸는 영역에 `aria-busy="true"`)                     |
| `callout`      | `<rbui-callout>`             | `Callout`                   | `RbuiCallout`                     | `color`(기본 `brand`), `variant`(기본 `filled-outlined`), `size`, `hide-icon`, `slot="icon"`           |
| `empty-state`  | `<rbui-empty-state>`         | `EmptyState`                | `RbuiEmptyState`                  | `size="s\|m\|l"`, `slot="illustration"`(`data-art="drawing\|modern-3d\|pixel-8bit"`), `slot="actions"` |

## 4. 탐색 · 표시 (8종)

| slug                 | Web Component                          | React                                      | Angular                                                    | 핵심 속성 · 비고                                                                                                 |
| -------------------- | -------------------------------------- | ------------------------------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `sidebar-navigation` | `<rbui-sidebar-navigation>`            | `SidebarNavigation`, `...Group`, `...Item` | `RbuiSidebarNavigation`                                    | `.rbui-sidebar-navigation-{body,group,heading,list,item,icon,label}`, `aria-current="page"`, `collapsed`, `size` |
| `breadcrumb`         | `<rbui-breadcrumb>`                    | `Breadcrumb`                               | `RbuiBreadcrumb`                                           | 마지막 항목 자동 `aria-current="page"`, `size="s\|m\|l"`                                                         |
| `tabs`               | `<rbui-tabs>`                          | `Tabs`, `TabsList`, `TabsTab`, `TabsPanel` | `RbuiTabs`, `RbuiTabsList`, `RbuiTabsTab`, `RbuiTabsPanel` | `variant="plain\|filled"`, `size`, `orientation="horizontal\|vertical"`, `slot="tab"` + `data-panel`             |
| `card`               | `<rbui-card>`                          | `Card`                                     | `RbuiCard`                                                 | `variant`(기본 `outlined`), `size="s\|m\|l"`, `material`, `slot="media"\|"header"\|"footer"`, `.rbui-card-link`  |
| `table`              | `<rbui-table>`                         | `Table`, `TableSortButton`                 | `RbuiTable`                                                | 네이티브 `<table>` + 가로 스크롤 래퍼. `size`, `striped`, `sticky-header`, `data-align="end"`                    |
| `badge`              | `<rbui-badge>`                         | `Badge`                                    | `RbuiBadge`                                                | `color`, `variant`(기본 `filled`), `size="xs\|s\|m\|l"`, `shape="pill\|rounded"`, `slot="start"\|"end"`          |
| `divider`            | `<rbui-divider>`                       | `Divider`                                  | `RbuiDivider`                                              | `orientation="horizontal\|vertical"`, `variant="solid\|dashed\|dotted\|wavy"`, `decorative`                      |
| `avatar`             | `<rbui-avatar>`, `<rbui-avatar-group>` | `Avatar`, `AvatarGroup`                    | `RbuiAvatar`, `RbuiAvatarGroup`                            | `src`, `name`, `initials`, `color`, `size="xs\|s\|m\|l\|xl"`, `shape="circle\|rounded"`                          |

> React/Web Components 전체 타입·속성 기계 판독 파일: `@rebap-ui/web-components/llms.txt`, `@rebap-ui/react/api.json`.
