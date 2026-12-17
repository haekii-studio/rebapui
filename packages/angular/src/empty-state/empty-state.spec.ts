import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import axe from "axe-core";
import { HkuiButton } from "../button/button";
import { HkuiEmptyState } from "./empty-state";

const ART =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="427"><rect width="640" height="427" fill="#888"/></svg>',
  );

@Component({
  imports: [HkuiButton, HkuiEmptyState],
  template: `
    <main>
      <div hkuiEmptyState [size]="size()">
        <div slot="illustration" data-art="drawing"><img [src]="art" alt="" /></div>
        <h2>아직 프로젝트가 없습니다</h2>
        <p>첫 프로젝트를 만들어 팀과 일정을 정리해 보세요.</p>
        <div slot="actions">
          <button hkuiButton color="brand">새 프로젝트</button>
        </div>
      </div>
      <div hkuiEmptyState>
        <h2>알림이 없습니다</h2>
        <p>새 소식이 오면 여기에 모입니다.</p>
      </div>
    </main>
  `,
})
class Host {
  readonly art = ART;
  readonly size = signal<"s" | "m" | "l" | undefined>("s");
}

describe("HkuiEmptyState", () => {
  it("원래 div를 웹 컴포넌트와 같은 마크업으로 만들고 접근성 규칙 위반이 없다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const [first, second] = element.querySelectorAll<HTMLElement>(".hkui-empty-state");
    expect(first.className).toBe("hkui-empty-state");
    expect(first.dataset["size"]).toBe("s");
    expect(
      [...first.children].map((child) => child.getAttribute("slot") ?? child.localName),
    ).toEqual(["illustration", "h2", "p", "actions"]);
    expect(second.hasAttribute("data-size")).toBe(false);
    expect((await axe.run(element)).violations).toEqual([]);
  });

  it("크기를 바꾸면 data-size를 고치고, 거두면 지운다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const box = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
      ".hkui-empty-state",
    )!;
    fixture.componentInstance.size.set("l");
    await fixture.whenStable();
    expect(box.dataset["size"]).toBe("l");
    fixture.componentInstance.size.set(undefined);
    await fixture.whenStable();
    expect(box.hasAttribute("data-size")).toBe(false);
  });
});
