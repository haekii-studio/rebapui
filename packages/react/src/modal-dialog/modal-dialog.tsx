import type { Contract } from "@haekii-studio/ui/contract";
import type { DialogHTMLAttributes, ReactNode, Ref } from "react";

type ModalDialogContract = Contract["modalDialog"];

/** 모달 다이얼로그 속성. 이 인터페이스에 직접 적은 속성이 문서 속성 표가 된다. */
export interface ModalDialogProps extends DialogHTMLAttributes<HTMLDialogElement> {
  /** 여는 버튼이 commandfor로 가리킬 id */
  id: string;
  /**
   * 창 폭
   * @default "m"
   */
  size?: ModalDialogContract["size"];
  /**
   * 창의 세로 위치. top은 위쪽 여백에 고정해 높이가 변해도 상단이 흔들리지 않는다
   * @default "center"
   */
  placement?: ModalDialogContract["placement"];
  /** 면의 재질. 생략하면 불투명(solid)을 쓰고, 지정할 때만 재질을 입힌다 */
  material?: ModalDialogContract["material"];
  /** 창 이름(aria-label) */
  label: string;
  children?: ReactNode;
  ref?: Ref<HTMLDialogElement>;
}

/**
 * 모달 다이얼로그. 웹 컴포넌트와 같이 진짜 모달 `<dialog class="hkui-modal-dialog">`를 그린다.
 * 여는 버튼에 command="show-modal" commandfor={id}를 주거나 ref로 showModal()을 부른다.
 * 초점 가두기·뒤 화면 비활성·Esc 닫기는 브라우저 dialog가 맡는다.
 */
export function ModalDialog({
  id,
  size,
  placement,
  material,
  label,
  className,
  children,
  ...rest
}: ModalDialogProps) {
  return (
    <dialog
      {...rest}
      id={id}
      className={className ? `hkui-modal-dialog ${className}` : "hkui-modal-dialog"}
      data-size={size}
      data-placement={placement}
      data-material={material}
      // React가 아직 모르는 속성이라 소문자 그대로 넘긴다. 가림막을 눌러도 닫히게 한다.
      {...{ closedby: "any" }}
      aria-label={label}
    >
      {children}
    </dialog>
  );
}
