import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import axe from "axe-core";
import { HkuiIcon, type IconVariant } from "../../icons/src/index";

@Component({
  imports: [HkuiIcon],
  template: `
    <main>
      <svg hkuiIcon="search" [variant]="variant()" [size]="20" [strokeWidth]="1.75"></svg>
      <svg hkuiIcon="arrow-right"></svg>
      <svg hkuiIcon="alert-circle" label="오류"></svg>
    </main>
  `,
})
class Host {
  readonly variant = signal<IconVariant>("duotone");
}

describe("HkuiIcon (@haekii-studio/ui-angular/icons)", () => {
  it("원래 svg 요소에 내장 아이콘 패스와 접근성·RTL 속성을 채운다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const [search, arrow, alert] = element.querySelectorAll("svg");

    expect(search.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(search.getAttribute("width")).toBe("20");
    expect(search.getAttribute("height")).toBe("20");
    expect(search.getAttribute("stroke-width")).toBe("1.75");
    expect(search.getAttribute("aria-hidden")).toBe("true");
    expect(search.hasAttribute("data-flip-rtl")).toBe(false);
    expect(search.innerHTML).toContain('fill-opacity="0.16"');

    fixture.componentInstance.variant.set("linear");
    await fixture.whenStable();
    expect(search.innerHTML).not.toContain('fill-opacity="0.16"');

    expect(arrow.hasAttribute("data-flip-rtl")).toBe(true);
    expect(arrow.getAttribute("width")).toBeNull();

    expect(alert.getAttribute("role")).toBe("img");
    expect(alert.getAttribute("aria-label")).toBe("오류");
    expect(alert.hasAttribute("aria-hidden")).toBe(false);

    expect((await axe.run(element)).violations).toEqual([]);
  });
});
