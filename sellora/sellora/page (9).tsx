import {ctx} from '@/lib/ctx';import {card,inp,btn,btn2,eur} from '@/lib/ui';import {saveProduct,setVisibility,deleteProduct} from '../actions';import ConfirmButton from '@/components/ConfirmButton';import {PageHeader,Notice,Badge,Field,Empty} from '@/components/ui';import {Package,Trash2} from 'lucide-react';
const VIS:Record<string,string>={published:'Publié',hidden:'Masqué',archived:'Archivé'};
const Fields=({p}:{p?:any})=><>
 {p&&<input type="hidden" name="id" value={p.id}/>}
 <Field label="Nom du produit" className="sm:col-span-2"><input name="name" required defaultValue={p?.name} className={inp}/></Field>
 <Field label="Prix (€)"><input name="price" type="number" step="0.01" min="0" required defaultValue={p?.price} className={inp}/></Field>
 <Field label="Réduction (€)"><input name="discount" type="number" step="0.01" min="0" defaultValue={p?.discount||''} className={inp}/></Field>
 <Field label="Coût d’achat (€)"><input name="cost" type="number" step="0.01" min="0" defaultValue={p?.cost??''} className={inp}/></Field>
 <Field label="Stock"><input name="stock" type="number" min="0" defaultValue={p?.stock??''} className={inp}/></Field>
 <Field label="Description" className="sm:col-span-4"><textarea name="description" rows={2} defaultValue={p?.description||''} className={inp}/></Field>
 <Field label="Image (jpg, png ou webp)" className="sm:col-span-3"><input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={inp}/></Field>
</>;
export default async function P({searchParams:sp0}:{searchParams:Promise<{err?:string}>}){const searchParams=await sp0;
 const {sb,bid}=await ctx();const {data:ps=[]}:any=await sb.from('products').select('*').eq('business_id',bid).order('created_at',{ascending:false});
 return <div><PageHeader title="Produits" sub={`${ps.length} produit${ps.length>1?'s':''}`}/>{searchParams.err&&<Notice>{searchParams.err}</Notice>}
  <details className={card+' mb-4'} open={!ps.length}><summary className="cursor-pointer font-semibold">Ajouter un produit</summary><form action={saveProduct} className="mt-4 grid gap-3 sm:grid-cols-4"><Fields/><div className="flex items-end"><button className={btn+' w-full'}>Ajouter</button></div></form></details>
  {ps.length?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ps.map((p:any)=>{const eff=p.price-p.discount;return <div key={p.id} className={card+' overflow-hidden !p-0'}>
   {p.image_url?<img src={p.image_url} alt="" className="h-40 w-full object-cover"/>:<div className="grid h-40 place-items-center bg-bg text-mu/50"><Package className="size-8" aria-hidden/></div>}
   <div className="p-4"><div className="flex items-start justify-between gap-2"><b className="leading-snug">{p.name}</b><Badge tone={p.visibility=='published'?'green':'gray'}>{VIS[p.visibility]||p.visibility}</Badge></div>
    <p className="mt-2 text-sm text-mu">Stock : {p.stock} {p.stock<=3&&<Badge tone="amber">Stock faible</Badge>}</p>
    <p className="mt-1 flex flex-wrap items-baseline gap-x-2"><b className="text-lg tabular-nums">{eur(eff)}</b>{p.discount>0&&<><span className="text-sm text-mu line-through">{eur(p.price)}</span><Badge tone="red">-{eur(p.discount)}</Badge></>}</p><p className="text-sm text-mu">Marge : {eur(eff-(p.cost||0))}</p>
    <div className="mt-4 flex flex-wrap gap-2">{['published','hidden','archived'].filter(v=>v!=p.visibility).map(v=><form key={v} action={setVisibility}><input type="hidden" name="id" value={p.id}/><input type="hidden" name="v" value={v}/><button className={btn2}>{v=='published'?'Publier':v=='hidden'?'Masquer':'Archiver'}</button></form>)}
     <form action={deleteProduct}><input type="hidden" name="id" value={p.id}/><ConfirmButton msg={`Supprimer « ${p.name} » définitivement ?`} className={btn2+' !border-red-400/40 !text-red-300 hover:!bg-red-400/10 hover:!text-red-200'}><Trash2 className="size-4" aria-hidden/>Supprimer</ConfirmButton></form></div>
    <details className="mt-3 border-t border-line pt-3"><summary className="cursor-pointer text-sm font-medium text-accent">Modifier</summary><form action={saveProduct} className="mt-3 grid gap-3 sm:grid-cols-2"><Fields p={p}/><button className={btn+' sm:col-span-2'}>Enregistrer</button></form></details></div></div>})}</div>
  :<div className={card}><Empty title="Aucun produit pour le moment">Ajoutez votre premier produit pour alimenter votre boutique.</Empty></div>}</div>}
