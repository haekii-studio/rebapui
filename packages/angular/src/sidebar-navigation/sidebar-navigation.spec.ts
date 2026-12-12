import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import axe from "axe-core";
import { RbuiSidebarNavigation } from "./sidebar-navigation";

@Component({
  imports: [RbuiSidebarNavigation],
  template: `
    <main>
      <nav rbuiSidebarNavigation size="s" [collapsed]="collapsed()">
        <div class="rbui-sidebar-navigation-header">작업 공간</div>
        <div class="rbui-sidebar-navigation-body">
          <section class="rbui-sidebar-navigation-group" aria-labelledby="nav-work">
            <h2 id="nav-work" class="rbui-sidebar-navigation-heading">업무</h2>
            <ul class="rbui-sidebar-navigation-list">
              <li>
                <a class="rbui-sidebar-navigation-item" href="/overview">
                  <span class="rbui-sidebar-navigation-label">개요</span>
                </a>
              </li>
              <li>
                <a class="rbui-sidebar-navigation-item" href="/schedule" aria-current="page">
                  <span class="rbui-sidebar-navigation-label">일정</span>
                  <span class="rbui-sidebar-navigation-badge">3</span>
                </a>
              </li>
              <li>
                <a class="rbui-sidebar-navigation-item" role="link" aria-disabled="true">
                  <span class="rbui-sidebar-navigation-label">보관함</span>
                </a>
              </li>
            </ul>
          </section>
          <details class="rbui-sidebar-navigation-group" open>
            <summary class="rbui-sidebar-navigation-heading">프로젝트</summary>
            <ul class="rbui-sidebar-navigation-list">
              <li>
                <a class="rbui-sidebar-navigation-item" href="/projects/design-system">
                  <span class="rbui-sidebar-navigation-label">디자인 시스템</span>
                </a>
              </li>
            </ul>
          </details>
        </div>
      </nav>
      <nav rbuiSidebarNavigation label="보조 메뉴">
        <div class="rbui-sidebar-navigation-body">
          <ul class="rbui-sidebar-navigation-list">
            <li>
              <button type="button" class="rbui-sidebar-navigation-item" disabled>
                <span class="rbui-sidebar-navigation-label">새로 고침</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </main>
  `,
})
class Host {
  readonly collapsed = signal(false);
}

const render = async () => {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  return fixture;
};

describe("RbuiSidebarNavigation", () => {
  it("원래 nav를 웹 컴포넌트와 같은 마크업으로 만든다", async () => {
    const element = (await render()).nativeElement as HTMLElement;
    const [nav, other] = element.querySelectorAll<HTMLElement>("nav[rbuiSidebarNavigation]");
    expect(nav.className).toBe("rbui-sidebar-navigation");
    expect(nav.getAttribute("aria-label")).toBe("주 메뉴");
    expect(nav.dataset["size"]).toBe("s");
    expect(nav.hasAttribute("data-collapsed")).toBe(false);
    expect(other.getAttribute("aria-label")).toBe("보조 메뉴");
    expect(other.hasAttribute("data-size")).toBe(false);
    expect(nav.querySelectorAll('[aria-current="page"]')).toHaveLength(1);
  });

  it("접는 묶음은 제목을 눌러 접고 펼친다", async () => {
    const element = (await render()).nativeElement as HTMLElement;
    const details = element.querySelector("details")!;
    details.querySelector("summary")!.click();
    expect(details.open).toBe(false);
  });

  it("접힌 레일로 바꾸면 data 속성을 붙이고 이름은 그대로 남긴다", async () => {
    const fixture = await render();
    fixture.componentInstance.collapsed.set(true);
    await fixture.whenStable();
    const nav = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>("nav")!;
    expect(nav.hasAttribute("data-collapsed")).toBe(true);
    expect(nav.querySelectorAll(".rbui-sidebar-navigation-label")).toHaveLength(4);
    const result = await axe.run(fixture.nativeElement as HTMLElement);
    expect(result.violations).toEqual([]);
  });

  it("접근성 규칙을 어기지 않는다", async () => {
    const result = await axe.run((await render()).nativeElement as HTMLElement);
    expect(result.violations).toEqual([]);
  });
});
