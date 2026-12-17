// 사이트가 기억하는 배율 선택. 기본값("100")은 저장하지 않고 루트 속성을 지운다.
export const SCALE = {
  storageKey: "hkui-site-scale",
  attribute: "hkuiScale",
  fallback: "100",
  label: "배율",
  options: [
    { value: "90", label: "90%" },
    { value: "95", label: "95%" },
    { value: "100", label: "100%" },
    { value: "105", label: "105%" },
    { value: "110", label: "110%" },
  ],
} as const;
