# 0061. 세 내장 테마의 테두리 색을 박스 경계선으로 통일하고 셀렉트·드롭다운 꺾쇠를 선형 아이콘으로 바꾼다

- 날짜: 2026-12-19
- 상태: 채택
- 대체 대상: [0032](0032-theme-line-strength.md)와 [0055](0055-modern-default-and-retro-theme.md)의 내장 테마 `border-strength` 기본값(`modern 16%`, `retro 80%`, `soft 12%`)

## 맥락

실제 제품 화면(툴바·필터·카드 목록)에서 카드·구분선 같은 박스 경계(`--hkui-sys-color-surface-border`, 라이트 `neutral-90` · 다크 `neutral-30`) 바로 옆에 텍스트 필드·셀렉트·테두리 버튼(`--hkui-sys-color-neutral-border-loud`)이 놓이면, `border-strength` 혼합 때문에 조작 요소 테두리만 유독 진해져 시각적 이질감과 선 밀도가 커졌다.

또한 `Select`는 Chromium `appearance: base-select`에서 브라우저 기본 `::picker-icon` 채움 삼각형(`▼`)을 그대로 노출하고 폴백도 채움 삼각형 그라디언트를 써서, 얇은 선형 아이콘 체계와 어울리지 않았다.

## 결정

1. **내장 세 테마(`modern`, `retro`, `soft`) 모두 `--hkui-thm-border-strength: 0%`로 통일한다.**
   - 중립 `neutral-border-loud`는 바닥이 `neutral-border-quiet`(= `surface-border`)이므로, 세 테마 모두에서 폼 입력·셀렉트·콤보박스·날짜 선택기·체크박스·라디오·중립 테두리 버튼의 평소 테두리가 카드·박스 경계선과 정확히 같은 연한 색으로 맞춰진다.
   - 고대비 외곽선이 꼭 필요한 소비자는 커스터마이징이나 CSS 덮어쓰기로 `--hkui-thm-border-strength`를 올려 조절할 수 있도록 토큰 축 자체는 유지한다.
2. **의미 색(`brand`·`success`·`warning`·`danger`)의 `border-loud` 바닥은 `border-normal`(라이트 80·다크 40)로 둔다.**
   - `border-strength: 0%`에서도 `[aria-invalid="true"]` 오류 테두리, 색 있는 `outlined` 버튼·배지·콜아웃, 강조 표시가 흐려지거나 `border-normal`보다 연해지지 않게 지킨다.
3. **셀렉트·콤보박스·캐럿 버튼·달력 이동 버튼의 화살표를 둥근 끝 선형 꺾쇠(`chevron`)로 통일한다.**
   - `Select`는 `appearance: base-select` 환경에서 `::picker-icon`의 `content: ""`와 SVG 알파 마스크(`background-color: var(--_icon)`)로 기본 채움 삼각형(`▼`)을 대체하고, 미지원 브라우저 폴백도 채움 삼각형 대신 두 대각선 스트로크로 그린다.
   - `Combobox` 트리거, `Button[data-with-caret]`, `DatePicker` 월 이동 버튼도 같은 기하와 스트로크 굵기의 마스크 꺾쇠로 맞춘다.

## 기각한 대안

- **제품 앱 CSS에서 폼 테두리만 개별 덮어쓰기**: 디자인 시스템 자체의 토큰 불일치를 방치하게 되므로 기각.
- **`--hkui-thm-border-strength` 토큰 삭제**: 고대비 커스터마이징 경로를 유지하면서도 기본값 `0%`로 목적을 깔끔히 달성할 수 있어 토큰 축은 유지.
- **색 리터럴(`#...`)을 포함한 SVG data URL을 `background-image`에 넣기**: 컴포넌트 CSS 색 리터럴 금지 규약(`docs/guides/css.md`)과 라이트/다크 자동 대응에 어긋나므로 알파 `mask` + 시스템 토큰 `background-color`와 폴백 스트로크 그라디언트를 채택.
