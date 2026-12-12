import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

describe("rbui-spinner · rbui-progress-bar · rbui-skeleton", () => {
  it("스피너는 이름 붙은 status 역할을 그린다", async () => {
    await mount(`<rbui-spinner size="l" label="문서 불러오는 중"></rbui-spinner>
      <rbui-spinner></rbui-spinner>`);
    const [named, plain] = document.querySelectorAll<HTMLElement>(".rbui-spinner");
    expect(named.getAttribute("role")).toBe("status");
    expect(named.dataset.size).toBe("l");
    expect(named.getAttribute("aria-label")).toBe("문서 불러오는 중");
    expect(plain.getAttribute("aria-label")).toBe("불러오는 중");
  });

  it("프로그레스 바는 값이 있으면 진행률을, 없으면 양을 모르는 막대를 그린다", async () => {
    await mount(`<rbui-progress-bar value="40" label="파일 올리는 중"></rbui-progress-bar>
      <rbui-progress-bar label="불러오는 중"></rbui-progress-bar>`);
    const [known, unknown] = document.querySelectorAll("progress");
    expect(known.className).toBe("rbui-progress-bar");
    expect(known.value).toBe(40);
    expect(known.max).toBe(100);
    expect(known.matches(":indeterminate")).toBe(false);
    expect(unknown.matches(":indeterminate")).toBe(true);
  });

  it("값을 지우면 양을 모르는 막대로 돌아간다", async () => {
    const [host] = (await mount(
      `<rbui-progress-bar value="40" label="파일 올리는 중"></rbui-progress-bar>`,
    )) as (HTMLElement & { value?: number; updateComplete: Promise<unknown> })[];
    host.value = undefined;
    await host.updateComplete;
    expect(host.querySelector("progress")!.matches(":indeterminate")).toBe(true);
  });

  it("스켈레톤은 aria-hidden 자리에 모양과 크기를 준다", async () => {
    await mount(`<rbui-skeleton shape="circle" width="3rem"></rbui-skeleton>`);
    const skeleton = document.querySelector<HTMLElement>(".rbui-skeleton")!;
    expect(skeleton.getAttribute("aria-hidden")).toBe("true");
    expect(skeleton.dataset.shape).toBe("circle");
    expect(skeleton.style.width).toBe("3rem");
  });

  it("접근성 규칙 위반이 없다", async () => {
    await mount(`<rbui-spinner label="문서 불러오는 중"></rbui-spinner>
      <rbui-progress-bar value="40" label="파일 올리는 중"></rbui-progress-bar>
      <section aria-busy="true" aria-label="프로젝트 불러오는 중"><rbui-skeleton></rbui-skeleton></section>`);
    expect(await axeViolations()).toEqual([]);
  });
});
