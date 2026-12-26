// Tercera ventana: el endoscopio visto desde afuera, de la boca al duodeno. Dibujo esquemático de frente, no a escala.
window.SCOPE=(()=>{let S;const $=q=>S.querySelector(q),N=90,f=x=>x.toFixed(1),ease=p=>p*p*(3-2*p),mez=(a,b,p)=>a+(b-a)*p;
const PRE='M85 -67C118 -74 150 -74 150 -34V140',CAM=PRE+'C158 165 215 170 212 215C208 265 165 290 135 285C115 282 105 274 98 268C72 245 45 255 45 292V350',TJ=PRE+'C155 165 232 170 230 230C228 286 180 294 176 262',TU=PRE+'C150 205 250 235 248 172C246 122 204 112 184 134';
const PUN=[[150,-22],[150,10],[150,54],[150,100],[150,137],[196,180],[211,232],[150,286],0,0,[106,274],[70,254],[45,328]];
// postura habitual en cada tramo: torque, punta arriba y punta a la derecha, en grados
const POS=[[0,15,0],[0,0,0],[0,0,0],[0,0,0],[0,8,0],[25,15,0],[60,30,0],[90,30,0],[90,180,0],[90,190,0],[90,15,0],[90,10,0],[170,60,60]];
const CM=[null,20,27,35,40];
const TXT={'0>1':'Avanza con suavidad por el esfínter superior','4>5':'Avanza y entra al estómago','5>6':'Avanza con torque horario y punta arriba','6>7':'Avanza con torque horario y punta arriba','7>10':'Avanza hacia el píloro','10>7':'Retira apenas, de vuelta al antro','7>6':'Retira hasta la incisura','6>5':'Retira y vuelve a neutro','7>8':'Punta arriba a fondo: retroflexión','6>9':'Punta arriba a fondo: retroflexión','5>9':'Punta arriba a fondo: retroflexión','8>9':'Gira y retira hacia el cardias','9>5':'Suelta la punta y endereza','8>7':'Suelta la punta y endereza','5>4':'Retira hasta el cardias','10>11':'Avanza y pasa el píloro','11>12':'Torque horario, punta arriba y a la derecha','12>11':'Retira y vuelve a neutro','11>10':'Retira por el píloro'};
let camino,largo,corte=[],J,U,ult=null,meta=null,mez0=null,t0=0,firma='';
const muestra=(p,L)=>Array.from({length:N+1},(_,i)=>{const q=p.getPointAtLength(L*i/N);return[q.x,q.y]});
const linea=(k)=>k==8?J:k==9?U:muestra(camino,corte[k]);
const monta=svg=>{S=svg;ult=meta=mez0=null;firma='';S.setAttribute('viewBox','0 0 400 400');S.innerHTML=`
<defs><linearGradient id="eT" x1="0" x2="1"><stop offset="0" stop-color="#2a3642"/><stop offset="1" stop-color="#18212a"/></linearGradient>
<linearGradient id="eO" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2a08c"/><stop offset="1" stop-color="#a65a4c"/></linearGradient>
<linearGradient id="eM" x1="0" x2="1"><stop offset="0" stop-color="#53616e"/><stop offset=".5" stop-color="#28333d"/><stop offset="1" stop-color="#141b21"/></linearGradient>
<radialGradient id="eL"><stop offset="0" stop-color="var(--cono)" stop-opacity=".95"/><stop offset="1" stop-color="var(--cono)" stop-opacity="0"/></radialGradient></defs>
<path d="M243 118C240 128 236 134 214 142C178 152 160 168 154 204L146 400H394L388 204C384 168 362 152 322 142C304 136 300 128 299 112C318 96 324 72 316 46C306 14 262 4 238 26C226 38 226 48 222 56C218 62 214 66 218 70L222 74C219 78 221 82 224 84C222 92 226 100 236 100C242 101 244 108 243 118Z" fill="url(#eT)" stroke="#40505e" stroke-width="2"/>
<g transform="translate(157 112) scale(.72)">
<path d="M80 -67C118 -76 150 -76 150 -34V142" fill="none" stroke="#7c463d" stroke-width="30" stroke-linecap="round"/><path d="M84 -67C118 -75 150 -75 150 -34V142" fill="none" stroke="#c98875" stroke-width="22" stroke-linecap="round"/>
<path d="M137 128C146 122 166 130 172 112C190 66 268 82 270 160C273 244 240 306 170 308C134 309 110 298 92 284L102 256C130 268 152 262 158 238C166 208 146 170 137 140Z" fill="url(#eO)" stroke="#7c463d" stroke-width="4"/>
<path d="M190 104C214 150 236 196 204 262M218 100C246 150 256 210 222 276" fill="none" stroke="#7c463d" stroke-width="3" opacity=".45"/>
<path d="M102 272C70 238 45 254 45 292V372" fill="none" stroke="#7c463d" stroke-width="38"/><path d="M103 272C70 238 45 254 45 292V374" fill="none" stroke="#b98262" stroke-width="30"/><path d="M31 306h28M31 322h28M31 338h28M31 354h28" stroke="#7c463d" stroke-width="3" opacity=".5"/>
<circle id="eC" r="46" fill="url(#eL)"/><path id="eB" class="tb" stroke="#0b0f13" stroke-width="15"/><path id="eA" class="tb" stroke="#3b4752" stroke-width="10"/><path id="eF" class="tb" stroke="#8fa0ae" stroke-width="10"/><path id="eR" class="tb" stroke="#e8eef2" stroke-width="10" stroke-dasharray="2.5 25.5" style="stroke-linecap:butt"/><circle id="eP" r="7" fill="#fff" stroke="#0b0f13" stroke-width="3"/></g>
<g id="eX"><path id="xB" class="tb" stroke="#0b0f13" stroke-width="11"/><path id="xA" class="tb" stroke="#3b4752" stroke-width="7.4"/><path id="xR" class="tb" stroke="#e8eef2" stroke-width="7.4" stroke-dasharray="1.8 18.36" style="stroke-linecap:butt"/></g>
<path id="eV" d="M-13 -6H3V-13L17 0L3 13V6H-13Z" fill="var(--mov)" stroke="#0b0f13" stroke-width="2.5"/>
<g id="eH"><rect x="-19" y="-52" width="38" height="112" rx="17" fill="url(#eM)" stroke="#0b0f13" stroke-width="3"/><rect x="-7" y="-66" width="14" height="18" rx="4" fill="#3b4752" stroke="#0b0f13" stroke-width="2.5"/><circle cx="-9" cy="-37" r="5" fill="#e4574f"/><circle cx="7" cy="-37" r="5" fill="#4a9bea"/>
<g id="eW" transform="translate(12 8)"><g id="w1"><path d="M0 -25L7 -17L18 -18L17 -7L25 0L17 7L18 18L7 17L0 25L-7 17L-18 18L-17 7L-25 0L-17 -7L-18 -18L-7 -17Z" fill="#6d7d8b" stroke="#0b0f13" stroke-width="2.5"/><path d="M0 -21V-13" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><g id="w2"><path d="M0 -14L10 -10L14 0L10 10L0 14L-10 10L-14 0L-10 -10Z" fill="#aab8c4" stroke="#0b0f13" stroke-width="2.5"/><path d="M0 -11V-5" stroke="#0b0f13" stroke-width="3.5" stroke-linecap="round"/></g></g></g>
<g id="eG" fill="none" stroke="var(--tq)" stroke-width="6" stroke-linecap="round"><path id="gA"/><path id="gP" fill="var(--tq)" stroke="none" d="M-11 -9L11 0L-11 9Z"/></g>`;
 camino=document.createElementNS('http://www.w3.org/2000/svg','path');camino.setAttribute('d',CAM);largo=camino.getTotalLength();
 PUN.forEach((p,k)=>{if(!p)return;let b=1e9;for(let s=0;s<=largo;s+=1.5){const q=camino.getPointAtLength(s),d=(q.x-p[0])**2+(q.y-p[1])**2;if(d<b){b=d;corte[k]=s}}});
 const o=document.createElementNS('http://www.w3.org/2000/svg','path');o.setAttribute('d',TJ);J=muestra(o,o.getTotalLength());o.setAttribute('d',TU);U=muestra(o,o.getTotalLength())};
const lon=P=>{let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s};
const ruta=P=>'M'+P.map(p=>f(p[0])+' '+f(p[1])).join('L');
// a → b con avance q; tor = torque que agrega la persona
const pinta=(a,b,q,l,tor)=>{const e=a==b?0:ease(q),z=[a,b,e.toFixed(4),l,tor].join();if(z==firma&&!mez0)return;firma=z;
 let P;if(a==b)P=linea(a);else if(corte[a]!=null&&corte[b]!=null)P=muestra(camino,mez(corte[a],corte[b],e));else{const A=linea(a),B=linea(b);P=A.map((p,i)=>[mez(p[0],B[i][0],e),mez(p[1],B[i][1],e)])}
 // un salto del video se acompaña con un pase corto, no con un golpe
 const ah=performance.now();if(meta&&Math.max(...P.map((p,i)=>Math.hypot(p[0]-meta[i][0],p[1]-meta[i][1])))>22){mez0=ult;t0=ah}meta=P;
 if(mez0){const r=Math.min(1,(ah-t0)/450);P=P.map((p,i)=>[mez(mez0[i][0],p[0],ease(r)),mez(mez0[i][1],p[1],ease(r))]);if(r>=1)mez0=null}ult=P;
 const L=lon(P),d=ruta(P),T=P[N],W=P[N-4],an=Math.atan2(T[1]-W[1],T[0]-W[0]),v=POS[a].map((x,i)=>mez(x,POS[b][i],e)),tq=v[0]+tor;
 $('#eB').setAttribute('d',d);$('#eA').setAttribute('d',d);$('#eR').setAttribute('d',d);$('#eR').setAttribute('stroke-dashoffset',f(-(L%28)));
 let n=N,c=0;while(n>1&&c<38){c+=Math.hypot(P[n][0]-P[n-1][0],P[n][1]-P[n-1][1]);n--}$('#eF').setAttribute('d',ruta(P.slice(n)));
 S.style.setProperty('--cono',l?'#4fe3cf':'#fff1c9');$('#eC').setAttribute('cx',f(T[0]+Math.cos(an)*26));$('#eC').setAttribute('cy',f(T[1]+Math.sin(an)*26));$('#eP').setAttribute('cx',f(T[0]));$('#eP').setAttribute('cy',f(T[1]));$('#eP').setAttribute('fill',l?'#4fe3cf':'#fff1c9');
 // parte de afuera: cuanto más entra, más se acerca el mando a la boca
 const k=Math.min(1,L/680),hx=mez(52,84,k),hy=mez(318,232,k),X=`M${f(hx)} ${f(hy-62)}C${f(hx-4)} ${f(mez(120,96,k))} ${f(mez(110,130,k))} ${f(mez(44,54,k))} 218 63.8`;for(const i of['xB','xA','xR'])$('#'+i).setAttribute('d',X);
 $('#xR').setAttribute('stroke-dashoffset',f(-(L*.72)%20.16));$('#eH').setAttribute('transform',`translate(${f(hx)} ${f(hy)}) rotate(${f(Math.max(-24,Math.min(24,tq*.13)))})`);
 $('#w1').setAttribute('transform',`rotate(${f(-v[1])})`);$('#w2').setAttribute('transform',`rotate(${f(v[2]*1.5)})`);
 // flecha de avance o retiro, según se alargue o se acorte la parte de adentro
 const LA=a==b?0:lon(linea(b))-lon(linea(a)),mv=a==b?0:Math.abs(LA)<6?0:Math.sign(LA),V=$('#eV');V.setAttribute('opacity',mv?1:0);V.setAttribute('transform',`translate(${mv>0?168:160} 32) rotate(${mv>0?8:188})`);S.style.setProperty('--mov',mv>0?'#43d6c0':'#ffb454');
 // torque: arco alrededor del tubo, junto al mando
 const G=$('#eG'),qv=Math.max(-300,Math.min(300,tq));if(Math.abs(qv)<8)G.setAttribute('opacity',0);else{G.setAttribute('opacity',1);const r=40,s=-90*Math.PI/180,g=s+qv*Math.PI/180*.95,cx=hx,cy=hy+8,x=t=>cx+Math.cos(t)*r*1.12,y=t=>cy+Math.sin(t)*r*1.12;$('#gA').setAttribute('d',`M${f(x(s))} ${f(y(s))}A${f(r*1.12)} ${f(r*1.12)} 0 ${Math.abs(g-s)>Math.PI?1:0} ${qv>0?1:0} ${f(x(g))} ${f(y(g))}`);$('#gP').setAttribute('transform',`translate(${f(x(g))} ${f(y(g))}) rotate(${f(g*180/Math.PI+(qv>0?90:-90))})`)}
 if(mez0)firma=''};
const dice=(a,b)=>a==b?'Explora sin cambiar de tramo':TXT[a+'>'+b]||(b<a?'Retira despacio, mirando las paredes':'Avanza con la luz centrada');
const cm=(a,b,q)=>{const k=q>.5?b:a;return CM[k]?`≈ ${CM[k]} cm de los dientes`:''};
return{monta,pinta,dice,cm,POS}})();
