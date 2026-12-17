import { useCallback, useEffect, useState } from "react";
import type { Impl, StageDivided, StageItem } from "@/entities/catalog/client";
import { ReactExample } from "./react-example";
import type { ExampleIcons } from "./react-stage-parts";

interface Scene {
  id: string;
  items: StageItem[];
  fill?: boolean;
  divided?: StageDivided;
}

interface Props {
  slug: string;
  scenes: Scene[];
  icons: ExampleIcons;
  link: string;
}

/** 무대가 다른 구현으로 넘어간 뒤 React 무대를 남겨 두는 시간. 겹침 전환(170ms)이 끝날 만큼 둔다. */
const FADE_OUT_MS = 200;

const readSiteImpl = () => (document.documentElement.dataset.siteImpl ?? "wc") as Impl;
const findCard = (slug: string) => document.querySelector<HTMLElement>(`[data-sandbox="${slug}"]`);
const readStageImpl = (slug: string) =>
  (findCard(slug)?.querySelector<HTMLElement>("[data-example-stage]")?.dataset.stageImpl ??
    "wc") as Impl;

/**
 * 단일 샌드박스의 React 무대. 샌드박스가 장면을 바꿀 때 보내는 hkui:sandbox-scene을 듣고 그 장면만 그린다.
 *
 * 무대에 무엇을 보일지는 샌드박스가 정한다(data-stage-impl, hkui:sandbox-stage). React는 고른 구현이 React이거나
 * 무대가 아직 React를 보이는 동안 그려 두어, 다른 구현이 준비될 때까지 화면이 비지 않게 한다.
 * 무대가 넘어가면 겹침 전환이 끝난 뒤 비운다. React 탭으로 다 그리면 hkui:react-ready를 알리고,
 * 카드에 data-react-scene(그려 둔 장면)을 남겨 샌드박스가 늦게 붙어도 바로 바꿀 수 있게 한다.
 */
export function ReactSandbox({ slug, scenes, icons, link }: Props) {
  // 아일랜드가 늦게 붙어도 그사이 고른 장면·구현에서 시작한다.
  const [sceneId, setSceneId] = useState(() => findCard(slug)?.dataset.scene ?? scenes[0]?.id);
  const [siteImpl, setSiteImpl] = useState(readSiteImpl);
  const [stageImpl, setStageImpl] = useState(() => readStageImpl(slug));
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    let previousStage = readStageImpl(slug);
    let fadeTimer: number | undefined;

    const syncScene = (event: Event) => {
      const detail = (event as CustomEvent<{ slug: string; scene: string }>).detail;
      if (detail?.slug === slug) setSceneId(detail.scene);
    };
    const syncImpl = () => setSiteImpl(readSiteImpl());
    const syncStage = (event: Event) => {
      const detail = (event as CustomEvent<{ slug: string; impl: Impl }>).detail;
      if (detail?.slug !== slug) return;
      clearTimeout(fadeTimer);
      const leaving = previousStage === "react" && detail.impl !== "react";
      previousStage = detail.impl;
      setStageImpl(detail.impl);
      setFadingOut(leaving);
      if (leaving) fadeTimer = window.setTimeout(() => setFadingOut(false), FADE_OUT_MS);
    };

    document.addEventListener("hkui:sandbox-scene", syncScene);
    document.addEventListener("hkui:impl-change", syncImpl);
    document.addEventListener("hkui:sandbox-stage", syncStage);
    return () => {
      clearTimeout(fadeTimer);
      document.removeEventListener("hkui:sandbox-scene", syncScene);
      document.removeEventListener("hkui:impl-change", syncImpl);
      document.removeEventListener("hkui:sandbox-stage", syncStage);
    };
  }, [slug]);

  const active = siteImpl === "react" || stageImpl === "react" || fadingOut;
  const scene = scenes.find((item) => item.id === sceneId) ?? scenes[0];

  // 비우면 그려 둔 장면 표시도 지워, 샌드박스가 빈 React 무대로 바꾸지 않게 한다.
  useEffect(() => {
    if (active) return;
    const card = findCard(slug);
    if (card) delete card.dataset.reactScene;
  }, [active, slug]);

  const sceneIdForReady = scene?.id;
  const handleReady = useCallback(() => {
    if (!sceneIdForReady) return;
    const card = findCard(slug);
    if (card) card.dataset.reactScene = sceneIdForReady;
    if (readSiteImpl() !== "react") return;
    document.dispatchEvent(
      new CustomEvent("hkui:react-ready", { detail: { slug, scene: sceneIdForReady } }),
    );
  }, [slug, sceneIdForReady]);

  if (!scene) return null;

  return (
    <ReactExample
      key={scene.id}
      slug={slug}
      sectionId={scene.id}
      items={scene.items}
      fill={scene.fill}
      divided={scene.divided}
      icons={icons}
      link={link}
      active={active}
      onReady={handleReady}
    />
  );
}
