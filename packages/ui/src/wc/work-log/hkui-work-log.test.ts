import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiWorkLog } from "./hkui-work-log";

afterEach(() => {
  document.body.replaceChildren();
});

describe("hkui-work-log", () => {
  it("한 줄 요약으로 접혀 있다가 누르면 단계 목록이 열리고 접근성 위반이 없다", async () => {
    const [host] = (await mount(`
      <hkui-work-log summary="도구 2건 실행 · 1.2초" status="done">
        <li class="hkui-work-log-item" data-status="done">
          <div class="hkui-work-log-item-content">
            <div class="hkui-work-log-item-row">
              <span class="hkui-work-log-item-label">search_docs("policy")</span>
              <span class="hkui-work-log-item-meta">120ms</span>
            </div>
          </div>
        </li>
      </hkui-work-log>
    `)) as [HkuiWorkLog];

    const details = host.querySelector<HTMLDetailsElement>(".hkui-work-log")!;
    const summary = details.querySelector<HTMLElement>(".hkui-work-log-summary")!;
    expect(details.open).toBe(false);
    expect(details.dataset.status).toBe("done");
    expect(details.querySelectorAll(".hkui-work-log-item")).toHaveLength(1);
    expect(await axeViolations()).toEqual([]);

    summary.click();
    await host.updateComplete;
    expect(details.open).toBe(true);
    expect(await axeViolations()).toEqual([]);
  });

  it("running 상태에서는 진행 스피너 표시를 그린다", async () => {
    const [host] = (await mount(`
      <hkui-work-log summary="문서 조회 중…" status="running" open>
        <li class="hkui-work-log-item" data-status="running">
          <span class="hkui-work-log-item-label">fetch_policy()</span>
        </li>
      </hkui-work-log>
    `)) as [HkuiWorkLog];

    expect(host.querySelector(".hkui-work-log-spinner")).not.toBeNull();
    expect(await axeViolations()).toEqual([]);
  });
});
