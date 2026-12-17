import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<hkui-breadcrumb size="s">
  <a href="/">홈</a>
  <a href="/projects">프로젝트</a>
  <span>분기 보고서</span>
</hkui-breadcrumb>`;

describe("hkui-breadcrumb", () => {
  it("항목을 nav > ol > li로 감싸고 크기를 data 속성으로 옮긴다", async () => {
    const [host] = await mount(MARKUP);
    const nav = host.querySelector<HTMLElement>(".hkui-breadcrumb")!;
    expect(nav.localName).toBe("nav");
    expect(nav.getAttribute("aria-label")).toBe("경로");
    expect(nav.dataset.size).toBe("s");
    const items = nav.querySelectorAll(":scope > ol > li");
    expect(items).toHaveLength(3);
    expect(items[0].querySelector("a")!.textContent).toBe("홈");
    expect(getComputedStyle(host).display).toBe("contents");
  });

  it("현재 위치가 없으면 마지막 항목을 현재 페이지로 두고 꺾쇠는 읽히지 않는다", async () => {
    const [host] = await mount(MARKUP);
    const current = host.querySelectorAll("[aria-current]");
    expect(current).toHaveLength(1);
    expect(current[0].textContent).toBe("분기 보고서");
    expect(current[0].getAttribute("aria-current")).toBe("page");
    const second = host.querySelectorAll("li")[1];
    expect(getComputedStyle(second, "::before").content).toBe('""');
    expect(getComputedStyle(host.querySelector("li")!, "::before").content).toBe("none");
    expect(await axeViolations()).toEqual([]);
  });

  it("쓰는 쪽이 정한 현재 위치와 직접 넣은 목록을 그대로 쓴다", async () => {
    const [host] = await mount(`<hkui-breadcrumb label="문서 경로">
      <ol>
        <li><a href="/">홈</a></li>
        <li><a href="/docs" aria-current="page">문서</a></li>
        <li>초안</li>
      </ol>
    </hkui-breadcrumb>`);
    const nav = host.querySelector("nav")!;
    expect(nav.getAttribute("aria-label")).toBe("문서 경로");
    expect(nav.querySelectorAll("ol")).toHaveLength(1);
    expect(nav.querySelectorAll("li")).toHaveLength(3);
    expect(nav.querySelectorAll("[aria-current]")).toHaveLength(1);
    expect(nav.querySelector("[aria-current]")!.textContent).toBe("문서");
  });

  it("맨 글 항목은 span에 담아 현재 페이지로 표시하고, 속성을 바꾸면 다시 그린다", async () => {
    const [host] = await mount(`<hkui-breadcrumb><a href="/">홈</a>설정</hkui-breadcrumb>`);
    const current = host.querySelector("[aria-current]")!;
    expect(current.localName).toBe("span");
    expect(current.textContent).toBe("설정");
    expect(getComputedStyle(current).fontWeight).toBe("600");
    host.setAttribute("size", "l");
    await (host as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete;
    expect(host.querySelector<HTMLElement>(".hkui-breadcrumb")!.dataset.size).toBe("l");
    expect(host.querySelectorAll("li")).toHaveLength(2);
  });
});
