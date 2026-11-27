<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>قاصة</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com/3.4.17"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.9/babel.min.js"></script>
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--bg:#F8FAFC;--card:#fff;--tx:#0F172A;--mut:#64748B;--line:#E2E8F0;color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0B1120;--card:#162033;--tx:#F1F5F9;--mut:#94A3B8;--line:#26334A;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0B1120;--card:#162033;--tx:#F1F5F9;--mut:#94A3B8;--line:#26334A;color-scheme:dark}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;font-family:'Cairo',system-ui,sans-serif;background:var(--bg);color:var(--tx)}
.card{background:var(--card);border:1px solid var(--line);border-radius:20px}
.mut{color:var(--mut)}.inp{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:10px 12px;color:var(--tx);font-family:inherit;outline:none}
.inp:focus{border-color:#F59E0B}
button{font-family:inherit}
</style>
</head>
<body>
<div id="root"></div>
<script type="text/babel">
const {useState,useEffect,useMemo}=React;
const RATE=1500,KEY='qassa_v1';
const NAVY='#0F172A',GOLD='#F59E0B',GREEN='#10B981',RED='#EF4444';
const P={shield:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",home:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",users:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",cal:"M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",chart:"M21.21 15.89A10 10 0 1 1 8 2.83 M22 12A10 10 0 0 0 12 2v10z",plus:"M12 5v14 M5 12h14",x:"M18 6 6 18 M6 6l12 12",search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.3-4.3",check:"M20 6 9 17l-5-5",copy:"M9 9h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",pen:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z",crown:"M2 20h20 M4 17l-2-11 5 4 5-7 5 7 5-4-2 11z",trash:"M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6 M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",cart:"M8 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M19 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M2 2h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L21 7H5",fuel:"M3 22h12 M4 9h10 M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18 M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5",wifi:"M5 12.55a11 11 0 0 1 14.08 0 M1.42 9a16 16 0 0 1 21.16 0 M8.53 16.11a6 6 0 0 1 6.95 0 M12 20h.01",receipt:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z M16 8H8 M16 12H8",brief:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16 M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",dots:"M12 12h.01 M19 12h.01 M5 12h.01",msg:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8",up:"M7 17 17 7 M7 7h10v10",down:"M17 7 7 17 M17 17H7V7",spark:"M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z",left:"M15 18l-6-6 6-6"};
const Ic=({n,s=20,c='currentColor',w=2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>{P[n].split(' M').map((d,i)=><path key={i} d={(i?'M':'')+d}/>)}</svg>;
const CATS={food:{n:'مسواگ وأكل',i:'cart',c:'#F59E0B'},fuel:{n:'بانزين ونقل',i:'fuel',c:'#3B82F6'},net:{n:'رصيد وإنترنت',i:'wifi',c:'#8B5CF6'},bills:{n:'فواتير وإيجار',i:'receipt',c:'#EF4444'},work:{n:'شغل',i:'brief',c:'#0EA5E9'},other:{n:'غيرها',i:'dots',c:'#64748B'}};
const TY={expense:'مصروف',income:'دخل',lent:'داينت',borrowed:'تداينت',got_back:'استرجعت',paid_back:'سددت'};
const DEBT=['lent','borrowed','got_back','paid_back'];
const dAgo=n=>new Date(Date.now()-n*864e5).toISOString();
let uid=0;const id=()=>Date.now().toString(36)+(uid++);
const sample=()=>({cur:'IQD',pro:false,budget:{a:600000,days:30,start:dAgo(10)},
tx:[['expense',15000,'food','','مسواگ',0],['expense',20000,'fuel','','بانزين',1],['expense',10000,'net','','رصيد زين',2],['income',1200000,'work','','راتب الشهر',5],['lent',50000,'other','علي','داينته للعيد',3],['lent',200000,'other','أبو حسين','شراء مولدة',6],['borrowed',75000,'other','حيدر','تداينت منه',4],['got_back',20000,'other','علي','رجّع جزء',1],['expense',250000,'bills','','إيجار البيت',8],['income',150000,'work','','استلمت 100 دولار',2,'USD']].map(([type,a,cat,person,note,d,oc])=>({id:id(),type,a:oc?a:a,oc:oc||'IQD',cat,person,note,date:dAgo(d)})),
bills:[['إيجار البيت',250000,3],['قسط السيارة',150000,10],['فاتورة المولدة',40000,-1],['إنترنت المنزل',35000,5]].map(([t,a,d])=>({id:id(),t,a,due:new Date(Date.now()+d*864e5).toISOString().slice(0,10),paid:false}))});
const empty=()=>({cur:'IQD',pro:false,budget:{a:0,days:30,start:new Date().toISOString()},tx:[],bills:[]});
const load=()=>{try{const s=localStorage.getItem(KEY);if(s)return JSON.parse(s)}catch(e){}return sample()};
const fmt=(a,cur)=>cur==='USD'?'$'+(Math.round(a/RATE*100)/100).toLocaleString('en-US'):Math.round(a).toLocaleString('en-US')+' د.ع';
const fd=d=>{const x=new Date(d);return x.getDate()+'/'+(x.getMonth()+1)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){try{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();const r=document.execCommand('copy');a.remove();return r}catch(e2){return false}}};
function parse(raw){
 const t=raw.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[،,]/g,' ').trim();
 let type=null;
 if(/تداينت|استلفت|اقترضت/.test(t))type='borrowed';else if(/داينت|ادينت|اسلفت/.test(t))type='lent';else if(/سددت/.test(t))type='paid_back';else if(/استرجعت|رجعلي|رجّع/.test(t))type='got_back';else if(/استلمت|وصلني|قبضت|راتب|دخل/.test(t))type='income';else if(/صرفت|دفعت|اشتريت|شريت|خسرت/.test(t))type='expense';
 const m=t.match(/(\d+(?:\.\d+)?)\s*(الف|ألف|مليون)?/);
 if(!type||!m)return null;
 let n=parseFloat(m[1])*(/الف|ألف/.test(m[2]||'')?1000:m[2]==='مليون'?1e6:1);
 const usd=/دولار|ورقة|ورقه|\$/.test(t);
 const stop=new Set(['تداينت','داينت','سددت','استرجعت','استلفت','اقترضت','ادينت','اسلفت','من','الى','إلى','على','لـ','ل','الف','ألف','مليون','دولار','ورقة','ورقه','$','صرفت','دفعت','استلمت','اشتريت','شريت','قبضت']);
 const words=t.split(/\s+/).filter(w=>!stop.has(w)&&!/^\d/.test(w));
 const cat=/مسواگ|مسواق|اكل|أكل|مطعم|غدا|عشا|فطور/.test(t)?'food':/بانزين|بنزين|تكسي|نقل|كروة|وقود/.test(t)?'fuel':/رصيد|انترنت|إنترنت|زين|آسيا|اسيا|كورك/.test(t)?'net':/فاتورة|ايجار|إيجار|كهرباء|مولدة|ماء/.test(t)?'bills':/شغل|راتب|مشروع|زبون/.test(t)?'work':'other';
 return{type,a:usd?n*RATE:n,oc:usd?'USD':'IQD',cat,person:DEBT.includes(type)?words.slice(0,2).join(' ')||'غير معروف':'',note:raw.trim()};
}
const COLORS=['#F59E0B','#3B82F6','#8B5CF6','#EC4899','#14B8A6','#F97316','#6366F1'];
const col=n=>COLORS[[...n].reduce((s,c)=>s+c.charCodeAt(0),0)%COLORS.length];

function Modal({title,onClose,children}){return <div className="fixed inset-0 z-50 flex items-end justify-center" style={{background:'rgba(0,0,0,.55)'}} onClick={onClose}>
 <div className="card w-full max-w-md p-5 overflow-y-auto" style={{maxHeight:'88vh',borderRadius:'28px 28px 0 0',paddingBottom:'calc(1.25rem + env(safe-area-inset-bottom,0px))'}} onClick={e=>e.stopPropagation()}>
  <div className="flex items-center justify-between mb-4"><h3 className="font-extrabold text-lg">{title}</h3><button onClick={onClose} className="p-2 rounded-full" style={{background:'var(--bg)'}}><Ic n="x" s={18}/></button></div>{children}</div></div>}
const Btn=({c=GOLD,t='#0F172A',...p})=><button {...p} className={'rounded-2xl py-3 px-4 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition '+(p.className||'')} style={{background:c,color:t,...p.style}}/>;

function App(){
 const [S,setS]=useState(load);
 const [tab,setTab]=useState('home');
 const [modal,setModal]=useState(null);
 const [q,setQ]=useState('');const [qe,setQe]=useState('');const [prev,setPrev]=useState(null);
 const [toast,setToast]=useState('');
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},[S]);
 const say=m=>{setToast(m);setTimeout(()=>setToast(''),2200)};
 const cur=S.cur,F=a=>fmt(a,cur);
 const addTx=t=>setS(s=>({...s,tx:[{id:id(),date:new Date().toISOString(),...t},...s.tx]}));
 const inc=S.tx.filter(t=>t.type==='income').reduce((s,t)=>s+t.a,0),exp=S.tx.filter(t=>t.type==='expense').reduce((s,t)=>s+t.a,0);
 const people=useMemo(()=>{const m={};S.tx.filter(t=>DEBT.includes(t.type)).forEach(t=>{const k=t.person||'غير معروف';m[k]=m[k]||{name:k,bal:0,items:[]};m[k].bal+=(t.type==='lent'||t.type==='paid_back')?t.a:-t.a;m[k].items.push(t)});return Object.values(m).sort((a,b)=>Math.abs(b.bal)-Math.abs(a.bal))},[S.tx]);
 const owed=people.filter(p=>p.bal>0).reduce((s,p)=>s+p.bal,0),owe=-people.filter(p=>p.bal<0).reduce((s,p)=>s+p.bal,0);
 const net=inc-exp;
 const B=S.budget,spent=S.tx.filter(t=>t.type==='expense'&&new Date(t.date)>=new Date(B.start)).reduce((s,t)=>s+t.a,0);
 const elapsed=Math.floor((Date.now()-new Date(B.start))/864e5),left=Math.max(1,B.days-elapsed),rem=B.a-spent,safe=Math.max(0,rem)/left,pct=B.a?Math.min(100,spent/B.a*100):0;

 const Hdr=()=><div className="flex items-center justify-between mb-4">
  <div className="flex items-center gap-2"><div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{background:NAVY,color:GOLD}}><Ic n="shield" s={24}/></div><div><div className="font-extrabold text-xl leading-5">قاصة</div><div className="text-[11px] mut">حساباتك وديونك بذكاء</div></div></div>
  <div className="flex items-center gap-2"><button onClick={()=>setModal({k:'pro'})} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold" style={{background:GOLD,color:NAVY}}><Ic n="crown" s={14}/>Pro</button>
  <div className="flex p-1 rounded-full card text-xs font-bold">{[['IQD','د.ع'],['USD','$']].map(([k,l])=><button key={k} onClick={()=>setS({...S,cur:k})} className="px-3 py-1 rounded-full" style={cur===k?{background:NAVY,color:'#fff'}:{color:'var(--mut)'}}>{l}</button>)}</div></div></div>;

 const TxRow=({t})=>{const pos=t.type==='income'||t.type==='got_back'||t.type==='borrowed';const ct=CATS[t.cat]||CATS.other;const isD=DEBT.includes(t.type);
  return <div className="flex items-center gap-3 py-2.5"><div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{background:ct.c+'22',color:ct.c}}><Ic n={isD?'users':ct.i} s={18}/></div>
  <div className="flex-1 min-w-0"><div className="font-bold text-sm truncate">{t.person?t.person+' · ':''}{t.note||ct.n}</div><div className="text-[11px] mut">{TY[t.type]} · {fd(t.date)}</div></div>
  <div className="font-extrabold text-sm" style={{color:pos?GREEN:RED,direction:'ltr'}}>{pos?'+':'-'}{F(t.a)}</div></div>};

 const Home=()=><>
  <div className="rounded-[28px] p-5 text-white relative overflow-hidden" style={{background:`linear-gradient(145deg,${NAVY},#1E293B)`}}>
   <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full" style={{background:GOLD,opacity:.12}}/>
   <div className="flex items-center gap-2 text-xs opacity-80"><Ic n="shield" s={14} c={GOLD}/>بطاقة القاصة</div>
   <div className="text-xs opacity-70 mt-3">صافي الرصيد</div>
   <div className="text-3xl font-extrabold mb-4" style={{color:GOLD}}>{F(net)}</div>
   <div className="grid grid-cols-2 gap-3">
    <div className="rounded-2xl p-3" style={{background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.12)'}}><div className="flex items-center gap-1 text-[11px]" style={{color:GREEN}}><Ic n="down" s={13}/>فلوسي يم الناس</div><div className="font-extrabold mt-1 text-sm">{F(owed)}</div></div>
    <div className="rounded-2xl p-3" style={{background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.12)'}}><div className="flex items-center gap-1 text-[11px]" style={{color:'#FCA5A5'}}><Ic n="up" s={13}/>ديون عليّ</div><div className="font-extrabold mt-1 text-sm">{F(owe)}</div></div></div>
   <div className="mt-4 pt-4" style={{borderTop:'1px solid rgba(255,255,255,.12)'}}>
    <div className="flex items-center justify-between text-xs mb-2"><span className="font-bold">ميزانية الفترة</span><button onClick={()=>setModal({k:'budget'})} className="flex items-center gap-1 opacity-80"><Ic n="pen" s={13}/>تعديل</button></div>
    {B.a>0?<><div className="h-2.5 rounded-full overflow-hidden" style={{background:'rgba(255,255,255,.15)'}}><div className="h-full rounded-full" style={{width:pct+'%',background:pct>85?RED:GOLD}}/></div>
    <div className="flex justify-between text-xs mt-2"><span>المتبقي: <b>{F(Math.max(rem,0))}</b></span><span>باقي {left} يوم</span></div>
    <div className="mt-3 rounded-xl p-2.5 text-center text-xs" style={{background:'rgba(245,158,11,.15)'}}>المسموح صرفه اليوم: <b style={{color:GOLD}} className="text-base">{F(safe)}</b></div></>
    :<button onClick={()=>setModal({k:'budget'})} className="w-full text-xs py-2 rounded-xl" style={{background:'rgba(255,255,255,.1)'}}>حدد ميزانية لفترتك</button>}
   </div></div>

  <div className="card p-4 mt-4">
   <div className="font-extrabold mb-1 flex items-center gap-2"><Ic n="spark" c={GOLD} s={18}/>سجّل بحجاية وحدة</div>
   <div className="text-xs mut mb-3">اكتب مثل ما تحچي وأنا أفهمك</div>
   <div className="flex gap-2"><input className="inp" value={qe} onChange={e=>setQe(e.target.value)} placeholder="مثال: صرفت 15 الف مسواگ" onKeyDown={e=>e.key==='Enter'&&go(qe)}/><Btn onClick={()=>go(qe)} style={{padding:'0 16px'}}><Ic n="check" s={18}/></Btn></div>
   <div className="flex flex-wrap gap-2 mt-3">{['صرفت 15 الف مسواگ','داينت علي 50 الف','استلمت 100 دولار'].map(c=><button key={c} onClick={()=>{setQe(c);go(c)}} className="text-xs font-bold px-3 py-1.5 rounded-full" style={{background:GOLD+'22',color:'#B45309'}}>{c}</button>)}</div>
   {prev&&<div className="mt-4 rounded-2xl p-4" style={{background:'var(--bg)',border:'1.5px dashed '+GOLD}}>
    <div className="text-xs mut mb-2">تأكيد القيد</div>
    <div className="flex items-center justify-between"><div><div className="font-bold">{TY[prev.type]}{prev.person?' · '+prev.person:''}</div><div className="text-xs mut">{CATS[prev.cat].n}</div></div><div className="font-extrabold text-lg" style={{direction:'ltr'}}>{prev.oc==='USD'?fmt(prev.a,'USD'):fmt(prev.a,'IQD')}</div></div>
    <div className="grid grid-cols-2 gap-2 mt-3"><Btn c={GREEN} t="#fff" onClick={()=>{addTx(prev);setPrev(null);setQe('');say('انحفظ ✅')}}>تأكيد وحفظ</Btn><Btn c="var(--line)" t="var(--tx)" onClick={()=>setPrev(null)}>إلغاء</Btn></div></div>}
  </div>

  <div className="card p-4 mt-4"><div className="flex justify-between items-center"><div className="font-extrabold">آخر الحركات</div><button className="text-xs font-bold" style={{color:'#B45309'}} onClick={()=>setModal({k:'add'})}>+ إضافة يدوي</button></div>
   <div className="divide-y" style={{'--tw-divide-opacity':1}}>{S.tx.slice(0,6).map(t=><TxRow key={t.id} t={t}/>)}</div>
   {!S.tx.length&&<div className="text-center mut text-sm py-6">ماكو حركات للحين 🌙</div>}</div></>;
 function go(v){const r=parse(v);if(!r){say('ما فهمت، جرب: صرفت 15 الف مسواگ');return}setPrev(r)}

 const Debts=()=>{const L=people.filter(p=>p.name.includes(q));return <>
  <div className="text-xl font-extrabold mb-3">دفتر الديون</div>
  <div className="relative mb-4"><span className="absolute top-3 right-3 mut"><Ic n="search" s={18}/></span><input className="inp" style={{paddingRight:40}} placeholder="دوّر على شخص..." value={q} onChange={e=>setQ(e.target.value)}/></div>
  <div className="space-y-3">{L.map(p=><button key={p.name} onClick={()=>setModal({k:'person',n:p.name})} className="card w-full p-3 flex items-center gap-3 text-right">
   <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg" style={{background:col(p.name)}}>{p.name[0]}</div>
   <div className="flex-1"><div className="font-bold">{p.name}</div><div className="text-xs mut">{p.bal>0?'يطلبني':p.bal<0?'أطلبه':'مصفّى'} · {p.items.length} حركات</div></div>
   <div className="font-extrabold" style={{color:p.bal>=0?GREEN:RED,direction:'ltr'}}>{F(Math.abs(p.bal))}</div></button>)}
  {!L.length&&<div className="text-center mut py-10">ماكو ديون 👌</div>}</div></>};

 const payBill=b=>{setS(s=>({...s,bills:s.bills.map(x=>x.id===b.id?{...x,paid:true}:x),tx:[{id:id(),type:'expense',a:b.a,oc:'IQD',cat:'bills',person:'',note:b.t,date:new Date().toISOString()},...s.tx]}));say('تم تسجيل الدفعة ✅')};
 const Bills=()=>{const today=new Date().toISOString().slice(0,10);const L=[...S.bills].sort((a,b)=>a.paid-b.paid||a.due.localeCompare(b.due));return <>
  <div className="flex items-center justify-between mb-3"><div className="text-xl font-extrabold">الالتزامات</div><Btn onClick={()=>setModal({k:'bill'})} style={{padding:'8px 14px'}}><Ic n="plus" s={16}/>إضافة</Btn></div>
  <div className="space-y-3">{L.map(b=>{const late=!b.paid&&b.due<today;const dd=Math.round((new Date(b.due)-new Date(today))/864e5);return <div key={b.id} className="card p-4 flex items-center gap-3" style={{opacity:b.paid?.55:1}}>
   <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{background:(late?RED:GOLD)+'22',color:late?RED:GOLD}}><Ic n="cal" s={20}/></div>
   <div className="flex-1 min-w-0"><div className="font-bold truncate">{b.t}</div><div className="text-xs" style={{color:late?RED:'var(--mut)'}}>{b.paid?'مدفوع':late?`متأخر ${-dd} يوم`:dd===0?'اليوم':`باقي ${dd} يوم`} · {b.due}</div></div>
   <div className="text-left"><div className="font-extrabold text-sm mb-1" style={{direction:'ltr'}}>{F(b.a)}</div>
   {b.paid?<span className="text-xs font-bold" style={{color:GREEN}}>✓ تم</span>:<button onClick={()=>payBill(b)} className="text-xs font-bold px-3 py-1.5 rounded-full text-white" style={{background:GREEN}}>تم الدفع</button>}</div></div>})}
  {!L.length&&<div className="text-center mut py-10">ماكو التزامات قادمة 🎉</div>}</div></>};

 const Reports=()=>{const by={};S.tx.filter(t=>t.type==='expense').forEach(t=>by[t.cat]=(by[t.cat]||0)+t.a);const tot=Object.values(by).reduce((a,b)=>a+b,0);return <>
  <div className="text-xl font-extrabold mb-3">التقارير</div>
  <div className="grid grid-cols-2 gap-3 mb-4"><div className="card p-3"><div className="text-xs mut">إجمالي الدخل</div><div className="font-extrabold" style={{color:GREEN}}>{F(inc)}</div></div><div className="card p-3"><div className="text-xs mut">إجمالي المصروف</div><div className="font-extrabold" style={{color:RED}}>{F(exp)}</div></div></div>
  <div className="card p-4"><div className="font-extrabold mb-3">المصاريف حسب الفئة</div>
   {tot?Object.entries(CATS).filter(([k])=>by[k]).sort((a,b)=>by[b[0]]-by[a[0]]).map(([k,c])=><div key={k} className="mb-4"><div className="flex items-center justify-between text-sm mb-1.5"><span className="flex items-center gap-2 font-bold"><span style={{color:c.c}}><Ic n={c.i} s={16}/></span>{c.n}</span><span className="text-xs mut">{Math.round(by[k]/tot*100)}% · {F(by[k])}</span></div><div className="h-2.5 rounded-full" style={{background:'var(--bg)'}}><div className="h-full rounded-full" style={{width:by[k]/tot*100+'%',background:c.c}}/></div></div>):<div className="text-center mut py-6">ماكو مصاريف
