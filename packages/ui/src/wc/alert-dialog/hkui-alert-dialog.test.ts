import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiAlertDialog } from "./hkui-alert-dialog";

afterEach(() => {
  document.body.replaceChildren();
});

const MARKUP = `<hkui-button color="danger" command="show-modal" commandfor="delete">삭제</hkui-button>
<hkui-alert-dialog id="delete" label="프로젝트 삭제">
  <h2>프로젝트를 삭제할까요?</h2>
  <p>삭제한 프로젝트는 되돌릴 수 없습니다.</p>
  <footer>
    <hkui-button variant="outlined" command="close" commandfor="delete">취소</hkui-button>
    <hkui-button color="danger">삭제</hkui-button>
  </footer>
</hkui-alert-dialog>`;

const find = (hosts: Element[]) =>
  hosts.find((el) => el.localName === "hkui-alert-dialog") as HkuiAlertDialog;

describe("hkui-alert-dialog", () => {
  it("alertdialog 역할을 주고 첫 문단을 설명으로 잇는다", async () => {
    const dialog = find(await mount(MARKUP)).dialog!;
    expect(dialog.id).toBe("delete");
    expect(dialog.className).toBe("hkui-alert-dialog");
    expect(dialog.getAttribute("role")).toBe("alertdialog");
    expect(dialog.getAttribute("closedby")).toBe("closerequest");
    const description = document.getElementById(dialog.getAttribute("aria-describedby")!);
    expect(description!.textContent).toBe("삭제한 프로젝트는 되돌릴 수 없습니다.");
  });

  it("열 때 앞에 둔 취소 버튼에 처음 초점이 간다", async () => {
    const host = find(await mount(MARKUP));
    host.show();
    expect(document.activeElement?.textContent).toBe("취소");
  });

  it("Esc로 닫힌다", async () => {
    const host = find(await mount(MARKUP));
    host.show();
    expect(host.dialog!.matches(":modal")).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(host.dialog!.open).toBe(false);
  });

  it("열린 상태에서 접근성 규칙 위반이 없다", async () => {
    const host = find(await mount(MARKUP));
    host.show();
    await Promise.all(host.dialog!.getAnimations().map((animation) => animation.finished));
    expect(await axeViolations()).toEqual([]);
  });
});
