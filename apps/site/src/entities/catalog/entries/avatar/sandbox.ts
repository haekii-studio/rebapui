// 아바타 작업대. 색·크기·모양은 디자인 시스템 계약(CSS 머리말)에서 조작을 만들고,
// 여기서는 이름표, 사진·묶음 켜기, 예시 이름과 사진, 프리셋만 적는다.
import contract, { type Contract } from "@haekii-studio/ui-styles/contract";
import { COLOR_LABEL, SIZE_LABEL } from "../../model/labels";
import { contractControls, type SandboxSpec } from "../../model/sandbox";

/** 아바타 예시 하나의 값. 조작 이름과 같다. */
export interface AvatarValues {
  color: Contract["avatar"]["color"];
  size: Contract["avatar"]["size"];
  shape: Contract["avatar"]["shape"];
  /** 이니셜 대신 사진을 둔다 */
  photo: boolean;
  /** 사진 주소가 깨져 불러오지 못한다 */
  broken: boolean;
  /** 여러 사람을 겹친 묶음으로 둔다 */
  group: boolean;
}

/**
 * 예시 사진. 외부 주소 없이도 늘 보이도록 사람 모양을 그린 SVG를 문서 안에 넣는다.
 * 코드 보기에는 길게 늘어놓지 않도록 짧은 주소(AVATAR_PHOTO_PATH)를 적는다.
 */
export const AVATAR_PHOTO =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#8fa8c8"/><circle cx="32" cy="25" r="12" fill="#eef2f7"/><path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill="#eef2f7"/></svg>',
  );
export const AVATAR_PHOTO_PATH = "/people/kim-jihyun.jpg";
/** 불러오지 못하는 사진 주소. 네트워크 없이 바로 실패한다. */
export const AVATAR_BROKEN = "data:image/png;base64,AAAA";
export const AVATAR_BROKEN_PATH = "/people/missing.jpg";

/** 예시 이름. 첫 이름이 낱개 예시이고, 묶음은 모두 쓴다. */
export const AVATAR_PEOPLE = ["김지현", "Alex Morgan", "박서준", "이수민"] as const;
export const AVATAR_GROUP_LABEL = "참여자";

export const AVATAR_SANDBOX: SandboxSpec = {
  slug: "avatar",
  controls: [
    ...contractControls(contract.avatar, {
      color: COLOR_LABEL,
      size: SIZE_LABEL,
      shape: { label: "모양", values: { circle: "원형", rounded: "둥근 사각형" } },
    }),
    { kind: "flag", name: "photo", label: "사진", group: "내용" },
    { kind: "flag", name: "broken", label: "사진 불러오기 실패", group: "내용" },
    { kind: "flag", name: "group", label: "묶음", group: "내용" },
  ],
  scenes: [
    { id: "base", label: "이니셜", spread: null, values: {} },
    { id: "colors", label: "색 비교", spread: "color", values: {} },
    { id: "sizes", label: "크기 비교", spread: "size", values: {} },
    { id: "photo", label: "사진", spread: null, values: { photo: true } },
    { id: "group", label: "묶음", spread: null, values: { group: true } },
  ],
};
