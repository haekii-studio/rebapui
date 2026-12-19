import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

const TABLE = `<table>
  <caption>프로젝트 목록</caption>
  <thead>
    <tr>
      <th scope="col" aria-sort="ascending"><button type="button" class="hkui-table-sort">이름</button></th>
      <th scope="col">상태</th>
      <th scope="col" data-align="end">진행률</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>디자인 시스템</td><td>진행 중</td><td data-align="end">85%</td></tr>
    <tr aria-selected="true"><td>문서 개편</td><td>검토 중</td><td data-align="end">60%</td></tr>
    <tr><td>분기 보고서</td><td>완료</td><td data-align="end">100%</td></tr>
  </tbody>
</table>`;

type Host = HTMLElement & { updateComplete: Promise<boolean> };

describe("hkui-table", () => {
  it("태그를 스크롤 상자로 두고 안의 표에 클래스와 속성을 입힌다", async () => {
    const [host] = await mount(`<hkui-table size="s" striped sticky-header>${TABLE}</hkui-table>`);
    expect(host.classList.contains("hkui-table-scroll")).toBe(true);
    expect(getComputedStyle(host).display).toBe("block");
    expect(getComputedStyle(host).overflowX).toBe("auto");
    const table = host.querySelector<HTMLElement>(":scope > table")!;
    expect(table.classList.contains("hkui-table")).toBe(true);
    expect(table.dataset.size).toBe("s");
    expect(table.hasAttribute("data-striped")).toBe(true);
    expect(table.hasAttribute("data-sticky-header")).toBe(true);
    expect(getComputedStyle(host).maxHeight).not.toBe("none");
    expect(getComputedStyle(table.querySelector("th")!).position).toBe("sticky");
  });

  it("정렬 화살표·선택 행·끝 정렬을 그리고 접근성 규칙 위반이 없다", async () => {
    const [host] = await mount(`<hkui-table>${TABLE}</hkui-table>`);
    const [sorted, plain] = host.querySelectorAll("th");
    expect(sorted.getAttribute("aria-sort")).toBe("ascending");
    const arrow = getComputedStyle(sorted.querySelector(".hkui-table-sort")!, "::after");
    expect(arrow.content).toBe('""');
    expect(arrow.rotate).toBe("-135deg");
    expect(plain.querySelector(".hkui-table-sort")).toBeNull();
    const rows = host.querySelectorAll("tbody tr");
    expect(getComputedStyle(rows[1]).backgroundColor).not.toBe(
      getComputedStyle(rows[0]).backgroundColor,
    );
    const end = host.querySelector<HTMLElement>('td[data-align="end"]')!;
    expect(getComputedStyle(end).textAlign).toBe("end");
    expect(await axeViolations()).toEqual([]);
  });

  it("속성을 바꾸거나 표를 새로 넣어도 다시 입힌다", async () => {
    const [host] = await mount(`<hkui-table>${TABLE}</hkui-table>`);
    const table = host.querySelector<HTMLElement>("table")!;
    expect(table.hasAttribute("data-striped")).toBe(false);
    host.setAttribute("striped", "");
    host.setAttribute("size", "l");
    await (host as Host).updateComplete;
    expect(table.hasAttribute("data-striped")).toBe(true);
    expect(table.dataset.size).toBe("l");
    host.removeAttribute("size");
    await (host as Host).updateComplete;
    expect(table.hasAttribute("data-size")).toBe(false);

    host.innerHTML = TABLE;
    await new Promise((resolve) => setTimeout(resolve));
    const next = host.querySelector<HTMLElement>("table")!;
    expect(next).not.toBe(table);
    expect(next.classList.contains("hkui-table")).toBe(true);
    expect(next.hasAttribute("data-striped")).toBe(true);
  });
});
