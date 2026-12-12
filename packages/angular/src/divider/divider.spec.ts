import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import axe from "axe-core";
import { RbuiDivider } from "./divider";

@Component({
  imports: [RbuiDivider],
  template: `
    <main>
      <hr rbuiDivider />
      <hr rbuiDivider decorative />
      <div rbuiDivider><span>또는</span></div>
      <div style="display: flex">
        <span>보기</span>
        <div rbuiDivider orientation="vertical"></div>
        <span>정렬</span>
      </div>
      <div rbuiDivider orientation="vertical" decorative></div>
      <hr rbuiDivider variant="dashed" />
      <div rbuiDivider variant="wavy"><span>또는</span></div>
      <div rbuiDivider orientation="vertical" variant="dotted"></div>
    </main>
  `,
})
class Host {}

const render = async () => {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
};

describe("RbuiDivider", () => {
  it("hr은 원래 구분선 역할을 두고, 꾸밈 선만 읽지 않게 한다", async () => {
    const [line, decorative] = (await render()).querySelectorAll<HTMLElement>(
      "hr:not([data-variant])",
    );
    expect(line.className).toBe("rbui-divider");
    expect(line.hasAttribute("role")).toBe(false);
    expect(line.hasAttribute("aria-hidden")).toBe(false);
    expect(decorative.getAttribute("aria-hidden")).toBe("true");
  });

  it("div는 separator 역할과 방향을 받는다", async () => {
    const [labeled, vertical, decorative] = (await render()).querySelectorAll<HTMLElement>(
      "div[rbuiDivider]:not([data-variant])",
    );
    expect(labeled.getAttribute("role")).toBe("separator");
    expect(labeled.hasAttribute("aria-orientation")).toBe(false);
    expect(labeled.textContent).toBe("또는");
    expect(vertical.getAttribute("role")).toBe("separator");
    expect(vertical.getAttribute("aria-orientation")).toBe("vertical");
    expect(vertical.dataset["orientation"]).toBe("vertical");
    expect(decorative.getAttribute("role")).toBe("none");
    expect(decorative.hasAttribute("aria-orientation")).toBe(false);
  });

  it("선 모양을 data-variant로 넘기고, 주지 않으면 속성을 달지 않는다", async () => {
    const root = await render();
    const dashed = root.querySelector<HTMLElement>("hr[data-variant]")!;
    expect(dashed.dataset["variant"]).toBe("dashed");
    const [wavy, dotted] = root.querySelectorAll<HTMLElement>("div[rbuiDivider][data-variant]");
    expect(wavy.dataset["variant"]).toBe("wavy");
    expect(wavy.getAttribute("role")).toBe("separator");
    expect(wavy.textContent).toBe("또는");
    expect(dotted.dataset["variant"]).toBe("dotted");
    expect(dotted.dataset["orientation"]).toBe("vertical");
    expect(dotted.getAttribute("aria-orientation")).toBe("vertical");
    expect(root.querySelectorAll("[rbuiDivider]:not([data-variant])")).toHaveLength(5);
  });

  it("접근성 규칙을 어기지 않는다", async () => {
    const result = await axe.run(await render());
    expect(result.violations).toEqual([]);
  });
});
