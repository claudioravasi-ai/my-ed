// Tiempos del video y su correlato en MY-ED. Lo usan paralelo.html y control.html
window.TR=(()=>{const FIN=383,CL='my-ed.control.q7CbRkJNE3w';
const EST=['Glotis','Esófago superior','Esófago medio','Esófago inferior','Unión esofagogástrica','Techo y cuerpo proximal','Cuerpo distal e incisura','Antro','Retroflexión en J','Retroflexión en U','Píloro','Bulbo duodenal','Segunda porción'];
// s: segundo en que el video YA está en el tramo · d: segundos que tarda en llegar (el dibujo se mueve antes, para llegar a la vez) · v: segundo más claro para comparar · st: tramo de MY-ED · r: retirada
const BASE=[
{s:0,st:0,v:4.5,n:'Boca y orofaringe',x:'MY-ED no dibuja la boca: espera en la glotis.'},
{s:19.5,st:0,v:21,n:'Hipofaringe y laringe'},
{s:46.5,d:4.5,st:1,v:49.5,n:'Esófago superior'},
{s:61,d:11,st:2,v:61.5,n:'Esófago medio'},
{s:72,d:10,st:3,v:73,n:'Esófago inferior'},
{s:81,d:5,st:4,v:98,n:'Unión esofagogástrica'},
{s:126,d:1.2,st:5,v:127,n:'Entrada al cuerpo gástrico'},
{s:132.5,d:3,st:6,v:133.3,n:'Cuerpo distal'},
{s:136.5,d:1.8,st:7,v:137.2,n:'Antro'},
{s:141,d:2.5,st:10,v:145,n:'Píloro'},
{s:148.5,d:1.2,st:7,v:154,n:'Antro, mucosa de cerca'},
{s:160.6,d:1.4,st:10,v:161.8,n:'Píloro, segunda mirada'},
{s:165.5,d:1.3,st:7,v:174,n:'Antro, recorrido de la mucosa'},
{s:194,d:1.5,st:6,v:201,n:'Incisura'},
{s:207,d:2.5,st:5,v:226,n:'Cuerpo, mucosa y pliegues'},
{s:260.6,d:2.2,ent:2.2,st:9,v:263,n:'Retroflexión en U'},
{s:283.5,d:2.2,st:4,v:285.3,n:'Unión esofagogástrica, de nuevo'},
{s:289.4,d:2.6,st:10,v:291,n:'Píloro, antes de pasar'},
{s:292.6,d:1.2,st:11,v:299,n:'Bulbo'},
{s:311.5,d:1.4,st:12,v:317.6,n:'Segunda porción'},
{s:322.4,d:1.6,st:7,v:329,n:'Antro',r:1},
{s:334.6,d:1.4,st:5,v:340,n:'Cuerpo y biopsias',r:1},
{s:343.6,d:1,st:4,v:346,n:'Unión esofagogástrica',r:1},
{s:350,d:3.5,st:3,v:351,n:'Esófago inferior',r:1},
{s:360,d:9,st:2,v:361,n:'Esófago medio',r:1},
{s:372,d:11,st:1,v:373,n:'Esófago superior',r:1}];
// cambios de luz medidos por el color de la imagen
const LUZ=[[0,0],[53.2,1],[57.4,0],[89.7,1],[114,0],[117.8,1],[128.4,0],[139.6,1],[143.8,0],[146.8,1],[265.6,0],[269.1,1],[296.4,0],[302,1],[310.1,0],[321.4,1]];
// secuencias que no coincidieron en el control del 26-12-2026: quedan fuera del recorrido
const FUERA=[7,14,21];
let C={};
// recorrido final: secuencias que coinciden (G) y partes del video que se saltean (cortes)
const final=()=>{const L=lista().map((o,i)=>({...o,i,no:C[i]?.e?C[i].e!='ok':FUERA.includes(i)})),G=[],cortes=[];let ab=null;
 for(const o of L){if(o.no){if(ab==null)ab=G.length?Math.max(G.at(-1).s+.5,o.s-Math.min(o.d??1.5,1.5)):0;continue}
  if(ab!=null){const en=o.s-(o.ent??0);cortes.push([ab,en]);G.push({...o,d:o.ent??0,dir:1});ab=null}else G.push(o)}
 if(ab!=null)cortes.push([ab,FIN]);return{G,cortes,fuera:L.filter(o=>o.no)}};
const lee=()=>{C={};try{const g=JSON.parse(localStorage.getItem(CL)||'null');if(g&&g.v==2&&g.c)for(const k in g.c){const c=g.c[k];if(!BASE[k]||typeof c!='object'||!c)continue;C[k]={e:['ok','mal','no'].includes(c.e)?c.e:'',n:typeof c.n=='string'?c.n.slice(0,300):''};if(EST[c.st])C[k].st=c.st;if(typeof c.s=='number'&&c.s>0&&c.s<FIN)C[k].s=c.s}}catch{}return lista()};
const lista=()=>{const G=BASE.map((o,i)=>({...o,s:C[i]?.s??o.s,st:C[i]?.st??o.st}));return G.every((o,i)=>!i||o.s>G[i-1].s)?G:BASE.map((o,i)=>({...o,st:C[i]?.st??o.st}))};
const pon=(k,o)=>{C[k]={...C[k],...o};if(C[k].st===BASE[k].st)delete C[k].st;if(C[k].s===BASE[k].s)delete C[k].s;try{localStorage.setItem(CL,JSON.stringify({v:2,c:C}));return true}catch{return false}};
const borra=()=>{C={};try{localStorage.removeItem(CL)}catch{}};
// camino anatómico entre dos tramos: las retroflexiones salen del cuerpo (U) y del antro (J)
const EJE=[0,1,2,3,4,5,6,7,10,11,12],RAIZ={8:7,9:5};
const camino=(a,b)=>{if(a==b)return[a];if(a==8&&b==9||a==9&&b==8)return[a,b];const c=[],A=RAIZ[a]??a,B=RAIZ[b]??b;if(A!=a)c.push(a);const i=EJE.indexOf(A),j=EJE.indexOf(B);for(let k=i;i<=j?k<=j:k>=j;k+=i<=j?1:-1)c.push(EJE[k]);if(B!=b)c.push(b);return c};
const dur=(G,k)=>k<1||k>=G.length?0:Math.min(G[k].d??1.5,(G[k].s-G[k-1].s)*.93);
const pose=(G,s)=>{let k=0;while(k<G.length-1&&s>=G[k+1].s)k++;const o=G[k],z=G[k+1],q={k,a:o.st,b:o.st,q:0};if(!z)return q;const d=dur(G,k+1),f=(s-(z.s-d))/d;if(f<=0)return q;if(f>.5)q.k=k+1;const c=z.dir&&o.st!=z.st?[o.st,z.st]:camino(o.st,z.st),n=c.length-1;if(!n)return q;const u=Math.min(n-1e-6,f*n),i=Math.floor(u);return{k:q.k,a:c[i],b:c[i+1],q:u-i}};
const luz=s=>{let l=0;for(const[a,v]of LUZ)if(s>=a)l=v;return l};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
return{FIN,CL,EST,BASE,final,LUZ,EJE,lee,lista,pon,borra,camino,pose,luz,mmss,c:()=>C}})();
