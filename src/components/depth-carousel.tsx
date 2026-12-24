"use client";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

type DepthCarouselProps<T extends { id: string }> = {
  items: T[];
  label: string;
  /** Judul kartu yang sedang di depan. */
  getTitle: (item: T) => string;
  getCaption?: (item: T) => string | undefined;
  /** Lebar satu kartu, contoh: "w-[230px] sm:w-[270px]". */
  itemClassName: string;
  /** Kelas sudut kartu, dipakai juga untuk sisi tebalnya. */
  radiusClassName: string;
  /** Warna sisi tebal kartu. */
  edgeClassName: string;
  /** Jarak antar kartu, dalam persen lebar kartu. */
  step?: number;
  /** Sudut putar kartu samping, dalam derajat. */
  angle?: number;
  /** Berhenti dari luar, misalnya saat gambar dibuka penuh. */
  paused?: boolean;
  onOpen: (item: T) => void;
  /** `near` berarti kartu terlihat atau segera terlihat, jadi gambarnya perlu dimuat. */
  renderItem: (item: T, near: boolean) => ReactNode;
};

const EDGE_LAYERS = [1, 2, 3];
const DRAG_THRESHOLD = 6;
/** Kartu terlihat sampai jarak 2, ditambah satu sebagai cadangan. */
const NEAR_CARDS = 3;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const modulo = (value: number, total: number) =>
  ((value % total) + total) % total;

/** Jarak kartu dari posisi depan. Mulai tiga kartu, urutannya melingkar. */
function offsetOf(index: number, position: number, total: number) {
  if (total < 3) return index - position;
  return modulo(index - position + total / 2, total) - total / 2;
}

function poseOf(
  offset: number,
  total: number,
  step: number,
  angle: number,
  spread: number,
) {
  const distance = Math.abs(offset);
  const near = Math.min(distance, 1);
  const far = Math.max(distance - 1, 0);
  const side = Math.sign(offset);
  const edge = total < 3 ? 2 : Math.min(2.2, total / 2);

  const x = side * (near + far * 0.7) * step * spread;
  const z = -(near * 190 + far * 150);
  const turn = -side * near * angle * spread;
  const opacity = clamp((edge - distance) / 0.5, 0, 1);

  return {
    transform: `translate3d(${x.toFixed(2)}%, 0, ${z.toFixed(1)}px) rotateY(${turn.toFixed(2)}deg)`,
    opacity: opacity.toFixed(3),
    visibility: opacity === 0 ? ("hidden" as const) : ("visible" as const),
    zIndex: 100 - Math.round(distance * 10),
    "--fog": (near * 0.42 + far * 0.2).toFixed(3),
  };
}

/**
 * Deretan kartu berkedalaman: kartu di tengah menghadap depan, kartu lain
 * mundur dan memudar ke latar. Warna latarnya diatur lewat --depth-fog.
 * Bisa digeser, diklik, memakai tombol, atau panah keyboard.
 */
