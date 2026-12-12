// 미리보기에 놓인 모달 다이얼로그 예시를 구현마다 옮겨 쓸 코드로 바꾼다. 여는 버튼과 창을 함께 적는다.
import type { Values } from "../../model/sandbox";
import type { Impl } from "../../model/types";
import { MODAL_DIALOG_TEXT as T, type ModalDialogValues } from "./sandbox";

function block(item: ModalDialogValues, impl: Impl, spread: string | null) {
  // 기본값은 적지 않는다. 다만 펼쳐 비교하는 축은 줄마다 차이가 보이도록 늘 적는다.
  const size = spread === "size" || item.size !== "m" ? ` size="${item.size}"` : "";
  const material = item.material ? ` material="${item.material}"` : "";
  const attrs = `${size}${material}`;
  const open = `command="show-modal" commandfor="${T.id}"`;
  const close = `command="close" commandfor="${T.id}"`;
  if (impl === "wc")
    return [
      `<rbui-button variant="filled" ${open}>${T.trigger}</rbui-button>`,
      `<rbui-modal-dialog id="${T.id}"${attrs} label="${T.title}">`,
      `  <h2>${T.title}</h2>`,
      `  <p>${T.body}</p>`,
      `  <rbui-text-field>`,
      `    <input name="name" aria-label="${T.field}" value="${T.value}" />`,
      `  </rbui-text-field>`,
      `  <footer>`,
      `    <rbui-button variant="outlined" ${close}>취소</rbui-button>`,
      `    <rbui-button ${close}>저장</rbui-button>`,
      `  </footer>`,
      `</rbui-modal-dialog>`,
    ].join("\n");
  if (impl === "react")
    return [
      `<Button variant="filled" ${open}>${T.trigger}</Button>`,
      `<ModalDialog id="${T.id}"${attrs} label="${T.title}">`,
      `  <h2>${T.title}</h2>`,
      `  <p>${T.body}</p>`,
      `  <TextField name="name" aria-label="${T.field}" defaultValue="${T.value}" />`,
      `  <footer>`,
      `    <Button variant="outlined" ${close}>취소</Button>`,
      `    <Button ${close}>저장</Button>`,
      `  </footer>`,
      `</ModalDialog>`,
    ].join("\n");
  return [
    `<button rbuiButton variant="filled" ${open}>${T.trigger}</button>`,
    `<dialog rbuiModalDialog id="${T.id}"${attrs} label="${T.title}">`,
    `  <h2>${T.title}</h2>`,
    `  <p>${T.body}</p>`,
    `  <input rbuiTextField name="name" aria-label="${T.field}" value="${T.value}" />`,
    `  <footer>`,
    `    <button rbuiButton variant="outlined" ${close}>취소</button>`,
    `    <button rbuiButton ${close}>저장</button>`,
    `  </footer>`,
    `</dialog>`,
  ].join("\n");
}

export const modalDialogCode = (items: Values[], impl: Impl, spread: string | null = null) =>
  items.map((item) => block(item as unknown as ModalDialogValues, impl, spread)).join("\n\n");
