// 사이트가 기억하는 컬러 스킴 선택. head 선적용 스크립트와 컬러 스킴 전환이 같은 키·값을 쓴다.
// 기본값("system")은 저장하지 않고 루트 속성을 지워 운영체제 설정을 따르게 한다.
export const COLOR_SCHEME = {
  storageKey: "hkui-site-color-scheme",
  attribute: "hkuiColorScheme",
  fallback: "system",
  label: "컬러 스킴",
  options: [
    { value: "system", label: "시스템", icon: "monitor" },
    { value: "light", label: "라이트", icon: "sun" },
    { value: "dark", label: "다크", icon: "moon" },
  ],
} as const;
