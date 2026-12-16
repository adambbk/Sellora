'use client';
import {useState} from 'react';import {useRouter} from 'next/navigation';import Link from 'next/link';
import {createClient} from '@/lib/supabase/client';import {btn,inp,fr} from '@/lib/ui';import AuthShell from '@/components/AuthShell';import {Field,Notice} from '@/components/ui';
const M=[['checkout','Boutique avec paiement','Espèces, carte bancaire ou cryptomonnaie.'],['accounting','Suivi uniquement','Tableau de bord et comptabilité, sans paiement en ligne.']];
export default function Page(){
 const r=useRouter();const [msg,setMsg]=useState('');const [ok,setOk]=useState(false);const [busy,setBusy]=useState(false);
 async function go(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMsg('');setOk(false);const f=new FormData(e.currentTarget);const sb=createClient();
  const res=await sb.auth.signUp({email:f.get('email') as string,password:f.get('password') as string,options:{data:{business_name:f.get('biz'),payment_mode:f.get('mode')}}});
  if(res.error){setBusy(false);return setMsg(fr(res.error.message))}
  if(!res.data.session){setBusy(false);setOk(true);return setMsg('Compte créé. Confirmez votre adresse email, puis connectez-vous.')}
  r.push('/app/dashboard');r.refresh();}
 return <AuthShell title="Créer mon compte" sub="Gratuit pour démarrer, sans carte bancaire." foot={<>Déjà inscrit ? <Link href="/connexion" className="font-medium text-accent hover:underline">Se connecter</Link></>}>
  <form onSubmit={go} className="space-y-4">{msg&&<Notice tone={ok?'green':'amber'}>{msg}</Notice>}
   <Field label="Nom de votre activité"><input name="biz" required minLength={3} className={inp}/></Field>
   <fieldset><legend className="mb-1 text-sm font-medium">Mode d’utilisation</legend><div className="space-y-2">{M.map(([v,t,d],i)=><label key={v} className="flex cursor-pointer gap-3 rounded-lg border border-line bg-surface p-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-50"><input type="radio" name="mode" value={v} defaultChecked={i==0} className="mt-1 accent-[#0F6B54]"/><span><b className="font-medium">{t}</b><br/><span className="text-mu">{d}</span></span></label>)}</div></fieldset>
   <Field label="Adresse email"><input name="email" type="email" required autoComplete="email" className={inp}/></Field>
   <Field label="Mot de passe" hint="8 caractères minimum."><input name="password" type="password" required minLength={8} autoComplete="new-password" className={inp}/></Field>
   <button disabled={busy} className={btn+' w-full disabled:opacity-60'}>{busy?'Création du compte…':'Créer mon compte'}</button></form></AuthShell>}
