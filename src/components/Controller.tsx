'use client';

import { useEffect, useRef, useState } from 'react';

const REACH = 20;

// Os índices data-b seguem o "standard mapping" da Gamepad API.
export function Controller() {
  const svg = useRef<SVGSVGElement>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const sticks = el.querySelectorAll<SVGGElement>('[data-stick]');
    const buttons = el.querySelectorAll<SVGElement>('[data-b]');
    let frame = 0;

    const move = (i: number, x: number, y: number) => {
      const length = Math.max(1, Math.hypot(x, y));
      sticks[i].setAttribute(
        'transform',
        `translate(${(x / length) * REACH} ${(y / length) * REACH})`,
      );
    };

    const onPointer = (e: PointerEvent) => {
      if (frame) return;
      sticks.forEach((stick, i) => {
        const base = stick.parentElement!.getBoundingClientRect();
        move(
          i,
          (e.clientX - base.x - base.width / 2) / 260,
          (e.clientY - base.y - base.height / 2) / 260,
        );
      });
    };

    const read = () => {
      const pad = navigator.getGamepads().find((p) => p?.mapping === 'standard');
      if (!pad) {
        frame = 0;
        setConnected(false);
        buttons.forEach((b) => (b.dataset.on = 'false'));
        move(0, 0, 0);
        move(1, 0, 0);
        return;
      }
      move(0, pad.axes[0], pad.axes[1]);
      move(1, pad.axes[2], pad.axes[3]);
      buttons.forEach((b) => {
        b.dataset.on = String(pad.buttons[Number(b.dataset.b)]?.pressed ?? false);
      });
      frame = requestAnimationFrame(read);
    };

    const onConnect = (e: GamepadEvent) => {
      if (frame || e.gamepad.mapping !== 'standard') return;
      setConnected(true);
      frame = requestAnimationFrame(read);
    };

    window.addEventListener('pointermove', onPointer);
    window.addEventListener('gamepadconnected', onConnect);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('gamepadconnected', onConnect);
    };
  }, []);

  return (
    <figure>
      <svg
        ref={svg}
        viewBox="30 24 740 476"
        className="pad w-full"
        role="img"
        aria-label="Desenho de um controle DualSense"
      >
        <rect data-b="6" x="172" y="30" width="96" height="60" rx="22" />
        <rect data-b="7" x="532" y="30" width="96" height="60" rx="22" />
        <rect data-b="4" x="160" y="62" width="122" height="50" rx="20" stroke="#ff5c2e" strokeWidth="4" />
        <rect data-b="5" x="518" y="62" width="122" height="50" rx="20" stroke="#ff5c2e" strokeWidth="4" />

        {/* Silhueta do projeto dualsense-reader */}
        <path
          fill="#f4f6f7"
          d="M230 80C330 70 470 70 570 80 620 85 680 120 720 200 760 280 780 380 735 460 715 495 660 490 615 420 580 360 540 325 400 325 260 325 220 360 185 420 140 490 85 495 65 460 20 380 40 280 80 200 120 120 180 85 230 80Z"
        />
        <path
          fill="#15181b"
          d="M270 125H530C555 125 565 140 560 170L535 290C515 360 475 390 400 390 325 390 285 360 265 290L240 170C235 140 245 125 270 125Z"
        />
        <rect data-b="17" x="296" y="100" width="208" height="118" rx="16" stroke="#15181b" strokeWidth="5" />
        <rect data-b="8" x="262" y="104" width="14" height="32" rx="7" />
        <rect data-b="9" x="524" y="104" width="14" height="32" rx="7" />
        <circle data-b="16" cx="400" cy="296" r="15" />

        <rect data-b="12" x="148" y="150" width="32" height="38" rx="8" />
        <rect data-b="13" x="148" y="222" width="32" height="38" rx="8" />
        <rect data-b="14" x="109" y="189" width="38" height="32" rx="8" />
        <rect data-b="15" x="181" y="189" width="38" height="32" rx="8" />

        <circle data-b="3" cx="636" cy="163" r="20" />
        <circle data-b="0" cx="636" cy="247" r="20" />
        <circle data-b="2" cx="594" cy="205" r="20" />
        <circle data-b="1" cx="678" cy="205" r="20" />
        <g fill="none" stroke="#f4f6f7" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M636 154l9 15h-18z" />
          <path d="M629 240l14 14m0-14l-14 14" />
          <rect x="586.5" y="197.5" width="15" height="15" />
          <circle cx="678" cy="205" r="8.5" />
        </g>

        {[
          { x: 312, b: 10 },
          { x: 488, b: 11 },
        ].map(({ x, b }) => (
          <g key={b}>
            <circle cx={x} cy="290" r="50" fill="#0b0d0f" />
            <g data-stick>
              <circle data-b={b} cx={x} cy="290" r="34" />
              <circle cx={x} cy="290" r="23" fill="#15181b" />
            </g>
          </g>
        ))}
      </svg>
      <figcaption role="status" className="mt-5 hidden text-center text-base [@media(hover:hover)]:block">
        {connected
          ? 'Controle conectado. Pode apertar.'
          : 'Tem um controle por perto? Conecte e aperte um botão.'}
      </figcaption>
    </figure>
  );
}
