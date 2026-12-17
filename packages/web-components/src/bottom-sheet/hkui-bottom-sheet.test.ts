import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiBottomSheet } from "./hkui-bottom-sheet";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<hkui-button command="show-modal" commandfor="share">공유</hkui-button>
<hkui-bottom-sheet id="share" material="frost" label="공유 방법">
  <h2>공유 방법</h2>
  <hkui-button command="close" commandfor="share">닫기</hkui-button>
</hkui-bottom-sheet>`;

const find = (hosts: Element[]) =>
  hosts.find((el) => el.localName === "hkui-bottom-sheet") as HkuiBottomSheet;

describe("hkui-bottom-sheet", () => {
  it("id를 안쪽 dialog로 옮기고 재질을 data 속성으로 옮긴다", async () => {
    const host = find(await mount(MARKUP));
    const dialog = host.dialog!;
    expect(host.id).toBe("");
    expect(dialog.id).toBe("share");
    expect(dialog.className).toBe("hkui-bottom-sheet");
    expect(dialog.hasAttribute("data-size")).toBe(false);
    expect(dialog.dataset.material).toBe("frost");
    expect(dialog.getAttribute("aria-label")).toBe("공유 방법");
    expect(dialog.getAttribute("closedby")).toBe("any");
    expect(dialog.querySelector("h2")!.textContent).toBe("공유 방법");
  });

  it("버튼 command로 모달로 열리고 닫기 버튼으로 닫힌다", async () => {
    await mount(MARKUP);
    const dialog = document.getElementById("share") as HTMLDialogElement;
    const [open, close] = document.querySelectorAll<HTMLButtonElement>("hkui-button button");
    open.click();
    expect(dialog.open).toBe(true);
    expect(dialog.matches(":modal")).toBe(true);
    close.click();
    expect(dialog.open).toBe(false);
  });

  it("비모달은 뒤 화면을 막지 않고 백드롭으로 닫히지 않으며 Esc로 닫힌다", async () => {
    const host = find(
      await mount(`<hkui-bottom-sheet non-modal label="옵션"><p>내용</p></hkui-bottom-sheet>`),
    );
    const dialog = host.dialog!;
    expect(dialog.getAttribute("closedby")).toBe("none");
    host.show();
    expect(dialog.open).toBe(true);
    expect(dialog.matches(":modal")).toBe(false);
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(dialog.open).toBe(false);
  });

  it("바깥(막)을 눌러 모달 시트를 닫고 backdrop을 옮긴다", async () => {
    const host = find(
      await mount(
        `<hkui-bottom-sheet backdrop="transparent" label="옵션"><p>내용</p></hkui-bottom-sheet>`,
      ),
    );
    const dialog = host.dialog!;
    expect(dialog.dataset.backdrop).toBe("transparent");
    expect(dialog.querySelector(":scope > .hkui-bottom-sheet-body > p")).not.toBeNull();
    host.show();
    expect(dialog.matches(":modal")).toBe(true);
    const point = { bubbles: true, clientX: 1, clientY: 1 };
    dialog.dispatchEvent(new PointerEvent("pointerdown", point));
    dialog.dispatchEvent(new MouseEvent("click", point));
    expect(dialog.open).toBe(false);
  });

  it("열린 상태에서 접근성 규칙 위반이 없다", async () => {
    find(await mount(MARKUP)).show();
    expect(await axeViolations()).toEqual([]);
  });
});
