import { getIcon, iconBody, type IconName, type IconVariant } from "@haekii-studio/ui/assets/icons";
import type { SVGAttributes } from "react";

/** 내장 Soft Squircle 아이콘 속성. */
export interface IconProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  "children" | "dangerouslySetInnerHTML" | "name"
> {
  /** 내장 Soft Squircle 아이콘 이름(80종) */
  name: IconName;
  /**
   * 아이콘 표현
   * @default "linear"
   */
  variant?: IconVariant;
  /** 크기(px 숫자나 CSS 길이 문자열). 생략하면 바깥 CSS 크기를 따른다 */
  size?: number | string;
  /**
   * 선 굵기
   * @default 1.5
   */
  strokeWidth?: number;
  /** 단독 의미 아이콘일 때 붙일 접근성 이름(role="img", aria-label). 생략하면 aria-hidden="true" */
  label?: string;
}

/**
 * 내장 Soft Squircle 아이콘(80종)을 `<svg>` 요소로 바로 그린다.
 * 색은 `currentColor`를 따르고, 방향성 아이콘에는 `data-flip-rtl`이 자동으로 붙는다.
 * 번들 경량화를 위해 `@haekii-studio/ui-react/icons` 서브패스로만 불러온다.
 */
export function Icon({
  name,
  variant = "linear",
  size,
  strokeWidth = 1.5,
  label,
  width,
  height,
  ...rest
}: IconProps) {
  const def = getIcon(name);
  const body = iconBody(name, variant);
  const a11y = label
    ? ({ role: "img", "aria-label": label } as const)
    : ({ "aria-hidden": true, focusable: "false" } as const);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={width ?? size}
      height={height ?? size}
      data-flip-rtl={def.flipRtl ? "" : undefined}
      {...a11y}
      {...rest}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}
