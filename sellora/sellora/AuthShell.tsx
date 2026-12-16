import Logo from './Logo';import {Check} from 'lucide-react';import type {ReactNode} from 'react';
const P=['Une mini-boutique à partager dans votre bio','Vos clients, commandes et paiements au même endroit','Un tableau de bord pour suivre chiffre d’affaires et marges'];
export default function AuthShell({title,sub,children,foot}:{title:string;sub:string;children:ReactNode;foot:ReactNode}){
 return <main className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
  <aside className="hidden flex-col justify-between border-r border-line/50 bg-[#0A0723]/60 p-12 text-white backdrop-blur-sm lg:flex"><Logo size="lg"/>
   <div><span className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-[#12304A]/70 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-mint"><span className="size-1.5 rounded-full bg-mint"/>Gratuit pour démarrer</span>
    <h2 className="mt-5 max-w-md text-4xl font-extrabold leading-tight">Pilotez votre activité de vente sur les réseaux sociaux.</h2>
    <ul className="mt-8 space-y-3 text-sm text-white/85">{P.map(t=><li key={t} className="flex items-center gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint/15 text-mint"><Check className="size-3.5" aria-hidden/></span>{t}</li>)}</ul></div>
   <p className="text-xs text-white/60">© 2026 Sellora</p></aside>
  <section className="grid place-items-center p-6"><div className="w-full max-w-sm"><Logo size="lg" className="mb-8 lg:hidden"/>
   <div className="rounded-3xl border border-line/70 bg-surface p-7 shadow-card backdrop-blur-md">
   <h1 className="text-2xl font-extrabold">{title}</h1><p className="mt-1 mb-6 text-sm text-mu">{sub}</p>{children}</div>
   <p className="mt-6 text-center text-sm text-mu">{foot}</p></div></section></main>}
