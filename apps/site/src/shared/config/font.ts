// 사이트가 기억하는 글꼴 선택. 디자인 시스템의 글꼴 칸(ref)에 고른 글꼴 이름을 덮어쓰고, 그 글꼴 파일을 불러온다.
// 기본값("theme")은 저장하지 않고 루트 속성을 지워 테마가 정한 글꼴을 따르게 한다.
const googleFont = (family: string) =>
  `https://fonts.googleapis.com/css2?family=${family}&display=swap`;

const SUIT = {
  family: '"SUIT Variable", system-ui, sans-serif',
  href: "https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/variable/woff2/SUIT-Variable.css",
};

const NOTO_SERIF = {
  family: '"Noto Serif KR", serif',
  href: googleFont("Noto+Serif+KR:wght@400;600;700"),
};

const FONT_BODY = {
  storageKey: "hkui-site-font-body",
  attribute: "siteFontBody",
  slot: "--hkui-thm-font-sans",
  fallback: "theme",
  label: "본문 글꼴",
  options: [
    { value: "theme", label: "기본" },
    { value: "suit", label: "SUIT", ...SUIT },
    { value: "noto-serif", label: "명조", ...NOTO_SERIF },
  ],
} as const;

const FONT_HEADING = {
  storageKey: "hkui-site-font-heading",
  attribute: "siteFontHeading",
  slot: "--hkui-thm-font-heading",
  fallback: "theme",
  label: "제목 글꼴",
  options: [
    { value: "theme", label: "기본" },
    { value: "suit", label: "SUIT", ...SUIT },
    { value: "noto-serif", label: "명조", ...NOTO_SERIF },
  ],
} as const;

// 영문 글꼴은 한글이 없으므로 목록 맨 앞에 붙어 영문·숫자만 바꾼다(조립은 디자인 시스템 sys 토큰이 한다).
const FONT_LATIN = {
  storageKey: "hkui-site-font-latin",
  attribute: "siteFontLatin",
  slot: "--hkui-thm-font-latin",
  fallback: "theme",
  label: "영문 글꼴",
  options: [
    { value: "theme", label: "기본" },
    {
      value: "inter",
      label: "Inter",
      family: "Inter",
      href: googleFont("Inter:wght@400;500;600;700"),
    },
    {
      value: "geist",
      label: "Geist",
      family: "Geist",
      href: googleFont("Geist:wght@400;500;600;700"),
    },
    {
      value: "source-serif",
      label: "세리프",
      family: '"Source Serif 4"',
      href: googleFont("Source+Serif+4:wght@400;600;700"),
    },
  ],
} as const;

export const FONTS = [FONT_BODY, FONT_HEADING, FONT_LATIN];

// 고른 값마다 루트 속성 선택자로 글꼴 칸을 덮어쓰는 규칙. 레이어 밖에 두어 테마 레이어보다 앞선다.
export const FONT_CSS = FONTS.flatMap((font) =>
  font.options.flatMap((option) =>
    "family" in option
      ? [`:root[data-${toKebab(font.attribute)}="${option.value}"]{${font.slot}:${option.family}}`]
      : [],
  ),
).join("\n");

function toKebab(name: string) {
  return name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}
