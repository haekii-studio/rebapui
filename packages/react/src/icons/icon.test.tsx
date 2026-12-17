import "@haekii-studio/ui/styles.css";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { Icon } from "./index";

describe("Icon (@haekii-studio/ui-react/icons)", () => {
  it("내장 아이콘을 svg로 그리고 표현·크기·선 굵기·RTL 속성을 반영한다", async () => {
    const { container } = await render(
      <main>
        <Icon name="search" variant="duotone" size={20} strokeWidth={1.75} className="lead" />
        <Icon name="arrow-right" variant="solid" />
        <Icon name="alert-circle" label="오류" />
      </main>,
    );
    const [search, arrow, alert] = container.querySelectorAll("svg");

    expect(search.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(search.getAttribute("width")).toBe("20");
    expect(search.getAttribute("height")).toBe("20");
    expect(search.getAttribute("stroke-width")).toBe("1.75");
    expect(search.getAttribute("class")).toBe("lead");
    expect(search.getAttribute("aria-hidden")).toBe("true");
    expect(search.hasAttribute("data-flip-rtl")).toBe(false);
    expect(search.innerHTML).toContain('fill-opacity="0.16"');

    expect(arrow.hasAttribute("data-flip-rtl")).toBe(true);
    expect(arrow.getAttribute("width")).toBeNull();

    expect(alert.getAttribute("role")).toBe("img");
    expect(alert.getAttribute("aria-label")).toBe("오류");
    expect(alert.hasAttribute("aria-hidden")).toBe(false);

    expect((await axe.run(container)).violations).toEqual([]);
  });
});
