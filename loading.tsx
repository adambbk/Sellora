const sk='rounded-xl bg-[linear-gradient(90deg,#E9E5F8_25%,#F7F5FE_50%,#E9E5F8_75%)] bg-[length:200%_100%] animate-shimmer';
export default function Loading(){
 return <div role="status" aria-label="Chargement en cours">
  <div className={sk+' h-8 w-56'}/><div className={sk+' mt-2 h-4 w-40'}/>
  <div className="mt-6 grid gap-4 md:grid-cols-3">{[0,1,2].map(i=><div key={i} className={sk+' h-28'}/>)}</div>
  <div className={sk+' mt-4 h-64'}/></div>}
