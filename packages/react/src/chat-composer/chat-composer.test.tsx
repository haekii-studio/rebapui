import "@haekii-studio/ui/styles.css";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";
import { ChatComposer } from "./chat-composer";

describe("ChatComposer", () => {
  it("Enter로 onSubmit을 호출하고 streaming 상태에서 onStop을 호출한다", async () => {
    const onSubmit = vi.fn();
    const onStop = vi.fn();
    const { container, rerender } = await render(
      <main>
        <ChatComposer
          defaultValue="요약해 줘"
          material="frost"
          onSubmit={onSubmit}
          onStop={onStop}
        />
      </main>,
    );
    const textarea = container.querySelector<HTMLTextAreaElement>(".hkui-chat-composer-input")!;
    textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(onSubmit).toHaveBeenCalledWith("요약해 줘");
    expect((await axe.run(container)).violations).toEqual([]);

    await rerender(
      <main>
        <ChatComposer value="" streaming onStop={onStop} />
      </main>,
    );
    container.querySelector<HTMLButtonElement>(".hkui-chat-composer-submit")!.click();
    expect(onStop).toHaveBeenCalledTimes(1);
    expect((await axe.run(container)).violations).toEqual([]);
  });
});
