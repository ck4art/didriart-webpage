import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play, RotateCcw, X } from "lucide-react";
import type { Controller, Settings } from "./render";
import enabled from "./enabled.json";
import "./studies.css";
import "./intro.css";

type Study = keyof typeof enabled;
type Language = "en" | "ch";

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useStudy(id: Study) {
  const key = id === "licht" ? "didri.intro.mode" : "didri.3d." + id;
  const [closed, setClosed] = useState(() => {
    try {
      return localStorage.getItem(key) === "off";
    } catch {
      return false;
    }
  });
  const [failed, setFailed] = useState(false);
  function toggle() {
    try {
      if (closed) localStorage.removeItem(key);
      else localStorage.setItem(key, "off");
    } catch {
      /* A private browser may allow only the in-memory choice. */
    }
    setClosed(!closed);
  }
  function fail(error: unknown) {
    console.warn("3D unavailable", id, error);
    setFailed(true);
  }
  const available = enabled[id] && !failed;
  return { available, active: available && !closed, toggle, fail };
}

type SurfaceProps = Settings & {
  id: Study;
  label: string;
  onFailure: (error: unknown) => void;
  onPick?: (i: number, zoom: number) => void;
};
function Surface(props: SurfaceProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const latest = useRef(props);
  const controller = useRef<Controller | null>(null);
  useEffect(() => {
    latest.current = props;
    controller.current?.update(props);
  }, [props]);
  useEffect(() => {
    const canvas = ref.current!;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || cancelled) return;
        observer.disconnect();
        import("./render.js")
          .then((module) => module.makeRenderer(props.id))
          .then((mount) => {
            if (cancelled) return;
            controller.current = mount(
              canvas,
              (index, zoom) => latest.current.onPick?.(index, zoom),
              latest.current.onFailure,
            );
            controller.current.update(latest.current);
          })
          .catch((error) => {
            if (!cancelled) latest.current.onFailure(error);
          });
      },
      { rootMargin: "200px" },
    );
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
      controller.current?.dispose();
      controller.current = null;
    };
  }, [props.id]);
  return <canvas className="di-canvas" ref={ref} aria-label={props.label} tabIndex={0} />;
}

function Slider({ name, amount, change }: { name: string; amount: number; change: (n: number) => void }) {
  return (
    <label className="di-slider">
      {name}
      <input
        aria-label={name}
        type="range"
        min="0"
        max="100"
        value={amount}
        onChange={(event) => change(event.currentTarget.valueAsNumber)}
      />
    </label>
  );
}

export function HeroLight({
  onRestart,
  choice,
  playing,
  language,
}: {
  choice: ReturnType<typeof useStudy>;
  onRestart: () => void;
  playing: boolean;
  language: Language;
}) {
  const [amount, setAmount] = useState(0);
  const [revision, setRevision] = useState(0);
  const zh = language === "ch";
  if (!choice.available) return null;
  return (
    <>
      {choice.active && (
        <div className="di-light di-intro">
          <Surface
            key={revision}
            id="licht"
            playing={playing}
            amount={amount}
            selection={0}
            onFailure={choice.fail}
            label={zh ? "粒子组成 didri.art，再变为光雕。拖动旋转。" : "Particles form didri.art and become a sculpture. Drag or use arrow keys to rotate."}
          />
          <div className="di-tune">
            <button type="button" className="di-replay" title={zh ? "重新开始" : "Restart"} aria-label={zh ? "重新开始" : "Restart"}
              onClick={() => {onRestart();setAmount(0);setRevision(n=>n+1);}}>
              <RotateCcw size={16} aria-hidden />
            </button>
            <Slider name={zh ? "散射" : "Scatter"} amount={amount} change={setAmount} />
          </div>
        </div>
      )}
      <div className="di-version" role="group" aria-label={zh ? "切换片头" : "Choose intro"}>
        <button type="button" aria-pressed={choice.active} onClick={() => {if(!choice.active) choice.toggle()}}>
          {zh ? "逆扩散" : "Inverse Diffusion"}
        </button>
        <button type="button" aria-pressed={!choice.active} onClick={() => {if(choice.active) choice.toggle()}}>
          {zh ? "水墨之舞" : "Liquid Dance"}
        </button>
      </div>
    </>
  );
}

