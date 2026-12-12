import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { RbuiDrawer } from "./drawer";

@Component({
  imports: [RbuiDrawer],
  template: `<dialog rbuiDrawer id="filters" placement="start" label="필터">내용</dialog>`,
})
class Host {}

describe("RbuiDrawer", () => {
  it("원래 dialog를 드로어 패널로 만들고 모달로 연다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    document.body.append(element);
    const dialog = element.querySelector("dialog")!;
    expect(dialog.className).toBe("rbui-drawer");
    expect(dialog.dataset["placement"]).toBe("start");
    expect(dialog.getAttribute("closedby")).toBe("any");
    expect(dialog.getAttribute("aria-label")).toBe("필터");
    dialog.showModal();
    expect(dialog.matches(":modal")).toBe(true);
    dialog.close();
  });
});
