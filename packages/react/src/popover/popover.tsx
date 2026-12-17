import type { Contract } from "@haekii-studio/ui/contract";
import type { HTMLAttributes, ReactNode } from "react";

type PopoverContract = Contract["popover"];

/** 팝오버 속성. 이 인터페이스에 직접 적은 속성이 문서 속성 표가 된다. */
export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, "popover"> {
  /** 여는 버튼이 popoverTarget으로 가리킬 id */
  id: string;
  /** 면의 이름(aria-label) */
  label: string;
  /**
   * 기준 버튼 대비 열리는 방향. 화면이 좁으면 반대쪽으로 뒤집는다
   * @default "bottom"
   */
  placement?: PopoverContract["placement"];
  /** 면의 재질. 생략하면 테마 재질을 따른다 */
  material?: PopoverContract["material"];
  children?: ReactNode;
}

/**
 * 팝오버. 웹 컴포넌트와 같이 브라우저 popover 면(`<div class="hkui-popover" popover>`)을 그린다.
 * 여는 버튼에 popoverTarget={id}를 주면 열고 닫기·바깥 누르기·Esc 닫기를 브라우저가 맡는다.
 */
export function Popover({
  id,
  label,
  placement,
  material,
  className,
  children,
  ...rest
}: PopoverProps) {
  return (
    <div
      {...rest}
      id={id}
      className={className ? `hkui-popover ${className}` : "hkui-popover"}
      popover="auto"
      data-placement={placement}
      data-material={material}
      aria-label={label}
    >
      {children}
    </div>
  );
}
