import axe from "axe-core";
import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { mount as mountAll } from "../shared/test-utils";

const mount = async (markup: string) => {
  const [host] = await mountAll(markup);
  return { host, button: host.querySelector("button")! };
};

afterEach(() => {
  document.body.replaceChildren();
});

describe("rbui-button", () => {
  it("진짜 button 안에 쓰는 쪽 내용을 옮기고 속성을 data 속성으로 옮긴다", async () => {
    const { button } = await mount(
      `<rbui-button color="danger" variant="filled" size="s" with-caret>삭제</rbui-button>`,
    );
    expect(button.className).toBe("rbui-button");
    expect(button.textContent).toBe("삭제");
    expect(button.dataset.color).toBe("danger");
    expect(button.dataset.variant).toBe("filled");
    expect(button.dataset.size).toBe("s");
    expect(button.hasAttribute("data-with-caret")).toBe(true);
    expect(button.hasAttribute("data-icon-only")).toBe(false);
    expect(button.type).toBe("button");
  });

  it("재질을 안쪽 버튼과 링크 모두에 data 속성으로 옮긴다", async () => {
    const { button } = await mount(`<rbui-button material="frost">저장</rbui-button>`);
    expect(button.dataset.material).toBe("frost");
    const [link] = await mountAll(`<rbui-button href="/docs/" material="glass">문서</rbui-button>`);
    expect(link.querySelector<HTMLElement>("a")!.dataset.material).toBe("glass");
  });

  it("터치 입력 방식으로 고정하면 버튼이 더 커진다", async () => {
    const { button } = await mount(`<rbui-button>저장</rbui-button>`);
    const fine = button.getBoundingClientRect().height;
    document.documentElement.dataset.rbuiPointer = "coarse";
    try {
      expect(button.getBoundingClientRect().height).toBeGreaterThan(fine);
    } finally {
      delete document.documentElement.dataset.rbuiPointer;
    }
  });

  it("속성을 바꾸면 다시 그려도 내용은 그대로다", async () => {
    const { host, button } = await mount(`<rbui-button>저장</rbui-button>`);
    host.setAttribute("variant", "outlined");
    host.toggleAttribute("disabled", true);
    await host.updateComplete;
    expect(button.dataset.variant).toBe("outlined");
    expect(button.disabled).toBe(true);
    expect(button.textContent).toBe("저장");
  });

  it("디자인 시스템 CSS가 적용되고 태그 자신은 배치에 끼어들지 않는다", async () => {
    const { host, button } = await mount(`<rbui-button>저장</rbui-button>`);
    expect(getComputedStyle(host).display).toBe("contents");
    expect(getComputedStyle(button).display).toBe("inline-flex");
  });

  it("태그에 준 폭을 안쪽 버튼이 이어받는다", async () => {
    const { host, button } = await mount(
      `<div style="width: 300px"><rbui-button style="width: 100%">보내기</rbui-button></div>`,
    );
    expect(button.getBoundingClientRect().width).toBe(300);
    host.style.removeProperty("width");
    expect(button.getBoundingClientRect().width).toBeLessThan(300);
  });

  it("href가 있으면 링크로 그리고, 비활성이면 href를 빼고 aria-disabled로 알린다", async () => {
    const [link] = await mountAll(
      `<rbui-button href="/docs/" variant="outlined">문서</rbui-button>`,
    );
    const anchor = link.querySelector("a")!;
    expect(anchor.className).toBe("rbui-button");
    expect(anchor.getAttribute("href")).toBe("/docs/");
    expect(anchor.textContent).toBe("문서");
    const [disabled] = await mountAll(`<rbui-button href="/docs/" disabled>문서</rbui-button>`);
    const off = disabled.querySelector("a")!;
    expect(off.hasAttribute("href")).toBe(false);
    expect(off.getAttribute("aria-disabled")).toBe("true");
  });

  it("폼 안에서 submit으로 제출된다", async () => {
    document.body.innerHTML = `<form><rbui-button type="submit">보내기</rbui-button></form>`;
    const form = document.querySelector("form")!;
    const host = form.querySelector("rbui-button") as HTMLElement & {
      updateComplete: Promise<boolean>;
    };
    await host.updateComplete;
    let submitted = false;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitted = true;
    });
    host.querySelector("button")!.click();
    expect(submitted).toBe(true);
  });

  it("처리 중이면 aria-busy를 알리고 글자는 남겨 둔다", async () => {
    const { button } = await mount(`<rbui-button loading>저장</rbui-button>`);
    expect(button.hasAttribute("data-loading")).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.textContent).toBe("저장");
  });

  it("아이콘만 넣으면 스스로 아이콘 전용이 되고, 글자를 더하면 풀린다", async () => {
    const { host, button } = await mount(
      `<rbui-button label="검색"><svg aria-hidden="true" viewBox="0 0 24 24"></svg></rbui-button>`,
    );
    expect(button.hasAttribute("data-icon-only")).toBe(true);
    button.append("검색");
    await new Promise((resolve) => setTimeout(resolve));
    await host.updateComplete;
    expect(button.hasAttribute("data-icon-only")).toBe(false);
  });

  it("앞 장식(slot=start) 아이콘과 글자가 함께 있으면 아이콘 전용이 아니다", async () => {
    const { button } = await mount(
      `<rbui-button><svg slot="start" aria-hidden="true" viewBox="0 0 24 24"></svg>새 문서</rbui-button>`,
    );
    expect(button.hasAttribute("data-icon-only")).toBe(false);
  });

  it("아이콘 전용 버튼은 label로 이름을 얻고 접근성 규칙 위반이 없다", async () => {
    await mount(
      `<rbui-button variant="plain" label="검색"><svg aria-hidden="true" viewBox="0 0 24 24"></svg></rbui-button>`,
    );
    const result = await axe.run(document.body);
    expect(result.violations.map((v) => v.id)).toEqual([]);
    expect(document.querySelector("button")!.getAttribute("aria-label")).toBe("검색");
  });
});
