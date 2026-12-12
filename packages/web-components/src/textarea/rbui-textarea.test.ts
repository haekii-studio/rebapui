import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { RbuiTextarea } from "./rbui-textarea";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<label for="summary">설명</label>
<rbui-textarea size="s" resize="none">
  <textarea id="summary" name="summary" placeholder="목표와 범위">이번 분기 목표</textarea>
</rbui-textarea>`;

describe("rbui-textarea", () => {
  it("쓰는 쪽이 둔 textarea를 그대로 두고 모양 클래스와 크기·크기 조절을 입힌다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTextarea];
    const textarea = host.querySelector("textarea")!;
    expect(host.children).toHaveLength(1);
    expect(host.textarea).toBe(textarea);
    expect(textarea.className).toBe("rbui-textarea");
    expect(textarea.name).toBe("summary");
    expect(textarea.dataset.size).toBe("s");
    expect(textarea.dataset.resize).toBe("none");
    expect(host.value).toBe("이번 분기 목표");
    host.value = "다음 분기 목표";
    expect(textarea.value).toBe("다음 분기 목표");
  });

  it("오류 상태·스타일을 안쪽 textarea에 옮기고, 끄면 거둔다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTextarea];
    host.invalid = true;
    host.variant = "filled";
    await host.updateComplete;
    const textarea = host.querySelector("textarea")!;
    expect(textarea.getAttribute("aria-invalid")).toBe("true");
    expect(textarea.dataset.variant).toBe("filled");
    host.invalid = false;
    host.resize = undefined;
    await host.updateComplete;
    expect(textarea.hasAttribute("aria-invalid")).toBe(false);
    expect(textarea.hasAttribute("data-resize")).toBe(false);
  });

  it("크기 조절 auto는 손잡이를 감추고, 비활성은 누를 수 없음을 보인다", async () => {
    const [host] = (await mount(
      `<rbui-textarea resize="auto"><textarea aria-label="메모"></textarea></rbui-textarea>`,
    )) as [RbuiTextarea];
    const textarea = host.textarea!;
    expect(getComputedStyle(textarea).resize).toBe("none");
    textarea.disabled = true;
    expect(getComputedStyle(textarea).cursor).toBe("not-allowed");
  });

  it("디자인 시스템 CSS가 적용되고, 태그는 배치에 끼어들지 않으며, 접근성 규칙을 어기지 않는다", async () => {
    const [host] = (await mount(MARKUP)) as [RbuiTextarea];
    expect(getComputedStyle(host).display).toBe("contents");
    const style = getComputedStyle(host.querySelector("textarea")!);
    expect(style.borderStyle).toBe("solid");
    expect(style.resize).toBe("none");
    expect(await axeViolations()).toEqual([]);
  });
});
