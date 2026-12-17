import { createRef, type AnchorHTMLAttributes, type Ref } from "react";
import { describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";
import { composeRefs, mergeProps, omitProps, renderWithElement } from "./merge-props";

describe("mergeProps", () => {
  it("className은 잇고, style은 얕게 합치고, 처리기는 앞의 것부터 모두 부른다", () => {
    const calls: string[] = [];
    const merged = mergeProps(
      { className: "a", style: { color: "red", margin: 0 }, onClick: () => calls.push("앞") },
      { className: "b", style: { color: "blue" }, onClick: () => calls.push("뒤"), title: "x" },
    );
    expect(merged.className).toBe("a b");
    expect(merged.style).toEqual({ color: "blue", margin: 0 });
    expect(merged.title).toBe("x");
    (merged.onClick as () => void)();
    expect(calls).toEqual(["앞", "뒤"]);
  });

  it("undefined는 주지 않은 것으로 보아 앞의 값을 덮지 않는다", () => {
    expect(mergeProps({ id: "a" }, { id: undefined }).id).toBe("a");
  });

  it("ref 둘을 함께 받게 묶는다", () => {
    const object = createRef<HTMLElement>();
    const callback = vi.fn();
    const merged = mergeProps({ ref: object }, { ref: callback });
    const node = document.createElement("div");
    const cleanup = (merged.ref as (value: HTMLElement | null) => () => void)(node);
    expect(object.current).toBe(node);
    expect(callback).toHaveBeenCalledWith(node);
    cleanup();
    expect(object.current).toBeNull();
    expect(callback).toHaveBeenLastCalledWith(null);
  });
});

describe("composeRefs", () => {
  it("함수 ref가 돌려준 정리 함수를 요소가 빠질 때 부른다(React 19)", () => {
    const release = vi.fn();
    const ref = vi.fn(() => release);
    const cleanup = composeRefs<HTMLElement>(ref)(document.createElement("span"));
    expect(release).not.toHaveBeenCalled();
    (cleanup as () => void)();
    expect(release).toHaveBeenCalledOnce();
    expect(ref).toHaveBeenCalledOnce();
  });
});

describe("omitProps", () => {
  it("뺄 이름만 빼고 나머지를 돌려준다", () => {
    expect(omitProps({ a: 1, b: 2, c: 3 }, ["b"])).toEqual({ a: 1, c: 3 });
  });
});

describe("renderWithElement", () => {
  it("남의 요소에 우리 속성·내용을 입히고, 그 요소의 속성과 ref도 살린다", async () => {
    const Link = ({
      to,
      ...props
    }: { to: string; ref?: Ref<HTMLAnchorElement> } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a {...props} href={to} />
    );
    const own = createRef<HTMLAnchorElement>();
    const theirs = createRef<HTMLAnchorElement>();
    const { container } = await render(
      renderWithElement(<Link to="/schedule" className="router" ref={theirs} />, {
        className: "hkui-sidebar-navigation-item",
        "aria-current": "page",
        ref: own,
        children: "일정",
      }),
    );
    const link = container.querySelector("a")!;
    expect(link.className).toBe("hkui-sidebar-navigation-item router");
    expect(link.getAttribute("href")).toBe("/schedule");
    expect(link.getAttribute("aria-current")).toBe("page");
    expect(link.textContent).toBe("일정");
    expect(own.current).toBe(link);
    expect(theirs.current).toBe(link);
  });
});
