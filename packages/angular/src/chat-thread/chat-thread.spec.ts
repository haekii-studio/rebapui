import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { HkuiChatThread } from "./chat-thread";

@Component({
  imports: [HkuiChatThread],
  template: `
    <section hkuiChatThread size="l" label="팀 대화">
      <div slot="header">상단</div>
      <p>메시지</p>
      <div slot="composer">입력기</div>
    </section>
    <section hkuiChatThread empty label="새 대화">
      <div slot="empty">빈 화면</div>
    </section>
  `,
})
class Host {}

describe("HkuiChatThread", () => {
  it("원래 section을 채팅 스레드 마크업으로 만든다", async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const sections = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
      "section.hkui-chat-thread",
    );
    expect(sections).toHaveLength(2);
    expect(sections[0].dataset["size"]).toBe("l");
    expect(sections[0].querySelector(".hkui-chat-thread-stream p")!.textContent).toBe("메시지");
    expect(sections[1].hasAttribute("data-empty")).toBe(true);
  });
});
