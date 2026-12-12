import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { RbuiAlertDialog } from "../alert-dialog/alert-dialog";
import { RbuiModalDialog } from "./modal-dialog";

@Component({
  imports: [RbuiModalDialog, RbuiAlertDialog],
  template: `
    <dialog rbuiModalDialog id="rename" size="s" label="이름 바꾸기">내용</dialog>
    <dialog rbuiAlertDialog id="delete" label="프로젝트 삭제" describedBy="delete-body">
      <p id="delete-body">삭제한 프로젝트는 되돌릴 수 없습니다.</p>
    </dialog>
  `,
})
class Host {}

describe("RbuiModalDialog · RbuiAlertDialog", () => {
  it("원래 dialog를 창으로 만들고 모달로 연다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    document.body.append(element);
    const [modal, alert] = element.querySelectorAll("dialog");
    expect(modal.className).toBe("rbui-modal-dialog");
    expect(modal.dataset["size"]).toBe("s");
    expect(modal.getAttribute("closedby")).toBe("any");
    expect(alert.className).toBe("rbui-alert-dialog");
    expect(alert.getAttribute("role")).toBe("alertdialog");
    expect(alert.getAttribute("closedby")).toBe("closerequest");
    expect(alert.getAttribute("aria-describedby")).toBe("delete-body");
    modal.showModal();
    expect(modal.matches(":modal")).toBe(true);
    modal.close();
  });
});
