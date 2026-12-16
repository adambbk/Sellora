// Fond décoratif « hub de réseaux » : Sellora au centre, relié à des points aux couleurs des différents
// réseaux sociaux (Snapchat, Telegram, Instagram, TikTok, WhatsApp, Facebook, YouTube…), chacun avec ses
// petits points « clients ». Les clients viennent de partout, le fond le montre sans en privilégier un seul.
// Généré de façon déterministe (pas de Math.random) : le rendu serveur et navigateur sont identiques.

const W = 1440, H = 900, CX = 720, CY = 450;
// Une couleur par réseau, sans logo ni nom de marque.
const NETS = ['#FACC15', '#38BDF8', '#EC4899', '#22D3EE', '#34D399', '#3B82F6', '#EF4444', '#CBD5E1', '#8B5CF6', '#FB923C', '#2DD4BF', '#F472B6'];

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r1 = (n: number) => Math.round(n * 10) / 10;

const NODES = NETS.map((c, i) => {
  const a = (i / NETS.length) * Math.PI * 2 + 0.3;
  const k = 0.82 + rnd() * 0.3;
  const x = r1(CX + Math.cos(a) * 560 * k), y = r1(CY + Math.sin(a) * 340 * k);
  const sats = Array.from({ length: 5 }, () => {
    const sa = rnd() * Math.PI * 2, d = 55 + rnd() * 90;
    return { x: r1(x + Math.cos(sa) * d), y: r1(y + Math.sin(sa) * d), r: r1(1.3 + rnd() * 1.2), t: r1(rnd() * 4) };
  });
  return { c, x, y, t: r1(rnd() * 4), sats };
});

export default function NetworkBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="halo absolute inset-0" />
      <svg className="absolute inset-0 size-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="hub-glow">
            <stop offset="0" stopColor="#5EEAD4" stopOpacity=".28" />
            <stop offset=".5" stopColor="#3B82F6" stopOpacity=".1" />
            <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r="260" fill="url(#hub-glow)" />
        <g fill="none" stroke="#FFFFFF" strokeOpacity=".07">
          <circle cx={CX} cy={CY} r="60" /><circle cx={CX} cy={CY} r="130" /><circle cx={CX} cy={CY} r="215" />
        </g>
        {NODES.map(n => (
          <g key={n.c}>
            <path d={`M${CX} ${CY} Q${r1((CX + n.x) / 2 + (n.y - CY) * 0.08)} ${r1((CY + n.y) / 2 - (n.x - CX) * 0.08)} ${n.x} ${n.y}`} fill="none" stroke={n.c} strokeOpacity=".2" strokeWidth="1" />
            {n.sats.map((s, i) => <line key={i} x1={n.x} y1={n.y} x2={s.x} y2={s.y} stroke={n.c} strokeOpacity=".16" strokeWidth="1" />)}
            {n.sats.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={n.c} fillOpacity=".75" className="animate-twinkle" style={{ animationDelay: `${s.t}s` }} />)}
            <circle cx={n.x} cy={n.y} r="12" fill="none" stroke={n.c} strokeOpacity=".4" className="animate-twinkle" style={{ animationDelay: `${n.t}s` }} />
            <circle cx={n.x} cy={n.y} r="5" fill={n.c} />
          </g>
        ))}
        <circle cx={CX} cy={CY} r="9" fill="#5EEAD4" fillOpacity=".9" />
        <circle cx={CX} cy={CY} r="20" fill="none" stroke="#5EEAD4" strokeOpacity=".45" />
      </svg>
    </div>
  );
}
