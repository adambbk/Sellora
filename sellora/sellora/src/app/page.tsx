import Link from 'next/link';
import { Store, Receipt, Users, Package, ChartColumn, Bell, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { btn, btn2, eur } from '@/lib/ui';
import Logo from '@/components/Logo';
import { Badge } from '@/components/ui';

const F = [
  [Store, 'Ta boutique en ligne', 'Une page de vente à ton nom, avec catalogue, demandes de commande et QR code à partager.'],
  [Receipt, 'Toutes tes commandes', 'Suis chaque commande de la demande à la livraison et retrouve son statut en un coup d’œil.'],
  [Users, 'Tes clients au même endroit', 'Retrouve leurs fiches, leurs coordonnées et leur historique d’achats.'],
  [Package, 'Catalogue et stock', 'Gère tes prix, tes remises, tes marges et tes alertes de stock faible.'],
  [ChartColumn, 'Statistiques de vente', 'Visualise ton chiffre d’affaires, tes bénéfices estimés et tes produits les plus vendus.'],
  [Bell, 'Alertes utiles', 'Repère les nouvelles demandes, les stocks bas et les commandes sans réponse.'],
] as const;
const S = [
  ['Crée ta boutique', 'Ajoute tes produits et configure tes moyens de paiement.'],
  ['Partage ton lien', 'Place le lien ou le QR code dans ta bio Snapchat ou Telegram.'],
  ['Pilote tes ventes', 'Retrouve les demandes dans ton tableau de bord et traite-les facilement.'],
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
  ['Puis-je utiliser Sellora avec Snapchat et Telegram ?', 'Oui. Tu peux partager le lien de ta boutique sur Snapchat, Telegram et les autres réseaux sociaux.'],
  ['Puis-je gérer mes commandes et mes clients ?', 'Oui. Les commandes et les fiches clients sont regroupées dans ton espace de gestion.'],
  ['Puis-je changer de formule ?', 'Les formules disponibles et les modalités de changement sont indiquées dans ton espace Abonnement.'],
];

export default function Home() {
  return <main className="overflow-hidden">
    <header className="sticky top-0 z-30 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Logo className="text-lg" />
        <nav className="hidden items-center gap-7 text-sm font-medium text-mu md:flex" aria-label="Navigation principale">
          <a href="#fonctionnalites" className="transition hover:text-brand">Fonctionnalités</a>
          <a href="#comment-ca-marche" className="transition hover:text-brand">Comment ça marche</a>
          <a href="#tarifs" className="transition hover:text-brand">Tarifs</a>
          <a href="#faq" className="transition hover:text-brand">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link className={btn2} href="/connexion">Connexion</Link>
          <Link className={btn} href="/inscription">Commencer gratuitement</Link>
        </div>
      </div>
    </header>

    <section className="relative isolate bg-[#171D50] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_22%,rgba(89,53,245,0.42),transparent_34%),radial-gradient(circle_at_12%_90%,rgba(146,123,255,0.18),transparent_35%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-violet-100"><Sparkles className="size-3.5" /> LA PLATEFORME DES VENDEURS MODERNES</div>
          <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.55rem]">Ton business mérite mieux qu’un simple compte sur les réseaux sociaux.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/75">Gère toutes tes ventes depuis un seul endroit. Ta boutique, tes commandes, tes clients et tes statistiques réunis dans un espace simple.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link className={btn + ' !border-0 !bg-[#6848FF] !px-5 !py-3 !text-white hover:!bg-[#795FFF]'} href="/inscription">Créer ma boutique gratuitement <ArrowUpRight className="ml-1 inline size-4" /></Link>
            <span className="text-sm text-white/60">Gratuit pour démarrer · Sans carte bancaire</span>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70"><span className="flex items-center gap-2"><Check className="size-4 text-[#A99AFF]" /> Gestion centralisée</span><span className="flex items-center gap-2"><Check className="size-4 text-[#A99AFF]" /> Boutique partageable</span></div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 p-3 shadow-2xl shadow-black/25 backdrop-blur-sm sm:p-4" aria-label="Aperçu du tableau de bord Sellora">
          <div className="mb-3 flex items-center justify-between px-1"><Logo light className="text-sm" /><span className="rounded-full bg-emerald-300/15 px-2.5 py-1 text-xs text-emerald-100">Aperçu du tableau de bord</span></div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">{[['Chiffre d’affaires', eur(2480)], ['Encaissé', eur(2105)], ['Bénéfice estimé', eur(870)]].map(([t, v]) => <div key={t} className="rounded-xl border border-white/70 bg-white p-3 text-[#171D50]"><div className="text-[10px] text-slate-500 sm:text-xs">{t}</div><div className="mt-1 text-sm font-bold tabular-nums sm:text-lg">{v}</div></div>)}</div>
          <div className="mt-3 rounded-xl bg-white p-4 text-[#171D50]"><div className="flex items-center justify-between"><span className="text-sm font-semibold">Évolution des ventes</span><span className="text-xs text-slate-500">14 derniers jours</span></div><div className="mt-4 flex h-28 items-end gap-1.5">{[30,45,25,60,40,70,55,35,80,65,50,90,60,75].map((h,i)=><div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-[#5935F5] to-[#A99AFF]" style={{height:h+'%'}} />)}</div></div>
          <div className="mt-3 divide-y divide-slate-100 rounded-xl bg-white px-3 text-sm text-[#171D50]">{R.map(([n,c,t,s,tone])=><div key={n} className="flex items-center justify-between gap-2 py-2.5"><span className="w-12 text-xs text-slate-400">{n}</span><span className="flex-1 truncate text-xs font-medium sm:text-sm">{c}</span><span className="text-xs font-semibold tabular-nums sm:text-sm">{eur(t)}</span><Badge tone={tone}>{s}</Badge></div>)}</div>
          <p className="px-1 pt-2 text-[10px] text-white/50">Données de démonstration</p>
        </div>
      </div>
    </section>

    <section id="fonctionnalites" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:py-24">
      <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">Tout au même endroit</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Tout ton business. Un seul espace.</h2><p className="mt-4 text-lg text-mu">Les outils essentiels pour organiser tes ventes et garder le contrôle sur ton activité.</p></div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{F.map(([I,t,d])=><article key={t} className="rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-[#C8BCFF] hover:shadow-lg hover:shadow-[#5935F5]/5"><div className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand"><I className="size-5" aria-hidden /></div><h3 className="mt-5 text-lg font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-mu">{d}</p></article>)}</div>
    </section>

    <section id="comment-ca-marche" className="scroll-mt-24 border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24"><div className="max-w-xl"><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">Simple à prendre en main</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">De tes réseaux à tes ventes, en trois étapes.</h2></div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">{S.map(([t,d],i)=><li key={t} className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-lg font-bold text-brand">0{i+1}</span><div><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-mu">{d}</p></div></li>)}</ol>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:py-24 lg:grid-cols-2">
      <div><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">Ta vitrine en ligne</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Ton propre espace de vente. Ton propre lien.</h2><p className="mt-4 max-w-lg leading-7 text-mu">Présente tes produits dans une boutique accessible depuis un téléphone. Partage simplement ton lien sur Snapchat, Telegram ou tes autres réseaux.</p><Link className={btn + ' mt-7 inline-flex'} href="/inscription">Créer ma boutique <ArrowUpRight className="ml-1 inline size-4" /></Link></div>
      <div className="mx-auto w-full max-w-md rounded-[2rem] border border-line bg-white p-3 shadow-xl shadow-[#171D50]/10"><div className="rounded-[1.5rem] bg-[#F5F3FC] p-5"><div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300"/><div className="rounded-xl bg-[#171D50] p-5 text-white"><Logo light className="text-sm"/><p className="mt-5 text-xl font-bold">Découvre la boutique</p><p className="mt-1 text-xs text-white/70">Une sélection de produits</p></div><div className="mt-4 grid grid-cols-2 gap-3">{['Produit essentiel','Nouveauté','Best-seller','Collection'].map((x,i)=><div key={x} className="overflow-hidden rounded-xl border border-line bg-white"><div className={`grid aspect-[4/3] place-items-center ${i%2?'bg-[#EAE5FF]':'bg-[#E8EAF5]'}`}><Store className="size-8 text-[#765BEE]" /></div><div className="p-2"><p className="text-xs font-semibold text-[#171D50]">{x}</p><p className="mt-1 text-[10px] text-slate-500">Aperçu produit</p></div></div>)}</div></div><p className="py-2 text-center text-[10px] text-mu">Aperçu illustratif de boutique</p></div>
    </section>

    <section id="tarifs" className="scroll-mt-24 border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24"><div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">Des offres simples</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Choisis la formule adaptée à ton activité.</h2><p className="mt-3 text-mu">Change de formule selon tes besoins.</p></div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{P.map(([n,p,d])=><div key={n} className={`relative rounded-2xl border bg-white p-6 ${n==='Pro'?'border-brand shadow-lg shadow-brand/10 ring-1 ring-brand':'border-line'}`}>{n==='Pro'&&<span className="absolute -top-3 left-5 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">Recommandé</span>}<h3 className="font-bold">{n}</h3><div className="mt-3 text-3xl font-bold tabular-nums text-[#171D50]">{p}<span className="text-sm font-normal text-mu"> /mois</span></div><ul className="mt-6 min-h-24 space-y-3 text-sm text-mu">{d.split(' · ').map(x=><li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />{x[0].toUpperCase()+x.slice(1)}</li>)}</ul><Link href="/inscription" className={n==='Pro'?btn:btn2+' w-full'}>Choisir {n}</Link></div>)}</div>
      </div>
    </section>

    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-20 sm:py-24"><div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">FAQ</p><h2 className="mt-3 text-3xl font-bold tracking-tight">Questions fréquentes</h2></div><div className="mt-10 divide-y divide-line border-y border-line">{FAQ.map(([q,a])=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>{q}</span><span className="text-xl text-brand transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-mu">{a}</p></details>)}</div></section>

    <section className="px-5 pb-20"><div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#171D50] px-6 py-14 text-center text-white sm:px-12"><div className="mx-auto max-w-2xl"><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Prêt à faire grandir ton business ?</h2><p className="mt-4 leading-7 text-white/70">Commence à gérer tes ventes avec un espace conçu pour ton activité.</p><Link className={btn+' mt-7 inline-flex !border-0 !bg-[#6848FF] !px-6 !py-3 !text-white hover:!bg-[#795FFF]'} href="/inscription">Créer mon compte gratuitement <ArrowUpRight className="ml-1 inline size-4" /></Link></div></div></section>

    <footer className="border-t border-line bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-7 text-sm text-mu"><Logo /><span>© 2026 Sellora</span><span>Mentions légales · Confidentialité · CGU</span></div></footer>
  </main>;
}
