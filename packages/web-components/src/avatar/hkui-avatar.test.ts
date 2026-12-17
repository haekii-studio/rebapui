import { avatarInitials } from "@haekii-studio/ui-core/initials";
import { afterEach, describe, expect, it, vi } from "vitest";
import "../cdn";
import { axeViolations, mount } from "../shared/test-utils";

afterEach(() => {
  document.body.replaceChildren();
});

type Host = HTMLElement & { updateComplete: Promise<boolean> };

// 네트워크 없이 늘 불러와지는 사진과 늘 실패하는 사진.
const PHOTO =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="teal"/></svg>',
  );
const BROKEN = "data:image/png;base64,AAAA";

/** 사진을 불러오거나 실패한 뒤 다시 그려질 때까지 기다린다. */
const settle = async (host: Host) => {
  const img = host.querySelector("img");
  if (img && !img.complete)
    await new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  await host.updateComplete;
};

describe("avatarInitials", () => {
  it("한글 이름은 앞 두 글자, 그 밖의 이름은 단어 첫 글자 두 개다", () => {
    expect(avatarInitials("김지현")).toBe("김지");
    expect(avatarInitials("Alex Morgan")).toBe("AM");
    expect(avatarInitials("design")).toBe("D");
    expect(avatarInitials("  ")).toBe("");
  });
});

describe("hkui-avatar", () => {
  it("사진을 칸에 채우고 이름을 alt로 준다", async () => {
    const [host] = (await mount(
      `<hkui-avatar src="${PHOTO}" name="김지현" size="l" shape="rounded" color="brand"></hkui-avatar>`,
    )) as Host[];
    await settle(host);
    const avatar = host.querySelector<HTMLElement>(".hkui-avatar")!;
    expect(avatar.dataset.size).toBe("l");
    expect(avatar.dataset.shape).toBe("rounded");
    expect(avatar.dataset.color).toBe("brand");
    const img = avatar.querySelector("img")!;
    expect(img.alt).toBe("김지현");
    expect(img.getBoundingClientRect().width).toBe(avatar.getBoundingClientRect().width);
    expect(getComputedStyle(host).display).toBe("contents");
    expect(await axeViolations()).toEqual([]);
  });

  it("사진이 없으면 이니셜을 보이고 겉 요소가 이름을 받는다", async () => {
    const [host] = await mount(`<hkui-avatar name="Alex Morgan"></hkui-avatar>`);
    const avatar = host.querySelector<HTMLElement>(".hkui-avatar")!;
    expect(avatar.getAttribute("role")).toBe("img");
    expect(avatar.getAttribute("aria-label")).toBe("Alex Morgan");
    const fallback = avatar.querySelector(".hkui-avatar-fallback")!;
    expect(fallback.textContent).toBe("AM");
    expect(fallback.getAttribute("aria-hidden")).toBe("true");
    expect(await axeViolations()).toEqual([]);
  });

  it("사진을 불러오지 못하면 이니셜로 바꾸고, 주소를 바꾸면 다시 시도한다", async () => {
    const [host] = (await mount(
      `<hkui-avatar src="${BROKEN}" name="김지현"></hkui-avatar>`,
    )) as Host[];
    await vi.waitFor(() => expect(host.querySelector("img")).toBeNull());
    expect(host.querySelector(".hkui-avatar-fallback")!.textContent).toBe("김지");
    host.setAttribute("src", PHOTO);
    await vi.waitFor(() => expect(host.querySelector("img")).not.toBeNull());
  });

  it("initials로 이니셜을 직접 정하고, 빈 alt면 꾸밈으로 둔다", async () => {
    const [host] = await mount(`<hkui-avatar name="디자인 팀" initials="DT" alt=""></hkui-avatar>`);
    const avatar = host.querySelector<HTMLElement>(".hkui-avatar")!;
    expect(avatar.textContent!.trim()).toBe("DT");
    expect(avatar.hasAttribute("role")).toBe(false);
    expect(avatar.getAttribute("aria-hidden")).toBe("true");
  });

  it("묶음 안에서 아바타가 겹치고 묶음 이름을 가진다", async () => {
    const [group] = await mount(`<hkui-avatar-group label="참여자">
      <hkui-avatar name="김지현"></hkui-avatar>
      <hkui-avatar name="Alex Morgan"></hkui-avatar>
      <hkui-avatar name="박서준"></hkui-avatar>
    </hkui-avatar-group>`);
    const box = group.querySelector<HTMLElement>(".hkui-avatar-group")!;
    expect(box.getAttribute("role")).toBe("group");
    expect(box.getAttribute("aria-label")).toBe("참여자");
    const [first, second] = [...box.querySelectorAll(".hkui-avatar")].map((node) =>
      node.getBoundingClientRect(),
    );
    expect(second.left).toBeLessThan(first.right);
    expect(first.left).toBeGreaterThanOrEqual(box.getBoundingClientRect().left);
    expect(await axeViolations()).toEqual([]);
  });
});
