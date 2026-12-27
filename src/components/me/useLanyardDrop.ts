import { RefObject, useLayoutEffect } from 'react';

/** Distance from the card's top edge up to the end of the strap, in px. */
const CLASP_LENGTH = 72;
/** How far the strap carries on behind the header, in px. */
const STRAP_OVERRUN = 300;

/** The Welcome overlay rolls up from 1.5s to 2.25s (slideUp in Loading.css). */
const DROP_DELAY_MS = 1900;

const STEP = 1 / 240;
const GRAVITY = 2600;
/** Fastest the strap lets the card overshoot when it snaps taut, in px/s. */
const MAX_CATCH_SPEED = 420;
/** Spring frequency (rad/s) and damping: strap stretch, strap swing, card tilt. */
const STRETCH = { freq: 16, damping: 8 };
const SWING = { freq: 3.4, damping: 1 };
const TILT = { freq: 7, damping: 5 };

/**
 * Strap centre line, with (0, 0) at its resting end. It leaves the header
 * vertically and meets the clasp along the card's axis, so it bends whenever
 * the card's tilt lags behind the swing.
 */
export const strapPath = (length = 110, x = 0, y = 0, tilt = 0) => {
  const anchorY = -length + Math.min(y, 0);
  const pull = length * 0.45;
  const n = (value: number) => value.toFixed(2);
  return [
    `M0 ${n(anchorY - STRAP_OVERRUN)}`,
    `L0 ${n(anchorY)}`,
    `C0 ${n(anchorY + pull)}`,
    `${n(x + pull * Math.sin(tilt))} ${n(y - pull * Math.cos(tilt))}`,
    `${n(x)} ${n(y)}`,
  ].join(' ');
};

/** Drops the pass from behind the header, then lets it swing to rest. */
const useLanyardDrop = (
  passRef: RefObject<HTMLDivElement>,
  strapRef: RefObject<SVGPathElement>,
  bodyRef: RefObject<HTMLDivElement>
) => {
  useLayoutEffect(() => {
    const pass = passRef.current;
    const strap = strapRef.current;
    const body = bodyRef.current;
    if (!pass || !strap || !body) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // The section starts right below the header
    const section = pass.closest('.me-section') ?? pass;
    const measure = () => {
      const top =
        pass.getBoundingClientRect().top - section.getBoundingClientRect().top;
      return { length: Math.max(top - CLASP_LENGTH, 1), top };
    };

    let { length, top } = measure();
    // Card and its shadow fully above the header
    let y = -(top + pass.offsetHeight + 60);
    let vy = 0;
    let swing = 0;
    let vSwing = 0;
    let tilt = 0;
    let vTilt = 0;
    let caught = false;

    const render = () => {
      const x = -length * Math.sin(swing);
      const endY = y + length * (Math.cos(swing) - 1);
      strap.setAttribute('d', strapPath(length, x, endY, tilt));
      body.style.transform = `translate(${x}px, ${endY}px) rotate(${tilt}rad)`;
    };

    const step = () => {
      if (!caught) {
        vy += GRAVITY * STEP;
        y += vy * STEP;
        if (y < 0) return;
        // Strap snaps taut: it soaks up most of the fall and starts a swing
        caught = true;
        vy = Math.min(vy, MAX_CATCH_SPEED);
        vSwing = 0.42;
        vTilt = -0.3;
      }
      vy += (-(STRETCH.freq ** 2) * y - STRETCH.damping * vy) * STEP;
      y += vy * STEP;
      vSwing += (-(SWING.freq ** 2) * swing - SWING.damping * vSwing) * STEP;
      swing += vSwing * STEP;
      vTilt += (TILT.freq ** 2 * (swing - tilt) - TILT.damping * vTilt) * STEP;
      tilt += vTilt * STEP;
    };

    const isAtRest = () =>
      caught &&
      Math.abs(y) + Math.abs(vy) < 0.2 &&
      [swing, vSwing, tilt, vTilt].every((v) => Math.abs(v) < 0.0008);

    let frame = 0;
    let last = 0;
    let pending = 0;
    const tick = (now: number) => {
      // Cap the gap so a background tab doesn't fast-forward the drop
      pending += Math.min((now - last) / 1000, 0.05);
      last = now;
      for (; pending >= STEP; pending -= STEP) step();
      if (isAtRest()) {
        reset();
        return;
      }
      render();
      frame = requestAnimationFrame(tick);
    };
    const reset = () => {
      strap.setAttribute('d', strapPath(length));
      body.style.transform = '';
    };

    render();
    const timer = window.setTimeout(() => {
      // Fonts and layout have settled by now
      ({ length, top } = measure());
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }, DROP_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      reset();
    };
  }, [passRef, strapRef, bodyRef]);
};

export default useLanyardDrop;
