import "@haekii-studio/ui/styles.css";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Select } from "../select/select";
import { TextField } from "../text-field/text-field";
import { Textarea } from "../textarea/textarea";
import { Field, FieldGroup } from "./field";

describe("Field", () => {
  it("라벨·입력 칸·도움말을 한 묶음으로 그리고, 안쪽 TextField와 for·id·aria-describedby로 잇는다", async () => {
    const { container } = await render(
      <main>
        <Field label="프로젝트 이름" description="팀원에게 보이는 이름입니다." required>
          <TextField name="name" />
        </Field>
      </main>,
    );
    const field = container.querySelector<HTMLElement>(".hkui-field")!;
    const label = field.querySelector("label")!;
    const input = field.querySelector("input")!;
    const description = field.querySelector(".hkui-field-description")!;
    expect(label.className).toBe("hkui-field-label");
    expect(input.id).not.toBe("");
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute("aria-describedby")).toBe(description.id);
    expect(input.required).toBe(true);
    expect(field.hasAttribute("data-required")).toBe(true);
    expect(label.querySelector(".hkui-field-required")?.getAttribute("aria-hidden")).toBe("true");

    await userEvent.click(label);
    expect(document.activeElement).toBe(input);
    expect((await axe.run(container)).violations).toEqual([]);
  });

  it("오류 문구를 주면 오류 상태가 되어 입력 칸에 aria-invalid와 오류 id를 잇는다", async () => {
    const { container } = await render(
      <main>
        <Field label="설명" description="두세 줄로 적습니다." error="설명을 입력해 주세요.">
          <Textarea name="summary" aria-describedby="hint" />
        </Field>
        <p id="hint">목표와 범위</p>
      </main>,
    );
    const field = container.querySelector<HTMLElement>(".hkui-field")!;
    const textarea = field.querySelector("textarea")!;
    const description = field.querySelector(".hkui-field-description")!;
    const error = field.querySelector(".hkui-field-error")!;
    expect(field.hasAttribute("data-invalid")).toBe(true);
    expect(error.getAttribute("role")).toBe("alert");
    expect(textarea.getAttribute("aria-invalid")).toBe("true");
    expect(textarea.getAttribute("aria-describedby")).toBe(`hint ${description.id} ${error.id}`);
    expect((await axe.run(container)).violations).toEqual([]);
  });

  it("htmlFor로 정한 id를 쓰고, 비활성·가로 배치를 셀렉트와 묶음에 옮긴다", async () => {
    const { container } = await render(
      <main>
        <Field label="공개 범위" htmlFor="visibility" orientation="horizontal" disabled>
          <Select name="visibility">
            <option>팀 전체</option>
          </Select>
        </Field>
      </main>,
    );
    const field = container.querySelector<HTMLElement>(".hkui-field")!;
    const select = field.querySelector("select")!;
    expect(select.id).toBe("visibility");
    expect(field.querySelector("label")!.htmlFor).toBe("visibility");
    expect(select.disabled).toBe(true);
    expect(field.dataset.orientation).toBe("horizontal");
    expect(getComputedStyle(field).display).toBe("grid");
    expect(field.hasAttribute("data-disabled")).toBe(true);
    expect((await axe.run(container)).violations).toEqual([]);
  });

  it("다른 입력 칸은 htmlFor·descriptionId로 정한 id를 직접 이어 쓴다", async () => {
    const { container } = await render(
      <main>
        <Field
          label="마감일"
          htmlFor="due"
          description="시작일보다 뒤 날짜입니다."
          descriptionId="due-hint"
        >
          <input id="due" type="date" className="hkui-text-field" aria-describedby="due-hint" />
        </Field>
      </main>,
    );
    const input = container.querySelector("input")!;
    expect(container.querySelector("label")!.htmlFor).toBe("due");
    expect(container.querySelector(".hkui-field-description")!.id).toBe("due-hint");
    expect(input.getAttribute("aria-describedby")).toBe("due-hint");
    expect((await axe.run(container)).violations).toEqual([]);
  });

  it("필드 밖의 입력 칸은 필드 연결 없이 그대로 그린다", async () => {
    const { container } = await render(<TextField aria-label="제목" />);
    const input = container.querySelector("input")!;
    expect(input.hasAttribute("aria-describedby")).toBe(false);
    expect(input.hasAttribute("aria-invalid")).toBe(false);
    expect(input.required).toBe(false);
  });

  it("필드 묶음은 필드를 세로로 쌓고, 필드마다 다른 id를 쓴다", async () => {
    const { container } = await render(
      <main>
        <FieldGroup>
          <Field label="프로젝트 이름">
            <TextField name="name" />
          </Field>
          <Field label="설명">
            <Textarea name="summary" />
          </Field>
        </FieldGroup>
      </main>,
    );
    const group = container.querySelector<HTMLElement>(".hkui-field-group")!;
    expect(getComputedStyle(group).flexDirection).toBe("column");
    const ids = [...group.querySelectorAll("input, textarea")].map((control) => control.id);
    expect(new Set(ids).size).toBe(2);
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
