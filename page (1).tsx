import {notFound,redirect} from 'next/navigation';import {admin} from '@/lib/admin';import {getStripe,site} from '@/lib/stripe';import {eur,on,inp} from '@/lib/ui';import {Check} from 'lucide-react';
const I=inp;
async function load(token:string,slug:string){if(!/^[0-9a-f-]{36}$/.test(token))return null;const a=admin();
 const {data:o}:any=await a.from('orders').select('id,number,total,payment_status,payment_method,payment_reference,business_id,businesses(slug,name)').eq('public_token',token).maybeSingle();
 if(!o||o.businesses?.slug!=slug)return null;const {data:s}:any=await a.from('store_settings').select('color,crypto_network,crypto_address,stripe_account_id').eq('business_id',o.business_id).single();return {a,o,s};}
async function payByCard(fd:FormData){'use server';const token=String(fd.get('token')),slug=String(fd.get('slug'));const r=await load(token,slug);
 if(!r||r.o.payment_method!='card'||r.o.payment_status=='paid'||!r.s.stripe_account_id)redirect(`/b/${slug}/commande/${token}`);
 const sess=await getStripe().checkout.sessions.create({mode:'payment',line_items:[{quantity:1,price_data:{currency:'eur',unit_amount:Math.round(Number(r.o.total)*100),product_data:{name:`Commande #${r.o.number} — ${r.o.businesses.name}`}}}],metadata:{order_id:r.o.id},success_url:`${site()}/b/${slug}/commande/${token}?paid=1`,cancel_url:`${site()}/b/${slug}/commande/${token}`},{stripeAccount:r.s.stripe_account_id});
 await r.a.from('orders').update({payment_reference:sess.id}).eq('id',r.o.id);redirect(sess.url!);}
async function declareCrypto(fd:FormData){'use server';const token=String(fd.get('token')),slug=String(fd.get('slug')),ref=String(fd.get('ref')||'').trim();const r=await load(token,slug);
 if(r&&r.o.payment_method=='crypto'&&r.o.payment_status!='paid'&&/^[A-Za-z0-9]{10,100}$/.test(ref)){
  await r.a.from('orders').update({payment_reference:ref}).eq('id',r.o.id);
  await r.a.from('order_events').insert({business_id:r.o.business_id,order_id:r.o.id,label:'Le client déclare avoir payé en crypto (réf. '+ref+')'});
  await r.a.from('notifications').insert({business_id:r.o.business_id,type:'payment',body:`Paiement crypto déclaré pour #${r.o.number} : à vérifier`});}
 redirect(`/b/${slug}/commande/${token}?d=1`);}
export default async function Page({params:p0,searchParams:s0}:{params:Promise<{slug:string;token:string}>;searchParams:Promise<{paid?:string;d?:string}>}){
 const {slug,token}=await p0;const sp=await s0;const r=await load(token,slug);if(!r)notFound();const {o,s}=r;const col=/^#[0-9a-fA-F]{6}$/.test(s.color||'')?s.color:'#0F6B54';const fg=on(col);const paid=o.payment_status=='paid';
 const B=({children}:{children:React.ReactNode})=><button className="w-full rounded-lg py-2.5 text-sm font-medium" style={{background:col,color:fg}}>{children}</button>;
 return <main className="theme-light min-h-screen bg-bg"><div className="mx-auto max-w-md p-5 pt-10"><div className="rounded-xl border border-line bg-white p-6">
  <p className="text-sm text-mu">{o.businesses.name}</p><h1 className="text-xl font-semibold">Commande #{o.number}</h1><p className="mt-1 text-3xl font-semibold tabular-nums">{eur(o.total)}</p>
  {paid?<p role="status" className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-900"><Check className="size-4" aria-hidden/>Paiement reçu. Merci !</p>:<>
   {o.payment_method=='cash'&&<p className="mt-5 text-sm">Vous paierez <b>en espèces à la remise</b>. Le vendeur vous contactera pour organiser la remise.</p>}
   {o.payment_method=='card'&&<form action={payByCard} className="mt-5"><input type="hidden" name="token" value={token}/><input type="hidden" name="slug" value={slug}/>{sp.paid&&<p className="mb-2 text-sm text-mu">Paiement en cours de confirmation…</p>}<B>Payer par carte bancaire</B><p className="mt-2 text-xs text-mu">Paiement sécurisé par Stripe, versé directement au vendeur.</p></form>}
   {o.payment_method=='crypto'&&<div className="mt-5 space-y-3 text-sm"><p>Envoyez l’équivalent de <b>{eur(o.total)}</b> en <b>{String(s.crypto_network||'').replace('_',' ')}</b> à cette adresse :</p><p className="select-all break-all rounded-lg border border-line bg-bg p-3 font-mono text-xs">{s.crypto_address}</p><p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">Vérifiez le réseau et l’adresse avant d’envoyer. Convertissez le montant au cours du moment ou demandez-le au vendeur.</p>
    {sp.d?<p className="font-medium" style={{color:col}}>Merci, le vendeur va vérifier votre paiement.</p>:<form action={declareCrypto} className="space-y-2"><input type="hidden" name="token" value={token}/><input type="hidden" name="slug" value={slug}/><input name="ref" required aria-label="Identifiant de transaction" placeholder="Identifiant de transaction (hash)" className={I}/><B>J’ai effectué le paiement</B></form>}</div>}</>}
 </div><p className="mt-4 text-center text-xs text-mu">Conservez ce lien pour suivre votre commande.</p></div></main>}
