import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { RbuiButton } from "../button/button";
import { RbuiPopover } from "./popover";

@Component({
  imports: [RbuiButton, RbuiPopover],
  template: `
    <button rbuiButton popovertarget="options">보기</button>
    <div rbuiPopover id="options" label="보기 옵션" material="glass">내용</div>
  `,
})
class Host {}

describe("RbuiPopover", () => {
  it("여는 버튼이 popover 면을 연다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    document.body.append(element);
    const panel = element.querySelector<HTMLElement>(".rbui-popover")!;
    expect(panel.getAttribute("popover")).toBe("auto");
    expect(panel.getAttribute("aria-label")).toBe("보기 옵션");
    expect(panel.dataset["material"]).toBe("glass");
    element.querySelector("button")!.click();
    expect(panel.matches(":popover-open")).toBe(true);
  });
});
