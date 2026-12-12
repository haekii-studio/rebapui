import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import axe from "axe-core";
import { RbuiRadioGroup } from "../radio-group/radio-group";
import { RbuiSwitch } from "../switch/switch";
import { RbuiCheckbox } from "./checkbox";

@Component({
  imports: [RbuiCheckbox, RbuiSwitch, RbuiRadioGroup],
  template: `<main>
    <label><input type="checkbox" rbuiCheckbox size="s" indeterminate invalid /> 알림 받기</label>
    <label><input type="checkbox" rbuiSwitch size="s" /> 알림</label>
    <rbui-radio-group
      label="공개 범위"
      orientation="horizontal"
      [options]="options"
      [(value)]="visibility"
    />
  </main>`,
})
class Host {
  readonly options = [
    { value: "private", label: "나만" },
    { value: "team", label: "팀" },
  ];
  readonly visibility = signal<string | undefined>("team");
}

describe("폼 선택 컨트롤", () => {
  it("체크박스·스위치에 디자인 시스템 클래스와 역할을 달고, 라디오 그룹은 값을 주고받는다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const [checkbox, toggle] = [
      ...element.querySelectorAll<HTMLInputElement>("input[type=checkbox]"),
    ];
    expect(checkbox.className).toBe("rbui-checkbox");
    expect(checkbox.dataset["size"]).toBe("s");
    expect(checkbox.indeterminate).toBe(true);
    expect(checkbox.getAttribute("aria-invalid")).toBe("true");
    expect(toggle.className).toBe("rbui-switch");
    expect(toggle.getAttribute("role")).toBe("switch");

    const group = element.querySelector<HTMLElement>(".rbui-radio-group")!;
    expect(group.dataset["orientation"]).toBe("horizontal");
    const radios = [...element.querySelectorAll<HTMLInputElement>("input[type=radio]")];
    expect(radios.map((radio) => radio.checked)).toEqual([false, true]);
    radios[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.visibility()).toBe("private");
    expect((await axe.run(element)).violations).toEqual([]);
  });
});
