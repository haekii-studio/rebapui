import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiDatePicker } from "../date-picker/hkui-date-picker";
import type { HkuiTextField } from "../text-field/hkui-text-field";
import type { HkuiField } from "./hkui-field";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<hkui-field label="프로젝트 이름" description="팀원에게 보이는 이름입니다." required>
  <hkui-text-field><input name="name" /></hkui-text-field>
</hkui-field>`;

type Host = HTMLElement & { updateComplete: Promise<boolean> };

/** 마크업을 붙이고, 필드와 안쪽 태그가 서로 넘긴 상태까지 다 그려질 때까지 기다린다. */
async function field(markup = MARKUP) {
  const hosts = (await mount(markup)) as Host[];
  await Promise.all(hosts.map((element) => element.updateComplete));
  return hosts.find((element) => element.localName === "hkui-field") as HkuiField;
}

describe("hkui-field", () => {
  it("라벨·입력 칸·도움말을 한 묶음으로 그리고 for·id·aria-describedby로 잇는다", async () => {
    const host = await field();
    const body = host.querySelector(".hkui-field")!;
    const label = body.querySelector("label")!;
    const input = host.control as HTMLInputElement;
    const description = body.querySelector(".hkui-field-description")!;
    expect(body.firstElementChild).toBe(label);
    expect(body.lastElementChild).toBe(description);
    expect(label.className).toBe("hkui-field-label");
    expect(input.id).not.toBe("");
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute("aria-describedby")).toBe(description.id);
    expect(input.required).toBe(true);
    expect(body.hasAttribute("data-required")).toBe(true);
    expect(label.querySelector(".hkui-field-required")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("라벨을 누르면 입력 칸에 초점이 간다", async () => {
    const host = await field();
    await userEvent.click(host.querySelector("label")!);
    expect(document.activeElement).toBe(host.control);
  });

  it("쓰는 쪽이 준 id와 aria-describedby는 남기고 필드의 id만 더한다", async () => {
    const host = await field(`<p id="hint">영문과 숫자만</p>
<hkui-field label="코드" description="세 글자 이상입니다.">
  <input id="code" class="hkui-text-field" aria-describedby="hint" />
</hkui-field>`);
    const input = host.control!;
    const description = host.querySelector(".hkui-field-description")!;
    expect(input.id).toBe("code");
    expect(host.querySelector("label")!.htmlFor).toBe("code");
    expect(input.getAttribute("aria-describedby")).toBe(`hint ${description.id}`);
  });

  it("오류 문구를 주면 오류 상태가 되어 감싼 태그와 입력 칸에 넘기고, 거두면 되돌린다", async () => {
    const host = await field();
    const input = host.control!;
    const textField = host.querySelector<HkuiTextField>("hkui-text-field")!;
    host.error = "프로젝트 이름을 입력해 주세요.";
    await host.updateComplete;
    await textField.updateComplete;
    const body = host.querySelector(".hkui-field")!;
    const error = body.querySelector(".hkui-field-error")!;
    const description = body.querySelector(".hkui-field-description")!;
    expect(body.hasAttribute("data-invalid")).toBe(true);
    expect(error.getAttribute("role")).toBe("alert");
    expect(error.textContent).toBe("프로젝트 이름을 입력해 주세요.");
    expect(textField.invalid).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(`${description.id} ${error.id}`);
    expect(await axeViolations()).toEqual([]);

    host.error = undefined;
    await host.updateComplete;
    await textField.updateComplete;
    expect(body.querySelector(".hkui-field-error")).toBeNull();
    expect(input.hasAttribute("aria-invalid")).toBe(false);
    expect(input.getAttribute("aria-describedby")).toBe(description.id);
  });

  it("비활성·가로 배치를 입력 칸과 묶음에 옮긴다", async () => {
    const host = await field(`<hkui-field label="설명" orientation="horizontal" disabled>
  <hkui-textarea><textarea name="summary"></textarea></hkui-textarea>
