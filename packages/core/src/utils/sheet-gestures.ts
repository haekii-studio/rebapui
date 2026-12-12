// 바텀 시트의 끌어 닫기·막 누르기·비모달 Esc 처리. 웹 컴포넌트·React·Angular가 이 모듈 하나를 함께 쓴다.

const INTERACTIVE = "input, select, textarea, button, a, label, [role='slider'], [contenteditable]";
const BODY = ".rbui-bottom-sheet-body";
const DISMISS_DISTANCE = 80;

/**
 * 바텀 시트를 아래로 끌어 닫고, 시트 바깥(막)을 누르면 닫고, 뒤 화면을 함께 쓰는(비모달) 시트는 Esc로도 닫는다.
 * 입력 조작 위에서 시작한 끌기와 스크롤 중인 본문은 건드리지 않고, 손잡이 막대 쪽에서는 본문 스크롤 위치와 상관없이 끌 수 있다.
 * 돌려주는 함수가 문서에 단 귀를 거둔다.
 */
export function attachSheetGestures(dialog: HTMLDialogElement): () => void {
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let dragging = false;
  let downOutside = false;

  /** 좌표가 시트 면 바깥(막 위)인지. */
  const isOutside = (x: number, y: number) => {
    const box = dialog.getBoundingClientRect();
    return x < box.left || x > box.right || y < box.top || y > box.bottom;
  };

  const start = (event: TouchEvent) => {
    tracking = false;
    dragging = false;
    if (!dialog.open || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (isOutside(touch.clientX, touch.clientY)) return;
    const target = event.target as Element;
    if (target.closest(INTERACTIVE)) return;
    const body = dialog.querySelector<HTMLElement>(BODY);
    const inBody = Boolean(body && target.closest(BODY));
    if (inBody ? body!.scrollTop > 0 : !body && dialog.scrollTop > 0) return;
    startX = touch.clientX;
    startY = touch.clientY;
    tracking = true;
  };

  const move = (event: TouchEvent) => {
    if (!tracking) return;
    const dy = event.touches[0].clientY - startY;
    const dx = event.touches[0].clientX - startX;
    if (!dragging) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) tracking = false;
      if (dy <= 8 || Math.abs(dx) > dy) return;
      dragging = true;
      dialog.style.transition = "none";
    }
    event.preventDefault();
    dialog.style.translate = `0 ${Math.max(0, dy)}px`;
  };

  const end = (event: TouchEvent) => {
    if (!dragging) return;
    tracking = false;
    dragging = false;
    const dy = (event.changedTouches[0]?.clientY ?? startY) - startY;
    dialog.style.transition = "";
    dialog.style.translate = "";
    if (dy > DISMISS_DISTANCE) dialog.close();
  };

  // 막을 눌러 닫는다. closedby를 모르는 브라우저에서도 같게 동작하도록 직접 처리한다.
  const outsideCandidate = (event: MouseEvent) =>
    dialog.open &&
    event.target === dialog &&
    dialog.getAttribute("closedby") === "any" &&
    isOutside(event.clientX, event.clientY);
  const pointerdown = (event: PointerEvent) => {
    downOutside = outsideCandidate(event);
  };
  const click = (event: MouseEvent) => {
    if (!downOutside) return;
    downOutside = false;
    if (outsideCandidate(event)) dialog.close();
  };

  const escape = (event: KeyboardEvent) => {
    if (event.key === "Escape" && dialog.open && !dialog.matches(":modal")) dialog.close();
  };

  dialog.addEventListener("touchstart", start, { passive: true });
  dialog.addEventListener("touchmove", move, { passive: false });
  dialog.addEventListener("touchend", end);
  dialog.addEventListener("touchcancel", end);
  dialog.addEventListener("pointerdown", pointerdown);
  dialog.addEventListener("click", click);
  document.addEventListener("keydown", escape);
  return () => {
    document.removeEventListener("keydown", escape);
    dialog.removeEventListener("touchstart", start);
    dialog.removeEventListener("touchmove", move);
    dialog.removeEventListener("touchend", end);
    dialog.removeEventListener("touchcancel", end);
    dialog.removeEventListener("pointerdown", pointerdown);
    dialog.removeEventListener("click", click);
  };
}
