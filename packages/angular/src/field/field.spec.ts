import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import axe from "axe-core";
import { HkuiDatePicker } from "../date-picker/date-picker";
import { HkuiSelect } from "../select/select";
import { HkuiTextField } from "../text-field/text-field";
import { HkuiTextarea } from "../textarea/textarea";
import { HkuiField, HkuiFieldGroup } from "./field";

@Component({
  imports: [HkuiField, HkuiFieldGroup, HkuiSelect, HkuiTextField, HkuiTextarea],
  template: `<main>
    <div hkuiFieldGroup>
      <div
        hkuiField
        label="프로젝트 이름"
        description="팀원에게 보이는 이름입니다."
        required
        [error]="error()"
      >
        <input hkuiTextField name="name" />
      </div>
      <div hkuiField label="설명" orientation="horizontal" disabled>
        <textarea hkuiTextarea name="summary" aria-describedby="hint"></textarea>
      </div>
      <div hkuiField label="공개 범위" htmlFor="visibility">
        <select hkuiSelect name="visibility">
          <option>팀 전체</option>
        </select>
      </div>
    </div>
    <p id="hint">목표와 범위</p>
  </main>`,
})
class Host {
  readonly error = signal<string | undefined>(undefined);
}

@Component({
  imports: [HkuiField, HkuiDatePicker],
  template: `<main>
    <div
      hkuiField
      label="마감일"
      description="팀 일정에 함께 보입니다."
      required
      [error]="error()"
      [disabled]="disabled()"
    >
      <div hkuiDatePicker name="due" [(value)]="due"></div>
    </div>
  </main>`,
})
class DateHost {
  readonly error = signal<string | undefined>(undefined);
  readonly disabled = signal(false);
  readonly due = signal<string | undefined>("2026-06-12");
}

const render = async () => {
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const element = fixture.nativeElement as HTMLElement;
  const fields = [...element.querySelectorAll<HTMLElement>(".hkui-field")];
  return { fixture, element, fields };
};

describe("HkuiField", () => {
  it("라벨·입력 칸·도움말을 한 묶음으로 그리고 for·id·aria-describedby·required로 잇는다", async () => {
    const { element, fields } = await render();
    const [name] = fields;
    const label = name.querySelector("label")!;
    const input = name.querySelector("input")!;
    const description = name.querySelector(".hkui-field-description")!;
    expect(element.querySelector(".hkui-field-group")).not.toBeNull();
    expect(label.className).toBe("hkui-field-label");
    expect(input.id).not.toBe("");
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute("aria-describedby")).toBe(description.id);
    expect(input.required).toBe(true);
    expect(name.hasAttribute("data-required")).toBe(true);
    expect(label.querySelector(".hkui-field-required")?.getAttribute("aria-hidden")).toBe("true");

    label.click();
    expect(document.activeElement).toBe(input);
    expect((await axe.run(element)).violations).toEqual([]);
  });

  it("오류 문구를 주면 오류 상태가 되고, 거두면 되돌린다", async () => {
    const { fixture, element, fields } = await render();
    const [name] = fields;
    const input = name.querySelector("input")!;
    fixture.componentInstance.error.set("프로젝트 이름을 입력해 주세요.");
    await fixture.whenStable();
    const error = name.querySelector(".hkui-field-error")!;
    const description = name.querySelector(".hkui-field-description")!;
    expect(name.hasAttribute("data-invalid")).toBe(true);
    expect(error.getAttribute("role")).toBe("alert");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(`${description.id} ${error.id}`);
    expect((await axe.run(element)).violations).toEqual([]);

    fixture.componentInstance.error.set(undefined);
    await fixture.whenStable();
    expect(name.querySelector(".hkui-field-error")).toBeNull();
    expect(input.hasAttribute("aria-invalid")).toBe(false);
    expect(input.getAttribute("aria-describedby")).toBe(description.id);
  });

  it("비활성·가로 배치·htmlFor를 텍스트 영역과 셀렉트에 옮기고, 쓰는 쪽 aria-describedby는 남긴다", async () => {
    const { fields } = await render();
    const [, summary, visibility] = fields;
    const textarea = summary.querySelector("textarea")!;
    expect(summary.dataset["orientation"]).toBe("horizontal");
    expect(summary.hasAttribute("data-disabled")).toBe(true);
    expect(textarea.disabled).toBe(true);
    expect(textarea.getAttribute("aria-describedby")).toBe("hint");
    expect(summary.querySelector("label")!.htmlFor).toBe(textarea.id);

    const select = visibility.querySelector("select")!;
    expect(select.id).toBe("visibility");
    expect(visibility.querySelector("label")!.htmlFor).toBe("visibility");
  });

  it("날짜 선택기는 숨은 input이 아니라 여는 버튼에 라벨·도움말·오류·비활성을 잇는다", async () => {
    const fixture = TestBed.createComponent(DateHost);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const field = element.querySelector<HTMLElement>(".hkui-field")!;
    const trigger = field.querySelector<HTMLButtonElement>(".hkui-date-picker-trigger")!;
    const hidden = field.querySelector<HTMLInputElement>('input[type="hidden"]')!;
    const label = field.querySelector("label")!;
    const description = field.querySelector(".hkui-field-description")!;
    expect(trigger.id).not.toBe("");
    expect(label.htmlFor).toBe(trigger.id);
    expect(hidden.id).toBe("");
    expect(hidden.value).toBe("2026-06-12");
    expect(trigger.getAttribute("aria-describedby")).toBe(description.id);
    // 버튼은 aria-required를 받지 못하므로 필수 표시는 라벨의 *로만 보인다.
    expect(trigger.hasAttribute("aria-required")).toBe(false);
    expect((await axe.run(element)).violations).toEqual([]);

    fixture.componentInstance.error.set("마감일을 골라 주세요.");
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    const error = field.querySelector(".hkui-field-error")!;
    expect(trigger.getAttribute("aria-invalid")).toBe("true");
    expect(trigger.getAttribute("aria-describedby")).toBe(`${description.id} ${error.id}`);
    expect(trigger.disabled).toBe(true);
    expect((await axe.run(element)).violations).toEqual([]);

    // 날짜 선택기가 다시 그려도 필드가 넘긴 상태와 연결은 그대로다.
    fixture.componentInstance.due.set("2026-06-20");
    await fixture.whenStable();
    expect(trigger.getAttribute("aria-invalid")).toBe("true");
    expect(trigger.disabled).toBe(true);
    expect(label.htmlFor).toBe(trigger.id);

    fixture.componentInstance.error.set(undefined);
    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    expect(trigger.hasAttribute("aria-invalid")).toBe(false);
    expect(trigger.disabled).toBe(false);
  });
});
