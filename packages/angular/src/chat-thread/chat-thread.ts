import { booleanAttribute, Component, input } from "@angular/core";
import type { Contract } from "@haekii-studio/ui/contract";

type ChatThreadContract = Contract["chatThread"];

/**
 * 채팅 스레드. 원래 section·div 요소에 붙여 디자인 시스템 CSS(.hkui-chat-thread)의 대화 영역 틀로 만든다.
 * slot="header"·"empty"·"composer"를 준 요소는 각각 상단 띠·빈 화면·하단 입력기 자리에 놓이고, 나머지는 대화 흐름으로 들어간다.
 *
 * @example
 * ```html
 * <section hkuiChatThread label="프로젝트 대화">
 *   <article hkuiChatMessage sender="user"><p>일정을 요약해 줘.</p></article>
 *   <div slot="composer"><div hkuiChatComposer></div></div>
 * </section>
 * ```
 */
@Component({
  selector: "section[hkuiChatThread], div[hkuiChatThread]",
  host: {
    class: "hkui-chat-thread",
    "[attr.data-size]": "size() ?? null",
    "[attr.data-empty]": 'empty() ? "" : null',
    "[attr.aria-label]": "label() || null",
  },
  template: `
    <ng-content select="[slot=header]" />
    <div class="hkui-chat-thread-viewport">
      <div class="hkui-chat-thread-stream" aria-live="polite">
        <ng-content />
      </div>
    </div>
    <ng-content select="[slot=empty]" />
    <ng-content select="[slot=composer]" />
  `,
})
export class HkuiChatThread {
  /**
   * 중앙 읽기 열의 최대 폭
   * @default "m"
   */
  readonly size = input<ChatThreadContract["size"]>();
  /** 빈 대화 상태. empty 자리와 입력기를 세로 가운데에 모은다 */
  readonly empty = input(false, { transform: booleanAttribute });
  /**
   * 스레드 영역의 접근성 이름(aria-label)
   * @default "대화"
   */
  readonly label = input("대화");
}
