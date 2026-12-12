import axe from "axe-core";

type Host = HTMLElement & { updateComplete: Promise<boolean> };

/**
 * 마크업을 문서의 `<main>` 안에 넣고 안의 rbui 태그가 모두 처음 그려질 때까지 기다린다.
 * 실제 페이지처럼 랜드마크 안에 두어야 접근성 검사의 region 규칙이 시험 환경 탓으로 걸리지 않는다.
 */
export async function mount(markup: string) {
  document.body.innerHTML = `<main>${markup}</main>`;
  const hosts = [...document.body.querySelectorAll<Host>("*")].filter((el) =>
    el.localName.startsWith("rbui-"),
  );
  await Promise.all(hosts.map((host) => host.updateComplete));
  return hosts;
}

/** 문서 전체의 접근성 규칙 위반 id 목록. */
export async function axeViolations() {
  const result = await axe.run(document.body);
  return result.violations.map((violation) => violation.id);
}
