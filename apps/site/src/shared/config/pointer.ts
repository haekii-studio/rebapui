// 사이트가 기억하는 입력 방식 선택. 기본값("auto")은 저장하지 않고 루트 속성을 지워 기기의 입력 방식(마우스·터치)을 따르게 한다.
export const POINTER = {
  storageKey: "hkui-site-pointer",
  attribute: "hkuiPointer",
  fallback: "auto",
  label: "입력 방식",
  options: [
    { value: "auto", label: "자동" },
    { value: "fine", label: "마우스" },
    { value: "coarse", label: "터치" },
  ],
} as const;
