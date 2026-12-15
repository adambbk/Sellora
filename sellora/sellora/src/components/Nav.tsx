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
 return <nav aria-label="Navigation principale" className="space-y-5">{G.map((g,i)=><div key={i}>{g.t&&<p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/50">{g.t}</p>}
  {g.items.map(([h,l,I])=>{const on=p.startsWith('/app/'+h);return <Link key={h} href={`/app/${h}`} aria-current={on?'page':undefined} className={`group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-all duration-200 ${on?'bg-gradient-to-r from-brand to-brand-400 font-medium text-white shadow-lg shadow-black/25':'text-white/75 hover:translate-x-1 hover:bg-white/10 hover:text-white'}`}><I className={`size-4 shrink-0 transition-transform duration-200 group-hover:scale-125 ${on?'':'group-hover:text-snap'}`} aria-hidden/>{l}{on&&<span aria-hidden className="ml-auto size-1.5 rounded-full bg-snap"/>}</Link>})}</div>)}</nav>}
export function MobileNav(){const p=usePathname();
 return <nav aria-label="Navigation principale" className="flex gap-1 overflow-x-auto px-3 pb-2">{G.flatMap(g=>g.items).map(([h,l])=>{const on=p.startsWith('/app/'+h);return <Link key={h} href={`/app/${h}`} aria-current={on?'page':undefined} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors ${on?'bg-gradient-to-r from-brand to-brand-400 font-medium text-white':'text-white/75 hover:bg-white/10'}`}>{l}</Link>})}</nav>}
