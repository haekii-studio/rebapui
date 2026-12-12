# compact 어댑터 묶음 제거

## 맥락

`packages/ui-react/src/compact/`에 기본 어댑터와 다른 생김새의 어댑터 16개(2,066줄)가 있었고, 레시피 19개에 `compact` 변형이 따로 있었다. 검증 앱에는 시연 없이 목록 표시만 있었고, 기본 컴포넌트 일부(calendar, command-palette, input-group, sheet)가 compact 구현을 가져다 썼다. 밀도 설정을 지운 뒤(ADR 0005) 이 묶음을 따로 관리할 이유가 남지 않았다.

## 결정

compact 어댑터 폴더, 레시피의 `compact*` 변형, 버튼의 `compact*` 크기, Checkbox·Switch·Textarea의 `appearance="compact"`, 검증 앱의 `hasCompact` 표시를 지운다. compact를 쓰던 기본 컴포넌트는 기본 어댑터를 쓴다. 버튼의 `xs`·`icon-xs`·`icon-sm`·`icon-lg` 크기는 기본 레시피에 남긴다. 어댑터는 레시피 하나에 한 벌이다.

## 검토한 대안

- **유지하고 검증 대상에 포함**: 검증할 것이 45종에서 59벌로 늘고 레시피를 고칠 때마다 두 벌을 맞춰야 해서 기각.
- **글래스 적용 단계까지 보류**: 떠 있는 면이 compact 쪽에도 있어 글래스를 두 벌에 입힐지 다시 정해야 해서 기각.