export function DepthCarousel<T extends { id: string }>({
  items,
  label,
  getTitle,
  getCaption,
  itemClassName,
  radiusClassName,
  edgeClassName,
  step = 92,
  angle = 20,
  paused = false,
  onOpen,
  renderItem,
}: DepthCarouselProps<T>) {
  const total = items.length;
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const frame = useRef(0);
  const motion = useRef({
    position: 0,
    target: 0,
    velocity: 0,
    spread: 0,
    tiltX: 0,
    tiltY: 0,
    tiltTargetX: 0,
    tiltTargetY: 0,
    dragging: false,
  });
  const drag = useRef({
    id: -1,
    startX: 0,
    startPosition: 0,
    lastX: 0,
    lastTime: 0,
    speed: 0,
    moved: false,
  });

  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [grabbing, setGrabbing] = useState(false);
  const [visible, setVisible] = useState(false);

  const running =
    total > 1 &&
    visible &&
    !stopped &&
    !hovered &&
    !focused &&
    !grabbing &&
    !paused;

  /** Menjalankan animasi sampai semua gerakan berhenti, lalu tidur lagi. */
  const wake = useCallback(() => {
    if (frame.current) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let last = performance.now();

    const tick = (now: number) => {
      const state = motion.current;
      const delta = clamp((now - last) / 1000, 0.001, 0.032);
      last = now;

      if (reduced) {
        if (!state.dragging) state.position = state.target;
        state.velocity = 0;
        state.spread = 1;
        state.tiltX = 0;
        state.tiltY = 0;
        state.tiltTargetX = 0;
        state.tiltTargetY = 0;
      } else {
        if (!state.dragging) {
          const pull = (state.target - state.position) * 110;
          state.velocity += (pull - state.velocity * 18) * delta;
          state.position += state.velocity * delta;
        }
        state.spread += (1 - state.spread) * (1 - Math.exp(-delta * 4.5));
        const ease = 1 - Math.exp(-delta * 7);
        state.tiltX += (state.tiltTargetX - state.tiltX) * ease;
        state.tiltY += (state.tiltTargetY - state.tiltY) * ease;
      }

      const settled =
        !state.dragging &&
        Math.abs(state.target - state.position) < 0.0005 &&
        Math.abs(state.velocity) < 0.0005 &&
        1 - state.spread < 0.001 &&
        Math.abs(state.tiltTargetX - state.tiltX) < 0.01 &&
        Math.abs(state.tiltTargetY - state.tiltY) < 0.01;

      if (settled) {
        state.position = state.target;
        state.velocity = 0;
        state.spread = 1;
      }

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const { "--fog": fog, ...pose } = poseOf(
          offsetOf(index, state.position, total),
          total,
          step,
          angle,
          state.spread,
        );
        card.style.transform = pose.transform;
        card.style.opacity = pose.opacity;
        card.style.visibility = pose.visibility;
        card.style.zIndex = String(pose.zIndex);
        card.style.setProperty("--fog", fog);
      });

      if (trackRef.current) {
        const track = trackRef.current;
        track.style.transform = `rotateX(${state.tiltX.toFixed(2)}deg) rotateY(${state.tiltY.toFixed(2)}deg)`;
      }

      frame.current = settled ? 0 : requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
  }, [angle, step, total]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        // Kartu menyebar dari tumpukan saat pertama kali terlihat.
        if (entry.isIntersecting) wake();
      },
      { threshold: 0.2 },
    );
    observer.observe(stage);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [wake]);

  const goTo = useCallback(
    (target: number) => {
      const next = total < 3 ? modulo(target, total) : target;
      motion.current.target = next;
      setActive(modulo(next, total));
      wake();
    },
    [total, wake],
  );

  const move = (amount: number) =>
    goTo(Math.round(motion.current.target) + amount);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    drag.current.moved = false;
    if (event.button !== 0 || total < 2) return;

    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startPosition: motion.current.position,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
      moved: false,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = motion.current;
    const current = drag.current;

    if (event.pointerType === "mouse") {
      const box = event.currentTarget.getBoundingClientRect();
      state.tiltTargetY =
        ((event.clientX - box.left) / box.width - 0.5) * 7;
      state.tiltTargetX =
        -((event.clientY - box.top) / box.height - 0.5) * 4;
      wake();
    }

    if (current.id !== event.pointerId) return;

    const distance = event.clientX - current.startX;
    if (!current.moved) {
      if (Math.abs(distance) < DRAG_THRESHOLD) return;
      current.moved = true;
      state.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setGrabbing(true);
    }

    const cardWidth = cardRefs.current[0]?.offsetWidth ?? 280;
    const travel = (cardWidth * step) / 100;
    const elapsed = Math.max(event.timeStamp - current.lastTime, 1);
    current.speed =
      ((current.lastX - event.clientX) / travel / elapsed) * 1000;
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;
    state.position = current.startPosition - distance / travel;
    if (total < 3) state.position = clamp(state.position, -0.3, total - 0.7);
    wake();
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (current.id !== event.pointerId) return;
    current.id = -1;
    if (!current.moved) return;

    const state = motion.current;
    state.dragging = false;
    setGrabbing(false);

    // Jari yang sudah diam sebelum dilepas tidak melempar kartu.
    const speed =
      event.timeStamp - current.lastTime > 80
        ? 0
        : clamp(current.speed, -8, 8);
    state.velocity = speed;
    const landing = Math.round(state.position + speed * 0.16);
    goTo(total < 3 ? clamp(landing, 0, total - 1) : landing);
  }

  /** Setelah menggeser, klik dari jari yang sama diabaikan. */
  function handleClickCapture(event: MouseEvent) {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function handleCardClick(index: number) {
    if (index === active) {
      onOpen(items[index]);
      return;
    }
    const target = motion.current.target;
    goTo(target + Math.round(offsetOf(index, target, total)));
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (total < 2) return;
    if (event.key === "ArrowLeft") move(-1);
    else if (event.key === "ArrowRight") move(1);
    else return;
    event.preventDefault();
  }

  if (total === 0) return null;

  const current = items[active] ?? items[0];
  const caption = getCaption?.(current);
  const iconButton =
    "grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-slate-700 transition-colors hover:bg-white hover:text-navy";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={handleKeyDown}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      className="min-w-0"
    >
      <div className="depth-viewport">
      <div
        ref={stageRef}
        data-grabbing={grabbing}
        className="depth-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => {
          setHovered(false);
          motion.current.tiltTargetX = 0;
          motion.current.tiltTargetY = 0;
          wake();
        }}
        onClickCapture={handleClickCapture}
      >
        <div ref={trackRef} className="depth-track">
          <ul className="depth-list">
            {items.map((item, index) => (
              <li
                key={item.id}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                aria-hidden={index !== active}
                onClick={() => handleCardClick(index)}
                className={`depth-card ${itemClassName}`}
                style={
                  poseOf(
                    offsetOf(index, 0, total),
                    total,
                    step,
                    angle,
                    0,
                  ) as CSSProperties
                }
              >
                {EDGE_LAYERS.map((layer) => (
                  <span
                    key={layer}
                    aria-hidden="true"
                    className={`depth-edge ${edgeClassName} ${radiusClassName}`}
                    style={{ transform: `translateZ(${layer * -2}px)` }}
                  />
                ))}
                <div
                  className={`depth-face relative overflow-hidden ${radiusClassName}`}
                >
                  {renderItem(
                    item,
                    Math.abs(offsetOf(index, active, total)) <= NEAR_CARDS,
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      </div>

      <div className="mx-auto max-w-xl">
        {/* Garis ini sekaligus pengatur waktu pindah kartu. */}
        <div className="h-px overflow-hidden bg-slate-400/60">
          <div
            key={active}
            data-running={running}
            onAnimationEnd={() => move(1)}
            className="depth-timer h-full bg-navy"
          />
        </div>
        <div className="mt-3 flex items-center gap-1">
          <div
            aria-live={running ? "off" : "polite"}
            className="min-w-0 flex-1"
          >
            <p
              key={current.id}
              className="animate-swap truncate font-bold text-slate-950"
            >
              {getTitle(current)}
            </p>
            <p className="truncate text-sm text-slate-600">
              {caption ? `${caption}, ` : ""}
              {active + 1} dari {total}
            </p>
          </div>
          <button
            type="button"
            aria-label="Perbesar"
            title="Perbesar"
            onClick={() => onOpen(current)}
            className={iconButton}
          >
            <Maximize2 aria-hidden="true" className="h-[18px] w-[18px]" />
          </button>
          {total > 1 && (
            <>
              <button
                type="button"
                aria-label={stopped ? "Jalankan otomatis" : "Jeda"}
                title={stopped ? "Jalankan otomatis" : "Jeda"}
                onClick={() => setStopped((value) => !value)}
                className={`${iconButton} motion-reduce:hidden`}
              >
                {stopped ? (
                  <Play aria-hidden="true" className="h-[18px] w-[18px]" />
                ) : (
                  <Pause aria-hidden="true" className="h-[18px] w-[18px]" />
                )}
              </button>
              <button
                type="button"
                aria-label="Sebelumnya"
                onClick={() => move(-1)}
                className={iconButton}
              >
                <ChevronLeft aria-hidden="true" className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Berikutnya"
                onClick={() => move(1)}
                className={iconButton}
              >
                <ChevronRight aria-hidden="true" className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
