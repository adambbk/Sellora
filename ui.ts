const ring='focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
export const inp='w-full rounded-xl border border-line bg-bg/70 px-3 py-2.5 text-sm text-tx outline-none placeholder:text-mu/60 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60';
/** Bouton principal : dégradé turquoise → bleu. */
export const btn=`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta px-5 py-2.5 text-sm font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 ${ring}`;
/** Bouton secondaire : verre sombre avec bordure. */
export const btn2=`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-tx transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/10 hover:text-accent active:translate-y-0 ${ring}`;
/** Bouton vert plein (action finale). */
export const btnMint=`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-mint px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-[#062B20] shadow-mint transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 ${ring}`;
/** Bouton d'onglet / de navigation : vert sur fond bleu nuit, en majuscules. */
export const btnNav=`inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-teal-300/25 bg-[#132238]/70 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-mint transition duration-200 hover:-translate-y-0.5 hover:border-mint/60 hover:bg-[#1B3352] hover:text-white ${ring}`;
export const card='animate-fade-up rounded-2xl border border-line/70 bg-surface p-5 shadow-card transition duration-300 hover:border-accent/30 hover:shadow-lift';
export const eur=(n:number)=>Number(n||0).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
export const ORDER_ST:Record<string,string>={pending:'En attente',confirmed:'Confirmée',preparing:'En préparation',shipped:'Expédiée',done:'Terminée',cancelled:'Annulée'};
export const ORDER_TONE:Record<string,'gray'|'green'|'amber'|'red'|'blue'>={pending:'amber',confirmed:'blue',preparing:'blue',shipped:'blue',done:'green',cancelled:'gray'};
export const CUST_ST:Record<string,string>={new:'Nouveau client',regular:'Client régulier',vip:'Client VIP',inactive:'Client inactif',follow:'À suivre'};
export const CUST_TONE:Record<string,'gray'|'green'|'amber'|'red'|'blue'>={new:'blue',regular:'gray',vip:'green',inactive:'gray',follow:'amber'};
export const PAY_METHOD:Record<string,string>={cash:'Espèces',card:'Carte bancaire',crypto:'Cryptomonnaie'};
/** Texte lisible (blanc ou encre) sur une couleur de marque choisie par le vendeur. */
export const on=(hex:string)=>{const h=hex.replace('#','');const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));return (0.299*r+0.587*g+0.114*b)>160?'#18212F':'#FFFFFF'};
/** Messages d'erreur d'authentification en français. */
export const fr=(m:string)=>{const s=m.toLowerCase();
 if(s.includes('invalid login'))return 'Email ou mot de passe incorrect.';
 if(s.includes('not confirmed'))return "Adresse email non confirmée. Vérifiez votre boîte de réception.";
 if(s.includes('already registered')||s.includes('already been registered'))return 'Un compte existe déjà avec cet email. Connectez-vous.';
 if(s.includes('signups are disabled')||s.includes('signup is disabled'))return "Les inscriptions par email sont désactivées sur ce projet Supabase (Authentication > Sign In / Providers).";
 if(s.includes('rate limit')||s.includes('too many'))return 'Trop de tentatives. Patientez quelques minutes puis réessayez.';
 if(s.includes('password')&&s.includes('characters'))return 'Le mot de passe doit contenir au moins 8 caractères.';
 return m};
