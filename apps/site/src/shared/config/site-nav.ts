import type { IconName } from "@haekii-studio/ui/assets/icons";
import { CATEGORIES } from "./categories";
import { COMPONENTS } from "./components";
import { PATTERN_GROUPS, PATTERNS } from "./patterns";

interface NavItem {
  href: string;
  label: string;
  icon?: IconName;
}

interface NavGroup {
  group: string;
  items: readonly NavItem[];
}

interface SiteSection {
  label: string;
  href: string;
  icon: IconName;
  /** 이 갈래에 속하는 주소 앞부분. 헤더 메뉴 강조와 사이드바 목록 고르기에 쓴다. */
  match: readonly string[];
  nav: readonly NavGroup[];
}

// 사이트의 큰 갈래와 갈래마다의 사이드바 목록. 만든 페이지만 넣는다.
// 문서는 사용법과 원리를, 컴포넌트는 개요와 컴포넌트 목록을, 에셋은 @haekii-studio/ui의 그림 자산을 다룬다.
// 아이콘은 메뉴 항목에 둔다. 컴포넌트 항목은 이름에 맞는 아이콘이 없는 경우가 많아 글자만 둔다.
export const SITE_SECTIONS: readonly SiteSection[] = [
  {
    label: "Docs",
    href: "/guide/introduction/",
    icon: "document",
    match: ["/guide/", "/tokens/"],
    nav: [
      {
        group: "시작하기",
        items: [
          { href: "/guide/introduction/", label: "소개", icon: "book" },
          { href: "/guide/installation/", label: "설치", icon: "download" },
          { href: "/guide/accessibility/", label: "접근성 · 적응형", icon: "accessibility" },
        ],
      },
      {
        group: "디자인 토큰",
        items: [
          { href: "/tokens/overview/", label: "구조", icon: "layers" },
          { href: "/tokens/color/", label: "색", icon: "palette" },
          { href: "/tokens/shape/", label: "모양", icon: "ruler" },
          { href: "/tokens/materials/", label: "재질과 입체감", icon: "layers" },
          { href: "/tokens/themes/", label: "테마와 프리셋", icon: "palette" },
          { href: "/tokens/font/", label: "글꼴", icon: "text" },
          { href: "/tokens/scale/", label: "배율", icon: "scale" },
        ],
      },
      {
        group: "웹 컴포넌트",
        items: [
          { href: "/guide/web-components/getting-started/", label: "시작하기", icon: "code" },
          {
            href: "/guide/web-components/page-settings/",
            label: "페이지 설정",
            icon: "sliders",
          },
          { href: "/guide/web-components/llms/", label: "LLM 안내 (llms.txt)", icon: "sparkles" },
        ],
      },
      {
        group: "프레임워크",
        items: [
          { href: "/guide/react/", label: "리액트", icon: "atom" },
          { href: "/guide/angular/", label: "앵귤러", icon: "shield" },
        ],
      },
    ],
  },
  {
    label: "Components",
    href: "/components/overview/",
    icon: "grid",
    match: ["/components/"],
    // 개요 다음에 분류마다 묶음을 둔다. 만든 컴포넌트가 없는 분류는 보이지 않는다.
    nav: [
      { group: "시작하기", items: [{ href: "/components/overview/", label: "개요" }] },
      ...CATEGORIES.map((category) => ({
        group: category.labelKo,
        items: COMPONENTS.filter((component) => component.category === category.id).map(
          ({ href, label }) => ({ href, label }),
        ),
      })).filter((group) => group.items.length > 0),
    ],
  },
  {
    label: "Patterns",
    href: "/patterns/overview/",
    icon: "layers",
    match: ["/patterns/"],
    // 개요 다음에 앱 셸 · 구획 · 페이지 묶음을 둔다. 만든 패턴이 없는 묶음은 보이지 않는다(ADR 0056).
    nav: [
      { group: "시작하기", items: [{ href: "/patterns/overview/", label: "개요", icon: "book" }] },
      ...PATTERN_GROUPS.map((group) => ({
        group: group.labelKo,
        items: PATTERNS.filter((pattern) => pattern.group === group.id).map(({ href, label }) => ({
          href,
          label,
        })),
      })).filter((group) => group.items.length > 0),
    ],
  },
  {
    label: "Assets",
    href: "/assets/overview/",
    icon: "shapes",
    match: ["/assets/"],
    // @haekii-studio/ui의 에셋 묶음. 묶음이 늘면 같은 규칙으로 항목을 더한다(ADR 0050 · 0054).
    nav: [
      { group: "시작하기", items: [{ href: "/assets/overview/", label: "개요", icon: "book" }] },
      {
        group: "묶음",
        items: [
          { href: "/assets/icons/", label: "아이콘", icon: "sparkles" },
          { href: "/assets/avatars/", label: "아바타", icon: "user" },
          { href: "/assets/empty-state/", label: "빈 상태 일러스트", icon: "image" },
        ],
      },
    ],
  },
  {
    label: "Customize",
    href: "/customize/",
    icon: "wand",
    match: ["/customize/"],
    // 작업대와 미리보기만 있는 한 화면이라 사이드바 목록이 없다.
    nav: [],
  },
];

/** 주소가 속한 갈래. 어느 갈래에도 속하지 않으면(예: 첫 화면) undefined. */
export const sectionOf = (path: string) =>
  SITE_SECTIONS.find((section) => section.match.some((prefix) => path.startsWith(prefix)));
