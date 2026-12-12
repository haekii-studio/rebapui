# 0043. 복합 상호작용은 Zag.js 하나로 맞추고, 프레임워크 중립 코어 `@rebapui/core`를 낸다

- 날짜: 2026-12-10
- 상태: 채택
- 관련 결정: [0021](0021-web-components-first-and-separate-adapters.md) · [0022](0022-npm-package-names.md) · [0024](0024-three-implementations-and-component-doc.md) · [0042](0042-assets-package.md)(CSS가 먼저이고 세 구현이 서로를 감싸지 않는다는 0021·0024의 원칙은 그대로 두고, 0024가 구현마다 따로 고른 헤드리스 라이브러리를 하나로 바꾼다. 패키지 이름과 서브패스 내보내기는 0022·0042를 따른다)

## 배경

[0024](0024-three-implementations-and-component-doc.md)는 세 구현이 각자 프레임워크에 맞는 헤드리스 라이브러리를 쓰게 했다. 웹 컴포넌트는 Zag.js(`@zag-js/*`), React는 Base UI(`@base-ui/react`), Angular는 Angular Aria·CDK(`@angular/aria`·`@angular/cdk`)다. 같은 CSS와 같은 시나리오 테스트로 겉모습과 큰 동작은 맞췄지만, 복합 상호작용이 늘수록 세 엔진의 차이가 쌓였다.

- **키보드·초점 규칙이 엔진마다 다르다.** 콤보박스의 열기 조건, 메뉴의 타이핑 검색, 탭의 비활성 건너뛰기를 구현마다 다른 옵션 이름으로 맞추거나, 엔진이 지원하지 않는 부분을 어댑터가 직접 메웠다.
- **위치 계산이 셋이다.** 툴팁·메뉴·콤보박스 목록의 간격과 뒤집기를 엔진별 옵션(`gutter`·`sideOffset` 등)으로 따로 적어, 한쪽만 고치면 세 구현이 어긋났다.
- **우회 코드가 구현마다 다르다.** 엔진 버그나 빈틈을 메운 코드가 세 패키지에 다른 모양으로 남아, 한 곳에서 고친 문제가 다른 구현에서 다시 나왔다.
- **순수 도우미가 세 벌이다.** 날짜 계산(`date`), 아바타 이니셜, 바텀 시트 끌어 닫기, 아이콘 전용 판단은 같은 내용을 세 패키지가 따로 들고 있어, 고칠 때마다 세 번 옮겨야 했다.

## 결정

1. **CSS가 먼저이고 세 구현을 나란히 두는 원칙은 그대로다.** 생김새는 `@rebapui/styles`의 `.rbui-*` 클래스와 토큰이 맡고, 웹 컴포넌트·React·Angular는 서로를 감싸지 않으며 서로에게 의존하지 않는다([0021](0021-web-components-first-and-separate-adapters.md) · [0024](0024-three-implementations-and-component-doc.md)).
2. **복합 상호작용 여섯 가지는 Zag.js 하나로 돌린다.** 콤보박스(`combobox`), 드롭다운 메뉴(`dropdown-menu`), 툴팁(`tooltip`), 탭(`tabs`), 토스트(`toast`), 날짜 선택기 팝업(`date-picker`)의 상태 기계·키보드·ARIA·위치 계산(Floating UI)을 `@zag-js/*` 상태 기계로 맞춘다. 토스트도 Zag 토스트 기계(저장소·알림판·토스트 하나)로 돌린다. 0024가 정한 구현별 헤드리스 선택(React의 `@base-ui/react`, Angular의 `@angular/aria`·`@angular/cdk`)을 대체한다.
   - 각 구현은 같은 기계를 자기 프레임워크 바인딩으로 돌린다. 웹 컴포넌트는 `@zag-js/vanilla`, React는 `@zag-js/react`처럼 바인딩은 어댑터 패키지가 의존한다.
