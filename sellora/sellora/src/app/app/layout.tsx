import {ctx} from '@/lib/ctx';import {signOut} from './actions';import Logo from '@/components/Logo';import {SideNav,MobileNav} from '@/components/Nav';import {ExternalLink,ShieldCheck,LogOut} from 'lucide-react';import Link from 'next/link';
export default async function L({children}:{children:React.ReactNode}){const {sb,biz,user}=await ctx();const {data:adm}=await sb.rpc('is_admin');
 return <div className="relative isolate min-h-screen md:pl-64">
  {/* Fond coloré animé */}
  <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden md:left-64">
   <div className="absolute inset-0 bg-gradient-to-b from-[#E8E2FF] via-[#F3F0FF] to-bg"/>
   <div className="absolute -right-24 -top-24 size-96 animate-float-slow rounded-full bg-brand/20 blur-3xl"/>
   <div className="absolute left-1/3 top-48 size-72 animate-float-slower rounded-full bg-snap/30 blur-3xl"/>
   <div className="absolute -left-10 bottom-0 size-80 animate-float-slow rounded-full bg-sky-300/25 blur-3xl"/>
  </div>
  <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-gradient-to-b from-navy via-[#1B1F6B] to-[#2B1B94] md:flex">
   <div className="px-5 pt-5"><Logo light href="/app/dashboard" className="text-lg"/></div>
   <div className="mx-3 mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-3 text-white backdrop-blur">
    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg bg-snap text-base font-bold text-navy">{(biz.name||'?').charAt(0).toUpperCase()}</span>
    <div className="min-w-0"><div className="truncate text-sm font-medium">{biz.name}</div>
    <a href={`/b/${biz.slug}`} target="_blank" rel="noreferrer" className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#C9BEFF] transition-colors hover:text-snap hover:underline">Voir ma boutique<ExternalLink className="size-3" aria-hidden/></a></div></div>
   <div className="side-scroll mt-5 flex-1 overflow-y-auto px-3 pb-4"><SideNav/></div>
   <div className="border-t border-white/10 p-3">{adm&&<Link href="/admin" className="mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"><ShieldCheck className="size-4" aria-hidden/>Administration</Link>}
    <div className="truncate px-3 pb-1 text-xs text-white/60">{user.email}</div>
    <form action={signOut}><button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"><LogOut className="size-4" aria-hidden/>Se déconnecter</button></form></div></aside>
  <header className="sticky top-0 z-10 bg-gradient-to-r from-navy to-[#2B1B94] md:hidden"><div className="flex items-center justify-between px-4 py-3"><Logo light href="/app/dashboard"/><form action={signOut}><button className="text-sm text-white/80">Déconnexion</button></form></div><MobileNav/></header>
  <main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main></div>}
