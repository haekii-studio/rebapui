import "@haekii-studio/ui/styles.css";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { WorkLog } from "./work-log";

describe("WorkLog", () => {
  it("단계 목록을 펼치고 접으며 접근성 규칙 위반이 없다", async () => {
    const { container } = await render(
      <main>
        <WorkLog
          summary="도구 2건 실행 · 1.2초"
          status="done"
          items={[
            { label: 'search_docs("policy")', status: "done", meta: "120ms" },
            { label: 'read_doc("release")', status: "warning", detail: "일부 캐시 사용" },
          ]}
        />
      </main>,
    );
    const details = container.querySelector<HTMLDetailsElement>(".hkui-work-log")!;
    expect(details.open).toBe(false);
    expect(details.querySelectorAll(".hkui-work-log-item")).toHaveLength(2);
    expect((await axe.run(container)).violations).toEqual([]);

    details.querySelector<HTMLElement>(".hkui-work-log-summary")!.click();
    expect(details.open).toBe(true);
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
