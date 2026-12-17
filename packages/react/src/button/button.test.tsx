import "@haekii-studio/ui/styles.css";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-react";
import { Button } from "./button";

describe("Button", () => {
  it("재질을 버튼과 링크 모두에 data 속성으로 단다", async () => {
    const { container } = await render(
      <>
        <Button material="frost">저장</Button>
        <Button href="/docs" material="glass">
          문서
        </Button>
      </>,
    );
    expect(container.querySelector<HTMLElement>("button")!.dataset.material).toBe("frost");
    expect(container.querySelector<HTMLElement>("a")!.dataset.material).toBe("glass");
  });

  it("웹 컴포넌트와 같은 클래스와 data 속성을 단다", async () => {
    const { container } = await render(
      <Button color="danger" variant="filled" size="s">
        삭제
      </Button>,
    );
    const button = container.querySelector("button")!;
    expect(button.className).toBe("hkui-button");
    expect(button.dataset.color).toBe("danger");
    expect(button.dataset.variant).toBe("filled");
    expect(button.dataset.size).toBe("s");
    expect(button.hasAttribute("color")).toBe(false);
    expect(button.type).toBe("button");
  });

  it("켜고 끄는 속성은 값 없는 data 속성으로 단다", async () => {
    const { container } = await render(
      <Button withCaret loading>
        메뉴
      </Button>,
    );
    const button = container.querySelector("button")!;
    expect(button.dataset.withCaret).toBe("");
    expect(button.dataset.loading).toBe("");
    expect(button.getAttribute("aria-busy")).toBe("true");
  });

  it("아이콘만 넣으면 스스로 아이콘 전용이 되고, 앞 장식과 글자가 있으면 아니다", async () => {
    const { container } = await render(
      <>
        <Button aria-label="검색">
          <svg aria-hidden="true" />
        </Button>
        <Button start={<svg aria-hidden="true" />}>새 문서</Button>
      </>,
    );
    const [icon, labelled] = container.querySelectorAll("button");
    expect(icon.dataset.iconOnly).toBe("");
    expect(labelled.hasAttribute("data-icon-only")).toBe(false);
    expect(labelled.querySelector('[slot="start"] svg')).not.toBeNull();
  });

  it("주소가 있으면 링크로 그리고, 비활성이면 주소를 빼고 aria-disabled로 알린다", async () => {
    const { container } = await render(
      <Button href="/docs" disabled>
        문서
      </Button>,
    );
    const link = container.querySelector("a")!;
    expect(link.className).toBe("hkui-button");
    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
  });

  it("디자인 시스템 CSS가 적용되고 접근성 규칙을 어기지 않는다", async () => {
    const { container } = await render(<Button>저장</Button>);
    const button = container.querySelector("button")!;
    expect(getComputedStyle(button).display).toBe("inline-flex");
    const result = await axe.run(container);
    expect(result.violations).toEqual([]);
  });
});
