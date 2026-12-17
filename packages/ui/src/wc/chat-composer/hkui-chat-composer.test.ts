import { afterEach, describe, expect, it } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";
import type { HkuiChatComposer } from "./hkui-chat-composer";

afterEach(() => {
  document.body.replaceChildren();
});

describe("hkui-chat-composer", () => {
  it("입력을 받아 Enter로 hkui-submit 이벤트를 내고 접근성 위반이 없다", async () => {
    const [host] = (await mount(`
      <hkui-chat-composer placeholder="질문을 입력하세요" material="frost">
        <span slot="start">첨부</span>
        <span slot="end">기본 모델</span>
        <span slot="footer">Enter 전송 · Shift+Enter 줄바꿈</span>
      </hkui-chat-composer>
    `)) as [HkuiChatComposer];

    const surface = host.querySelector<HTMLElement>(".hkui-chat-composer")!;
    expect(surface.dataset.material).toBe("frost");
    const textarea = host.querySelector<HTMLTextAreaElement>(".hkui-chat-composer-input")!;
    const submit = host.querySelector<HTMLButtonElement>(".hkui-chat-composer-submit")!;
    expect(submit.disabled).toBe(true);

    let submitted = "";
    host.addEventListener("hkui-submit", (event) => {
      submitted = (event as CustomEvent<{ value: string }>).detail.value;
    });

    textarea.value = "핵심 정책 요약해 줘";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    await host.updateComplete;
    expect(submit.disabled).toBe(false);

    textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(submitted).toBe("핵심 정책 요약해 줘");
    expect(await axeViolations()).toEqual([]);
  });

  it("streaming 상태에서는 중지 버튼으로 바뀌고 클릭 시 hkui-stop 이벤트를 낸다", async () => {
    const [host] = (await mount(`<hkui-chat-composer streaming></hkui-chat-composer>`)) as [
      HkuiChatComposer,
    ];
    let stopped = false;
    host.addEventListener("hkui-stop", () => {
      stopped = true;
    });

    const submit = host.querySelector<HTMLButtonElement>(".hkui-chat-composer-submit")!;
    expect(submit.disabled).toBe(false);
    expect(submit.getAttribute("aria-label")).toBe("생성 중지");
    submit.click();
    expect(stopped).toBe(true);
    expect(await axeViolations()).toEqual([]);
  });
});
