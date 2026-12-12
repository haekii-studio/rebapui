import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { RbuiProgressBar } from "../progress-bar/progress-bar";
import { RbuiSkeleton } from "../skeleton/skeleton";
import { RbuiSpinner } from "./spinner";

@Component({
  imports: [RbuiSpinner, RbuiProgressBar, RbuiSkeleton],
  template: `
    <span rbuiSpinner size="l" label="문서 불러오는 중"></span>
    <progress rbuiProgressBar value="40" max="100" label="파일 올리는 중"></progress>
    <progress rbuiProgressBar label="불러오는 중"></progress>
    <section aria-busy="true" aria-label="프로젝트 불러오는 중">
      <div rbuiSkeleton shape="circle" width="3rem"></div>
    </section>
  `,
})
class Host {}

describe("RbuiSpinner · RbuiProgressBar · RbuiSkeleton", () => {
  it("원래 요소를 웹 컴포넌트와 같은 마크업으로 만든다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const spinner = element.querySelector<HTMLElement>("span")!;
    expect(spinner.className).toBe("rbui-spinner");
    expect(spinner.getAttribute("role")).toBe("status");
    expect(spinner.dataset["size"]).toBe("l");
    expect(spinner.getAttribute("aria-label")).toBe("문서 불러오는 중");
    const [known, unknown] = element.querySelectorAll("progress");
    expect(known.className).toBe("rbui-progress-bar");
    expect(known.value).toBe(40);
    expect(unknown.matches(":indeterminate")).toBe(true);
    const skeleton = element.querySelector<HTMLElement>("div")!;
    expect(skeleton.className).toBe("rbui-skeleton");
    expect(skeleton.getAttribute("aria-hidden")).toBe("true");
    expect(skeleton.dataset["shape"]).toBe("circle");
    expect(skeleton.style.width).toBe("3rem");
  });
});
