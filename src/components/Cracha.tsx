import { perfil } from "@/data";
import { Afundar } from "./Afundar";
import { GithubIcon } from "./Icons";

// Medidas do crachá no Figma (card de 580 de largura). Tudo é desenhado nessa escala
// dentro de SVGs com viewBox, então o crachá cresce e encolhe sem distorcer.
const L = 580;

// Hexágono com cantos arredondados, como no Figma.
function hexArredondado(
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number,
) {
  const pts = [
    [cx, cy - h / 2],
    [cx + w / 2, cy - h / 4],
    [cx + w / 2, cy + h / 4],
    [cx, cy + h / 2],
    [cx - w / 2, cy + h / 4],
    [cx - w / 2, cy - h / 4],
  ];
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const [px, py] = pts[(i - 1 + n) % n];
    const [x, y] = pts[i];
    const [nx, ny] = pts[(i + 1) % n];
    const d1 = Math.hypot(x - px, y - py);
    const d2 = Math.hypot(nx - x, ny - y);
    const a = [x - ((x - px) / d1) * r, y - ((y - py) / d1) * r];
    const b = [x + ((nx - x) / d2) * r, y + ((ny - y) / d2) * r];
    d += `${i === 0 ? "M" : "L"} ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${x} ${y} ${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
  }
  return d + "Z";
}

const HEX = { cx: 126, cy: 142.5, w: 252, h: 285 };
const hexBorda = hexArredondado(HEX.cx, HEX.cy, HEX.w, HEX.h, 16);
const hexFoto = hexArredondado(HEX.cx, HEX.cy, HEX.w - 16, HEX.h - 18, 12);

export function Cracha() {
  return (
    <aside
      aria-label="Cartão de apresentação"
      className="cracha-entrada relative w-[270px] shrink-0 sm:w-[300px]"
    >
      {/* Cordão: fita clara atrás do cartão e fita escura na frente, presa no rasgo */}
      <svg
        viewBox={`0 0 ${L} 330`}
        aria-hidden
        className="relative z-0 -mb-[1px] block w-full"
      >
        <polygon
          points="29,0 153,0 306,330 191,330"
          className="fill-brand-light"
        />
      </svg>

      <Afundar className="relative -mt-[2px]">
        <div className="relative overflow-hidden rounded-[22px] bg-linear-to-b from-[#dde4ed] to-[#efeff2] text-center shadow-[0_40px_70px_-40px_rgba(2,90,160,0.45)] dark:from-[#1b2538] dark:to-[#131a29]">
          {/* Topo azul com a ponta descendo até a foto */}
          <svg viewBox={`0 0 ${L} 228`} aria-hidden className="block w-full">
            <path
              d="M0 0 H580 V150 Q580 168 562 175 L290 228 L18 175 Q0 168 0 150 Z"
              className="fill-brand"
            />
          </svg>

          {/* Foto no hexágono, encaixada na ponta do topo */}
          <div className="relative z-10 mx-auto -mt-[12%] w-[43.5%]">
            <svg
              viewBox={`0 0 ${HEX.w} ${HEX.h}`}
              className="block w-full"
              role="img"
              aria-label={perfil.nome}
            >
              <defs>
                <clipPath id="cracha-hex">
                  <path d={hexFoto} />
                </clipPath>
              </defs>
              <path
                d={hexBorda}
                className="fill-[#dfe9f5] dark:fill-[#2a3954]"
              />
              {perfil.foto ? (
                <image
                  href={perfil.foto}
                  x="0"
                  y="0"
                  width={HEX.w}
                  height={HEX.h}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#cracha-hex)"
                />
              ) : (
                <>
                  <path
                    d={hexFoto}
                    className="fill-neutral-300 dark:fill-neutral-700"
                  />
                  <text
                    x={HEX.cx}
                    y={HEX.cy + 14}
                    textAnchor="middle"
                    className="fill-neutral-600 text-[44px] font-semibold dark:fill-neutral-300"
                  >
                    ED
                  </text>
                </>
              )}
            </svg>
          </div>

          <div className="px-6 pt-5 pb-5">
            <p className="text-2xl leading-tight font-bold tracking-tight text-[#1b1d22] dark:text-white">
              {perfil.nome}
            </p>
            <p className="mt-2 flex items-center justify-center gap-2 text-[15px] text-neutral-500 dark:text-neutral-400">
              <GithubIcon className="h-[18px] w-[18px]" /> {perfil.github}
            </p>
            <p className="mx-auto mt-5 max-w-[240px] text-sm leading-snug text-neutral-500 dark:text-neutral-400">
              {perfil.frase}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-neutral-400/25 pt-4 font-label text-[13px] dark:border-white/10">
              <span className="text-neutral-500 dark:text-neutral-400">
                {perfil.cracha.id}
              </span>
              <span className="font-semibold tracking-wide text-brand dark:text-brand-light">
                {perfil.cracha.area}
              </span>
            </div>
          </div>
          {/* Reflexo suave que acompanha o mouse */}
          <span
            aria-hidden
            className="brilho-cracha pointer-events-none absolute inset-0"
          />
        </div>
      </Afundar>

      {/* Fita escura na frente do cartão, terminando no rasgo */}
      <svg
        viewBox={`0 0 ${L} 372`}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-20 block w-full"
      >
        <polygon
          points="421,0 542,0 358,365 238,365"
          className="fill-brand-dark"
        />
        <rect
          x="224"
          y="360"
          width="148"
          height="12"
          rx="2"
          className="fill-[#0d0f14]"
        />
      </svg>
    </aside>
  );
}
