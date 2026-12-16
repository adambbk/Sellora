import Link from 'next/link';
import { Store, Receipt, Users, Package, ChartColumn, Bell, Check, ArrowRight, Sparkles, Zap, ShieldCheck, Wallet, QrCode, Share2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { btn, btn2, btnMint, btnNav, eur } from '@/lib/ui';
import Logo from '@/components/Logo';
import { Badge } from '@/components/ui';

const NAV = [['#fonctionnalites', 'Fonctionnalités'], ['#comment-ca-marche', 'Comment ça marche'], ['#tarifs', 'Tarifs'], ['#faq', 'FAQ']] as const;
const F = [
  [Store, 'Ta boutique en ligne', 'Une page de vente à ton nom, avec catalogue, demandes de commande et QR code à partager.'],
  [Receipt, 'Toutes tes commandes', 'Suis chaque commande de la demande à la livraison et retrouve son statut en un coup d’œil.'],
  [Users, 'Tes clients au même endroit', 'Retrouve leurs fiches, leurs coordonnées et leur historique d’achats.'],
  [Package, 'Catalogue et stock', 'Gère tes prix, tes remises, tes marges et tes alertes de stock faible.'],
  [ChartColumn, 'Statistiques de vente', 'Visualise ton chiffre d’affaires, tes bénéfices estimés et tes produits les plus vendus.'],
  [Bell, 'Alertes utiles', 'Repère les nouvelles demandes, les stocks bas et les commandes sans réponse.'],
] as const;
const S: { t: string; d: string; items: [LucideIcon, string][]; cta: string }[] = [
  { t: 'Crée ta boutique', d: 'Ajoute tes produits et configure tes moyens de paiement.', items: [[Package, 'Produits, prix & remises'], [Wallet, 'Espèces, carte, crypto']], cta: 'Configuration' },
  { t: 'Partage ton lien', d: 'Place le lien ou le QR code dans ta bio, sur le réseau de ton choix.', items: [[QrCode, 'Lien & QR code prêts'], [Share2, 'Tous les réseaux sociaux']], cta: 'Partager' },
  { t: 'Pilote tes ventes', d: 'Retrouve les demandes dans ton tableau de bord et traite-les facilement.', items: [[Receipt, 'Commandes en direct'], [ChartColumn, 'Statistiques de vente']], cta: 'Tableau de bord' },
];
const P = [
  ['Free', '0 €', '1 boutique · 5 produits · 20 clients'],
  ['Starter', '9,90 €', '30 produits · 500 clients · QR code'],
  ['Pro', '19,90 €', 'Statistiques avancées · automatisations'],
  ['Business', '39,90 €', 'Multi-boutiques · équipe'],
] as const;
const R = [['#1042', 'Camille R.', 48, 'En attente', 'amber'], ['#1041', 'Yanis B.', 120, 'Confirmée', 'blue'], ['#1040', 'Sofia M.', 35, 'Terminée', 'green'], ['#1039', 'Lucas D.', 76.5, 'Terminée', 'green']] as const;
const FAQ = [
  ['Sellora est-il gratuit ?', 'Oui, une formule Free est disponible. Consulte les tarifs pour connaître les limites de chaque formule.'],
  ['Avec quels réseaux sociaux puis-je utiliser Sellora ?', 'Avec tous. Ta boutique est un simple lien : partage-le sur Snapchat, Telegram, Instagram, TikTok, WhatsApp, Facebook… tes clients la voient sur n’importe quel téléphone.'],
  ['Puis-je gérer mes commandes et mes clients ?', 'Oui. Les commandes et les fiches clients sont regroupées dans ton espace de gestion.'],
  ['Puis-je changer de formule ?', 'Les formules disponibles et les modalités de changement sont indiquées dans ton espace Abonnement.'],
];

const eyebrow = 'text-xs font-extrabold uppercase tracking-[0.18em] text-mint';
const grad = 'bg-gradient-to-r from-mint to-sky-400 bg-clip-text text-transparent';
const panel = 'rounded-2xl border border-line/70 bg-surface shadow-card';
const band = 'border-y border-line/50 bg-[#070B14]/55 backdrop-blur-sm';

export default function Home() {
  return <main className="overflow-hidden">
    <header className="sticky top-0 z-30 border-b border-line/60 bg-[#070B14]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3">
        <Logo size="lg" />
        <nav className="order-last flex w-full gap-2 overflow-x-auto pb-1 md:order-none md:w-auto md:overflow-visible md:pb-0" aria-label="Navigation principale">
          {NAV.map(([h, l]) => <a key={h} href={h} className={btnNav}>{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link className={btn2} href="/connexion">Connexion</Link>
          <Link className={btn} href="/inscription"><span className="hidden sm:inline">Commencer gratuitement</span><span className="sm:hidden">Commencer</span><ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </div>
    </header>

    <section className="relative isolate">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-[#132238]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-mint"><Sparkles className="size-3.5" aria-hidden /> La plateforme des vendeurs modernes</div>
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.6rem]">Ton business mérite mieux qu’un simple <span className={grad}>compte sur les réseaux sociaux.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-mu">Gère toutes tes ventes depuis un seul endroit. Ta boutique, tes commandes, tes clients et tes statistiques réunis dans un espace simple.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link className={btn + ' !px-6 !py-3.5 !text-base'} href="/inscription">Créer ma boutique <ArrowRight className="size-4" aria-hidden /></Link>
            <a className={btn2 + ' !px-6 !py-3.5 !text-base'} href="#tarifs">Voir les tarifs</a>
          </div>
          <p className="mt-4 text-sm text-mu">Gratuit pour démarrer · Sans carte bancaire</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            <span className="flex items-center gap-2"><Zap className="size-4 text-mint" aria-hidden /> Prêt en quelques minutes</span>
            <span className="flex items-center gap-2"><Store className="size-4 text-mint" aria-hidden /> Boutique partageable</span>
            <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-mint" aria-hidden /> Gestion centralisée</span>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 -top-5 z-10 hidden -rotate-6 items-center gap-2 rounded-xl border border-sky-400/40 bg-[#14233F]/95 px-3 py-2 text-xs font-bold shadow-xl backdrop-blur sm:flex"><span className="grid size-7 place-items-center rounded-lg bg-sky-500/80"><Bell className="size-4" aria-hidden /></span>Nouvelle commande · {eur(48)}</div>
          <div className="absolute -bottom-5 -right-4 z-10 hidden rotate-3 items-center gap-2 rounded-xl border border-pink-400/40 bg-[#2E1830]/95 px-3 py-2 text-xs font-bold shadow-xl backdrop-blur sm:flex"><span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-orange-400"><Wallet className="size-4" aria-hidden /></span>Carte ou crypto</div>
          <div className={panel + ' p-3 shadow-2xl shadow-black/40 sm:p-4'} aria-label="Aperçu du tableau de bord Sellora">
            <div className="mb-3 flex items-center justify-between px-1"><Logo size="sm" /><span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">Aperçu du tableau de bord</span></div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">{[['Chiffre d’affaires', eur(2480)], ['Encaissé', eur(2105)], ['Bénéfice estimé', eur(870)]].map(([t, v]) => <div key={t} className="rounded-xl border border-line/60 bg-bg/60 p-3"><div className="text-[10px] text-mu sm:text-xs">{t}</div><div className="mt-1 text-sm font-extrabold tabular-nums sm:text-lg">{v}</div></div>)}</div>
            <div className="mt-3 rounded-xl border border-line/60 bg-bg/60 p-4"><div className="flex items-center justify-between"><span className="text-sm font-bold">Évolution des ventes</span><span className="text-xs text-mu">14 derniers jours</span></div><div className="mt-4 flex h-28 items-end gap-1.5">{[30,45,25,60,40,70,55,35,80,65,50,90,60,75].map((h,i)=><div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-[#2563EB] to-mint" style={{height:h+'%'}} />)}</div></div>
            <div className="mt-3 divide-y divide-line/50 rounded-xl border border-line/60 bg-bg/60 px-3 text-sm">{R.map(([n,c,t,s,tone])=><div key={n} className="flex items-center justify-between gap-2 py-2.5"><span className="w-12 text-xs text-mu">{n}</span><span className="flex-1 truncate text-xs font-semibold sm:text-sm">{c}</span><span className="text-xs font-bold tabular-nums sm:text-sm">{eur(t)}</span><Badge tone={tone}>{s}</Badge></div>)}</div>
            <p className="px-1 pt-2 text-[10px] text-mu">Données de démonstration</p>
          </div>
        </div>
      </div>
    </section>

    <section id="fonctionnalites" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:py-24">
      <div className="max-w-2xl"><p className={eyebrow}>Tout au même endroit</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Tout ton business. <span className={grad}>Un seul espace.</span></h2><p className="mt-4 text-lg text-mu">Les outils essentiels pour organiser tes ventes et garder le contrôle sur ton activité.</p></div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{F.map(([I,t,d],i)=><article key={t} className={panel + ' group p-6 transition duration-300 hover:-translate-y-1 hover:border-mint/40 hover:shadow-lift'}><div className="flex items-center justify-between"><div className="grid size-12 place-items-center rounded-xl border border-teal-300/25 bg-[#132238]/70 text-mint transition group-hover:scale-110"><I className="size-5" aria-hidden /></div><span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-mint/80">0{i+1}</span></div><h3 className="mt-5 text-lg font-extrabold">{t}</h3><p className="mt-2 text-sm leading-6 text-mu">{d}</p></article>)}</div>
    </section>

    <section id="comment-ca-marche" className={'scroll-mt-28 ' + band}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24"><div className="max-w-xl"><p className={eyebrow}>Simple à prendre en main</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">De tes réseaux à tes ventes, <span className={grad}>en trois étapes.</span></h2></div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">{S.map((st,i)=>{const last=i===S.length-1;return <li key={st.t} className="relative">
          <div className={`relative flex h-full flex-col rounded-2xl p-6 ${last?'glow-card':'border border-line/70 bg-surface shadow-card'}`}>
            {last&&<span className="absolute right-0 top-0 rounded-bl-xl rounded-tr-2xl bg-mint px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#062B20]">Ventes</span>}
            <div className={`grid size-11 place-items-center rounded-xl ${last?'bg-mint text-[#062B20]':'border border-teal-300/25 bg-[#132238]/70 text-mint'}`}>{i===0?<Store className="size-5" aria-hidden/>:i===1?<Share2 className="size-5" aria-hidden/>:<ShieldCheck className="size-5" aria-hidden/>}</div>
            <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-mint">Étape 0{i+1}</p>
            <h3 className="mt-1 text-lg font-extrabold">{st.t}</h3><p className="mt-2 text-sm leading-6 text-mu">{st.d}</p>
            <ul className="mt-5 space-y-2 rounded-xl border border-line/60 bg-bg/60 p-3 text-xs text-white/85">{st.items.map(([I,x])=><li key={x} className="flex items-center gap-2"><I className="size-4 text-mint" aria-hidden/>{x}</li>)}</ul>
            <div className="mt-auto pt-5"><Link href="/inscription" className={(last?btnMint:btnNav)+' w-full'}>{st.cta} <ArrowRight className="size-3.5" aria-hidden/></Link></div>
          </div>
          {i<S.length-1&&<span aria-hidden className="absolute -right-6 top-1/2 hidden w-6 border-t-2 border-dashed border-mint/40 md:block"/>}
        </li>})}</ol>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2">
      <div><p className={eyebrow}>Ta vitrine en ligne</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Ton propre espace de vente. <span className={grad}>Ton propre lien.</span></h2><p className="mt-4 max-w-lg leading-7 text-mu">Présente tes produits dans une boutique accessible depuis un téléphone. Partage simplement ton lien sur Snapchat, Telegram, Instagram, TikTok ou n’importe quel autre réseau.</p><Link className={btn + ' mt-7'} href="/inscription">Créer ma boutique <ArrowRight className="size-4" aria-hidden /></Link></div>
      <div className="mx-auto w-full max-w-sm rounded-[2.2rem] border-[6px] border-[#1B2A40] bg-[#101B2D] p-2 shadow-2xl shadow-black/50 ring-1 ring-line/60"><div className="rounded-[1.6rem] bg-[#F4F6FA] p-5 text-[#14192A]"><div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300"/><div className="rounded-xl bg-[#101A30] p-5 text-white"><Logo size="sm"/><p className="mt-5 text-xl font-extrabold">Découvre la boutique</p><p className="mt-1 text-xs text-white/70">Une sélection de produits</p></div><div className="mt-4 grid grid-cols-2 gap-3">{['Produit essentiel','Nouveauté','Best-seller','Collection'].map((x,i)=><div key={x} className="overflow-hidden rounded-xl border border-[#E3E8F0] bg-white"><div className={`grid aspect-[4/3] place-items-center ${i%2?'bg-[#E4ECFD]':'bg-[#E3F4F0]'}`}><Store className="size-8 text-[#3B6FE0]" aria-hidden /></div><div className="p-2"><p className="text-xs font-semibold text-[#171D50]">{x}</p><p className="mt-1 text-[10px] text-slate-500">Aperçu produit</p></div></div>)}</div><p className="pt-3 text-center text-[10px] text-slate-500">Aperçu illustratif de boutique</p></div></div>
    </section>

    <section id="tarifs" className={'scroll-mt-28 ' + band}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24"><div className="text-center"><p className={eyebrow}>Des offres simples</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Choisis la formule <span className={grad}>adaptée à ton activité.</span></h2><p className="mt-3 text-mu">Change de formule selon tes besoins.</p></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{P.map(([n,p,d])=>{const pro=n==='Pro';return <div key={n} className={`relative flex flex-col overflow-hidden rounded-2xl p-6 ${pro?'glow-card':'border border-line/70 bg-surface shadow-card'}`}>{pro&&<span className="absolute right-0 top-0 rounded-bl-xl bg-mint px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#062B20]">Recommandé</span>}<h3 className="font-extrabold">{n}</h3><div className="mt-3 text-3xl font-extrabold tabular-nums">{p}<span className="text-sm font-normal text-mu"> /mois</span></div><ul className="mt-6 min-h-24 space-y-3 text-sm text-white/80">{d.split(' · ').map(x=><li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />{x[0].toUpperCase()+x.slice(1)}</li>)}</ul><Link href="/inscription" className={(pro?btn:btnNav)+' mt-6 w-full'}>Choisir {n}</Link></div>})}</div>
      </div>
    </section>

    <section id="faq" className="mx-auto max-w-3xl scroll-mt-28 px-5 py-20 sm:py-24"><div className="text-center"><p className={eyebrow}>FAQ</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight">Questions fréquentes</h2></div><div className="mt-10 space-y-3">{FAQ.map(([q,a])=><details key={q} className="group rounded-2xl border border-line/70 bg-surface px-5 py-4 shadow-card open:border-mint/40"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold"><span>{q}</span><span className="grid size-7 shrink-0 place-items-center rounded-lg border border-teal-300/25 bg-[#132238]/70 text-lg leading-none text-mint transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-mu">{a}</p></details>)}</div></section>

    <section className="px-5 pb-20"><div className="glow-card mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12"><div className="mx-auto max-w-2xl"><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Prêt à faire grandir <span className={grad}>ton business ?</span></h2><p className="mt-4 leading-7 text-mu">Commence à gérer tes ventes avec un espace conçu pour ton activité.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link className={btnMint + ' !px-6 !py-3.5'} href="/inscription">Créer mon compte gratuitement <ArrowRight className="size-4" aria-hidden /></Link><a className={btn2 + ' !px-6 !py-3.5'} href="#tarifs">Voir les tarifs</a></div></div></div></section>

    <footer className="border-t border-line/60 bg-[#070B14]/70 backdrop-blur"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-mu"><Logo size="lg" /><span>© 2026 Sellora</span><span>Mentions légales · Confidentialité · CGU</span></div></footer>
  </main>;
}
