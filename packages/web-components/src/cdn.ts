// CDN 진입점. 디자인 시스템 CSS를 문서에 넣고 태그를 모두 등록한다.
// 외부 스타일시트를 막는 환경(예: AI가 만드는 아티팩트)에서도 <script> 한 줄로 동작하게 하려는 것이다.
import stylesCss from "@haekii-studio/ui-styles/css?inline";
import { adoptStyles } from "./shared/adopt-styles";

adoptStyles("hkui-styles", stylesCss);

export * from "./index";
