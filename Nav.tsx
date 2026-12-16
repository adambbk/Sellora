'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';
import type {LucideIcon} from 'lucide-react';import {LayoutDashboard,Receipt,Users,Wallet,Package,Boxes,Store,ChartColumn,Star,Bell,CreditCard,Settings} from 'lucide-react';
const G:{t:string;items:[string,string,LucideIcon][]}[]=[
 {t:'',items:[['dashboard','Tableau de bord',LayoutDashboard]]},
 {t:'Ventes',items:[['commandes','Commandes',Receipt],['clients','Clients',Users],['paiements','Paiements',Wallet]]},
 {t:'Catalogue',items:[['produits','Produits',Package],['stock','Stock',Boxes],['boutique','Boutique',Store]]},
 {t:'Pilotage',items:[['statistiques','Statistiques',ChartColumn],['avis','Avis clients',Star],['automatisations','Automatisations',Bell]]},
 {t:'Compte',items:[['abonnement','Abonnement',CreditCard],['parametres','Paramètres',Settings]]},
];
export function SideNav(){const p=usePathname();
 return <nav aria-label="Navigation principale" className="space-y-5">{G.map((g,i)=><div key={i}>{g.t&&<p className="mb-2 px-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-mint/80">{g.t}</p>}
  <div className="space-y-1.5">{g.items.map(([h,l,I])=>{const on=p.startsWith('/app/'+h);return <Link key={h} href={`/app/${h}`} aria-current={on?'page':undefined} className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${on?'border-transparent bg-cta text-white shadow-cta':'border-white/10 bg-white/5 text-white/80 hover:-translate-y-px hover:border-mint/40 hover:bg-[#132238]/70 hover:text-mint'}`}><I className="size-4 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden/>{l}{on&&<span aria-hidden className="ml-auto size-1.5 rounded-full bg-white"/>}</Link>})}</div></div>)}</nav>}
export function MobileNav(){const p=usePathname();
 return <nav aria-label="Navigation principale" className="flex gap-2 overflow-x-auto px-3 pb-3">{G.flatMap(g=>g.items).map(([h,l])=>{const on=p.startsWith('/app/'+h);return <Link key={h} href={`/app/${h}`} aria-current={on?'page':undefined} className={`whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide transition-colors ${on?'border-transparent bg-cta text-white shadow-cta':'border-teal-300/25 bg-[#132238]/70 text-mint hover:text-white'}`}>{l}</Link>})}</nav>}