3. **단순하거나 브라우저가 이미 해 주는 컴포넌트는 외부 헤드리스 없이 둔다.** 버튼·모달 다이얼로그·얼럿 다이얼로그·드로어·바텀 시트·팝오버·텍스트 필드·텍스트 영역·필드·체크박스·스위치·라디오 그룹·셀렉트·카드·배지·구분선·아바타·브레드크럼·표·사이드바 내비게이션·빈 상태 등 26가지 안팎은 표준 HTML 요소(`dialog`·`popover` 속성·`select` 등)와 ARIA, CSS로 만든다.
4. **프레임워크와 무관한 코어 패키지 `@rebapui/core`(`packages/core`)를 공개 패키지로 낸다.** MIT, `sideEffects: false`이고, 쓰는 만큼만 가져가도록 서브패스로 내보낸다.
   - 상태 기계 프리셋: `@rebapui/core/combobox` · `/dropdown-menu` · `/tooltip` · `/tabs` · `/toast` · `/popover`. 각 모듈은 Zag 기계(`machine`·`connect` 등)를 다시 내보내고, 세 구현이 함께 쓸 기본값(위치·지연·방향·알림판 설정)과 도우미(콤보박스 목록 모음과 거르기, rbui 토스트 옵션 → Zag 옵션 변환)를 더한다.
   - 순수 도우미: `@rebapui/core/date` · `/initials` · `/sheet-gestures` · `/icon-only`. 세 패키지에 복제되어 있던 것을 한 곳으로 모아 하나의 원천으로 삼는다.
   - 코어는 Zag 기계 패키지(`@zag-js/combobox` 등)에만 의존하고, 프레임워크 바인딩이나 `@rebapui/styles`에는 의존하지 않는다. 토스트 색·재질처럼 계약과 같은 값이 필요하면 같은 값의 독립 유니온 타입을 둔다.
5. **패키지 의존은 한 방향으로만 흐른다.**
   - 0층: `@rebapui/styles`, `@rebapui/assets`
   - 1층: `@rebapui/core`
   - 2층: `@rebapui/web-components`, `@rebapui/react`, `@rebapui/angular`(나란히, 서로 의존하지 않음)
   - 3층: `apps/site`, `apps/preview-angular`

## 기각한 대안

- **웹 컴포넌트 하나로 만들고 React·Angular는 감싸기만 하는 안**: 0021이 정한 프레임워크별 네이티브 어댑터를 버리게 된다. React 라우터의 `render` 합성이나 원래 요소에 붙는 Angular 디렉티브처럼 각 프레임워크에서 자연스러운 쓰임을 잃고, 폼·초점·서버 렌더링이 웹 컴포넌트 경계에서 다시 문제가 된다.
- **세 헤드리스 엔진(Base UI · Angular Aria/CDK · Zag)을 계속 함께 두는 안**: 같은 컴포넌트의 키보드·ARIA·위치 계산과 우회 코드가 엔진마다 어긋난 채 쌓인다. 컴포넌트가 늘수록 같은 동작임을 시나리오 테스트만으로 지키는 비용이 커진다.
- **토스트만 따로 만든 타이머 저장소로 두는 안**: 지금 웹 컴포넌트가 쓰는 방식이고 가볍지만, 복합 여섯 가지 중 하나만 다른 엔진이 된다. 대기열·쌓기·올려 두거나 초점이 들어가 있는 동안 멈추기 같은 상태를 세 구현이 각자 다시 만들게 되어, Zag 토스트 기계로 맞추는 쪽을 골랐다.
- **`@rebapui/core`를 비공개 내부 패키지로 두고 어댑터마다 번들에 넣는 안**: React·Angular를 쓰는 앱에서 같은 코어가 어댑터마다 중복으로 실리고, 서브패스 단위로 필요한 것만 가져가는 트리셰이킹 이점을 잃는다. 어댑터 두 개를 함께 쓰는 앱에서는 같은 기계 코드가 두 번 들어간다.

## 결과

- 복합 상호작용의 동작 차이는 세 구현의 엔진 차이가 아니라 바인딩 차이만 남는다. 기본값과 변환 규칙은 `@rebapui/core`를 고치면 세 구현에 함께 반영된다.
- React는 `@base-ui/react`, Angular는 `@angular/aria`·`@angular/cdk` 의존을 걷어 낸다. 세 어댑터의 전환은 어댑터별로 나눠 진행하고, 그동안 기존 구현과 시나리오 테스트는 그대로 둔다.
- 쓰는 쪽은 어댑터와 함께 `@rebapui/core`를 의존성으로 받는다. 코어는 원천(`src/*.ts`)으로 개발하고, 배포할 때만 `tsc`로 `dist/`의 `.js`·`.d.ts`를 만든다.
- Zag의 기본값 중 rbui와 다른 것(성공 토스트 2000ms, 알림판 간격 16px, 탭을 떠나면 멈추기 등)은 코어의 기본값이 덮는다. Zag 판을 올릴 때는 코어의 단위 테스트가 기본값과 변환 결과를 지킨다.
