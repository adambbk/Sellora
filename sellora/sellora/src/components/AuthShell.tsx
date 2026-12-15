import Logo from './Logo';import {Check} from 'lucide-react';import type {ReactNode} from 'react';
const P=['Une mini-boutique à partager dans votre bio','Vos clients, commandes et paiements au même endroit','Un tableau de bord pour suivre chiffre d’affaires et marges'];
export default function AuthShell({title,sub,children,foot}:{title:string;sub:string;children:ReactNode;foot:ReactNode}){
 return <main className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
  <aside className="hidden flex-col justify-between bg-brand p-12 text-white lg:flex"><Logo light className="text-white"/>
   <div><h2 className="max-w-md text-3xl font-semibold leading-snug">Pilotez votre activité de vente sur les réseaux sociaux.</h2>
    <ul className="mt-8 space-y-3 text-sm text-white/90">{P.map(t=><li key={t} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0" aria-hidden/>{t}</li>)}</ul></div>
   <p className="text-xs text-white/70">© 2026 Sellora</p></aside>
  <section className="grid place-items-center p-6"><div className="w-full max-w-sm"><Logo className="mb-8 lg:hidden"/>
   <h1 className="text-2xl font-semibold">{title}</h1><p className="mt-1 mb-6 text-sm text-mu">{sub}</p>{children}<p className="mt-6 text-center text-sm text-mu">{foot}</p></div></section></main>}
