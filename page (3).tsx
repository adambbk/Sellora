'use client';
import {useState} from 'react';import {useRouter} from 'next/navigation';import Link from 'next/link';
import {createClient} from '@/lib/supabase/client';import {btn,inp,fr} from '@/lib/ui';import AuthShell from '@/components/AuthShell';import {Field,Notice} from '@/components/ui';
export default function Page(){
 const r=useRouter();const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
 async function go(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMsg('');const f=new FormData(e.currentTarget);const sb=createClient();
  const res=await sb.auth.signInWithPassword({email:f.get('email') as string,password:f.get('password') as string});
  if(res.error){setBusy(false);return setMsg(fr(res.error.message))}
  r.push('/app/dashboard');r.refresh();}
 return <AuthShell title="Connexion" sub="Accédez à votre tableau de bord." foot={<>Pas encore de compte ? <Link href="/inscription" className="font-medium text-accent hover:underline">Créer un compte</Link></>}>
  <form onSubmit={go} className="space-y-4">{msg&&<Notice>{msg}</Notice>}
   <Field label="Adresse email"><input name="email" type="email" required autoComplete="email" className={inp}/></Field>
   <Field label="Mot de passe"><input name="password" type="password" required minLength={8} autoComplete="current-password" className={inp}/></Field>
   <button disabled={busy} className={btn+' w-full disabled:opacity-60'}>{busy?'Connexion…':'Se connecter'}</button></form></AuthShell>}
