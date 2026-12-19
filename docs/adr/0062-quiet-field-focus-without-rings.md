# 0062. 입력·선택 필드와 클릭 전환 요소에서 외곽 초점 링을 제거하고 조용한 테두리 강조로 전환한다

- 날짜: 2026-12-19
- 상태: 채택

## 맥락

브라우저 규격상 `<input>`, `<textarea>`, `<select>`는 마우스 클릭만으로도 `:focus-visible`이 참이 되고, 복합 입력 래퍼(`.hkui-text-field-control`, `.hkui-combobox-control`, `.hkui-chat-composer`)는 `:focus-within`을 사용해 클릭할 때마다 파란 외곽 링(`--hkui-sys-focus-ring`)이 나타났다. 또한 `Tabs`·`ModalDialog`도 탭 클릭이나 모달 자동 초점 시 파란 링이 노출되어 화면이 번잡해졌다.

## 결정

1. **입력·선택 필드(`TextField`, `Textarea`, `Select`, `Combobox`, `DatePicker`, `ChatComposer`)는 외곽 초점 링을 제거(`outline: none`)한다.**
   - `outlined`는 초점 시 테두리 색만 중립 글자색 쪽으로 차분히 진하게(`color-mix`) 강조한다.
   - `filled`는 `surface-border`로 은은하게 경계만 잡으며, `plain`은 테두리와 링 없이 텍스트 커서(캐럿)만 노출한다.
   - 오류 상태(`[aria-invalid="true"]`)는 외곽 링 대신 테두리를 `danger-fill-loud`로 강조한다.
2. **클릭·자동 초점 시 링이 튀는 컨테이너(`Tabs` 탭·패널, `Table` 스크롤 상자, `ModalDialog`/`AlertDialog`/`Drawer`/`BottomSheet`/`Popover` 컨테이너)에서 외곽 링을 제거한다.**
3. **비입력 버튼·링크·선택자(`Button`, `Checkbox`, `Radio`, `Switch`, `SegmentedControl`, `SidebarNavigation`, 클릭 카드 등)는 마우스 클릭 시 링이 뜨지 않는 `:focus-visible`(키보드 Tab 탐색 전용)을 유지한다.**
4. **Windows 고대비 모드(`@media (forced-colors: active)`)에서는 입력·선택·탭에도 `Highlight` 외곽선을 유지해 고대비 접근성을 보장한다.**

## 기각한 대안

- **모든 컴포넌트에서 키보드 `:focus-visible`까지 전면 삭제**: 마우스 클릭 경험에는 차이가 없으면서 키보드 Tab 탐색만 완전히 막아 접근성 손실이 크므로, 클릭 시 링이 뜨는 입력·전환 요소만 외곽 링을 제거하고 버튼·링크의 키보드 전용 `:focus-visible`은 유지한다.
