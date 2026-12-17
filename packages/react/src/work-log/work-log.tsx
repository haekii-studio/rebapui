import type { Contract } from "@haekii-studio/ui/contract";
import type { DetailsHTMLAttributes, ReactNode, SyntheticEvent } from "react";
import { useIconSvg } from "../shared/icons.js";

type WorkLogContract = Contract["workLog"];

/** 작업 로그에 넣는 단계 항목 하나의 정보. */
export interface WorkLogItemData {
  id?: string;
  label: string;
  status?: WorkLogContract["status"];
  meta?: ReactNode;
  detail?: ReactNode;
}

/** 작업 로그 속성. 이 인터페이스에 직접 적은 속성이 문서 속성 표가 된다. */
export interface WorkLogProps extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "onToggle"> {
  /** 접힌 상태에 보여 줄 한 줄 요약 문구 */
  summary: ReactNode;
  /**
   * 전체 작업 상태
   * @default "done"
   */
  status?: WorkLogContract["status"];
  /**
   * 글자와 간격 크기
   * @default "m"
   */
  size?: WorkLogContract["size"];
  /** 단계 목록 데이터. 직접 <li> 자식을 넣는 대신 배열로 넘길 수 있다 */
  items?: readonly WorkLogItemData[];
  /** 처음부터 펼쳐 둘지 여부(비제어) */
  defaultOpen?: boolean;
  /** 열림 상태가 바뀔 때 호출한다 */
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/**
 * 작업 로그. 도구 호출이나 처리 단계를 한 줄 요약으로 접어 두고 누르면 단계 목록을 펼친다.
 */
export function WorkLog({
  summary,
  status,
  size,
  items,
  open,
  defaultOpen,
  onOpenChange,
  className,
  children,
  ...rest
}: WorkLogProps) {
  const chevronSvg = useIconSvg("chevron-right");
  const checkSvg = useIconSvg("check");
  const warningSvg = useIconSvg("warning");
  const dangerSvg = useIconSvg("danger");

  const handleToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    onOpenChange?.(event.currentTarget.open);
  };

  const renderStatusIcon = (itemStatus: WorkLogContract["status"] = "done") => {
    if (itemStatus === "running") {
      return <span className="hkui-work-log-spinner" />;
    }
    const markup =
      itemStatus === "warning" ? warningSvg : itemStatus === "danger" ? dangerSvg : checkSvg;
    return <span dangerouslySetInnerHTML={{ __html: markup }} />;
  };

  return (
    <details
      {...rest}
      className={className ? `hkui-work-log ${className}` : "hkui-work-log"}
      data-status={status}
      data-size={size}
      open={open ?? defaultOpen}
      onToggle={handleToggle}
    >
      <summary className="hkui-work-log-summary">
        {status === "running" && (
          <span className="hkui-work-log-indicator" aria-hidden="true">
            <span className="hkui-work-log-spinner" />
          </span>
        )}
        {(status === "warning" || status === "danger") && (
          <span
            className="hkui-work-log-indicator"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: status === "warning" ? warningSvg : dangerSvg }}
          />
        )}
        <span className="hkui-work-log-label">{summary}</span>
        <span
          className="hkui-work-log-caret"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: chevronSvg }}
        />
      </summary>
      <ul className="hkui-work-log-list">
        {items?.map((item, index) => {
          const itemStatus = item.status ?? "done";
          return (
            <li
              key={item.id ?? `${item.label}-${index}`}
              className="hkui-work-log-item"
              data-status={itemStatus}
            >
              <span className="hkui-work-log-item-icon" aria-hidden="true">
                {renderStatusIcon(itemStatus)}
              </span>
              <div className="hkui-work-log-item-content">
                <div className="hkui-work-log-item-row">
                  <span className="hkui-work-log-item-label">{item.label}</span>
                  {item.meta !== undefined && (
                    <span className="hkui-work-log-item-meta">{item.meta}</span>
                  )}
                </div>
                {item.detail !== undefined && (
                  <div className="hkui-work-log-item-detail">{item.detail}</div>
                )}
              </div>
            </li>
          );
        })}
        {children}
      </ul>
    </details>
  );
}
