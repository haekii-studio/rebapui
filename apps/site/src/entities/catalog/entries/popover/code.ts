// 미리보기에 놓인 팝오버 예시를 구현마다 옮겨 쓸 코드로 바꾼다. 여는 버튼과 면을 함께 적는다.
import type { Values } from "../../model/sandbox";
import type { Impl } from "../../model/types";
import { POPOVER_BODY, type PopoverValues } from "./sandbox";

function block(item: PopoverValues, impl: Impl) {
  const body = `  <p>${POPOVER_BODY}</p>`;
  const material = item.material ? ` material="${item.material}"` : "";
  if (impl === "wc")
    return [
      `<rbui-button variant="filled" popovertarget="view-options">${item.trigger}</rbui-button>`,
      `<rbui-popover id="view-options"${material} label="${item.trigger}">`,
      body,
      `</rbui-popover>`,
    ].join("\n");
  if (impl === "react")
    return [
      `<Button variant="filled" popoverTarget="view-options">${item.trigger}</Button>`,
      `<Popover id="view-options"${material} label="${item.trigger}">`,
      body,
      `</Popover>`,
    ].join("\n");
  return [
    `<button rbuiButton variant="filled" popovertarget="view-options">${item.trigger}</button>`,
    `<div rbuiPopover id="view-options"${material} label="${item.trigger}">`,
    body,
    `</div>`,
  ].join("\n");
}

export const popoverCode = (items: Values[], impl: Impl) =>
  items.map((item) => block(item as unknown as PopoverValues, impl)).join("\n\n");
