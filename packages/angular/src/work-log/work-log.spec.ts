import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { HkuiWorkLog } from "./work-log";

@Component({
  imports: [HkuiWorkLog],
  template: `
    <details hkuiWorkLog summary="도구 2건 실행" status="running">
      <li class="hkui-work-log-item" data-status="running">
        <span class="hkui-work-log-item-label">search_docs("policy")</span>
      </li>
    </details>
  `,
})
class Host {}

describe("HkuiWorkLog", () => {
  it("원래 details를 작업 로그 마크업으로 만들고 스피너를 그린다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const details = (fixture.nativeElement as HTMLElement).querySelector<HTMLDetailsElement>(
      "details.hkui-work-log",
    )!;
    expect(details.dataset["status"]).toBe("running");
    expect(details.querySelector(".hkui-work-log-spinner")).not.toBeNull();
    expect(details.querySelectorAll(".hkui-work-log-item")).toHaveLength(1);
  });
});