const places = [
  { name: "Qingdao", zh: "青岛", image: new URL("./qingdao.webp", import.meta.url).href, to: "/travel" },
  { name: "Zhangjiajie", zh: "张家界", image: new URL("./zhang.webp", import.meta.url).href, to: "/travel-part-2" },
  { name: "Chongqing", zh: "重庆", image: new URL("./chong.webp", import.meta.url).href, to: "/travel-part-3" },
];

export function ArticleStudy({ id, language }: { id: "atlas" | "muster"; language: Language }) {
  const choice = useStudy(id);
  const atlas = id === "atlas";
  const zh = language === "ch";
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const [selection, setSelection] = useState(0);
  const [amount, setAmount] = useState(atlas ? 8 : 56);
  const [revision, setRevision] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const title = atlas ? (zh ? "中国旅行地图" : "China atlas") : zh ? "生长的图案" : "Living patterns";
  const options = atlas
    ? places.map((place) => (zh ? place.zh : place.name))
    : zh
      ? ["珊瑚", "斑点", "迷宫"]
      : ["Coral", "Spots", "Maze"];
  const description = atlas
    ? zh
      ? "拖动地球，选择一个城市，阅读旅行故事。"
      : "Spin the globe or choose a city to explore the journey."
    : zh
      ? "在表面上绘制，观察反应和扩散如何改变图案。高度表示模拟浓度。"
      : "Draw on the surface to see how reaction and diffusion shape a pattern. Height shows concentration in the Gray–Scott model.";
  function reset() {
    setAmount(atlas ? 8 : 56);
    setSelection(0);
    setRevision((r) => r + 1);
  }
  function readFirstChapter() {
    const next = box.current?.nextElementSibling;
    if (next instanceof HTMLElement) {
      next.tabIndex = -1;
      next.focus({ preventScroll: true });
      window.scrollBy({
        top: next.getBoundingClientRect().top - (document.querySelector(".site-nav")?.clientHeight || 0) - 24,
        behavior: reducedMotion() ? "instant" : "smooth",
      });
    }
  }
  const closeLabel = zh ? "隐藏三维视图" : "Hide 3D";
  const playLabel = playing ? (zh ? "暂停" : "Pause") : zh ? "播放" : "Play";
  const resetLabel = zh ? "重置" : "Reset";
  const chapter = (zh ? "阅读第 " : "Read chapter ") + (selection + 1) + (zh ? " 章" : "") + " →";
  if (!choice.available) return null;
  if (!choice.active)
    return (
      <button className="di-reopen" type="button" onClick={choice.toggle}>
        <RotateCcw size={15} aria-hidden />
        {zh ? "显示" : "Show "}
        {title}
      </button>
    );
  return (
    <div ref={box} className={"di-study di-" + id} role="group" aria-label={title}>
      <div className="di-field">
        <Surface
          key={revision}
          id={id}
          selection={selection}
          amount={amount}
          playing={playing}
          label={description}
          onFailure={choice.fail}
          onPick={(i, zoom) => {
            setSelection(i);
            setAmount(zoom);
          }}
        />
      </div>
      <div className="di-panel">
        <h2>{title}</h2>
        <div className="di-note">{description}</div>
        <div className="di-options">
          {options.map((name, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={i === selection}
              onClick={() => {
                setSelection(i);
                if (atlas) setAmount(62);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <Slider name={atlas ? (zh ? "缩放" : "Zoom") : zh ? "高度" : "Relief"} amount={amount} change={setAmount} />
        {atlas && (
          <div className="di-chapter">
            <img alt="" src={places[selection].image} loading="lazy" />
            {selection === 0 ? (
              <button type="button" onClick={readFirstChapter}>
                {chapter}
              </button>
            ) : (
              <Link to={places[selection].to + "/"}>{chapter}</Link>
            )}
          </div>
        )}
      </div>
      <div className="di-bar">
        <button type="button" title={playLabel} aria-label={playLabel} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button type="button" title={resetLabel} aria-label={resetLabel} onClick={reset}>
          <RotateCcw size={15} />
        </button>
        <button type="button" onClick={choice.toggle}>
          <X size={15} />
          {closeLabel}
        </button>
      </div>
    </div>
  );
}