</hkui-field>`);
    const body = host.querySelector<HTMLElement>(".hkui-field")!;
    const textarea = host.control as HTMLTextAreaElement;
    expect(body.dataset.orientation).toBe("horizontal");
    expect(getComputedStyle(body).display).toBe("grid");
    expect(body.hasAttribute("data-disabled")).toBe(true);
    expect(textarea.disabled).toBe(true);
    host.disabled = false;
    await host.updateComplete;
    expect(textarea.disabled).toBe(false);
  });

  it("셀렉트도 같은 방법으로 잇는다", async () => {
    const host = await field(`<hkui-field label="공개 범위">
  <hkui-select><select name="visibility"><option>팀 전체</option></select></hkui-select>
</hkui-field>`);
    expect(host.control?.localName).toBe("select");
    expect(host.querySelector("label")!.htmlFor).toBe(host.control!.id);
  });

  it("날짜 선택기는 숨은 input이 아니라 여는 버튼에 라벨·도움말·오류·비활성을 잇는다", async () => {
    const host =
      await field(`<hkui-field label="마감일" description="팀 일정에 함께 보입니다." required>
  <hkui-date-picker name="due" value="2026-06-12"></hkui-date-picker>
</hkui-field>`);
    const picker = host.querySelector<HkuiDatePicker>("hkui-date-picker")!;
    const trigger = host.querySelector<HTMLButtonElement>(".hkui-date-picker-trigger")!;
    const hidden = host.querySelector<HTMLInputElement>('input[type="hidden"]')!;
    const label = host.querySelector("label")!;
    const description = host.querySelector(".hkui-field-description")!;
    expect(host.control).toBe(trigger);
    expect(trigger.id).not.toBe("");
    expect(label.htmlFor).toBe(trigger.id);
    expect(hidden.id).toBe("");
    expect(hidden.value).toBe("2026-06-12");
    expect(trigger.getAttribute("aria-describedby")).toBe(description.id);
    // 버튼은 aria-required를 받지 못하므로 필수 표시는 라벨의 *로만 보인다.
    expect(trigger.hasAttribute("aria-required")).toBe(false);
    expect(await axeViolations()).toEqual([]);

    host.error = "마감일을 골라 주세요.";
    await host.updateComplete;
    await picker.updateComplete;
    const error = host.querySelector(".hkui-field-error")!;
    expect(picker.invalid).toBe(true);
    expect(trigger.getAttribute("aria-invalid")).toBe("true");
    expect(trigger.getAttribute("aria-describedby")).toBe(`${description.id} ${error.id}`);
    expect(await axeViolations()).toEqual([]);

    host.disabled = true;
    await host.updateComplete;
    await picker.updateComplete;
    expect(picker.disabled).toBe(true);
    expect(trigger.disabled).toBe(true);
    // 날짜 선택기가 다시 그려도 필드가 넘긴 상태와 연결은 그대로다.
    picker.value = "2026-06-20";
    await picker.updateComplete;
    expect(trigger.getAttribute("aria-invalid")).toBe("true");
    expect(trigger.disabled).toBe(true);
    expect(label.htmlFor).toBe(trigger.id);

    host.disabled = false;
    host.error = undefined;
    await host.updateComplete;
    await picker.updateComplete;
    expect(picker.disabled).toBe(false);
    expect(picker.invalid).toBe(false);
    expect(trigger.disabled).toBe(false);
    expect(trigger.hasAttribute("aria-invalid")).toBe(false);
  });

  it("필드 묶음은 필드를 세로로 쌓고, 태그는 배치에 끼어들지 않으며, 접근성 규칙을 어기지 않는다", async () => {
    const hosts = (await mount(`<hkui-field-group>${MARKUP}
<hkui-field label="설명"><hkui-textarea><textarea name="summary"></textarea></hkui-textarea></hkui-field>
</hkui-field-group>`)) as Host[];
    await Promise.all(hosts.map((element) => element.updateComplete));
    const group = document.querySelector<HTMLElement>(".hkui-field-group")!;
    expect(group.querySelectorAll(".hkui-field")).toHaveLength(2);
    expect(getComputedStyle(group).flexDirection).toBe("column");
    for (const tag of ["hkui-field", "hkui-field-group"])
      expect(getComputedStyle(document.querySelector(tag)!).display).toBe("contents");
    const ids = [...group.querySelectorAll("input, textarea")].map((control) => control.id);
    expect(new Set(ids).size).toBe(2);
    expect(await axeViolations()).toEqual([]);
  });
});
