import type { Contract } from "@haekii-studio/ui/contract";
import type { HTMLAttributes, ReactNode, Ref } from "react";

type ChatThreadContract = Contract["chatThread"];

/** 채팅 스레드 속성. 이 인터페이스에 직접 적은 속성이 문서 속성 표가 된다. */
export interface ChatThreadProps extends HTMLAttributes<HTMLElement> {
  /**
   * 중앙 읽기 열의 최대 폭
   * @default "m"
   */
  size?: ChatThreadContract["size"];
  /** 빈 대화 상태. emptyContent와 composer를 세로 가운데에 모은다 */
  empty?: boolean;
  /**
   * 스레드 영역의 접근성 이름(aria-label)
   * @default "대화"
   */
  label?: string;
  /** 상단 안내 띠 자리 */
  header?: ReactNode;
  /** 비어 있을 때 중앙에 표시할 인사말·시작 제안 */
  emptyContent?: ReactNode;
  /** 하단 고정(또는 빈 화면 중앙) 입력기 자리 */
  composer?: ReactNode;
  /** 스크롤 뷰포트 요소 참조 */
  viewportRef?: Ref<HTMLDivElement>;
  children?: ReactNode;
}

/**
 * 채팅 스레드. 대화 목록과 입력기를 중앙 읽기 폭에 맞춰 배치하고, 빈 대화 상태에서는 인사말과 입력기를 화면 가운데에 모은다.
 */
export function ChatThread({
  size,
  empty,
  label = "대화",
  header,
  emptyContent,
  composer,
  viewportRef,
  className,
  children,
  ...rest
}: ChatThreadProps) {
  return (
    <section
      {...rest}
      className={className ? `hkui-chat-thread ${className}` : "hkui-chat-thread"}
      data-size={size}
      data-empty={empty ? "" : undefined}
      aria-label={rest["aria-label"] ?? (rest["aria-labelledby"] ? undefined : label)}
    >
      {header !== undefined && <div slot="header">{header}</div>}
      <div ref={viewportRef} className="hkui-chat-thread-viewport">
        <div className="hkui-chat-thread-stream" aria-live="polite">
          {children}
        </div>
      </div>
      {emptyContent !== undefined && <div slot="empty">{emptyContent}</div>}
      {composer !== undefined && <div slot="composer">{composer}</div>}
    </section>
  );
}
