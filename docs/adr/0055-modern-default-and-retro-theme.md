# 0055. 슬레이트를 기본 테마 `modern`(모던)으로 승격하고, 각진 `retro`(레트로) 테마를 추가한다

- 날짜: 2026-12-17
- 상태: 채택
- 대체 대상: [0041](0041-optional-theme-presets.md)의 내장 테마 구성(옵트인 테마를 기본 번들 밖에 두고 `themes/*.css`에서 읽는 구조 자체는 유지)

## 배경

[0041](0041-optional-theme-presets.md)에서는 배율 `1.0`의 기본 테마(`default`)를 기본 번들에 두고, 업무 화면용 고밀도 배수(`scale-field: 0.82`, `scale-selector: 0.88`, `scale-space: 0.85`)를 적용한 `slate`를 옵트인 파일로 분리해 두었다.

실제 화면에서 써 보니 두 테마가 색·모서리·재질·테두리까지 모두 동일하고 크기 배수만 조금 다른 데다, 우리가 실제로 주력으로 쓰는 기준선은 오히려 정돈된 `slate` 쪽이었다. 두 무채색 테마를 나란히 유지하기보다, `slate`를 기본 테마로 승격하고, 대비되는 성격의 라운드 없는 각진 테마를 옵트인 프리셋으로 두는 편이 디자인 시스템의 표현 범위를 훨씬 잘 보여 준다.

## 결정

1. **기존 `slate`의 설정값을 기본 테마 `modern`(모던)으로 승격한다.**
   - `packages/ui/src/styles/themes/modern.css`를 기본 번들(`index.css` → `dist/hkui.css`)에 포함한다.
   - 선택자는 `:root, [data-hkui-theme="modern"]`으로 두어, 별도 속성 없이 바로 모던 테마가 적용되고 다른 테마 영역 안에서 `data-hkui-theme="modern"`으로 되돌릴 수도 있다.
   - 기존 `default.css`(배수 `1.0`)와 `slate.css`는 제거한다.
2. **라운드 없는 각진 옵트인 테마 `retro`(레트로)를 추가한다.**
   - `packages/ui/src/styles/themes/retro.css`(및 React·Angular 어댑터의 `themes/retro.css` 진입점)로 제공한다.
   - 모든 모서리를 `0px` 직각(`radius-box/field/selector: 0px`)으로 두고, 따뜻한 종이 톤 중립 색(`neutral-hue: 78, chroma: 0.02`)과 클래식 코발트 브랜드 색(`brand-hue: 256, chroma: 0.16`), 또렷한 테두리(`border-strength: 80%`), 평면(`depth: flat`)·불투명(`material: solid`)·노이즈 질감(`noise: on`), 모던보다 여유 있는 클래식 비율(`scale-field: 0.92`, `scale-selector: 0.94`, `scale-space: 0.95`)을 조합한다.
   - `0` 대신 단위 있는 `0px`를 사용해 `calc(var(--hkui-thm-radius-box) / 3)` 같은 길이 연산이 표준 CSS `<length>`로 계산되게 한다.
3. **사이트·커스터마이징 기본값을 `modern`으로 맞춘다.**
   - `THEMES` 정렬·헤더 테마 선택기·커스터마이징 기본 시작 테마·`PLAIN_SETTINGS` 기본값을 모두 `modern`에 맞추고, 크기·여백 슬라이더 간격을 `0.01`로 좁혀 `0.82`·`0.88`·`0.85`가 반올림 없이 표시되게 한다.

## 기각한 대안

- **`default` 이름을 그대로 두고 값만 `slate`로 바꾸는 안**: `default`라는 이름이 스타일의 성격을 설명하지 못해 `retro`와 나란히 놓았을 때 대비가 약해 기각.
- **기존 `default`를 `relaxed` 등으로 남겨 3개 테마를 유지하는 안**: 색·모서리·재질이 같은 테마를 크기 배수 차이만으로 두 개 유지할 실익이 작아(`data-hkui-scale`로 이미 전체 배율 조절 가능) 기각.

## 결과

- 별도 테마 파일 없이 `@haekii-studio/ui/styles.css`만 불러오면 즉시 `modern`(모던) 테마가 적용된다.
- 각진 레트로 스타일이 필요할 때 `@haekii-studio/ui/themes/retro.css`를 추가하고 `data-hkui-theme="retro"`를 건다.
- 확인 사이트의 테마 비교(`/tokens/themes/`), 배율 비교(`/tokens/scale/`), 입체감·그림자 비교(`/tokens/materials/`), 커스터마이징(`/customize/`)에서 `modern`과 `retro`의 대비가 한눈에 드러난다.
