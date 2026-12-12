import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<rbui-card variant="filled" size="s">
  <p>지난주 결정 사항을 정리했습니다.</p>
  <div slot="footer">3일 전 수정</div>
  <h3 slot="header"><a class="rbui-card-link" href="#meeting">주간 회의록</a></h3>
  <div slot="media" style="height: 80px"></div>
</rbui-card>`;

describe("rbui-card", () => {
  it("안쪽 카드에 내용을 옮기고 스타일과 여백 크기를 data 속성으로 옮긴다", async () => {
    const [host] = await mount(MARKUP);
    const card = host.querySelector<HTMLElement>(".rbui-card")!;
    expect(card.dataset.variant).toBe("filled");
    expect(card.dataset.size).toBe("s");
    expect(card.querySelector("h3")!.textContent).toBe("주간 회의록");
    expect(getComputedStyle(host).display).toBe("contents");
  });

  it("재질을 안쪽 카드의 data 속성으로 옮긴다", async () => {
    const [host] = await mount(`<rbui-card material="frost"><p>내용</p></rbui-card>`);
    expect(host.querySelector<HTMLElement>(".rbui-card")!.dataset.material).toBe("frost");
  });

  it("마크업 순서와 상관없이 그림 → 제목 → 본문 → 바닥 순서로 놓인다", async () => {
    const [host] = await mount(MARKUP);
    const top = (selector: string) => host.querySelector(selector)!.getBoundingClientRect().top;
    expect(top('[slot="media"]')).toBeLessThan(top('[slot="header"]'));
    expect(top('[slot="header"]')).toBeLessThan(top("p"));
    expect(top("p")).toBeLessThan(top('[slot="footer"]'));
  });

  it("카드 링크가 카드 전체를 덮고 접근성 규칙 위반이 없다", async () => {
    const [host] = await mount(MARKUP);
    const card = host.querySelector(".rbui-card")!.getBoundingClientRect();
    const link = host.querySelector(".rbui-card-link")!;
    const cover = getComputedStyle(link, "::after");
    expect(cover.position).toBe("absolute");
    expect(document.elementFromPoint(card.left + 5, card.bottom - 5)).toBe(link);
    expect(await axeViolations()).toEqual([]);
  });
});
