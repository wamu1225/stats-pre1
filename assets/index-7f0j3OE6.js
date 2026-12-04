import{a as e}from"./rolldown-runtime-COnpUsM8.js";import{i as t,n,r,t as i}from"./motion-Ml2aNURp.js";import{i as a}from"./react-DL9wba-t.js";import{t as o}from"./katex-kEq3Onh-.js";import{a as s,c,d as l,f as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./recharts-BprmY7hJ.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var y=a(),b=e(t());function ee(e){let t=e;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function te(e,t){let n=ee(t),r=[];for(;r.length<e;){let e=Math.max(n(),1e-9),t=n(),i=Math.sqrt(-2*Math.log(e));r.push(i*Math.cos(2*Math.PI*t),i*Math.sin(2*Math.PI*t))}return r.slice(0,e)}var x=e=>e.reduce((e,t)=>e+t,0)/e.length,S=(e,t)=>{let n=x(e),r=x(t);return e.reduce((e,i,a)=>e+(i-n)*(t[a]-r),0)/e.length},ne=(e,t)=>S(e,t)/Math.sqrt(S(e,e)*S(t,t)),re=e=>e.toFixed(2),C=e=>e.toFixed(1),w=`#4338ca`,ie=`#d97706`,ae=`#64748b`,oe=`#1e293b`;function se(){let e=te(36,11),t=te(36,29),n=e,r=e.map((e,n)=>.7*e+.72*t[n]),i=x(n),a=x(r),o=-2.8,s=-2.8,c=e=>14+(e-o)/(2.8-o)*312,l=e=>214-(e-s)/(2.8-s)*188,u=c(i),d=l(a),f=n.map((e,t)=>(e-i)*(r[t]-a)),p=f.filter(e=>e>0).length,m=f.reduce((e,t,r)=>t>f[e]*.55&&Math.abs(n[r]-i)>.9&&t>0&&t<2.6?r:e,f.indexOf(Math.max(...f))),h=0;f.forEach((e,t)=>{e<f[h]&&(h=t)});let g=(e,t)=>{let i=Math.min(u,c(n[e])),a=Math.max(u,c(n[e])),o=Math.min(d,l(r[e])),s=Math.max(d,l(r[e]));return`<rect x="${C(i)}" y="${C(o)}" width="${C(a-i)}" height="${C(s-o)}" fill="${t}" fill-opacity="0.28" stroke="${t}" stroke-width="1.5" />`},_=n.map((e,t)=>{let n=t===m||t===h,i=f[t]>0?w:ie;return`<circle cx="${C(c(e))}" cy="${C(l(r[t]))}" r="${n?4.2:3}" fill="${i}" fill-opacity="${n?1:.78}" />`}).join(``);return`<figure class="venn-figure">${`<svg viewBox="0 0 340 236" role="img" aria-label="共分散の4象限：平均を原点にすると、右上と左下の点は積が正、左上と右下の点は積が負になる" class="venn-svg">
    <rect x="${C(u)}" y="26" width="${C(326-u)}" height="${C(d-26)}" fill="${w}" fill-opacity="0.07" />
    <rect x="14" y="${C(d)}" width="${C(u-14)}" height="${C(214-d)}" fill="${w}" fill-opacity="0.07" />
    <rect x="14" y="26" width="${C(u-14)}" height="${C(d-26)}" fill="${ie}" fill-opacity="0.09" />
    <rect x="${C(u)}" y="${C(d)}" width="${C(326-u)}" height="${C(214-d)}" fill="${ie}" fill-opacity="0.09" />
    <line x1="14" y1="${C(d)}" x2="326" y2="${C(d)}" stroke="${ae}" stroke-width="1.2" stroke-dasharray="4 3" />
    <line x1="${C(u)}" y1="26" x2="${C(u)}" y2="214" stroke="${ae}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${g(m,w)}${g(h,ie)}
    ${_}
    <text x="322" y="40" text-anchor="end" font-size="12" font-weight="700" fill="${w}">積 ＞ 0</text>
    <text x="18" y="208" font-size="12" font-weight="700" fill="${w}">積 ＞ 0</text>
    <text x="18" y="40" font-size="12" font-weight="700" fill="#b45309">積 ＜ 0</text>
    <text x="322" y="208" text-anchor="end" font-size="12" font-weight="700" fill="#b45309">積 ＜ 0</text>
    <text x="${C(u+4)}" y="18" font-size="12" fill="${oe}">x̄</text>
    <text x="312" y="${C(d-5)}" font-size="12" fill="${oe}">ȳ</text>
    <text x="${340/2}" y="230" text-anchor="middle" font-size="12" fill="${ae}">横軸 x（平均 x̄ より右ほど x−x̄ が正）／縦軸 y</text>
  </svg>`}<figcaption class="venn-caption">${`青は面積が正の点（右上と左下）、橙は負の点（左上と右下）です。この例では36点中${p}点が右上か左下にあり、Cov = ${re(S(n,r))}（相関係数 r = ${re(ne(n,r))}）と正になります。点が左上から右下へ並べば負の点が増え、Cov は負になります。`}</figcaption></figure>`}function ce(){let e=te(30,5),t=te(30,17),n=te(30,41),r=e.map((e,n)=>.9*e+.45*t[n]),i=e.map((e,t)=>.85*e+.5*n[t]),a=(e,t)=>{let n=S(e,t)/S(e,e);return{k:n,c:x(t)-n*x(e)}},o=a(e,r),s=a(e,i),c=r.map((t,n)=>t-(o.k*e[n]+o.c)),l=i.map((t,n)=>t-(s.k*e[n]+s.c)),u=ne(r,i),d=ne(r,e),f=ne(i,e),p=ne(c,l),m=(e,t,n,r,i,a,o)=>{let s=e+6,c=e+156-6,l=t+34,u=t+34+106-14,d=-2.6,f=2.6,p=e=>s+(e-d)/(f-d)*(c-s),m=e=>u-(e-d)/(f-d)*(u-l),h=`<rect x="${e}" y="${t}" width="156" height="140" rx="3" fill="none" stroke="#cbd5e1" stroke-width="1" />`;if(h+=`<text x="${e+6}" y="${t+15}" font-size="12" font-weight="700" fill="${oe}">${n}</text>`,h+=`<text x="${e+6}" y="${t+29}" font-size="12" fill="${ae}">${r}</text>`,o.zero&&(h+=`<line x1="${s}" y1="${C(m(0))}" x2="${c}" y2="${C(m(0))}" stroke="${ae}" stroke-width="1" stroke-dasharray="3 3" />`,h+=`<line x1="${C(p(0))}" y1="${l}" x2="${C(p(0))}" y2="${u}" stroke="${ae}" stroke-width="1" stroke-dasharray="3 3" />`),o.line){let e=o.line.k*d+o.line.c,t=o.line.k*f+o.line.c;o.resid&&i.forEach((e,t)=>{let n=o.line.k*e+o.line.c;h+=`<line x1="${C(p(e))}" y1="${C(m(a[t]))}" x2="${C(p(e))}" y2="${C(m(n))}" stroke="${ie}" stroke-width="1.2" />`}),h+=`<line x1="${C(p(d))}" y1="${C(Math.max(l,Math.min(u,m(e))))}" x2="${C(p(f))}" y2="${C(Math.max(l,Math.min(u,m(t))))}" stroke="${oe}" stroke-width="1.6" />`}return i.forEach((e,t)=>{h+=`<circle cx="${C(p(e))}" cy="${C(m(a[t]))}" r="2.8" fill="${o.color}" fill-opacity="0.85" />`}),h};return`<figure class="venn-figure">${`<svg viewBox="0 0 340 292" role="img" aria-label="偏相関の手順：X と Y の見かけの相関、Z で X と Y をそれぞれ回帰して残差を作り、残差どうしの相関を見る" class="venn-svg">
    ${m(0,0,`① X と Y そのまま`,`r = ${re(u)}（見かけ）`,r,i,{color:w})}
    ${m(172,0,`② Z で X を説明`,`橙の線＝残差 e_X`,e,r,{color:w,line:o,resid:!0})}
    ${m(0,152,`③ Z で Y を説明`,`橙の線＝残差 e_Y`,e,i,{color:w,line:s,resid:!0})}
    ${m(172,152,`④ 残差 e_X と e_Y`,`r = ${re(p)}（偏相関）`,c,l,{color:ie,zero:!0})}
  </svg>`}<figcaption class="venn-caption">${`X（アイスの売上）と Y（溺死者数）は、どちらも Z（気温）に引っぱられて動きます。① そのままでは r = ${re(u)} と、強い正の相関に見えます。② ③ Z で X と Y をそれぞれ直線で説明し（Z との相関は r(X,Z) = ${re(d)}、r(Y,Z) = ${re(f)}）、直線で説明しきれなかった差（橙の線）を残差 e_X、e_Y とします。④ 気温の影響を引いた残差どうしを散布図にすると、相関は r = ${re(p)} までほぼ消えます。この ④ の相関が偏相関係数 r(XY·Z) です。`}</figcaption></figure>`}var T=`#4338ca`,le=`#d97706`,ue=`#64748b`,de=`#1e293b`,E=e=>e.toFixed(1),fe=e=>e.toFixed(2);function pe(){let e=e=>1*Math.exp(-1*e),t=e=>1-Math.exp(-1*e),n=e=>44+e/4*282,r=e=>150-e*126,i=e=>340-e*126,a=(e,t,r,i)=>{let a=[];for(let o=0;o<=60;o++){let s=r+(i-r)*o/60;a.push(`${E(n(s))},${E(t(e(s)))}`)}return a},o=a(e,r,0,4).join(` `),s=`${E(n(0))},${E(r(0))} ${a(e,r,0,1).join(` `)} ${E(n(1))},${E(r(0))}`,c=a(t,i,0,4).join(` `),l=e(1),u=.09999999999999998,d=1.9,f=e=>t(1)+l*(e-1),p=[0,1,2,3,4],m=(e,t,r)=>`
    <line x1="44" y1="${t}" x2="326" y2="${t}" stroke="${ue}" stroke-width="1.2" />
    <line x1="44" y1="${e}" x2="44" y2="${t}" stroke="${ue}" stroke-width="1.2" />
    ${p.map(e=>`<text x="${E(n(e))}" y="${t+15}" text-anchor="middle" font-size="12" fill="${ue}">${e}</text>`).join(``)}
    <text x="38" y="${E(r(0)+4)}" text-anchor="end" font-size="12" fill="${ue}">0</text>
    <text x="38" y="${E(r(1)+4)}" text-anchor="end" font-size="12" fill="${ue}">1</text>`;return`<figure class="venn-figure">${`<svg viewBox="0 0 340 386" role="img" aria-label="指数分布の確率密度関数と累積分布関数：PDF の 0 から x までの面積が、CDF の x での高さになる" class="venn-svg">
    <text x="44" y="14" font-size="12" font-weight="700" fill="${de}">上：確率密度関数 f(x)</text>
    ${m(24,150,r)}
    <polygon points="${s}" fill="${T}" fill-opacity="0.22" />
    <polyline points="${o}" fill="none" stroke="${T}" stroke-width="2.2" />
    <text x="${E(n(1)-6)}" y="${E(r(.18))}" text-anchor="end" font-size="12" font-weight="700" fill="${T}">面積 ${fe(t(1))}</text>
    <line x1="${E(n(1))}" y1="${E(r(e(1)))}" x2="${E(n(1))}" y2="150" stroke="${T}" stroke-width="1.4" />
    <text x="${E(n(1)+6)}" y="${E(r(e(1))-6)}" font-size="12" fill="${de}">高さ f(1) = ${fe(e(1))}</text>

    <text x="44" y="202" font-size="12" font-weight="700" fill="${de}">下：累積分布関数 F(x)</text>
    ${m(214,340,i)}
    <polyline points="${c}" fill="none" stroke="${le}" stroke-width="2.2" />
    <line x1="${E(n(u))}" y1="${E(i(f(u)))}" x2="${E(n(d))}" y2="${E(i(f(d)))}" stroke="${de}" stroke-width="1.4" stroke-dasharray="4 3" />
    <line x1="${E(n(1))}" y1="340" x2="${E(n(1))}" y2="${E(i(t(1)))}" stroke="${le}" stroke-width="1.2" stroke-dasharray="3 3" />
    <line x1="44" y1="${E(i(t(1)))}" x2="${E(n(1))}" y2="${E(i(t(1)))}" stroke="${le}" stroke-width="1.2" stroke-dasharray="3 3" />
    <circle cx="${E(n(1))}" cy="${E(i(t(1)))}" r="4.5" fill="${le}" />
    <text x="${E(n(1)+8)}" y="${E(i(t(1))+20)}" font-size="12" font-weight="700" fill="#b45309">F(1) = ${fe(t(1))}</text>
    <text x="${E(n(1.6))}" y="${E(i(.17))}" font-size="12" fill="${de}">破線の傾き = f(1) = ${fe(l)}</text>
    <text x="${E(370/2)}" y="382" text-anchor="middle" font-size="12" fill="${ue}">横軸 x（指数分布）</text>
  </svg>`}<figcaption class="venn-caption">${`節2の図と同じ指数分布で、同じ x = 1 を2つの図で見ています。上の図で 0 から 1 までの<strong>面積</strong>（青）は ${fe(t(1))} で、これが下の図の F(1) = ${fe(t(1))}、つまり<strong>曲線の高さ</strong>になります。逆に、下の図の曲線の<strong>傾き</strong>（破線）は ${fe(l)} で、これが上の図の f(1) = ${fe(e(1))} という高さです。「PDF を積分すると CDF、CDF を微分すると PDF」は、面積と傾きの往復を言っています。`}</figcaption></figure>`}var D=`#4338ca`,O=`#d97706`,k=`#0f766e`,A=`#be123c`,j=`#64748b`,M=`#1e293b`,N=e=>e.toFixed(1),P=e=>e.toFixed(2),F=(e,t=1)=>(e*100).toFixed(t)+`%`,I=e=>String(Math.round(e*10)/10);function L(e){let t=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.61503916999186,12.507343278686905,-.13857109526572012,9984369578019572e-21,1.5056327351493116e-7];if(e<.5)return Math.log(Math.PI/Math.sin(Math.PI*e))-L(1-e);--e;let n=t[0];for(let r=1;r<9;r++)n+=t[r]/(e+r);let r=e+7.5;return .5*Math.log(2*Math.PI)+(e+.5)*Math.log(r)-r+Math.log(n)}var me=(e,t)=>Math.exp(L(e+1)-L(t+1)-L(e-t+1)),he=(e,t,n)=>me(e,n)*t**n*(1-t)**(e-n),ge=(e,t)=>Math.exp(-e+t*Math.log(e)-L(t+1)),R=(e,t=0,n=1)=>Math.exp(-.5*((e-t)/n)**2)/(n*Math.sqrt(2*Math.PI));function _e(e){let t=Math.sign(e);e=Math.abs(e);let n=1/(1+.3275911*e);return t*(1-((((1.061405429*n-1.453152027)*n+1.421413741)*n-.284496736)*n+.254829592)*n*Math.exp(-e*e))}var z=e=>.5*(1+_e(e/Math.SQRT2)),ve=e=>t=>t<=0?e===1?1:0:Math.exp((e-1)*Math.log(t)-t-L(e)),ye=(e,t)=>n=>n<=0||n>=1?0:Math.exp((e-1)*Math.log(n)+(t-1)*Math.log(1-n)-(L(e)+L(t)-L(e+t))),be=e=>t=>t<=0?0:Math.exp(-.5*(Math.log(t)/e)**2)/(t*e*Math.sqrt(2*Math.PI)),xe=e=>1/(Math.PI*(1+e*e)),B=(e,t)=>e.x+(t-e.xMin)/(e.xMax-e.xMin)*e.w,V=(e,t)=>e.y+e.h-Math.min(t,e.yMax)/e.yMax*e.h;function H(e,t,n){let r=e.y+e.h;return`<line x1="${e.x}" y1="${r}" x2="${e.x+e.w}" y2="${r}" stroke="${j}" stroke-width="1" />
    ${t.map(t=>`<text x="${N(B(e,t))}" y="${r+14}" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    ${n?`<text x="${e.x}" y="${e.y-4}" font-size="12.4" fill="${j}">${n}</text>`:``}`}function U(e,t,n,r=e.xMin,i=e.xMax,a=2,o=``){let s=[];for(let n=0;n<=120;n++){let a=r+(i-r)*n/120,o=t(a);isFinite(o)&&s.push(`${N(B(e,a))},${N(V(e,o))}`)}return`<polyline points="${s.join(` `)}" fill="none" stroke="${n}" stroke-width="${a}"${o?` stroke-dasharray="${o}"`:``} />`}function W(e,t,n,r,i,a=.22){let o=[`${N(B(e,n))},${N(V(e,0))}`];for(let i=0;i<=80;i++){let a=n+(r-n)*i/80;o.push(`${N(B(e,a))},${N(V(e,t(a)))}`)}return o.push(`${N(B(e,r))},${N(V(e,0))}`),`<polygon points="${o.join(` `)}" fill="${i}" fill-opacity="${a}" />`}function Se(e,t,n,r,i=.18){let a=(B(e,1)-B(e,0))*(1-i);return t.map((t,i)=>{let o=B(e,t)-a/2,s=V(e,n[i]);return`<rect x="${N(o)}" y="${N(s)}" width="${N(a)}" height="${N(e.y+e.h-s)}" fill="${r}" fill-opacity="0.75" />`}).join(``)}var G=(e,t)=>`<figure class="venn-figure">${e}<figcaption class="venn-caption">${t}</figcaption></figure>`,K=(e,t,n)=>`<svg viewBox="0 0 ${e} ${t}" role="img" aria-label="${n}" class="venn-svg">`,q=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n);function Ce(e){let t=t=>e.x0+(t-e.xMin)/(e.xMax-e.xMin)*e.w,n=t=>e.y0+e.h-(Math.max(e.yMin,Math.min(e.yMax,t))-e.yMin)/(e.yMax-e.yMin)*e.h;return{X:t,Y:n,line:(r,i,a=2,o=e.xMin,s=e.xMax,c=``)=>{let l=[];for(let e=0;e<=120;e++){let i=o+(s-o)*e/120,a=r(i);isFinite(a)&&l.push(`${N(t(i))},${N(n(a))}`)}return`<polyline points="${l.join(` `)}" fill="none" stroke="${i}" stroke-width="${a}"${c?` stroke-dasharray="${c}"`:``} />`},xAxis:(n,r,i=A)=>`<line x1="${e.x0}" y1="${e.y0+e.h}" x2="${e.x0+e.w}" y2="${e.y0+e.h}" stroke="${j}" />
    ${n.map(n=>`<text x="${N(t(n))}" y="${e.y0+e.h+15}" text-anchor="middle" font-size="12" fill="${n===r?i:j}">${n}</text>`).join(``)}`,yTicks:(t,r=!0)=>t.map(t=>`<text x="${e.x0-6}" y="${N(n(t)+4)}" text-anchor="end" font-size="12" fill="${j}">${t<0?`−`+-t:t}</text>${r?`<line x1="${e.x0}" y1="${N(n(t))}" x2="${e.x0+e.w}" y2="${N(n(t))}" stroke="${j}" stroke-opacity="0.18" />`:``}`).join(``)}}var J=(e,t,n,r,i={})=>`<text x="${N(e)}" y="${N(t)}" text-anchor="${i.anchor||`start`}" font-size="${i.size||12.4}"${i.bold?` font-weight="700"`:``} fill="${r}" stroke="#fff" stroke-width="3" paint-order="stroke">${n}</text>`;function we(e,t,n){let r=e=>[...e].reduce((e,t)=>e+(/[\u3000-ヿ㐀-鿿！-｠]/.test(t)?12.4:12.4*.56),0);for(let t of n)if(r(t.s)>e-4)throw Error(`図の下の説明行が幅 ${e} に収まらない：「${t.s}」＝2行に分けるか短くする`);return n.map((r,i)=>`<text x="${e/2}" y="${t-6-(n.length-1-i)*16}" text-anchor="middle" font-size="12.4" fill="${r.color||j}">${r.s}</text>`).join(``)}function Te(){let e={x:40,y:30,w:286,h:120,xMin:.5,xMax:6.5,yMax:.25};return G(`${K(340,190,`サイコロの確率質量関数：6本の棒の高さがそれぞれ確率1/6`)}
    ${H(e,[1,2,3,4,5,6])}
    ${Se(e,[1,2,3,4,5,6],[,,,,,,].fill(1/6),D,.35)}
    <line x1="${e.x}" y1="${N(V(e,1/6))}" x2="${e.x+e.w}" y2="${N(V(e,1/6))}" stroke="${M}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${e.x-6}" y="${N(V(e,1/6)+4)}" text-anchor="end" font-size="12.4" fill="${j}">1/6</text>
    <text x="${e.x+e.w/2}" y="${N(V(e,1/6)-8)}" text-anchor="middle" font-size="13.2" fill="${M}">P(X = x) ＝ 棒の高さ ＝ 1/6</text>
    <text x="${e.x+e.w/2}" y="184" text-anchor="middle" font-size="13.2" fill="${D}">横軸 ＝ 出た目 x　6本の高さの合計 ＝ 1</text>
  </svg>`,`サイコロの目の確率質量関数です。とりうる値（1〜6）ごとに棒が1本立ち、その<strong>高さ</strong>がそのまま確率 P(X = x) です。6本の高さを足すと 6 × 1/6 = 1 になります。`)}function Ee(){let e={x:14,y:34,w:312,h:130,xMin:152,xMax:188,yMax:.075},t=e=>R(e,170,6),n=z(2/6)-z(0/6);return G(`${K(340,210,`身長の確率密度関数：170から172cmに入る確率は曲線の下の塗った面積`)}
    ${H(e,[155,160,165,170,175,180,185])}
    ${W(e,t,170,172,O,.55)}
    ${U(e,t,O)}
    <line x1="${N(B(e,170))}" y1="${N(V(e,0))}" x2="${N(B(e,170))}" y2="${N(V(e,t(170))-10)}" stroke="${M}" stroke-width="1" />
    <line x1="${N(B(e,172))}" y1="${N(V(e,0))}" x2="${N(B(e,172))}" y2="${N(V(e,t(170))-10)}" stroke="${M}" stroke-width="1" />
    <text x="${N(B(e,171))}" y="${e.y-14}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">170〜172cm の面積 ＝ ${P(n)}</text>
    <text x="${N(B(e,179))}" y="${N(V(e,t(179))-18)}" font-size="13.2" fill="${M}">曲線 f(x)</text>
    <text x="${e.x+e.w/2}" y="204" text-anchor="middle" font-size="13.2" fill="${j}">横軸 ＝ 身長 x（cm）　曲線の下の面積の合計 ＝ 1</text>
  </svg>`,`身長の分布を、平均 170cm・標準偏差 6cm の正規分布（左右対称の釣鐘形の分布。<a href="/stats-pre1/1.10-normal-dist/">正規分布の性質</a>で詳しく学びます）と仮定して描いた確率密度関数です。「170〜172cm に入る確率」は、その区間で曲線の下を塗った<strong>面積</strong>で、約 ${P(n)} です。`)}function De(){let e={x:40,y:30,w:286,h:110,xMin:-.25,xMax:1.25,yMax:2.4};return G(`${K(340,180,`0から0.5の一様分布では密度の高さが2になるが、面積は1`)}
    ${H(e,[0,.5,1])}
    <rect x="${N(B(e,0))}" y="${N(V(e,2))}" width="${N(B(e,.5)-B(e,0))}" height="${N(V(e,0)-V(e,2))}" fill="${O}" fill-opacity="0.35" stroke="${O}" stroke-width="2" />
    <line x1="${e.x}" y1="${N(V(e,1))}" x2="${e.x+e.w}" y2="${N(V(e,1))}" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${e.x-6}" y="${N(V(e,1)+4)}" text-anchor="end" font-size="12.4" fill="${j}">1</text>
    <text x="${e.x-6}" y="${N(V(e,2)+4)}" text-anchor="end" font-size="12.4" fill="${j}">2</text>
    <text x="${N(B(e,.25))}" y="${N(V(e,.45))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">面積 1</text>
    <text x="${N(B(e,.58))}" y="${N(V(e,1.45))}" font-size="13.2" fill="#b45309">幅 0.5 × 高さ 2 ＝ 1</text>
    <text x="${N(B(e,.55))}" y="${N(V(e,2)+4)}" font-size="13.2" fill="${M}">高さ 2（1を超える）</text>
    <text x="${e.x+e.w/2}" y="174" text-anchor="middle" font-size="13.2" fill="${j}">0〜0.5 の一様分布</text>
  </svg>`,`0〜0.5 のどこかに一様に出る値の確率密度関数です。幅が 0.5 しかないので、面積を1にするには高さが2必要です。高さ（密度）は1を超えていますが、確率はどの区間でも面積で測るので1を超えることはありません。`)}function Oe(){let e={x:34,y:20,w:290,h:150,xMin:0,xMax:3,yMax:1.05},t=e=>1-Math.exp(-e),n=e=>Math.exp(-e),r=Math.log(2);return G(`${K(340,210,`累積分布関数と生存関数は足すと常に1になり、中央値で交わる`)}
    ${H(e,[0,1,2,3])}
    <text x="${e.x-6}" y="${N(V(e,1)+4)}" text-anchor="end" font-size="12.4" fill="${j}">1</text>
    <text x="${e.x-6}" y="${N(V(e,.5)+4)}" text-anchor="end" font-size="12.4" fill="${j}">0.5</text>
    ${U(e,t,O)}
    ${U(e,n,k)}
    <line x1="${N(B(e,2))}" y1="${N(V(e,0))}" x2="${N(B(e,2))}" y2="${N(V(e,1))}" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${N(B(e,2)+5)}" y="${N(V(e,t(2))+14)}" font-size="13.2" fill="#b45309">F(2) = ${P(t(2))}</text>
    <text x="${N(B(e,2)+5)}" y="${N(V(e,n(2))-6)}" font-size="13.2" fill="${k}">S(2) = ${P(n(2))}</text>
    <circle cx="${N(B(e,r))}" cy="${N(V(e,.5))}" r="3.5" fill="${M}" />
    <text x="${N(B(e,r)+6)}" y="${N(V(e,.5)-6)}" font-size="13.2" fill="${M}">x = ${P(r)} で交わる（中央値）</text>
    <text x="${N(B(e,2.55))}" y="${N(V(e,t(2.55))-6)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">F(x)</text>
    <text x="${N(B(e,.35))}" y="${N(V(e,n(.35))-6)}" font-size="13.2" font-weight="700" fill="${k}">S(x)</text>
    <text x="${e.x+e.w/2}" y="206" text-anchor="middle" font-size="12.4" fill="${j}">横軸 x（指数分布。例：故障までの年数）</text>
  </svg>`,`指数分布 F(x) = 1 − e<sup>−x</sup> で、<strong>F(x)</strong>（x 以下で終わる確率）と<strong>S(x)</strong>（x を超えて続く確率）を重ねました。どの x でも2本の高さを足すと1です（x = 2 なら ${P(t(2))} + ${P(n(2))} = 1）。F は0から1へ上がり、S は1から0へ下がり、両者は確率がちょうど半々になる中央値 x = ${P(r)} で交わります。`)}function ke(){let e={x:30,y:24,w:294,h:146,xMin:-3,xMax:4,yMax:1.05},t=e=>R(e);return G(`${K(340,210,`平均0・分散1が同じでも、歪度が違う2つの分布`)}
    ${H(e,[-3,-2,-1,0,1,2,3,4])}
    <line x1="${N(B(e,0))}" y1="${e.y}" x2="${N(B(e,0))}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    ${W(e,t,-3,4,D,.12)}
    ${U(e,t,D)}
    ${U(e,e=>e<-1?0:Math.exp(-(e+1)),O,-1,4)}
    <line x1="${N(B(e,-1))}" y1="${N(V(e,0))}" x2="${N(B(e,-1))}" y2="${N(V(e,1))}" stroke="${O}" stroke-width="2" />
    <text x="${N(B(e,-1.12))}" y="${N(V(e,.62))}" text-anchor="end" font-size="13.2" font-weight="700" fill="${D}">正規分布</text>
    <text x="${N(B(e,-1.12))}" y="${N(V(e,.62)+15)}" text-anchor="end" font-size="13.2" fill="${D}">歪度 0・尖度 3</text>
    <text x="${N(B(e,1.3))}" y="${N(V(e,.42))}" font-size="13.2" font-weight="700" fill="#b45309">右に裾が長い分布</text>
    <text x="${N(B(e,1.3))}" y="${N(V(e,.42)+15)}" font-size="13.2" fill="#b45309">歪度 2・尖度 9</text>
    <text x="${N(B(e,0)+4)}" y="${e.y+10}" font-size="12.4" fill="${j}">平均 0</text>
    <text x="${e.x+e.w/2}" y="206" text-anchor="middle" font-size="12.4" fill="${j}">どちらも 平均 0・分散 1（1次と2次のモーメントが同じ）</text>
  </svg>`,`青は平均0・分散1の正規分布、橙は指数分布（本文の節2で使った待ち時間の分布）を1だけ左にずらしたもの（X − 1）です。どちらも<strong>平均 0・分散 1</strong>で、期待値と分散だけでは区別できません。違いが出るのは3次と4次の中心モーメントで、歪度は 0 と 2、尖度は 3 と 9 です。「次数を上げるほど形を細かく区別できる」とはこのことです。`)}function Ae(){let e={x:20,y:30,w:304,h:140,xMin:0,xMax:16,yMax:.45},t=e=>R(e,5,1),n=e=>R(e,8,1),r=e=>R(e,10,2);return G(`${K(340,220,`定数を足すと分布は形を変えずに平行移動し、定数倍すると横に伸びて低くなる`)}
    ${H(e,[0,2,4,6,8,10,12,14,16])}
    ${U(e,t,D)}
    ${U(e,n,k,e.xMin,e.xMax,2,`5 3`)}
    ${U(e,r,O)}
    <text x="${N(B(e,4.3))}" y="${N(V(e,t(5))+4)}" text-anchor="end" font-size="13.2" font-weight="700" fill="${D}">X</text>
    <text x="${N(B(e,4.3))}" y="${N(V(e,t(5))+18)}" text-anchor="end" font-size="12.4" fill="${D}">平均5・SD1</text>
    <text x="${N(B(e,8.7))}" y="${N(V(e,n(8))+4)}" font-size="13.2" font-weight="700" fill="${k}">X + 3</text>
    <text x="${N(B(e,8.7))}" y="${N(V(e,n(8))+18)}" font-size="12.4" fill="${k}">平均8・SD1</text>
    <text x="${N(B(e,13))}" y="${N(V(e,r(12))-4)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">2X</text>
    <text x="${N(B(e,13.6))}" y="${N(V(e,r(12))+11)}" text-anchor="middle" font-size="12.4" fill="#b45309">平均10・SD2</text>
  </svg>`,`X（平均5・標準偏差1）に<strong>3を足す</strong>と、山はそのまま右へ3ずれるだけで幅は変わりません（分散は1のまま）。<strong>2倍する</strong>と平均は10になり、幅は2倍、そのぶん山は半分の高さになります。分散は 2² = 4 倍です。Var(aX + b) = a²Var(X) の b が消えて a が2乗で効くのは、この「ずらしても幅は変わらない・伸ばすと幅が a 倍」の言い換えです。`)}function je(){let e=[{n:10,p:.2},{n:10,p:.5},{n:10,p:.8},{n:50,p:.2}],t=t=>{let n=t%2,r=Math.floor(t/2);return e[t].n===50?{x:194,y:44+r*162,w:146,h:100,xMin:-.5,xMax:25.5,yMax:.32}:{x:18+n*176,y:44+r*162,w:146,h:100,xMin:-.5,xMax:10.5,yMax:.32}},n=e.map((e,n)=>{let r=t(n),i=e.n===50?q(0,25):q(0,10),a=i.map(t=>he(e.n,e.p,t)),o=e.n*e.p,s=Math.sqrt(e.n*e.p*(1-e.p)),c=e.n===50?[0,5,10,15,20,25]:[0,2,4,6,8,10];return`<text x="${r.x}" y="${r.y-22}" font-size="13.2" font-weight="700" fill="${M}">B(${e.n}, ${e.p})</text>
      <text x="${r.x}" y="${r.y-7}" font-size="12.4" fill="${j}">期待値 ${o}・標準偏差 ${P(s)}</text>
      ${H(r,c)}
      ${Se(r,i,a,e.n===50?k:D,e.n===50?.25:.3)}
      <line x1="${N(B(r,o))}" y1="${r.y}" x2="${N(B(r,o))}" y2="${r.y+r.h}" stroke="${O}" stroke-width="1.4" stroke-dasharray="3 2" />`}).join(``),r=`${K(350,350,`二項分布の形：p が小さいと右に裾、p=0.5 で左右対称、p が大きいと左に裾、n を大きくすると釣鐘形に近づく`)}${n}
    <text x="${350/2}" y="344" text-anchor="middle" font-size="12.4" fill="${j}">棒の高さ ＝ P(X = k)。橙の点線 ＝ 期待値 np</text>
  </svg>`;return he(10,.2,0),he(10,.2,2),Math.max(...q(0,50).map(e=>he(50,.2,e))),G(r,`B(10, 0.2) は2個のところがいちばん高く、右へなだらかに裾を引きます。不良の確率が0.5なら左右対称、0.8なら逆に左へ裾を引きます。n を 50 に増やすと（緑の図）、山は期待値10のあたりで左右がほぼ対称の釣鐘形になります。`)}function Me(){let e=[17.5,19.5],t=(t,n,r,i)=>{let a=312/n,o=new Set(e.map(e=>Math.floor(e/(60/n)))),s=q(0,n-1).map(e=>`<rect x="${N(14+e*a)}" y="${t}" width="${N(a)}" height="26" fill="${o.has(e)?O:`#ffffff`}" fill-opacity="${o.has(e)?.45:1}" stroke="${j}" stroke-width="${n>20?.5:1}" />`).join(``),c=e.map(e=>`<circle cx="${N(14+e/60*312)}" cy="${t+13}" r="3.4" fill="${A}" />`).join(``);return`<text x="14" y="${t-7}" font-size="13.2" font-weight="700" fill="${M}">${r}</text>
      <text x="326" y="${t-7}" text-anchor="end" font-size="12.4" fill="${n>20?k:`#b45309`}">${i}</text>
      ${s}${c}`};return G(`${K(340,196,`1時間を5分ごとの12区間と1分ごとの60区間に区切った図。17分台と19分台の2件の事故が、12区間では同じ区間に入り、60区間では別々の区間に分かれる`)}
    ${t(40,12,`5分ごとに 12 区間`,`2件が同じ区間に入る`)}
    ${t(112,60,`1分ごとに 60 区間`,`別々の区間に分かれる`)}
    ${[0,15,30,45,60].map(e=>`<text x="${N(14+e/60*312)}" y="156" text-anchor="middle" font-size="12.4" fill="${j}">${e}分</text>`).join(``)}
    <circle cx="18" cy="182" r="3.4" fill="${A}" />
    <text x="26" y="186" font-size="12.4" fill="${M}">＝ 事故　</text>
    <rect x="84" y="175" width="12" height="12" fill="${O}" fill-opacity="0.45" stroke="${j}" stroke-width="1" />
    <text x="102" y="186" font-size="12.4" fill="${M}">＝「起きた」と数える区間</text>
  </svg>`,`1時間のうち、17分台と19分台に事故が2件起きた例です。5分ごとの12区間に区切ると、2件とも同じ区間（15〜20分）に入ってしまい、区間ごとの「起きた／起きない」で数えると1件になってしまいます。1分ごとの60区間なら別々の区間に分かれ、2件と正しく数えられます。`)}function Ne(){let e={x:18,y:40,w:312,h:150,xMin:-.5,xMax:12.5,yMax:.3},t=q(0,12),n=t.map(e=>e<=8?he(8,.5,e):0),r=t.map(e=>he(100,.04,e)),i=t.map((t,r)=>`<circle cx="${N(B(e,t))}" cy="${N(V(e,n[r]))}" r="3.4" fill="${O}" />`).join(``),a=t.map((t,n)=>`<circle cx="${N(B(e,t))}" cy="${N(V(e,r[n]))}" r="3.6" fill="none" stroke="${M}" stroke-width="1.4" />`).join(``),o=`${K(340,230,`ポアソン分布 λ=4 の棒に、二項分布 B(8,0.5) と B(100,0.04) を点で重ねた図。100区間の方が棒の頭にほぼ重なる`)}
    ${H(e,[0,2,4,6,8,10,12])}
    ${Se(e,t,t.map(e=>ge(4,e)),D,.35)}
    ${i}${a}
    <rect x="${e.x+e.w-168}" y="${e.y-34}" width="10" height="10" fill="${D}" fill-opacity="0.75" />
    <text x="${e.x+e.w-152}" y="${e.y-25}" font-size="12.4" fill="${M}">ポアソン分布 λ = 4</text>
    <circle cx="${e.x+e.w-163}" cy="${e.y-12}" r="3.4" fill="${O}" />
    <text x="${e.x+e.w-152}" y="${e.y-8}" font-size="12.4" fill="#b45309">B(8, 0.5)：8 区間</text>
    <circle cx="${e.x+e.w-163}" cy="${e.y+5}" r="3.6" fill="none" stroke="${M}" stroke-width="1.4" />
    <text x="${e.x+e.w-152}" y="${e.y+9}" font-size="12.4" fill="${M}">B(100, 0.04)：100 区間</text>
    <text x="${e.x+e.w/2}" y="226" text-anchor="middle" font-size="12.4" fill="${j}">横軸 k（1時間の件数）／高さ ＝ P(X = k)</text>
  </svg>`,s=Math.max(...t.map((e,t)=>Math.abs(r[t]-ge(4,e))));return G(o,`棒は平均4件のポアソン分布です。● は1時間を8区間に区切った二項分布 B(8, 0.5)、○ は100区間に区切った B(100, 0.04) で、どちらも平均は4件です。8区間では山が高く細く（4件の確率が ${P(n[4])}、ポアソン分布では ${P(ge(4,4))}）、区間が8つしかないので9件以上は起こりえません。100区間にすると ○ は棒の頭とほぼ重なります（差は最大でも約 ${s.toFixed(3)}）。`)}function Pe(){let e={x:26,y:26,w:312,h:160,xMin:-.5,xMax:18.5,yMax:.4},t=[{l:1,c:D},{l:4,c:O},{l:10,c:k}],n=q(0,18),r=(B(e,1)-B(e,0))*.26,i=t.map(({l:t,c:i},a)=>n.map(n=>{let o=V(e,ge(t,n));return`<rect x="${N(B(e,n)-1.5*r+a*r)}" y="${N(o)}" width="${N(r)}" height="${N(e.y+e.h-o)}" fill="${i}" fill-opacity="0.8" />`}).join(``)).join(``);return G(`${K(350,240,`ポアソン分布の形：λ が大きいほど山が右に移り、低く広がる`)}
    ${H(e,[0,2,4,6,8,10,12,14,16,18])}
    ${i}
    <text x="${N(B(e,1)+6)}" y="${N(V(e,ge(1,0))+2)}" font-size="13.2" font-weight="700" fill="${D}">λ = 1</text>
    <text x="${N(B(e,4)+8)}" y="${N(V(e,ge(4,4))-8)}" font-size="13.2" font-weight="700" fill="#b45309">λ = 4</text>
    <text x="${N(B(e,10)+6)}" y="${N(V(e,ge(10,10))-8)}" font-size="13.2" font-weight="700" fill="${k}">λ = 10</text>
    <text x="${e.x+e.w/2}" y="236" text-anchor="middle" font-size="12.4" fill="${j}">横軸 k（一定時間に起きる回数）／棒の高さ ＝ P(X = k)</text>
  </svg>`,`λ = 1 では0件と1件が同じ高さ（どちらも ${P(ge(1,0))}）で、そこから急に減ります。λ = 4、10 と大きくなるにつれて、山は右へ移り、低く横に広がって、左右対称の形に近づきます。山の位置は平均 λ のあたりです。`)}function Fe(){let e={x:14,y:40,w:316,h:150,xMin:5.5,xMax:27.5,yMax:.11},t=q(6,27),n=B(e,1)-B(e,0),r=t.map(t=>{let r=V(e,ge(16,t)),i=t<=20;return`<rect x="${N(B(e,t-.5))}" y="${N(r)}" width="${N(n)}" height="${N(e.y+e.h-r)}" fill="${i?D:j}" fill-opacity="${i?.55:.2}" stroke="#ffffff" stroke-width="0.8" />`}).join(``),i=e=>R(e,16,4),a=q(0,20).reduce((e,t)=>e+ge(16,t),0),o=z(4.5/4),s=z(4/4),c=(t,n,r)=>`<line x1="${N(B(e,t))}" y1="${e.y-4}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${n}" stroke-width="1.6"${r?` stroke-dasharray="${r}"`:``} />`;return G(`${K(340,236,`ポアソン分布 λ=16 の棒に正規分布の曲線を重ねた図。20件の棒は19.5から20.5までの幅を持つので、20件以下は20.5までの面積で近似する`)}
    ${H(e,[8,12,16,20,24])}
    ${r}
    ${U(e,i,O,e.xMin,e.xMax,2.2)}
    ${c(20,A,`4 3`)}${c(20.5,k,``)}
    <text x="${N(B(e,20)-4)}" y="${e.y-22}" text-anchor="end" font-size="12.4" fill="${A}">20 で切る</text>
    <text x="${N(B(e,20)-4)}" y="${e.y-8}" text-anchor="end" font-size="12.4" fill="${A}">→ ${P(s)}</text>
    <text x="${N(B(e,20.5)+4)}" y="${e.y-22}" font-size="12.4" font-weight="700" fill="${k}">20.5 で切る</text>
    <text x="${N(B(e,20.5)+4)}" y="${e.y-8}" font-size="12.4" font-weight="700" fill="${k}">→ ${P(o)}</text>
    <text x="${e.x+e.w/2}" y="232" text-anchor="middle" font-size="12.4" fill="${j}">濃い棒 ＝ 20件以下（${P(a)}）／灰 ＝ 21件以上</text>
  </svg>`,`平均16件のポアソン分布（棒）に、平均16・標準偏差4の正規分布（橙の曲線）を重ねました。20件以下の確率（濃い棒の合計 ${P(a)}）を曲線の下の面積で近似するとき、20 で切ると20件の棒の右半分が入らず ${P(s)} と小さく出ます。20.5 で切れば棒が丸ごと入り、${P(o)} とほぼ一致します。`)}function Ie(){let e=1/6,t={x:14,y:30,w:316,h:150,xMin:.5,xMax:20.5,yMax:.18},n=q(1,20),r=n.map(t=>(1-e)**(t-1)*e),i=(1-e)**10;return G(`${K(340,220,`サイコロで初めて6が出る回数の分布。1回目が最も高く、そこから5/6倍ずつ低くなる。平均は6回目`)}
    ${H(t,[1,5,10,15,20])}
    ${Se(t,n.slice(0,10),r.slice(0,10),D,.3)}${Se(t,n.slice(10),r.slice(10),j,.3)}
    <line x1="${N(B(t,6))}" y1="${t.y}" x2="${N(B(t,6))}" y2="${t.y+t.h}" stroke="${O}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${N(B(t,6)+5)}" y="${t.y+10}" font-size="12.4" font-weight="700" fill="#b45309">平均 1/p ＝ 6 回目</text>
    <text x="${N(B(t,1)+8)}" y="${N(V(t,r[0])+4)}" font-size="12.4" fill="${D}">1回目 ${P(r[0])}</text>
    <text x="${N(B(t,15))}" y="${N(V(t,r[10])-26)}" text-anchor="middle" font-size="12.4" fill="${j}">灰色（11回目以降）の合計 ${P(i)}</text>
    <text x="${t.x+t.w/2}" y="216" text-anchor="middle" font-size="12.4" fill="${j}">横軸 k（初めて6が出る回）／高さ ＝ P(X = k)</text>
  </svg>`,`サイコロで初めて6が出る回の分布（p = 1/6）です。山の頂上は1回目で、平均の6回目より左にあります。灰色の棒（11回目以降）の合計が、10回振っても出ない確率で、約${Math.round(i*100)}%です。`)}var Le=.05,Re=e=>e<0?0:Le*Math.exp(-Le*e);function ze(){let e={x:14,y:34,w:316,h:150,xMin:0,xMax:100,yMax:.055},t=Math.exp(-Le*20);return G(`${K(340,226,`指数分布：次の電話までの待ち時間。0分のところが最も高く、右へなだらかに下がる。20分より長く待つ確率は約0.37`)}
    ${H(e,[0,20,40,60,80,100])}
    ${W(e,Re,20,100,D,.2)}
    ${U(e,Re,D,0,100,2.2)}
    <line x1="${N(B(e,20))}" y1="${e.y}" x2="${N(B(e,20))}" y2="${e.y+e.h}" stroke="${O}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${N(B(e,20)+5)}" y="${e.y+10}" font-size="12.4" font-weight="700" fill="#b45309">平均 20分</text>
    <text x="${N(B(e,52))}" y="${N(V(e,Re(40))-12)}" font-size="12.4" fill="${D}">20分より長く待つ確率</text>
    <text x="${N(B(e,52))}" y="${N(V(e,Re(40))+4)}" font-size="12.4" font-weight="700" fill="${D}">＝ 塗った面積 ${P(t)}</text>
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸 t（次の電話までの待ち時間・分）／高さ ＝ 密度</text>
  </svg>`,`1時間に平均3件の電話が来る窓口で、次の電話までの待ち時間の分布です。密度は0分で最も高く、待つほど下がります。`)}var Be=e=>t=>Le*ve(e)(Le*t);function Ve(){let e={x:14,y:34,w:316,h:150,xMin:0,xMax:150,yMax:.055},t=[{k:1,c:D,lx:6,ly:.046,t:`1件目（指数分布）`},{k:2,c:O,lx:22,ly:.024,t:`2件目`},{k:3,c:k,lx:62,ly:.0165,t:`3件目`}];return G(`${K(340,226,`ガンマ分布：1件目・2件目・3件目の電話が来るまでの待ち時間。件数が増えるほど山が右へ移り、低く広がる。平均は20分・40分・60分`)}
    ${H(e,[0,30,60,90,120,150])}
    ${t.map(({k:t,c:n})=>U(e,Be(t),n,.01,150,2.2)).join(``)}
    ${t.map(({k:t,c:n})=>`<line x1="${N(B(e,20*t))}" y1="${N(V(e,Be(t)(20*t)))}" x2="${N(B(e,20*t))}" y2="${e.y+e.h}" stroke="${n}" stroke-width="1.2" stroke-dasharray="3 3" />`).join(``)}
    ${t.map(({c:t,lx:n,ly:r,t:i})=>`<text x="${N(B(e,n))}" y="${N(V(e,r))}" font-size="12.4" font-weight="700" fill="${t===O?`#b45309`:t}">${i}</text>`).join(``)}
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸 t（分）／点線 ＝ 平均（20分・40分・60分）</text>
  </svg>`,`同じ窓口で、1件目・2件目・3件目の電話が来るまでの待ち時間です。待つ件数 α が増えるほど山は右へ移り、低く横に広がります。平均は 20分 × α です。`)}function He(){let e={x:14,y:34,w:316,h:150,xMin:0,xMax:1,yMax:2.7};return G(`${K(340,226,`ベータ分布：0から1の値の分布。(2,5) は左寄り、(5,2) は右寄り、(2,2) は真ん中、(1,1) は平らな一様分布`)}
    ${H(e,[0,.25,.5,.75,1])}
    ${U(e,()=>1,j,0,1,1.5,`4 3`)}
    ${U(e,ye(2,5),D,.001,.999,2.2)}${U(e,ye(5,2),O,.001,.999,2.2)}${U(e,ye(2,2),k,.001,.999,2.2)}
    <text x="${N(B(e,.1))}" y="${N(V(e,2.55))}" font-size="12.4" font-weight="700" fill="${D}">(2, 5)</text>
    <text x="${N(B(e,.83))}" y="${N(V(e,2.55))}" font-size="12.4" font-weight="700" fill="#b45309">(5, 2)</text>
    <text x="${N(B(e,.5))}" y="${N(V(e,1.62))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">(2, 2)</text>
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸 x（割合）／点線 (1, 1) ＝ 一様分布</text>
  </svg>`,`α が β より大きいと山は右寄り、小さいと左寄りになり、等しいと真ん中で左右対称になります。`)}function Ue(){let e={x:14,y:34,w:316,h:150,xMin:0,xMax:5,yMax:.95},t=Math.exp(.5);return G(`${K(340,226,`対数正規分布：0より大きい値だけをとり、右に長い裾を引く。σ=1 では中央値1、平均1.65で、平均が中央値より右にある`)}
    ${H(e,[0,1,2,3,4,5])}
    ${U(e,be(.5),k,.01,5,1.8,`5 3`)}
    ${U(e,be(1),D,.01,5,2.2)}
    <line x1="${N(B(e,1))}" y1="${N(V(e,be(1)(1)))}" x2="${N(B(e,1))}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1.4" />
    <line x1="${N(B(e,t))}" y1="${N(V(e,be(1)(t)))}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${O}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${N(B(e,t)+5)}" y="${N(V(e,.42))}" font-size="12.4" font-weight="700" fill="#b45309">平均 ${P(t)}</text>
    <text x="${N(B(e,2.3))}" y="${N(V(e,.22))}" font-size="12.4" font-weight="700" fill="${D}">σ = 1</text>
    <text x="${N(B(e,1.25))}" y="${N(V(e,.82))}" font-size="12.4" font-weight="700" fill="${k}">σ = 0.5</text>
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">灰の線 ＝ 中央値 1／橙の点線 ＝ 平均（σ = 1）</text>
  </svg>`,`ln X が平均0の正規分布に従うときの X の分布です。0より大きい値だけをとり、右に長い裾を引きます。σ が大きいほど裾は長くなります。`)}function We(){let e={x:14,y:34,w:316,h:150,xMin:-6,xMax:6,yMax:.42},t=2*(1-z(3)),n=1-2/Math.PI*Math.atan(3);return G(`${K(340,226,`コーシー分布と標準正規分布：コーシー分布は山が低く裾が重い。3より外に出る確率は正規分布0.27%、コーシー分布20.5%`)}
    ${H(e,[-6,-3,0,3,6])}
    ${W(e,xe,-6,-3,A,.25)}${W(e,xe,3,6,A,.25)}
    ${U(e,e=>R(e),D,-6,6,2.2)}${U(e,xe,A,-6,6,2.2)}
    <text x="${N(B(e,.6))}" y="${N(V(e,.39))}" font-size="12.4" font-weight="700" fill="${D}">標準正規</text>
    <text x="${N(B(e,1.2))}" y="${N(V(e,.2))}" font-size="12.4" font-weight="700" fill="${A}">コーシー</text>
    <text x="${N(B(e,4.5))}" y="${N(V(e,.13))}" text-anchor="middle" font-size="12.4" fill="${A}">3 より外</text>
    <text x="${N(B(e,4.5))}" y="${N(V(e,.13)+15)}" text-anchor="middle" font-size="12.4" fill="${A}">（両側で ${F(n)}）</text>
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">塗った面積 ＝ |X| が3を超える確率（正規は ${F(t,2)}）</text>
  </svg>`,`コーシー分布は真ん中の山が低く、そのぶん裾がゆっくりとしか下がりません。|X| が3を超える確率は、標準正規分布では ${F(t,2)} ですが、コーシー分布では ${F(n)} もあります。`)}function Ge(){let e={x:14,y:46,w:322,h:140,xMin:170-3.6*6,xMax:191.6,yMax:R(170,170,6)*1.08},t=e=>R(e,170,6),n=[3,2,1],r=[`#e0e7ff`,`#a5b4fc`,`#6366f1`],i=e=>2*z(e)-1;return G(`${K(350,250,`身長が平均170cm・標準偏差6cmの正規分布で、平均から1σ・2σ・3σの範囲に入る割合`)}
    ${n.map((n,i)=>W(e,t,170-n*6,170+n*6,r[i],.9)).join(``)}
    ${U(e,t,D)}
    ${H(e,[152,158,164,170,176,182,188])}
    <text x="${N(B(e,170))}" y="${N(V(e,t(170)*.35))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#fff">±1σ ${F(i(1))}</text>
    <text x="${N(B(e,170-1.5*6))}" y="${N(V(e,t(170)*.08))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">±2σ</text>
    <text x="${N(B(e,185.3))}" y="${N(V(e,t(170)*.2))}" text-anchor="middle" font-size="12.4" fill="${M}">±3σ</text>
    <text x="${350/2}" y="14" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">±1σ：${F(i(1))}　±2σ：${F(i(2))}　±3σ：${F(i(3))}</text>
    <text x="${350/2}" y="31" text-anchor="middle" font-size="13.2" fill="${A}">ちょうど95%になるのは ±1.96σ（158.2〜181.8cm）</text>
    <line x1="${N(B(e,170-1.96*6))}" y1="${e.y}" x2="${N(B(e,170-1.96*6))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="3 2" />
    <line x1="${N(B(e,181.76))}" y1="${e.y}" x2="${N(B(e,181.76))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="3 2" />
    <text x="${e.x+e.w/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">身長（cm）。平均 170・標準偏差 6</text>
  </svg>`,`本文の身長の例（平均 170cm・標準偏差 6cm）で、色の濃い順に ±1σ・±2σ・±3σ の範囲です。赤の点線は ±1.96σ で、この内側がちょうど 95% です。どの正規分布も (X − μ)/σ で標準正規分布にそろうので、この割合は平均や標準偏差の値によらず同じです。`)}function Ke(){let e=R(0,0,4)*1.08,t={x:14,y:40,w:316,h:92,xMin:146,xMax:194,yMax:e},n={x:14,y:198,w:316,h:92,xMin:146,xMax:194,yMax:e},r=[150,160,170,180,190],i=[{m:164,c:k},{m:170,c:D},{m:176,c:O}],a=[{s:4,c:k,lx:158.5,ly:.088,t:`σ = 4`},{s:6,c:D,lx:177.5,ly:.058,t:`σ = 6`},{s:9,c:O,lx:185,ly:.03,t:`σ = 9`}],o=e=>e===O?`#b45309`:e;return G(`${K(344,330,`上は標準偏差6のまま平均を164・170・176と変えた正規分布で、形は同じまま左右に動く。下は平均170のまま標準偏差を4・6・9と変えたもので、大きいほど低く横に広がる`)}
    <text x="${t.x}" y="${t.y-22}" font-size="13.2" font-weight="700" fill="${M}">平均を変える（標準偏差は 6）</text>
    ${i.map(({m:e,c:n})=>U(t,t=>R(t,e,6),n)).join(``)}
    ${i.map(({m:e,c:n})=>`<text x="${N(B(t,e))}" y="${N(V(t,R(e,e,6))-5)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${o(n)}">${e}</text>`).join(``)}
    ${H(t,r)}
    <text x="${n.x}" y="${n.y-22}" font-size="13.2" font-weight="700" fill="${M}">標準偏差を変える（平均は 170）</text>
    ${a.map(({s:e,c:t})=>U(n,t=>R(t,170,e),t)).join(``)}
    ${a.map(({c:e,lx:t,ly:r,t:i})=>`<text x="${N(B(n,t))}" y="${N(V(n,r))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${o(e)}">${i}</text>`).join(``)}
    ${H(n,r)}
    <text x="${344/2}" y="326" text-anchor="middle" font-size="12.4" fill="${j}">横軸 身長 cm</text>
  </svg>`,`上の3本は標準偏差を6cmに固定し、平均だけを164・170・176cmと変えたものです。下の3本は平均を170cmに固定し、標準偏差を4・6・9cmと変えたものです。面積は1のままなので、σ = 4 の山の高さは σ = 9 の${I(9/4)}倍です。`)}function qe(){let e=10/6,t=1-z(e),n={x:14,y:40,w:316,h:120,xMin:152,xMax:188,yMax:R(170,170,6)*1.08},r=e=>R(e,170,6),i=n.y+n.h;return G(`${K(344,236,`身長が平均170cm・標準偏差6cmの正規分布で、180cm以上の部分に色を付けた図。下に標準化した Z の目盛りを並べてある`)}
    ${W(n,r,180,n.xMax,A,.45)}
    ${U(n,r,D)}
    <line x1="${N(B(n,180))}" y1="${n.y-4}" x2="${N(B(n,180))}" y2="${i}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(n,180))}" y="${n.y-10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">180cm（Z ≈ ${P(e)}）</text>
    <text x="${N(B(n,184.5))}" y="${N(V(n,.024))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">約${(t*100).toFixed(1)}%</text>
    ${H(n,[152,158,164,170,176,182,188])}
    ${[-3,-2,-1,0,1,2,3].map(e=>`<text x="${N(B(n,170+e*6))}" y="${i+32}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${D}">${e}</text>`).join(``)}
    <text x="${344/2}" y="${i+56}" text-anchor="middle" font-size="12.4" fill="${j}">灰の目盛り＝身長 cm／藍の目盛り＝Z ＝（身長 − 170）÷ 6</text>
  </svg>`,`同じ山に、身長の目盛り（灰）と標準化した Z の目盛り（藍）を並べました。180cm は平均から 10cm、標準偏差6cmで割ると Z ≈ ${P(e)} の位置です。色を付けた180cm以上の面積は、標準正規分布の Z ≥ ${P(e)} の面積と同じで、約${(t*100).toFixed(1)}%です。`)}function Je(){let e={x:14,y:44,w:316,h:104,xMin:0,xMax:180,yMax:R(0,0,10)*1.1},t=e=>R(e,50,10),n=e=>R(e,110,20);return G(`${K(344,196,`平均50点・標準偏差10点の点数を2倍して10点足すと、山の中心は110点へ動き、幅は2倍に広がって高さは半分になる`)}
    ${W(e,t,30,70,D,.18)}
    ${W(e,n,70,150,O,.18)}
    ${U(e,t,D)}
    ${U(e,n,O)}
    <text x="${N(B(e,50))}" y="${N(V(e,t(50))-20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">X</text>
    <text x="${N(B(e,50))}" y="${N(V(e,t(50))-6)}" text-anchor="middle" font-size="12.4" fill="${D}">N(50, 10²)</text>
    <text x="${N(B(e,110))}" y="${N(V(e,n(110))-20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">2X + 10</text>
    <text x="${N(B(e,110))}" y="${N(V(e,n(110))-6)}" text-anchor="middle" font-size="12.4" fill="#b45309">N(110, 20²)</text>
    ${H(e,[10,30,50,70,90,110,130,150,170])}
    <text x="${344/2}" y="192" text-anchor="middle" font-size="12.4" fill="${j}">横軸 点数。色の帯＝平均 ± 2標準偏差</text>
  </svg>`,`平均50点・標準偏差10点の山（藍）を、全員2倍して10点足すと橙の山になります。中心は 50 × 2 + 10 = 110 点へ動き、幅は2倍、面積は1のままなので高さは半分です。色の帯（平均 ± 2標準偏差）も 30〜70点から 70〜150点へ、幅が40点から80点に伸びています。形は正規分布のまま変わりません。`)}function Ye(){let e=Math.sqrt(164),t={x:14,y:52,w:316,h:148,xMin:-40,xMax:160,yMax:R(0,0,8)*1.12},n=e=>R(e,60,10),r=e=>R(e,55,8),i=t=>R(t,115,e),a=t=>R(t,5,e);return G(`${K(344,250,`数学 N(60,100) と英語 N(55,64) の山、その合計 N(115,164) と点差 N(5,164) の山。合計と点差は同じ幅で、どちらも元の2科目より広い。標準偏差を足した18点の山は破線で、実際の合計より広すぎる`)}
    ${U(t,r,j,t.xMin,t.xMax,1.6)}
    ${U(t,n,k,t.xMin,t.xMax,1.6)}
    ${U(t,e=>R(e,115,18),A,t.xMin,t.xMax,1.6,`5 3`)}
    ${U(t,a,O)}
    ${U(t,i,D)}
    <text x="${N(B(t,41))}" y="${N(V(t,r(55))+4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${j}">英語</text>
    <text x="${N(B(t,73))}" y="${N(V(t,n(60))+4)}" font-size="12.4" font-weight="700" fill="${k}">数学</text>
    <text x="${N(B(t,5))}" y="${N(V(t,a(5))-20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">点差</text>
    <text x="${N(B(t,5))}" y="${N(V(t,a(5))-6)}" text-anchor="middle" font-size="12.4" fill="#b45309">N(5, 164)</text>
    <text x="${N(B(t,115))}" y="${N(V(t,i(115))-20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">合計</text>
    <text x="${N(B(t,115))}" y="${N(V(t,i(115))-6)}" text-anchor="middle" font-size="12.4" fill="${D}">N(115, 164)</text>
    <line x1="196" y1="22" x2="218" y2="22" stroke="${A}" stroke-width="1.6" stroke-dasharray="5 3" />
    <text x="222" y="26" font-size="12.4" fill="${A}">SD 18点の山（誤り）</text>
    ${H(t,[-40,-20,0,20,40,60,80,100,120,140,160])}
    <text x="${344/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">横軸 点数</text>
  </svg>`,`数学（緑・標準偏差10点）と英語（灰・8点）を足した合計（藍）は、中心が115点、標準偏差は約${N(e)}点です。点差（橙）は中心が5点に動くだけで、幅は合計とまったく同じです。どちらも元の2科目より広がっています。破線は標準偏差どうしを足した18点の山で、実際の合計より明らかに広すぎます。`)}function Xe(){let e={x:14,y:40,w:316,h:168,xMin:29.5,xMax:70.5,yMax:.088},t=q(30,70),n=t.map(e=>he(100,.5,e)),r=V(e,R(55,50,5)),i=t.filter(e=>e>=45&&e<=55).reduce((e,t)=>e+he(100,.5,t),0),a={x:22,y:44,w:92,h:66},o=e=>`<rect x="${e-11}" y="${a.y+20}" width="22" height="${a.h-34}" fill="${j}" fill-opacity="0.6" />`;return G(`${K(344,262,`コインを100回投げたときの表の枚数の確率。0と1の2本の棒しかない1回分の分布から、平均50・標準偏差5の釣鐘形になる`)}
    ${H(e,[30,40,50,60,70])}
    ${Se(e,t,n,D,.25)}
    ${U(e,e=>R(e,50,5),A,29.5,70.5,2)}
    <line x1="${N(B(e,50))}" y1="${e.y-4}" x2="${N(B(e,50))}" y2="${e.y+e.h}" stroke="${O}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(e,50))}" y="${e.y-10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">平均 50</text>
    <line x1="${N(B(e,45))}" y1="${N(r)}" x2="${N(B(e,55))}" y2="${N(r)}" stroke="${M}" stroke-width="1.2" />
    <text x="${N(B(e,56))}" y="${N(r+4)}" font-size="12.4" fill="${M}">±5＝標準偏差</text>
    <rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" fill="#fff" stroke="${j}" stroke-width="0.8" rx="4" />
    <text x="${a.x+a.w/2}" y="${a.y+14}" text-anchor="middle" font-size="12.1" fill="${M}">1回分のコイン</text>
    ${o(a.x+28)}${o(a.x+64)}
    <text x="${a.x+28}" y="${a.y+a.h-2}" text-anchor="middle" font-size="12.1" fill="${j}">裏 0</text>
    <text x="${a.x+64}" y="${a.y+a.h-2}" text-anchor="middle" font-size="12.1" fill="${j}">表 1</text>
    <text x="336" y="${e.y+30}" text-anchor="end" font-size="12.4" fill="${D}">棒＝実際の確率</text>
    <text x="336" y="${e.y+48}" text-anchor="end" font-size="12.4" fill="${A}">曲線＝N(50, 25)</text>
    <text x="${e.x+e.w/2}" y="258" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝100回のうち表が出た枚数</text>
  </svg>`,`左上が1回分のコイン（棒2本）。100回投げたときの表の枚数の確率（青い棒）は、正規分布の曲線（赤）にほぼ重なります。45〜55枚に入る確率は約${F(i,0)}です。`)}function Ze(){let e=1e3,t=.6,n=.02,r=.05,i=Math.round(e*t),a=e-i,o=Math.round(i*n),s=Math.round(a*r),c=(e,t,n,r,i,a)=>`<rect x="${e}" y="${t}" width="${n}" height="40" rx="4" fill="${a}" fill-opacity="0.14" stroke="${a}" stroke-width="1.2" />
     <text x="${e+n/2}" y="${t+17}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">${r}</text>
     <text x="${e+n/2}" y="${t+33}" text-anchor="middle" font-size="13.2" fill="${M}">${i}</text>`,l=(e,t,n,r)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="${j}" stroke-width="1.2" />`,u=(e,t,n)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="12.4" fill="${j}" stroke="#fff" stroke-width="4" paint-order="stroke">${n}</text>`;return G(`${K(350,250,`製品1000個を工場ごとに分け、不良品を数えて足す樹形図`)}
    ${c(125,4,100,`製品`,`${e}個`,j)}
    ${l(150,44,80,80)}${l(200,44,270,80)}${u(78,62,`シェア ${F(t,0)}`)}${u(272,62,`シェア ${F(1-t,0)}`)}
    ${c(20,80,110,`工場A`,`${i}個`,D)}${c(220,80,110,`工場B`,`${a}個`,k)}
    ${l(55,120,40,160)}${l(95,120,110,160)}${u(75,146,`不良率 ${F(n,0)}`)}
    ${l(255,120,240,160)}${l(295,120,310,160)}${u(275,146,`不良率 ${F(r,0)}`)}
    ${c(4,160,72,`不良`,`${o}個`,A)}${c(80,160,62,`良品`,`${i-o}個`,j)}
    ${c(206,160,72,`不良`,`${s}個`,A)}${c(282,160,64,`良品`,`${a-s}個`,j)}
    <text x="${350/2}" y="228" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">不良品の合計 ${o} ＋ ${s} ＝ ${o+s}個</text>
    <text x="${350/2}" y="245" text-anchor="middle" font-size="13.2" font-weight="700" fill="${A}">P(不良) ＝ ${o+s} ÷ ${e} ＝ ${((o+s)/e).toFixed(3)}</text>
  </svg>`,`赤い枠が不良品の枝。どの不良品もAかBのどちらか一方から来るので、2本の枝を足すと全体の不良品になります。`)}function Qe(){let e=1e3,t=.01,n=.95,r=.9,i=Math.round(e*t),a=e-i,o=Math.round(i*n*10)/10,s=Math.round((i-o)*10)/10,c=Math.round(a*(1-r)*10)/10,l=Math.round((a-c)*10)/10,u=Math.round((o+c)*10)/10,d=o/(o+c),f=(e,t,n,r,i,a)=>`<rect x="${e}" y="${t}" width="${n}" height="40" rx="4" fill="${a}" fill-opacity="0.14" stroke="${a}" stroke-width="1.2" />
     <text x="${e+n/2}" y="${t+17}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">${r}</text>
     <text x="${e+n/2}" y="${t+33}" text-anchor="middle" font-size="13.2" fill="${M}">${i}</text>`,p=(e,t,n,r,i)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="${j}" stroke-width="1.2" /><text x="${(e+n)/2+(n>e?4:-4)}" y="${(t+r)/2}" text-anchor="${n>e?`start`:`end`}" font-size="12.4" fill="${j}" stroke="#fff" stroke-width="4" paint-order="stroke">${i}</text>`;return G(`${K(350,250,`1000人の検査を樹形図で数える`)}
    ${f(125,4,100,`検査を受ける`,`${e}人`,j)}
    ${p(150,44,80,80,`有病率 ${F(t,0)}`)}${p(200,44,270,80,``)}
    ${f(20,80,110,`病気`,`${i}人`,A)}${f(220,80,110,`健康`,`${a}人`,k)}
    ${p(55,120,40,160,``)}${p(95,120,110,160,``)}<text x="75" y="146" text-anchor="middle" font-size="12.4" fill="${j}" stroke="#fff" stroke-width="4" paint-order="stroke">感度 ${F(n,0)}</text>
    ${p(255,120,240,160,``)}${p(295,120,310,160,``)}<text x="275" y="146" text-anchor="middle" font-size="12.4" fill="${j}" stroke="#fff" stroke-width="4" paint-order="stroke">特異度 ${F(r,0)}</text>
    ${f(4,160,72,`陽性`,`${I(o)}人`,A)}${f(80,160,62,`陰性`,`${I(s)}人`,j)}
    ${f(206,160,72,`陽性`,`${I(c)}人`,O)}${f(282,160,64,`陰性`,`${I(l)}人`,j)}
    <text x="${350/2}" y="228" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">陽性 ${I(u)}人のうち、病気は ${I(o)}人</text>
    <text x="${350/2}" y="245" text-anchor="middle" font-size="13.2" font-weight="700" fill="${A}">P(病気 ∣ 陽性) = ${I(o)} ÷ ${I(u)} ≈ ${F(d)}</text>
  </svg>`,`健康な${a}人の${F(1-r,0)}という小さな誤りでも、陽性のほとんどを占めます。`)}function $e(){let e=(e,t,n,r=M,i=400,a=13)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${a}" font-weight="${i}" fill="${r}">${n}</text>`,t=(e,t)=>{let n=``;for(let r=0;r<2;r++){let i=r===0?12:18,a=r===0?D:O;for(let o=0;o<20;o++){let s=e+8+o%10*14,c=62+(r*2+Math.floor(o/10))*16;o<i?n+=`<circle cx="${s}" cy="${c}" r="5.5" fill="${a}" />`:n+=t?`<circle cx="${s}" cy="${c}" r="5" fill="none" stroke="#cbd5e1" stroke-width="1" />`:`<circle cx="${s}" cy="${c}" r="5" fill="#ffffff" stroke="${a}" stroke-width="1.4" />`}}return n};return G(`${K(340,262,`40人のうち合格者30人だけに絞ると、女子の割合が 20/40 から 18/30 に変わる`)}
    ${e(83,22,`全体 40人`,M,700,13)}${e(257,22,`合格者だけ 30人`,M,700,13)}
    ${e(83,40,`上が男子・下が女子`,j,400,12.5)}${e(257,40,`不合格は数えない`,j,400,12.5)}
    ${t(13,!1)}${t(187,!0)}
    <rect x="183" y="50" width="148" height="72" rx="6" fill="none" stroke="${M}" stroke-width="1.6" />
    ${e(83,150,`女子 20/40 ＝ 50%`,`#b45309`,700,14)}${e(257,150,`女子 18/30 ＝ 60%`,`#b45309`,700,14)}
    ${e(83,170,`P(女子)`,j,400,12.5)}${e(257,170,`P(女子 | 合格)`,j,400,12.5)}
    <circle cx="70" cy="196" r="5.5" fill="${j}" /><text x="80" y="200" font-size="12.5" fill="${M}">合格</text>
    <circle cx="130" cy="196" r="5" fill="#ffffff" stroke="${j}" stroke-width="1.4" /><text x="140" y="200" font-size="12.5" fill="${M}">不合格</text>
    <rect x="200" y="190" width="11" height="11" fill="${D}" /><text x="215" y="200" font-size="12.5" fill="${M}">男子</text>
    <rect x="254" y="190" width="11" height="11" fill="${O}" /><text x="269" y="200" font-size="12.5" fill="${M}">女子</text>
    ${e(340/2,230,`P(女子 | 合格) ＝ P(合格∩女子) ÷ P(合格)`,M,700,13)}
    ${e(340/2,250,`＝ (18/40) ÷ (30/40) ＝ 18/30`,M,700,13)}
  </svg>`,`「合格」とわかると、考える世界が右の枠の30人に縮みます。`)}function et(){let e=(e,t,n)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="18" font-weight="700" fill="${M}">${n}</text>`,t=(e,t,n,r=M,i=400,a=13)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${a}" font-weight="${i}" fill="${r}">${n}</text>`;return G(`${K(340,262,`サイコロの目のベン図：偶数 A と3の倍数 B、どちらでもない目は 1 と 5`)}
    <rect x="8" y="8" width="324" height="186" rx="8" fill="${j}" fill-opacity="0.16" stroke="${j}" stroke-width="1" />
    <text x="20" y="28" font-size="13" font-weight="700" fill="${j}">Ω（6つの目）</text>
    <circle cx="140" cy="118" r="60" fill="#ffffff" />
    <circle cx="210" cy="118" r="60" fill="#ffffff" />
    <circle cx="140" cy="118" r="60" fill="${D}" fill-opacity="0.18" stroke="${D}" stroke-width="1.5" />
    <circle cx="210" cy="118" r="60" fill="${O}" fill-opacity="0.18" stroke="${O}" stroke-width="1.5" />
    ${t(126,50,`A 偶数`,D,700,13)}${t(224,50,`B 3の倍数`,`#b45309`,700,13)}
    ${e(116,110,`2`)}${e(116,140,`4`)}${e(175,126,`6`)}${e(236,126,`3`)}
    ${e(40,178,`1`)}${e(300,178,`5`)}
    <text x="320" y="28" text-anchor="end" font-size="12" fill="${j}">灰色＝どちらでもない</text>
    ${t(340/2,220,`包除原理：3 ＋ 2 − 1 ＝ 4 個 → 4/6 ＝ 2/3`,M,700,13)}
    ${t(340/2,244,`補事象から：6 − 2（灰色の 1, 5）＝ 4 個 → 2/3`,M,700,13)}
  </svg>`,`A と B を足すと 6 を2回数えるので1回引きます。灰色は A も B も起きない目です。`)}function tt(){let e=[{x:140,y:95,n:`A`,col:D},{x:200,y:95,n:`B`,col:O},{x:170,y:147,n:`C`,col:k}],t=(e,t,n,r=400)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="12.4" font-weight="${r}" fill="${M}">${n}</text>`;return G(`${K(340,250,`3つの事象のベン図：各領域が何回数えられるか`)}
    ${e.map(e=>`<circle cx="${e.x}" cy="${e.y}" r="62" fill="${e.col}" fill-opacity="0.13" stroke="${e.col}" stroke-width="1.5" />`).join(``)}
    ${e.map((e,t)=>`<text x="${e.x+[-58,58,-66][t]}" y="${e.y+[-48,-48,50][t]}" text-anchor="middle" font-size="16" font-weight="700" fill="${e.col}">${e.n}</text>`).join(``)}
    ${t(112,82,`1`)}${t(228,82,`1`)}${t(170,186,`1`)}
    ${t(170,72,`2−1`)}${t(136,136,`2−1`)}${t(204,136,`2−1`)}
    ${t(170,113,`3−3+1`,700)}
    <text x="${340/2}" y="228" text-anchor="middle" font-size="13.2" fill="${M}">数字 ＝ 足す・引く・足すで、その領域を何回数えたか</text>
    <text x="${340/2}" y="244" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">最後はどの領域もちょうど1回になる</text>
  </svg>`,`3つを足した時点で、2つの重なりは2回、中心は3回数えられています。`)}function nt(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function rt(e){return()=>Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())}function it(e,t){let n=t.length,r=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<n;e++){let t=e;for(let i=e+1;i<n;i++)Math.abs(r[i][e])>Math.abs(r[t][e])&&(t=i);[r[e],r[t]]=[r[t],r[e]];for(let t=e+1;t<n;t++){let i=r[t][e]/r[e][e];for(let a=e;a<=n;a++)r[t][a]-=i*r[e][a]}}let i=Array(n).fill(0);for(let e=n-1;e>=0;e--){let t=r[e][n];for(let a=e+1;a<n;a++)t-=r[e][a]*i[a];i[e]=t/r[e][e]}return i}function at(e,t,n){let r=n+1,i=e.map(e=>Array.from({length:r},(t,n)=>e**n));return r===e.length?it(i,t):it(Array.from({length:r},(e,t)=>Array.from({length:r},(e,n)=>i.reduce((e,r)=>e+r[t]*r[n],0))),Array.from({length:r},(e,n)=>i.reduce((e,r,i)=>e+r[n]*t[i],0)))}var ot=(e,t)=>e.reduce((e,n,r)=>e+n*t**r,0),st=(e,t,n)=>Math.sqrt(t.reduce((t,r,i)=>t+(n[i]-ot(e,r))**2,0)/t.length);function ct(){let e=e=>.5+1.2*e-1.5*e*e,t=rt(nt(20261011)),n=.25,r=Array.from({length:10},(e,t)=>-.9+.2*t),i=r.map(r=>e(r)+n*t()),a=Array.from({length:10},(e,t)=>-.95+.2*t);return{truth:e,xs:r,ys:i,tx:a,ty:a.map(r=>e(r)+n*t())}}function lt(){let{xs:e,ys:t,tx:n,ty:r}=ct(),i=[{d:1,name:`直線（1次）`},{d:2,name:`曲線（2次）`},{d:9,name:`9次式（10点すべてを通る）`}].map(i=>{let a=at(e,t,i.d);return{...i,coef:a,tr:st(a,e,t),te:st(a,n,r)}}),a=`${K(350,470,`同じ10点に直線・2次式・9次式を当てはめると、9次式は学習データを完全に通るがテストデータで大きく外れる`)}
    ${i.map((i,a)=>{let o={x:26,y:34+a*148,w:310,h:96,xMin:-1,xMax:1,yMax:1},s=-2.6,c=1.2,l=e=>o.y+o.h-(Math.max(s,Math.min(c,e))-s)/(c-s)*o.h,u=[[]];for(let e=0;e<=400;e++){let t=-1+2*e/400,n=ot(i.coef,t);if(n<s||n>c){u[u.length-1].length&&u.push([]);continue}u[u.length-1].push(`${N(B(o,t))},${N(l(n))}`)}let d=i.te>i.tr*2.5?A:D;return`<text x="${o.x}" y="${o.y-18}" font-size="13.2" font-weight="700" fill="${M}">${i.name}</text>
      <text x="${o.x}" y="${o.y-4}" font-size="12.4" fill="${j}">学習データの誤差 ${P(i.tr)}　テストの誤差 <tspan font-weight="700" fill="${d}">${P(i.te)}</tspan></text>
      <rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="none" stroke="#e2e8f0" />
      ${u.filter(e=>e.length>1).map(e=>`<polyline points="${e.join(` `)}" fill="none" stroke="${d}" stroke-width="2" />`).join(``)}
      ${e.map((e,n)=>`<circle cx="${N(B(o,e))}" cy="${N(l(t[n]))}" r="3.4" fill="${M}" />`).join(``)}
      ${n.map((e,t)=>`<circle cx="${N(B(o,e))}" cy="${N(l(r[t]))}" r="3.4" fill="#fff" stroke="${O}" stroke-width="1.6" />`).join(``)}`}).join(``)}
    <circle cx="40" cy="456" r="3.4" fill="${M}" /><text x="48" y="460" font-size="12.4" fill="${M}">学習データ（当てはめに使う）</text>
    <circle cx="232" cy="456" r="3.4" fill="#fff" stroke="${O}" stroke-width="1.6" /><text x="240" y="460" font-size="12.4" fill="${M}">テスト用の10点</text>
  </svg>`,[o,s,c]=i;return G(a,`真の関係が2次式のデータ（黒の10点）に、3通りの式を最小二乗法で当てはめました。誤差は各点のずれの二乗平均の平方根です。直線は曲がりを表せず、学習データでも ${P(o.tr)} ずれます。2次式は学習 ${P(s.tr)}、テスト ${P(s.te)} と、どちらも小さく収まります。9次式は10点すべてを通るので学習データの誤差は ${P(c.tr)} ですが、点と点の間や両端で大きく波打ち（枠の外へ出る所は線を切っています）、同じ仕組みで作った別の10点（白抜きの丸）では誤差が ${P(c.te)} と、2次式の約 ${Math.round(c.te/s.te)} 倍になります。手元のデータへの当てはまりだけでモデルを選ぶと、この9次式を選んでしまいます。`)}function ut(){let e=rt(nt(8)),t=(t,n)=>{let r={x:n,y:30,w:150,h:150,xMin:-3,xMax:3,yMax:1},i=e=>r.y+r.h/2-e/3*(r.h/2),a=Array.from({length:150},()=>{let n=e(),r=e();return[n,t*n+Math.sqrt(1-t*t)*r]}),o=e=>{let n=[];for(let a=0;a<=72;a++){let o=2*Math.PI*a/72,s=e*Math.sqrt(1+t)*Math.cos(o),c=e*Math.sqrt(1-t)*Math.sin(o),l=(s-c)/Math.SQRT2,u=(s+c)/Math.SQRT2;n.push(`${N(B(r,l))},${N(i(u))}`)}return`<polygon points="${n.join(` `)}" fill="none" stroke="${D}" stroke-width="1.6" />`},s=(()=>{let e=a.length,t=a.reduce((e,t)=>e+t[0],0)/e,n=a.reduce((e,t)=>e+t[1],0)/e,r=0,i=0,o=0;return a.forEach(([e,a])=>{r+=(e-t)*(a-n),i+=(e-t)**2,o+=(a-n)**2}),r/Math.sqrt(i*o)})();return`<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#e2e8f0" />
      ${a.filter(([e,t])=>Math.abs(e)<3&&Math.abs(t)<3).map(([e,t])=>`<circle cx="${N(B(r,e))}" cy="${N(i(t))}" r="1.8" fill="${j}" fill-opacity="0.55" />`).join(``)}
      ${o(1)}${o(2)}
      <text x="${r.x+r.w/2}" y="${r.y-10}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">相関 ρ = ${t}</text>
      <text x="${r.x+r.w/2}" y="${r.y+r.h+16}" text-anchor="middle" font-size="12.4" fill="${j}">150点の標本相関 ${P(s)}</text>`};return G(`${K(350,230,`2変量正規分布の等確率線：相関0なら円、相関0.7なら右上がりの楕円`)}${t(0,12)}${t(.7,188)}
    <text x="${350/2}" y="226" text-anchor="middle" font-size="12.4" fill="${j}">線＝同じ確率密度の点を結んだ等高線（内側 1σ、外側 2σ）</text></svg>`,`左は相関0で等高線は円、右は相関0.7で右上がりの楕円です。X が大きいほど Y も大きくなりやすいことが、楕円の傾きに表れます。`)}function dt(){let e={x:14,y:40,w:130,h:140,xMin:0,xMax:1,yMax:3},t={x:198,y:40,w:130,h:140,xMin:0,xMax:1,yMax:3},n=[D,O,k,A],r=e=>1/(2*Math.sqrt(e)),i=[0,.25,.5,.75,1],a=i.slice(0,4).map((t,r)=>`<rect x="${N(B(e,t))}" y="${N(V(e,1))}" width="${N(B(e,i[r+1])-B(e,t))}" height="${N(V(e,0)-V(e,1))}" fill="${n[r]}" fill-opacity="0.35" stroke="${n[r]}" />`).join(``),o=i.slice(0,4).map((e,a)=>W(t,r,Math.max(e*e,.004),i[a+1]**2,n[a],.35)).join(``);return G(`${K(344,236,`一様分布の X を2乗すると、0に近い側の帯は細く高く、1に近い側の帯は太く低くなる。どの帯も面積は0.25のまま`)}
    <text x="${e.x+e.w/2}" y="${e.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">X（0〜1の一様分布）</text>
    <text x="${t.x+t.w/2}" y="${t.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">Y ＝ X²</text>
    ${a}${H(e,[0,.5,1])}
    ${o}${U(t,r,M,.004,1,1.6)}${H(t,[0,.5,1])}
    <text x="${N(B(e,.5))}" y="${N(V(e,1)-6)}" text-anchor="middle" font-size="12.4" fill="${j}">高さ 1</text>
    <text x="${N(B(t,.3))}" y="${N(V(t,2.6))}" font-size="12.4" fill="${D}">細く高い</text>
    <text x="${N(B(t,.98))}" y="${N(V(t,.9))}" text-anchor="end" font-size="12.4" fill="${A}">太く低い</text>
    <text x="${(e.x+e.w+t.x)/2}" y="${e.y+e.h/2+4}" text-anchor="middle" font-size="18" fill="${j}">→</text>
    <text x="${344/2}" y="214" text-anchor="middle" font-size="12.4" fill="${j}">4色の帯は、どれも面積（確率）0.25</text>
    <text x="${344/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">右の曲線 ＝ f(y) ＝ 1/(2√y)</text>
  </svg>`,`左の同じ色の帯が、2乗した後に移る先です。`)}function ft(){let e=e=>`<tspan baseline-shift="sub" font-size="12.4">${e}</tspan>`,t=`#e0e7ff`,n=`#fef3c7`,r=(e,t,n,r,i,a,o,s=12.4)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" fill="${i}" stroke="${j}" stroke-width="1" />`+a.map((i,c)=>`<text x="${e+n/2}" y="${N(t+r/2+(c-(a.length-1)/2)*17+4.5)}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${o}">${i}</text>`).join(``),i=`
    <text x="129" y="28" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">列 X</text>
    <text x="259" y="28" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">列 Y</text>
    <text x="56" y="68.5" text-anchor="end" font-size="12.4" font-weight="700" fill="${M}">行 X</text>
    <text x="56" y="124.5" text-anchor="end" font-size="12.4" font-weight="700" fill="${M}">行 Y</text>
    ${r(64,36,130,56,t,[`X の分散`,`σ${e(`X`)}²`],D)}
    ${r(194,36,130,56,n,[`X と Y の共分散`,`ρσ${e(`X`)}σ${e(`Y`)}`],O)}
    ${r(64,92,130,56,n,[`Y と X の共分散`,`ρσ${e(`X`)}σ${e(`Y`)}`],O)}
    ${r(194,92,130,56,t,[`Y の分散`,`σ${e(`Y`)}²`],D)}
    <text x="${344/2}" y="168" text-anchor="middle" font-size="12" fill="${j}">行と列の交わるマスに、その2つの組み合わせの値を書く</text>`,a=(e,i,a)=>`
    <text x="${e+52}" y="204" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">${i}</text>
    ${r(e,214,52,30,t,[`1`],D,13)}${r(e+52,214,52,30,n,[a],O,13)}
    ${r(e,244,52,30,n,[a],O,13)}${r(e+52,244,52,30,t,[`1`],D,13)}`;return G(`${K(344,300,`分散共分散行列の並べ方。行と列にXとYを割り当て、対角に分散、右上と左下に共分散を置く。下に相関0と相関0.7の例`)}
    ${i}
    ${a(40,`左の図（相関0）`,`0`)}${a(200,`右の図（相関0.7）`,`0.7`)}
  </svg>`,`藍のマス（左上と右下）が分散、橙のマス（右上と左下）が共分散です。最初の散布図の2つは平均がどちらも0、分散がどちらも1なので、共分散は ρ×1×1 で相関係数そのものになります。`)}function pt(){let e=.5,t={x:36,y:30,w:296,h:186,xMin:152,xMax:188,yMin:41,yMax:89},n=e=>t.x+(e-t.xMin)/(t.xMax-t.xMin)*t.w,r=e=>t.y+t.h-(e-t.yMin)/(t.yMax-t.yMin)*t.h,i=t=>{let i=[];for(let a=0;a<=72;a++){let o=2*Math.PI*a/72,s=t*Math.sqrt(1+e)*Math.cos(o),c=t*Math.sqrt(1-e)*Math.sin(o);i.push(`${N(n(170+6*(s-c)/Math.SQRT2))},${N(r(65+8*(s+c)/Math.SQRT2))}`)}return`<polygon points="${i.join(` `)}" fill="none" stroke="#cbd5e1" stroke-width="1.4" />`},a=t=>65+8/6*e*(t-170),o=8*Math.sqrt(1-e*e),s=(e,i)=>{let s=a(e),c=5/R(s,s,o),l=[];for(let t=0;t<=80;t++){let i=s-2.5*o+5*o*t/80;l.push(`${N(n(e+c*R(i,s,o)))},${N(r(i))}`)}return`<line x1="${N(n(e))}" y1="${t.y}" x2="${N(n(e))}" y2="${t.y+t.h}" stroke="${i}" stroke-width="1.2" stroke-dasharray="4 3" />
      <polyline points="${l.join(` `)}" fill="none" stroke="${i}" stroke-width="2" />
      <circle cx="${N(n(e))}" cy="${N(r(s))}" r="3.4" fill="${i}" />`};return G(`${K(344,262,`身長と体重の2変量正規分布。身長を決めると体重は正規分布になり、その中心は右上がりの直線の上にある`)}
    <rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" fill="none" stroke="#e2e8f0" />
    ${i(1)}${i(2)}
    <line x1="${N(n(t.xMin))}" y1="${N(r(a(t.xMin)))}" x2="${N(n(t.xMax))}" y2="${N(r(a(t.xMax)))}" stroke="${M}" stroke-width="1.4" />
    ${s(164,k)}${s(176,O)}
    ${(()=>{let e=5/R(0,0,o),i=[];for(let a=0;a<=80;a++){let o=65-2.5*8+40*a/80;o<t.yMin||o>t.yMax||i.push(`${N(n(153+e*R(o,65,8)))},${N(r(o))}`)}return`<polyline points="${i.join(` `)}" fill="none" stroke="${j}" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="${N(n(153)+4)}" y="${N(r(86))}" font-size="12.4" font-weight="700" fill="${j}">全体</text>`})()}
    ${[155,160,165,170,175,180,185].map(e=>`<text x="${N(n(e))}" y="${t.y+t.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    ${[45,55,65,75,85].map(e=>`<text x="${t.x-4}" y="${N(r(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <text x="${t.x-30}" y="${t.y-8}" font-size="12.4" fill="${j}">体重kg</text>
    <text x="${N(n(176))}" y="${t.y-8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">176cm</text>
    <text x="${N(n(164))}" y="${t.y-8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">164cm</text>
    <text x="${t.x+t.w/2}" y="258" text-anchor="middle" font-size="12.4" fill="${j}">横軸 身長 cm／黒の直線 ＝ 身長ごとの体重の平均</text>
  </svg>`,`身長164cmと176cmで縦に切った体重の分布です。点はそれぞれの平均（${I(a(164))}kg・${I(a(176))}kg）、左端の灰の点線は身長を知らないときの体重の分布（標準偏差8kg）です。`)}function mt(){let e={x:14,y:34,w:316,h:150,xMin:0,xMax:8,yMax:1},t=e=>t=>t<0?0:e*Math.exp(-t)*(1-Math.exp(-t))**(e-1),n=[{n:1,c:D,lx:.35,ly:.86,t:`n = 1`},{n:10,c:O,lx:2.6,ly:.47,t:`n = 10`},{n:100,c:k,lx:4.9,ly:.47,t:`n = 100`}];return G(`${K(344,226,`平均1の指数分布 n 個の最大値の分布。n を10倍にするごとに右へ約2.3ずれ、形はほぼ同じになっていく`)}
    ${H(e,[0,2,4,6,8])}
    ${n.map(({n,c:r})=>U(e,t(n),r,0,8,2.2)).join(``)}
    ${n.slice(1).map(({n,c:r})=>`<line x1="${N(B(e,Math.log(n)))}" y1="${N(V(e,t(n)(Math.log(n))))}" x2="${N(B(e,Math.log(n)))}" y2="${e.y+e.h}" stroke="${r}" stroke-width="1.2" stroke-dasharray="3 3" />`).join(``)}
    ${n.map(({c:t,lx:n,ly:r,t:i})=>`<text x="${N(B(e,n))}" y="${N(V(e,r))}" font-size="12.4" font-weight="700" fill="${t===O?`#b45309`:t}">${i}</text>`).join(``)}
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ n 個の最大値／点線 ＝ ln n（${P(Math.log(10))}・${P(Math.log(100))}）</text>
  </svg>`,`n を10倍にするたびに山は右へ ${P(Math.log(10))} ずれ、形はほぼ同じです。ずらして重ねるとガンベル分布に近づきます。`)}function ht(){let e=.7,t={x:62,y:22,w:220,h:220,xMin:-3,xMax:3,yMax:1},n=e=>t.y+t.h/2-e/3*(t.h/2),r=(t,n)=>Math.sqrt((t*t-2*e*t*n+n*n)/(1-e*e)),i=r=>{let i=[];for(let a=0;a<=72;a++){let o=2*Math.PI*a/72,s=r*Math.sqrt(1+e)*Math.cos(o),c=r*Math.sqrt(1-e)*Math.sin(o);i.push(`${N(B(t,(s-c)/Math.SQRT2))},${N(n((s+c)/Math.SQRT2))}`)}return`<polygon points="${i.join(` `)}" fill="none" stroke="${D}" stroke-opacity="${1-r*.22}" stroke-width="1.5" />`},a=[1.2,1.2],o=[1.2,-1.2],s=Math.hypot(a[0],a[1]),c=rt(nt(8)),l=Array.from({length:200},()=>{let t=c(),n=c();return[t,e*t+Math.sqrt(1-e*e)*n]}).filter(([e,t])=>Math.abs(e)<3&&Math.abs(t)<3),u=`<circle cx="${N(B(t,0))}" cy="${N(n(0))}" r="${N(B(t,s)-B(t,0))}" fill="none" stroke="${j}" stroke-width="1.4" stroke-dasharray="5 4" />`,d=([e,i],a,o)=>`<line x1="${N(B(t,0))}" y1="${N(n(0))}" x2="${N(B(t,e))}" y2="${N(n(i))}" stroke="${a}" stroke-width="1.4" stroke-dasharray="4 3" />
    <circle cx="${N(B(t,e))}" cy="${N(n(i))}" r="4.5" fill="${a}" />
    <text x="${N(B(t,e)+8)}" y="${N(n(i)+(i>0?-6:16))}" font-size="13.2" font-weight="700" fill="${a}">${o}（${P(r(e,i))}）</text>`;return G(`${K(344,290,`相関0.7の2変量正規分布で、中心から同じ距離にある2点。楕円に沿った点Pはマハラノビス距離が小さく、楕円を横切る点Qは大きい`)}
    <line x1="${t.x}" y1="${N(n(0))}" x2="${t.x+t.w}" y2="${N(n(0))}" stroke="#e2e8f0" />
    <line x1="${N(B(t,0))}" y1="${t.y}" x2="${N(B(t,0))}" y2="${t.y+t.h}" stroke="#e2e8f0" />
    ${l.map(([e,r])=>`<circle cx="${N(B(t,e))}" cy="${N(n(r))}" r="1.7" fill="${j}" fill-opacity="0.35" />`).join(``)}
    ${[1,2,3].map(i).join(``)}${u}
    ${d(a,k,`P`)}${d(o,A,`Q`)}
    <text x="${t.x+t.w+6}" y="${N(n(0)+4)}" font-size="12.4" fill="${j}">X</text>
    <text x="${N(B(t,0))}" y="${t.y-6}" text-anchor="middle" font-size="12.4" fill="${j}">Y</text>
    <text x="${344/2}" y="268" text-anchor="middle" font-size="12.4" fill="${j}">灰の点線の円＝ふつうの距離が P・Q と同じ</text>
    <text x="${344/2}" y="285" text-anchor="middle" font-size="12.4" fill="${j}">藍の楕円＝マハラノビス距離 1・2・3（かっこ内は点の値）</text>
  </svg>`,`相関0.7の散らばりで、P と Q は同じ円の上にあり、ふつうの距離はどちらも ${P(s)} です。しかし P のまわりには点が多く、Q のまわりにはほとんどありません。`)}function gt(){let e=.7,t=4.5,n={x:14,y:44,w:150,h:150,xMin:-t,xMax:t,yMax:1},r={x:186,y:44,w:150,h:150,xMin:-t,xMax:t,yMax:1},i=(e,n)=>e.y+e.h/2-n/t*(e.h/2),a=rt(nt(8)),o=Array.from({length:200},()=>{let t=a(),n=a();return[t,e*t+Math.sqrt(1-e*e)*n]}),s=o.map(([e,t])=>[e+t,e-t]),c=e=>Math.abs(e[0])<t&&Math.abs(e[1])<t,l=e=>`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="none" stroke="#e2e8f0" />
    <line x1="${e.x}" y1="${N(i(e,0))}" x2="${e.x+e.w}" y2="${N(i(e,0))}" stroke="#e2e8f0" />
    <line x1="${N(B(e,0))}" y1="${e.y}" x2="${N(B(e,0))}" y2="${e.y+e.h}" stroke="#e2e8f0" />`,u=(()=>{let t=[];for(let r=0;r<=72;r++){let a=2*Math.PI*r/72,o=2*Math.sqrt(1+e)*Math.cos(a),s=2*Math.sqrt(1-e)*Math.sin(a);t.push(`${N(B(n,(o-s)/Math.SQRT2))},${N(i(n,(o+s)/Math.SQRT2))}`)}return t.join(` `)})(),d=2+2*e,f=2-2*e,p=(()=>{let e=[];for(let t=0;t<=72;t++){let n=2*Math.PI*t/72;e.push(`${N(B(r,2*Math.sqrt(d)*Math.cos(n)))},${N(i(r,2*Math.sqrt(f)*Math.sin(n)))}`)}return e.join(` `)})(),m=o.findIndex(([e,t])=>e>1.1&&e<1.8&&t>.4&&t<1.2),h=e=>Math.round(e*10)/10,g=h(o[m][0]),_=h(o[m][1]),v=g+_,y=g-_;return G(`${K(344,286,`相関0.7の点を1つずつ U=X+Y、V=X−Y に移すと、右上がりの楕円が横長の楕円になる。楕円は楕円のままで、U と V の相関は0`)}
    <text x="${n.x+n.w/2}" y="${n.y-24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">(X, Y)：相関 0.7</text>
    <text x="${r.x+r.w/2}" y="${r.y-24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">(U, V) ＝ (X＋Y, X−Y)</text>
    ${l(n)}${l(r)}
    ${o.filter(c).map(([e,t])=>`<circle cx="${N(B(n,e))}" cy="${N(i(n,t))}" r="1.7" fill="${j}" fill-opacity="0.45" />`).join(``)}
    ${s.filter(c).map(([e,t])=>`<circle cx="${N(B(r,e))}" cy="${N(i(r,t))}" r="1.7" fill="${j}" fill-opacity="0.45" />`).join(``)}
    <polygon points="${u}" fill="none" stroke="${D}" stroke-width="1.6" />
    <polygon points="${p}" fill="none" stroke="${D}" stroke-width="1.6" />
    <circle cx="${N(B(n,g))}" cy="${N(i(n,_))}" r="4" fill="${A}" />
    <circle cx="${N(B(r,v))}" cy="${N(i(r,y))}" r="4" fill="${A}" />
    <text x="${(n.x+n.w+r.x)/2}" y="${n.y+n.h/2+5}" text-anchor="middle" font-size="18" fill="${j}">→</text>
    <text x="${n.x+n.w-2}" y="${N(i(n,0)-4)}" text-anchor="end" font-size="12.4" fill="${j}">X</text>
    <text x="${N(B(n,0)+4)}" y="${n.y+12}" font-size="12.4" fill="${j}">Y</text>
    <text x="${r.x+r.w-2}" y="${N(i(r,0)-4)}" text-anchor="end" font-size="12.4" fill="${j}">U</text>
    <text x="${N(B(r,0)+4)}" y="${r.y+12}" font-size="12.4" fill="${j}">V</text>
    <text x="${344/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">赤い点＝同じ1点（${N(g)}, ${N(_)}）→（${N(v)}, ${N(y)}）</text>
    <text x="${344/2}" y="264" text-anchor="middle" font-size="12.4" fill="${j}">藍の楕円＝2σ の等高線（両方とも同じ目盛り）</text>
    <text x="${344/2}" y="281" text-anchor="middle" font-size="12.4" fill="${j}">右：U の分散 ${N(d)}、V の分散 ${N(f)}、相関 0</text>
  </svg>`,`左の点を1つずつ U = X + Y、V = X − Y に移すと右になります。`)}function _t(){let e=(e,t,n)=>{let r={x:t,y:40,w:150,h:170,xMin:154,xMax:186,yMin:41,yMax:89},i=e=>r.x+(e-r.xMin)/(r.xMax-r.xMin)*r.w,a=e=>r.y+r.h-(e-r.yMin)/(r.yMax-r.yMin)*r.h,o=t=>65+8/6*e*(t-170),s=8*Math.sqrt(1-e*e),c=3.2/R(0,0,8*Math.sqrt(.75)),l=(e,t)=>{let n=o(e),l=[];for(let t=0;t<=60;t++){let o=n-2.5*s+5*s*t/60;o<r.yMin||o>r.yMax||l.push(`${N(i(e+c*R(o,n,s)))},${N(a(o))}`)}return`<line x1="${N(i(e))}" y1="${r.y}" x2="${N(i(e))}" y2="${r.y+r.h}" stroke="${t}" stroke-width="1" stroke-dasharray="3 3" />
        <polyline points="${l.join(` `)}" fill="none" stroke="${t}" stroke-width="1.9" />
        <circle cx="${N(i(e))}" cy="${N(a(n))}" r="3" fill="${t}" />`};return`<text x="${r.x+r.w/2}" y="${r.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">${n}</text>
      <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#e2e8f0" />
      <line x1="${N(i(r.xMin))}" y1="${N(a(o(r.xMin)))}" x2="${N(i(r.xMax))}" y2="${N(a(o(r.xMax)))}" stroke="${M}" stroke-width="1.3" />
      ${l(160,k)}${l(170,D)}${l(180,O)}
      ${[160,170,180].map(e=>`<text x="${N(i(e))}" y="${r.y+r.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
      <text x="${r.x+r.w/2}" y="${r.y-7}" text-anchor="middle" font-size="12.4" fill="${j}">体重の平均 ${I(o(160))}・${I(o(170))}・${I(o(180))}kg</text>`};return G(`${K(344,262,`身長160・170・180cmで縦に切った体重の分布。相関0では3つとも同じ、相関0.5では身長が高いほど上にずれる`)}
    ${e(0,12,`相関 0`)}${e(.5,186,`相関 0.5`)}
    <text x="${344/2}" y="240" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝身長 cm　縦軸＝体重 41〜89kg</text>
    <text x="${344/2}" y="257" text-anchor="middle" font-size="12.4" fill="${j}">身長160・170・180cmで切った体重の分布</text>
  </svg>`,`相関0では、どの身長で切っても体重の分布は同じ（平均65kg・標準偏差8kg）で、身長を知っても体重の予想は変わりません。これが独立です。`)}function vt(){let e={x:62,y:22,w:220,h:220,xMin:-3,xMax:3,yMax:1},t=t=>e.y+e.h/2-t/3*(e.h/2),n=rt(nt(91)),r=nt(19),i=Array.from({length:200},()=>{let e=n();return[e,(r()<.5?-1:1)*e]}),a=i.length,o=i.reduce((e,t)=>e+t[0],0)/a,s=i.reduce((e,t)=>e+t[1],0)/a,c=0,l=0,u=0;i.forEach(([e,t])=>{c+=(e-o)*(t-s),l+=(e-o)**2,u+=(t-s)**2});let d=c/Math.sqrt(l*u),f=i.filter(([e])=>Math.abs(e)<3);return G(`${K(344,280,`X は標準正規分布、Y は X に確率1/2で+1か−1を掛けた値。点は y=x と y=−x の2本の線の上にしかない`)}
    <rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="none" stroke="#e2e8f0" />
    <line x1="${e.x}" y1="${N(t(0))}" x2="${e.x+e.w}" y2="${N(t(0))}" stroke="#e2e8f0" />
    <line x1="${N(B(e,0))}" y1="${e.y}" x2="${N(B(e,0))}" y2="${e.y+e.h}" stroke="#e2e8f0" />
    ${f.map(([n,r])=>`<circle cx="${N(B(e,n))}" cy="${N(t(r))}" r="2.4" fill="${r*n>=0?k:A}" fill-opacity="0.6" />`).join(``)}
    <text x="${e.x+e.w+6}" y="${N(t(0)+4)}" font-size="12.4" fill="${j}">X</text>
    <text x="${N(B(e,0))}" y="${e.y-6}" text-anchor="middle" font-size="12.4" fill="${j}">Y</text>
    <text x="${N(B(e,2.1))}" y="${N(t(2.7))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${k}">y = x</text>
    <text x="${N(B(e,2.1))}" y="${N(t(-2.8))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${A}">y = −x</text>
    <text x="${344/2}" y="275" text-anchor="middle" font-size="12.4" fill="${j}">200点・標本相関 ${P(d)}</text>
  </svg>`,`X も Y も N(0, 1) で相関もほぼ0なのに、点は2本の線の上にしかなく、X が分かれば Y は2通りに絞られます。`)}function yt(){let e={x:10,y:44,w:150,h:140,xMin:-3,xMax:3,yMax:.45},t={x:190,y:44,w:144,h:140,xMin:0,xMax:4,yMax:.85},n=e=>Math.exp(-e/2)/Math.sqrt(2*Math.PI*e),r=e=>n(e)/2,i=2.25,a=Array.from({length:41},(e,t)=>1+(i-1)*t/40),o=`<polygon points="${[...a.map(e=>`${N(B(t,e))},${N(V(t,n(e)))}`),...[...a].reverse().map(e=>`${N(B(t,e))},${N(V(t,r(e)))}`)].join(` `)}" fill="${D}" fill-opacity="0.35" />`,s=z(1.5)-z(1);return G(`${K(344,240,`標準正規分布の X の、1〜1.5 と −1.5〜−1 の2つの帯は、2乗すると同じ 1〜2.25 に移り、積み重なる`)}
    <text x="${e.x+e.w/2}" y="${e.y-24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">X（標準正規分布）</text>
    <text x="${t.x+t.w/2}" y="${t.y-24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">Y ＝ X²</text>
    ${W(e,e=>R(e),-1.5,-1,O,.45)}${W(e,e=>R(e),1,1.5,D,.35)}
    ${U(e,e=>R(e),M,-3,3,1.6)}${H(e,[-2,-1,0,1,2])}
    ${W(t,r,1,i,O,.45)}${o}
    ${U(t,n,M,.2,4,1.6)}${U(t,r,j,1,i,1,`3 2`)}${H(t,[0,1,2,3,4])}
    <text x="${(e.x+e.w+t.x)/2}" y="${e.y+e.h/2+4}" text-anchor="middle" font-size="18" fill="${j}">→</text>
    <text x="${344/2}" y="218" text-anchor="middle" font-size="12.4" fill="${j}">橙：−1.5〜−1 から　藍：1〜1.5 から</text>
    <text x="${344/2}" y="235" text-anchor="middle" font-size="12.4" fill="${j}">右の曲線＝自由度1のカイ二乗分布</text>
  </svg>`,`左右2つの帯（各 ${F(s)}）が同じ 1〜2.25 に移り、積み重なって ${F(2*s)} になります。`)}function bt(){let e={x:46,y:40,w:110,h:110,xMin:0,xMax:3,yMax:3},t={x:186,y:40,w:150,h:120,xMin:0,xMax:6,yMax:1},n=t=>e.y+e.h-t/3*e.h,r=[{u:.5,c:k},{u:1.5,c:D},{u:2.5,c:A}];return G(`${K(344,250,`左：和が u になる (X, Y) の組は線分 x+y=u の上に並び、u が大きいほど線分が長い。右：和の密度 u e^(−u) は u=1 で最大`)}
    <text x="${e.x+e.w/2}" y="${e.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">和が u になる組</text>
    <text x="${t.x+t.w/2}" y="${t.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">和 U の密度</text>
    <rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="none" stroke="#e2e8f0" />
    ${r.map(({u:t,c:r})=>`<line x1="${N(B(e,0))}" y1="${N(n(t))}" x2="${N(B(e,t))}" y2="${N(n(0))}" stroke="${r}" stroke-width="2.4" />
      <text x="${N(B(e,0)-4)}" y="${N(n(t)+4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${r}">u=${t}</text>`).join(``)}
    ${[0,1,2,3].map(t=>`<text x="${N(B(e,t))}" y="${e.y+e.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    <text x="${e.x+e.w+4}" y="${e.y+e.h+4}" font-size="12.4" fill="${j}">X</text>
    <text x="${e.x}" y="${e.y-4}" text-anchor="middle" font-size="12.4" fill="${j}">Y</text>
    ${U(t,e=>Math.exp(-e),j,0,6,1.4,`4 3`)}
    ${U(t,e=>e*Math.exp(-e),D,0,6,2.2)}
    ${H(t,[0,2,4,6])}
    <text x="${N(B(t,1.9))}" y="${N(V(t,.66))}" font-size="12.4" fill="${j}">X 1つ e^(−x)</text>
    <text x="${N(B(t,1.9))}" y="${N(V(t,.38))}" font-size="12.4" font-weight="700" fill="${D}">和 u e^(−u)</text>
    <text x="${344/2}" y="228" text-anchor="middle" font-size="12.4" fill="${j}">線分の上では、どの点も密度は e^(−u) で同じ</text>
    <text x="${344/2}" y="245" text-anchor="middle" font-size="12.4" fill="${j}">λ = 1 の場合</text>
  </svg>`,`和が u になる組は線分の上に並び、u が大きいほど線分が長くなります。`)}function xt(){return Ct((e,t)=>[t,e-t],`x = v、y = u − v で移す`,`(u, v) の小さな正方形を x = v、y = u − v で移すと平行四辺形になるが、面積は変わらない`,`正方形は傾いた平行四辺形に変わりますが、面積は同じです。`)}function St(){return Ct((e,t)=>[(e+t)/2,(e-t)/2],`x = (u + v)/2、y = (u − v)/2 で移す`,`(u, v) の小さな正方形を和と差の逆変換で移すと、傾いた正方形になり面積は半分になる`,`正方形は45°傾いた正方形に変わり、面積は半分になります。`)}function Ct(e,t,n,r){let i={x:30,y:40,w:130,h:130,xMin:0,xMax:2,yMax:2},a={x:200,y:40,w:130,h:130,xMin:0,xMax:2,yMax:2},o=[[1,.3],[1.5,.3],[1.5,.8],[1,.8]],s=o.map(([t,n])=>e(t,n)),c=(e,t,n)=>`<polygon points="${t.map(([t,n])=>`${N(B(e,t))},${N(V(e,n))}`).join(` `)}" fill="${n}" fill-opacity="0.25" stroke="${n}" stroke-width="1.6" />`,l=e=>Math.abs(e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0))/2,u=(e,t,n)=>`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="none" stroke="#e2e8f0" />
    ${[0,1,2].map(t=>`<text x="${N(B(e,t))}" y="${e.y+e.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    ${[1,2].map(t=>`<text x="${e.x-5}" y="${N(V(e,t)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    <text x="${e.x+e.w+4}" y="${e.y+e.h+4}" font-size="12.4" fill="${j}">${t}</text>
    <text x="${e.x}" y="${e.y-5}" text-anchor="middle" font-size="12.4" fill="${j}">${n}</text>`;return G(`${K(344,250,n)}
    <text x="${i.x+i.w/2}" y="${i.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">(u, v) の正方形</text>
    <text x="${a.x+a.w/2}" y="${a.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">(x, y) に移した形</text>
    ${u(i,`u`,`v`)}${u(a,`x`,`y`)}
    ${c(i,o,D)}${c(a,s,D)}
    <text x="${(i.x+i.w+a.x)/2-4}" y="${i.y+24}" text-anchor="middle" font-size="18" fill="${j}">→</text>
    <text x="${344/2}" y="228" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>
    <text x="${344/2}" y="245" text-anchor="middle" font-size="12.4" fill="${j}">面積：${+l(o).toFixed(3)} → ${+l(s).toFixed(3)}（倍率 ${+(l(s)/l(o)).toFixed(3)}）</text>
  </svg>`,r)}function wt(){let e={x:40,y:26,w:290,h:160,xMin:0,xMax:1,yMax:1},t=[{n:1,c:j,t:`1個`},{n:5,c:D,t:`5個`},{n:20,c:A,t:`20個`}];return G(`${K(344,236,`0から1の一様分布から n 個とったときの最大値の分布関数 x の n 乗。n が増えると曲線は右下に下がり、最大値は1の近くに寄る`)}
    ${[0,.5,1].map(t=>`<text x="${e.x-6}" y="${N(V(e,t)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${t}</text>
      <line x1="${e.x}" y1="${N(V(e,t))}" x2="${e.x+e.w}" y2="${N(V(e,t))}" stroke="#eef2f7" />`).join(``)}
    <line x1="${N(B(e,.8))}" y1="${e.y}" x2="${N(B(e,.8))}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1.1" stroke-dasharray="4 3" />
    ${t.map(({n:t,c:n})=>U(e,e=>e**t,n,0,1,2.2)).join(``)}
    ${t.map(({n:t,c:n,t:r})=>`<circle cx="${N(B(e,.8))}" cy="${N(V(e,.8**t))}" r="3.6" fill="${n}" />
      <text x="${N(B(e,.8)-7)}" y="${N(V(e,.8**t)+(t===20?-2:-5))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${n}">${r} ${(.8**t).toFixed(t===20?3:2)}</text>`).join(``)}
    ${H(e,[0,.2,.4,.6,.8,1])}
    <text x="${e.x+e.w/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">横軸 x／縦軸＝最大値が x 以下になる確率 x^n</text>
  </svg>`,`個数が増えるほど曲線は右下に下がり、最大値は1に寄ります。`)}function Tt(){let e=.5,t={x:14,y:30,w:316,h:150,xMin:1.8,xMax:6.6,yMax:.8},n=t=>{let n=(t-3)/e;return Math.exp(-(n+Math.exp(-n)))/e},r=t=>3-e*Math.log(-Math.log(1-1/t)),i=r(10),a=r(100);return G(`${K(344,240,`年最大水位の分布（ガンベル分布）。上側1%の境目が100年に1度の水位、10%の境目が10年に1度の水位`)}
    ${W(t,n,i,6.6,O,.25)}${W(t,n,a,6.6,A,.45)}
    ${U(t,n,D,1.8,6.6,2.2)}
    ${[{x:i,c:`#b45309`,t:`10年に1度`},{x:a,c:A,t:`100年に1度`}].map(({x:e,c:n,t:r},i)=>`<line x1="${N(B(t,e))}" y1="${t.y+6+i*26}" x2="${N(B(t,e))}" y2="${t.y+t.h}" stroke="${n}" stroke-width="1.3" stroke-dasharray="4 3" />
      <text x="${N(B(t,e)+(i?-4:4))}" y="${t.y+14+i*26}" text-anchor="${i?`end`:`start`}" font-size="12.4" font-weight="700" fill="${n}">${r} ${N(e)}m</text>`).join(``)}
    ${H(t,[2,3,4,5,6])}
    <text x="${t.x+t.w/2}" y="218" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝その年の最大水位（m）</text>
    <text x="${t.x+t.w/2}" y="235" text-anchor="middle" font-size="12.4" fill="${j}">ガンベル分布（位置 3m・尺度 0.5m）の例</text>
  </svg>`,`塗った部分は、その年の最大水位が境目を超える確率で、橙が10%、赤が1%です。`)}function Et(){let e={x:14,y:50,w:316,h:150,xMin:-3,xMax:6,yMax:.5},t=e=>t=>{if(e===0){let e=Math.exp(-t);return e*Math.exp(-e)}let n=1+e*t;if(n<=0)return 0;let r=n**(-1/e);return r**(e+1)*Math.exp(-r)},n=(e,t)=>{if(e===0)return 1-Math.exp(-Math.exp(-t));let n=1+e*t;return n<=0?e<0?0:1:1-Math.exp(-(n**(-1/e)))},r=`${K(344,252,`極値分布の3つの型。ガンベル型は右の裾が指数的に減り、フレシェ型は右の裾が長く、ワイブル型は上限で止まる`)}
    ${W(e,t(.5),4,6,O,.3)}${W(e,t(0),4,6,D,.3)}
    <line x1="${N(B(e,2))}" y1="${e.y}" x2="${N(B(e,2))}" y2="${e.y+e.h}" stroke="${k}" stroke-width="1.2" stroke-dasharray="3 3" />
    ${U(e,t(-.5),k,-3,2,2.2)}
    ${U(e,t(0),D,-3,6,2.2)}
    ${U(e,t(.5),O,-1.95,6,2.2)}
    ${H(e,[-2,0,2,4,6])}
    <text x="2" y="16" font-size="12.4" font-weight="700" fill="${D}">ガンベル型 ξ=0</text>
    <text x="${344/2-6}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">フレシェ型 ξ=0.5</text>
    <text x="342" y="16" text-anchor="end" font-size="12.4" font-weight="700" fill="${k}">ワイブル型 ξ=−0.5</text>
    <text x="${N(B(e,2)+4)}" y="${e.y+12}" font-size="12.4" fill="${k}">上限 2</text>
    <text x="${N(B(e,4.1))}" y="${N(V(e,.1))}" font-size="12.4" fill="#b45309">長い裾</text>
    <text x="${e.x+e.w/2}" y="247" text-anchor="middle" font-size="12.4" fill="${j}">塗り＝4を超える部分（右の裾）</text>
  </svg>`,i=e=>F(n(e,4));return G(r,`4を超える確率は、フレシェ型 ${i(.5)}、ガンベル型 ${i(0)}、ワイブル型 0 です。裾の長い分布の最大値ほど、とびぬけた値が出ます。`)}function Dt(){let e=.7,t={x:92,y:14,w:180,h:180,xMin:-3,xMax:3,yMax:1},n=e=>t.y+t.h/2-e/3*(t.h/2),r=rt(nt(8)),i=Array.from({length:200},()=>{let t=r(),n=r();return[t,e*t+Math.sqrt(1-e*e)*n]}).filter(([e,t])=>Math.abs(e)<3&&Math.abs(t)<3),a=40/R(0),o=[],s=[];for(let e=0;e<=80;e++){let r=-3+6*e/80;o.push(`${N(B(t,r))},${N(t.y+t.h+44-a*R(r))}`),s.push(`${N(t.x-4-a*R(r))},${N(n(r))}`)}return G(`${K(344,262,`相関0.7の2変量正規分布の点と、横軸と縦軸に落とした周辺分布。どちらも標準正規分布の形`)}
    <rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" fill="none" stroke="#e2e8f0" />
    ${i.map(([e,r])=>`<circle cx="${N(B(t,e))}" cy="${N(n(r))}" r="1.8" fill="${j}" fill-opacity="0.5" />`).join(``)}
    <polyline points="${o.join(` `)}" fill="none" stroke="${D}" stroke-width="2.2" />
    <polyline points="${s.join(` `)}" fill="none" stroke="${k}" stroke-width="2.2" />
    <line x1="${t.x}" y1="${t.y+t.h+44}" x2="${t.x+t.w}" y2="${t.y+t.h+44}" stroke="${j}" />
    <line x1="${t.x-4}" y1="${t.y}" x2="${t.x-4}" y2="${t.y+t.h}" stroke="${j}" />
    <text x="${t.x+t.w+6}" y="${t.y+t.h+40}" font-size="12.4" font-weight="700" fill="${D}">X だけ</text>
    <text x="${t.x-50}" y="${t.y+10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">Y だけ</text>
    <text x="${t.x+t.w+6}" y="${t.y+14}" font-size="12.4" fill="${j}">相関</text>
    <text x="${t.x+t.w+6}" y="${t.y+30}" font-size="12.4" fill="${j}">0.7</text>
    <text x="${344/2}" y="258" text-anchor="middle" font-size="12.4" fill="${j}">藍・緑の曲線＝N(0, 1) の密度</text>
  </svg>`,`相関0.7の点を横軸に落としても縦軸に落としても、標準正規分布の形になります。相関は、2つの値の組み合わせ方にだけ表れます。`)}function Ot(){let e={x:40,y:26,w:290,h:160,xMin:0,xMax:1500,yMax:1},t=e=>Math.exp(-e/1e3),n=e=>Math.exp(-e/100);return G(`${K(344,236,`平均寿命1000時間の部品1個が動き続ける確率と、10個が全部動き続ける確率。10個のほうがずっと早く下がる`)}
    ${[0,.5,1].map(t=>`<text x="${e.x-6}" y="${N(V(e,t)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${t}</text>
      <line x1="${e.x}" y1="${N(V(e,t))}" x2="${e.x+e.w}" y2="${N(V(e,t))}" stroke="#eef2f7" />`).join(``)}
    ${U(e,t,D,0,1500,2.2)}${U(e,n,A,0,1500,2.2)}
    ${[{t:100,c:A,g:n},{t:1e3,c:D,g:t}].map(({t,c:n,g:r})=>`<line x1="${N(B(e,t))}" y1="${N(V(e,r(t)))}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${n}" stroke-width="1.1" stroke-dasharray="4 3" />`).join(``)}
    ${H(e,[0,500,1e3,1500])}
    <text x="${N(B(e,560))}" y="${N(V(e,.72))}" font-size="12.4" font-weight="700" fill="${D}">1個（平均1000時間）</text>
    <text x="${N(B(e,240))}" y="${N(V(e,.3))}" font-size="12.4" font-weight="700" fill="${A}">10個とも（平均100時間）</text>
    <text x="${e.x+e.w/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">横軸 時間／縦軸＝まだ1個も壊れていない確率</text>
  </svg>`,`1個なら1000時間後も ${F(t(1e3))} が動いていますが、10個が全部動き続ける確率は300時間で ${F(n(300))} まで下がります。`)}function kt(){let e={x:34,y:30,w:300,h:194,xMin:0,xMax:3,yMax:1},t=t=>e.y+e.h-(Math.max(1,Math.min(6,t))-1)/5*e.h,n=[1101,2202,3303].map(e=>{let t=nt(e),n=0;return Array.from({length:1e3},(e,r)=>(n+=1+Math.floor(t()*6),n/(r+1)))}),r=[D,O,k],i=n.map((n,i)=>`<polyline points="${n.map((n,r)=>`${N(B(e,Math.log10(r+1)))},${N(t(n))}`).join(` `)}" fill="none" stroke="${r[i]}" stroke-width="1.6" />`).join(``),a=Math.sqrt(35/12),o=Array.from({length:61},(e,t)=>10**(t/20)),s=`<polygon points="${[...o.map(n=>`${N(B(e,Math.log10(n)))},${N(t(3.5+2*a/Math.sqrt(n)))}`),...o.reverse().map(n=>`${N(B(e,Math.log10(n)))},${N(t(3.5-2*a/Math.sqrt(n)))}`)].join(` `)}" fill="${j}" fill-opacity="0.16" />`,c=`${K(350,270,`サイコロを振る回数を増やすと、3人それぞれの平均が3.5に近づいていく。灰色の帯（平均のほとんどが入る範囲）は回数とともに細くなる`)}
    ${s}
    ${[1,2,3,4,5,6].map(n=>`<text x="${e.x-6}" y="${N(t(n)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${n}</text>`).join(``)}
    <line x1="${e.x}" y1="${N(t(3.5))}" x2="${e.x+e.w}" y2="${N(t(3.5))}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${e.x+e.w}" y="${e.y-8}" text-anchor="end" font-size="12.4" fill="${A}">赤の点線＝期待値 3.5</text>
    ${i}
    <line x1="${e.x}" y1="${e.y+e.h}" x2="${e.x+e.w}" y2="${e.y+e.h}" stroke="${j}" />
    ${[[0,`1`],[1,`10`],[2,`100`],[3,`1000`]].map(([t,n])=>`<text x="${N(B(e,t))}" y="${e.y+e.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${n}</text>`).join(``)}
    <text x="${e.x+e.w/2}" y="264" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝振った回数（10倍ごと）／縦軸＝目の平均</text>
  </svg>`,l=e=>n.map(t=>t[e-1].toFixed(2)).join(`・`);return G(c,`線は3人それぞれの平均の推移（乱数で振ったシミュレーション）。緑の人は最初の6回が ${((e,t)=>{let n=nt([1101,2202,3303][e]);return Array.from({length:t},()=>1+Math.floor(n()*6)).join(`・`)})(2,6)} と偏って平均が2を下回り、10回目でも3人は ${l(10)} とばらばらですが、1000回目は ${l(1e3)} です。灰色の帯は平均の約95%が入る範囲で、100回で ${(e=>`${(3.5-2*a/Math.sqrt(e)).toFixed(2)}〜${(3.5+2*a/Math.sqrt(e)).toFixed(2)}`)(100)} です。`)}function At(){let e={x:14,y:30,w:316,h:170,xMin:0,xMax:3,yMax:3.6},t=e=>t=>t<=0?e===1?1:0:e*ve(e)(e*t),n=[{n:1,c:j,lx:.3,t:`n = 1（元の分布）`},{n:4,c:k,lx:.75,t:`n = 4`},{n:16,c:O,lx:.94,t:`n = 16`},{n:64,c:D,lx:.985,t:`n = 64`}];return G(`${K(344,250,`指数分布から n 個とった平均の分布。n が増えると山の幅が縮んで期待値の1に集まり、形は右に歪んだ形から左右対称の釣鐘形に変わる`)}
    <line x1="${N(B(e,1))}" y1="${e.y-6}" x2="${N(B(e,1))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(e,1)+4)}" y="${e.y+4}" font-size="12.4" fill="${A}">期待値 1</text>
    ${n.map(({n,c:r})=>U(e,t(n),r,.001,3,n===64?2.2:1.8)).join(``)}
    <text x="${N(B(e,1.7))}" y="${N(V(e,.45))}" font-size="12.4" font-weight="700" fill="${j}">${n[0].t}</text>
    <text x="${N(B(e,.55))}" y="${N(V(e,1.05))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${k}">${n[1].t}</text>
    <text x="${N(B(e,1.26))}" y="${N(V(e,t(16)(.94))+4)}" font-size="12.4" font-weight="700" fill="${(e=>e===O?`#b45309`:e)(O)}">${n[2].t}</text>
    <text x="${N(B(e,1.13))}" y="${N(V(e,t(64)(.985))+8)}" font-size="12.4" font-weight="700" fill="${D}">${n[3].t}</text>
    ${H(e,[0,.5,1,1.5,2,2.5,3])}
    <text x="${344/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝n 個の平均の値</text>
  </svg>`,`灰色が元の指数分布。元の分布は σ = 1 なので、平均の標準偏差は 1/√n で、n = 64 では 0.125 です。`)}function jt(){let e=`df-arrow`,t=(e,t,n,r,i,a)=>`<rect x="${N(e-n/2)}" y="${N(t-24)}" width="${n}" height="48" rx="8" fill="#fff" stroke="${r}" stroke-width="2" />
    <text x="${e}" y="${t-4}" text-anchor="middle" font-size="14" font-weight="700" fill="${r}">${i}</text>
    <text x="${e}" y="${t+14}" text-anchor="middle" font-size="12.1" fill="${j}">${a}</text>`,n=(t,n,r,i)=>`<line x1="${t}" y1="${n}" x2="${r}" y2="${i}" stroke="${M}" stroke-width="1.6" marker-end="url(#${e})" />`;return G(`${K(344,300,`3つの分布の組み立て。標準正規分布 Z を2乗して k 個足すとカイ二乗分布、Z をカイ二乗分布を自由度で割った値の平方根で割ると t 分布、自由度で割った2つのカイ二乗分布の比が F 分布。t 分布を2乗すると分子の自由度1の F 分布`)}
    <defs><marker id="${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    ${t(172,32,190,M,`標準正規分布 Z`,`N(0, 1)`)}
    ${n(172,57,172,100)}
    <text x="180" y="83" font-size="12.1" fill="${M}">2乗して k 個足す</text>
    ${t(172,126,190,k,`カイ二乗分布 χ²(k)`,`例：(n−1)s² / σ²`)}
    ${n(120,151,92,210)}
    ${n(224,151,252,210)}
    <path d="M77,40 C14,60 14,170 66,210" fill="none" stroke="${M}" stroke-width="1.6" marker-end="url(#${e})" />
    <text x="34" y="120" font-size="12.1" fill="${M}">Z を</text>
    <text x="34" y="136" font-size="12.1" fill="${M}">分子に</text>
    <text x="104" y="172" text-anchor="end" font-size="12.1" fill="${M}">÷ √(χ²/k)</text>
    <text x="242" y="172" font-size="12.1" fill="${M}">χ²/k の比</text>
    ${t(86,236,150,D,`t 分布 t(k)`,`例：平均を s で標準化`)}
    ${t(258,236,150,O,`F 分布 F(k₁, k₂)`,`例：2つの s² の比`)}
    <path d="M86,262 V276 H258 V262" fill="none" stroke="${A}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="172" y="295" text-anchor="middle" font-size="12.1" fill="${A}">t(k)² = F(1, k)</text>
  </svg>`,`3つとも Z から作れます。t と F で割る2つの量は、互いに独立であることが条件です。`)}function Mt(){let e=2.262,t={x:14,y:30,w:316,h:170,xMin:-4,xMax:8,yMax:.42},n=e=>e<=0?0:Math.exp((9/2-1)*Math.log(e)-e/2-9/2*Math.log(2)-L(9/2)),r=e=>Math.exp(-e*e/2)/Math.sqrt(2*Math.PI),i=(e,t,n,r)=>{let i=(n-t)/r,a=e(t)+e(n);for(let n=1;n<r;n++)a+=e(t+n*i)*(n%2?4:2);return a*i/3},a=e=>t=>i(i=>{let a=Math.sqrt(i/9);return r(t*a-e)*a*n(i)},1e-6,60,300),o=t=>i(a(t),e,14,120),s=[{d:0,c:j,lx:-1.9,t:`δ = 0`},{d:2,c:k,lx:.2,t:`δ = 2`},{d:3,c:D,lx:4.6,t:`δ = 3`}];return G(`${K(344,250,`自由度9の t 分布と非心度2・3の非心 t 分布。非心度が大きいほど山が右へずれ、2.262 より右の面積が増える`)}
    ${W(t,a(3),e,8,D,.16)}
    <line x1="${N(B(t,e))}" y1="${t.y-6}" x2="${N(B(t,e))}" y2="${t.y+t.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(t,e)+4)}" y="${t.y+4}" font-size="12.4" fill="${A}">2.262</text>
    ${s.map(({d:e,c:n})=>U(t,a(e),n,-4,8,2)).join(``)}
    <text x="${N(B(t,-1.6))}" y="${N(V(t,.36))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${j}">${s[0].t}</text>
    <text x="${N(B(t,1))}" y="${N(V(t,.4))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${k}">${s[1].t}</text>
    <text x="${N(B(t,4.4))}" y="${N(V(t,.28))}" font-size="12.4" font-weight="700" fill="${D}">${s[2].t}</text>
    ${H(t,[-4,-2,0,2,4,6,8])}
    <text x="${344/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝T の値（自由度9）</text>
  </svg>`,`δ = 0 が普通の t 分布です。2.262 を超える確率は、δ = 0 で ${F(o(0),1)}（右側だけ。左右合わせると5%）、δ = 2 で ${F(o(2),0)}、δ = 3 で ${F(o(3),0)} です。`)}var Nt=(e,t,n,r=400)=>{let i=(n-t)/r,a=e(t)+e(n);for(let n=1;n<r;n++)a+=e(t+n*i)*(n%2?4:2);return a*i/3},Pt=e=>t=>t<=0?0:Math.exp((e/2-1)*Math.log(t)-t/2-e/2*Math.log(2)-L(e/2)),Ft=e=>t=>Math.exp(L((e+1)/2)-L(e/2)-.5*Math.log(e*Math.PI)-(e+1)/2*Math.log(1+t*t/e)),It=(e,t)=>n=>n<=0?0:Math.exp(L((e+t)/2)-L(e/2)-L(t/2)+e/2*Math.log(e/t)+(e/2-1)*Math.log(n)-(e+t)/2*Math.log(1+e*n/t));function Lt(){let e=9*.07**2/.05**2,t={x:14,y:30,w:316,h:150,xMin:0,xMax:30,yMax:.115},n=Pt(9),r=Nt(n,e,80);return G(`${K(344,226,`自由度9のカイ二乗分布。観測値17.64より右の面積が約4%`)}
    ${W(t,n,e,30,A,.4)}${U(t,n,D,.01,30,2.2)}
    <line x1="${N(B(t,e))}" y1="${t.y+10}" x2="${N(B(t,e))}" y2="${t.y+t.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(t,e)+4)}" y="${t.y+20}" font-size="12.4" font-weight="700" fill="${A}">観測値 ${e.toFixed(2)}</text>
    <text x="${N(B(t,21))}" y="${N(V(t,.03))}" font-size="12.4" font-weight="700" fill="${A}">右の面積 ${F(r)}</text>
    ${H(t,[0,5,10,15,20,25,30])}
    <text x="${t.x+t.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">χ²(9)：σ が 0.05 のままのときの (n−1)s²/σ² の分布</text>
  </svg>`,`σ = 0.05 のままなら、10本の (n−1)s²/σ² はこの山のどこかに出ます。赤く塗った部分が、観測値 17.64 より右に出る確率です。`)}function Rt(){let e=3.4,t=11.07,n={x:14,y:34,w:316,h:150,xMin:0,xMax:16,yMax:.17},r=Pt(5),i=Nt(r,e,60);return G(`${K(344,230,`自由度5のカイ二乗分布。観測値3.4は山の真ん中にあり、右の面積は約64%。棄却の境目11.07より右は5%`)}
    ${W(n,r,e,16,D,.12)}${W(n,r,t,16,A,.5)}${U(n,r,D,.01,16,2.2)}
    <line x1="${N(B(n,e))}" y1="${n.y}" x2="${N(B(n,e))}" y2="${n.y+n.h}" stroke="${D}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(n,e)+4)}" y="${n.y-12}" font-size="12.4" font-weight="700" fill="${D}">観測 3.4</text>
    <text x="${N(B(n,e)+4)}" y="${n.y+3}" font-size="12.4" fill="${D}">右の面積 ${F(i)}（P値）</text>
    <line x1="${N(B(n,t))}" y1="${n.y+60}" x2="${N(B(n,t))}" y2="${n.y+n.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(n,t))}" y="${n.y+54}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">境目 11.07</text>
    <text x="${N(B(n,13.2))}" y="${N(V(n,.03))}" text-anchor="middle" font-size="12.4" fill="${A}">右の5%で棄却</text>
    ${H(n,[0,2,4,6,8,10,12,14,16])}
    <text x="${n.x+n.w/2}" y="226" text-anchor="middle" font-size="12.4" fill="${j}">χ²(5)：公正なサイコロで60回投げたときの χ² の分布</text>
  </svg>`,`公正なサイコロでも、χ² はこの山のどこかに出ます。観測した 3.4 は山の頂上付近で、これ以上のずれは公正でも約${Math.round(i*100)}%の確率で起こります。`)}function zt(e){let t=Ft(e),n=1.5,r=15;for(let e=0;e<50;e++){let e=(n+r)/2;Nt(t,e,80,800)>.025?n=e:r=e}return(n+r)/2}var Bt=e=>{let t=zt(e-2);return t/Math.sqrt(t*t+e-2)};function Vt(){let e=.45,t={x:34,y:18,w:300,h:176,xMin:5,xMax:60,yMax:1},n=[];for(let e=5;e<=60;e+=1)n.push(e);let r=n.map(e=>`${N(B(t,e))},${N(V(t,Bt(e)))}`),i=`${N(B(t,60))},${N(V(t,1))} ${N(B(t,5))},${N(V(t,1))}`,a=Bt(10),o=Bt(20);return G(`${K(344,250,`人数ごとに、5%で棄却する相関係数の境目。20人では0.444で r=0.45 はわずかに上、10人では0.632で r=0.45 は下`)}
    <polygon points="${r.join(` `)} ${i}" fill="${A}" fill-opacity="0.12" />
    ${[0,.2,.4,.6,.8,1].map(e=>`<line x1="${t.x}" y1="${N(V(t,e))}" x2="${t.x+t.w}" y2="${N(V(t,e))}" stroke="${j}" stroke-width="0.4" stroke-dasharray="2 3" /><text x="${t.x-4}" y="${N(V(t,e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <polyline points="${r.join(` `)}" fill="none" stroke="${A}" stroke-width="2.2" />
    <line x1="${t.x}" y1="${N(V(t,e))}" x2="${t.x+t.w}" y2="${N(V(t,e))}" stroke="${D}" stroke-width="1.3" stroke-dasharray="5 3" />
    <text x="${t.x+t.w}" y="${N(V(t,e)+15)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${D}">r = 0.45</text>
    <circle cx="${N(B(t,10))}" cy="${N(V(t,e))}" r="4.5" fill="#fff" stroke="${D}" stroke-width="2" />
    <circle cx="${N(B(t,20))}" cy="${N(V(t,e))}" r="4.5" fill="${D}" />
    <text x="${N(B(t,10)+6)}" y="${N(V(t,a)-6)}" font-size="12.4" fill="${A}">10人：${a.toFixed(3)}</text>
    <text x="${N(B(t,20)+4)}" y="${N(V(t,e)-8)}" font-size="12.4" fill="${A}">20人：${o.toFixed(3)}</text>
    <text x="${N(B(t,42))}" y="${N(V(t,.78))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">曲線より上で棄却</text>
    ${H(t,[5,10,20,30,40,50,60])}
    <text x="${t.x+t.w/2}" y="228" text-anchor="middle" font-size="12.4" fill="${j}">人数 n</text>
    <text x="${t.x+t.w/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">縦軸：両側5%で棄却する |r| の境目</text>
  </svg>`,`塗った点は20人、白い点は10人で、どちらも r = 0.45 です。人数が増えるほど、境目は0に近づきます。`)}function Ht(e,t){let n=1,r=1;for(let i=0;i<400&&(r*=(.5+i)*(.5+i)/((e+i)*(i+1))*t,n+=r,!(Math.abs(r)<1e-12));i++);return n}var Ut=(e,t)=>n=>{if(n<=-1||n>=1)return 0;let r=Math.log(e-2)+L(e-1)-.5*Math.log(2*Math.PI)-L(e-.5);return Math.exp(r+(e-1)/2*Math.log(1-t*t)+(e-4)/2*Math.log(1-n*n)-(e-1.5)*Math.log(1-t*n))*Ht(e-.5,(1+t*n)/2)};function Wt(){let e={x:14,y:52,w:316,h:110,xMin:-1,xMax:1,yMax:6},t={x:14,y:226,w:316,h:100,xMin:-1.2,xMax:2.2,yMax:1.8},n=Ut(20,0),r=Ut(20,.8),i=e=>t=>{let n=Math.tanh(t);return e(n)*(1-n*n)},a=Math.atanh(.8);return G(`${K(344,372,`20人の相関係数の分布。rの目盛りではρ=0.8の山が右に詰まって左に裾を引くが、zに変換すると2つの山は同じ幅になる`)}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${M}">r の目盛り</text>
    <text x="2" y="30" font-size="12.4" fill="${j}">20人の r の分布：ρ = 0（灰）と ρ = 0.8（藍）</text>
    ${W(e,n,-.99,.99,j,.18)}${U(e,n,j,-.99,.99,2)}
    ${W(e,r,-.2,.995,D,.15)}${U(e,r,D,-.2,.995,2.2)}
    <line x1="${N(B(e,1))}" y1="${e.y}" x2="${N(B(e,1))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${N(B(e,1))}" y="${e.y-6}" text-anchor="end" font-size="12.4" fill="${A}">上限 1</text>
    <line x1="${N(B(e,.62))}" y1="${N(V(e,2.7))}" x2="${N(B(e,.66))}" y2="${N(V(e,.9))}" stroke="${D}" stroke-width="1" /><text x="${N(B(e,.64))}" y="${N(V(e,3))}" text-anchor="end" font-size="12.4" fill="${D}">左に裾を引く</text>
    ${H(e,[-1,-.5,0,.5,1])}
    <text x="2" y="${t.y-16}" font-size="12.4" font-weight="700" fill="${M}">z = ½ log{(1+r)/(1−r)} の目盛り</text>
    ${W(t,i(n),-1.2,1.2,j,.18)}${U(t,i(n),j,-1.2,1.2,2)}
    ${W(t,i(r),-.2,2.2,D,.15)}${U(t,i(r),D,-.2,2.2,2.2)}
    <text x="${N(B(t,a))}" y="${N(V(t,1.72))}" text-anchor="middle" font-size="12.4" fill="${D}">中心 ${a.toFixed(3)}</text>
    ${H(t,[-1,0,1,2])}
    <text x="${t.x+t.w/2}" y="368" text-anchor="middle" font-size="12.4" fill="${j}">どちらの山も幅（標準偏差）は 1/√17 ≈ ${(1/Math.sqrt(17)).toFixed(2)} ほど</text>
  </svg>`,`上：ρ = 0.8 の r は上限1に押しつけられ、幅が狭く左に裾を引きます。下：z に変換すると、2つの山は同じ幅の左右対称に近い形になります。`)}function Gt(){let e=5/(6/Math.sqrt(10)),t={x:14,y:30,w:316,h:150,xMin:1.5,xMax:4.5,yMax:.14},n=Ft(9),r=e=>R(e),i=2*Nt(n,e,40),a=2*(1-z(e));return G(`${K(344,236,`自由度9のt分布と標準正規分布の右の裾を拡大。2.64より右の面積は t の方が大きい`)}
    ${W(t,n,e,4.5,A,.3)}${W(t,r,e,4.5,j,.45)}
    ${U(t,r,j,1.5,4.5,1.8,`4 3`)}${U(t,n,D,1.5,4.5,2.2)}
    <line x1="${N(B(t,e))}" y1="${t.y+30}" x2="${N(B(t,e))}" y2="${t.y+t.h}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${N(B(t,e)+4)}" y="${t.y+40}" font-size="12.4" font-weight="700" fill="${A}">T = ${e.toFixed(2)}</text>
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${D}">t(9)：両側 ${F(i)}</text>
    <text x="342" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="${j}">N(0, 1)（点線・灰）：両側 ${F(a)}</text>
    ${H(t,[1.5,2,2.5,3,3.5,4,4.5])}
    <text x="${t.x+t.w/2}" y="214" text-anchor="middle" font-size="12.4" fill="${j}">右の裾だけを拡大（左の裾も同じ形）</text>
    <text x="${t.x+t.w/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">薬の効果が無いときの T の分布</text>
  </svg>`,`裾を拡大すると、t(9)（藍）は正規分布（灰の点線）より高く、2.64 より右の面積（赤）も正規分布の面積（灰）より大きいことが分かります。`)}function Kt(){let e={x:14,y:30,w:316,h:150,xMin:0,xMax:4,yMax:.85},t=It(10,15),n=Nt(t,2,60,2e3);return G(`${K(344,226,`F(10,15) 分布。2.0より右の面積は約11%`)}
    ${W(e,t,2,4,A,.4)}${U(e,t,D,.01,4,2.2)}
    <line x1="${N(B(e,1))}" y1="${e.y}" x2="${N(B(e,1))}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" stroke-dasharray="2 3" />
    <line x1="${N(B(e,2))}" y1="${e.y+10}" x2="${N(B(e,2))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(e,2)+4)}" y="${e.y+20}" font-size="12.4" font-weight="700" fill="${A}">観測した比 2.0</text>
    <text x="${N(B(e,2.55))}" y="${N(V(e,.16))}" font-size="12.4" font-weight="700" fill="${A}">右の面積 ${F(n)}</text>
    ${H(e,[0,1,2,3,4])}
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">F(10, 15)：母分散が等しいときの s₁²/s₂² の分布</text>
  </svg>`,`母分散が等しくても、標本分散の比は1（点線）のまわりで大きくばらつきます。赤く塗った部分が、比が2.0以上になる確率です。`)}function qt(){let e=2.262,t=e*e,n=Ft(9),r=It(1,9),i=2*Nt(n,e,60,2e3),a=Nt(r,t,400,8e3),o=.01;for(;r(o)>.41;)o+=.005;let s={x:14,y:30,w:316,h:106,xMin:-4,xMax:4,yMax:.42},c={x:14,y:226,w:316,h:106,xMin:0,xMax:10,yMax:.42},l=(e,t,n,r)=>`<line x1="${N(B(e,t))}" y1="${e.y+18}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${N(B(e,t)+(r===`end`?-4:4))}" y="${e.y+28}" text-anchor="${r}" font-size="12.4" font-weight="700" fill="${A}">${n}</text>`;return G(`${K(344,360,`上は自由度9のt分布で、2.262より外側の左右の裾が合わせて5%。2乗すると左右が重なり、下のF(1,9)分布の5.12より右の裾5%になる`)}
    <defs><marker id="tf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${D}">t(9)：左右の裾を合わせて ${F(i)}</text>
    ${W(s,n,-4,-e,A,.7)}${W(s,n,e,4,A,.7)}${U(s,n,D,-4,4,2.2)}
    ${l(s,-e,`−2.262`,`end`)}${l(s,e,`2.262`,`start`)}
    <text x="${N(B(s,-3.3))}" y="${N(V(s,.07))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">${F(i/2)}</text>
    <text x="${N(B(s,3.3))}" y="${N(V(s,.07))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">${F(i/2)}</text>
    ${H(s,[-4,-2,0,2,4])}
    <line x1="${344/2}" y1="164" x2="${344/2}" y2="194" stroke="${M}" stroke-width="1.6" marker-end="url(#tf-arrow)" />
    <text x="182" y="176" font-size="12.4" fill="${M}">2乗する</text>
    <text x="182" y="192" font-size="12.4" fill="${j}">−3 も 3 も 9 になる</text>
    <text x="2" y="210" font-size="12.4" font-weight="700" fill="${O}">F(1, 9)：右の裾 ${F(a)}</text>
    ${W(c,r,t,10,A,.7)}${U(c,r,O,o,10,2.2)}
    ${l(c,t,`2.262² = `+t.toFixed(2),`start`)}
    <text x="${N(B(c,7.6))}" y="${N(V(c,.08))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">右の裾 ${F(a)}</text>
    ${H(c,[0,2,4,6,8,10])}
  </svg>`,`2乗すると、絶対値が同じ左右の値が同じ1つの値になります。t の左右の裾（合わせて ${F(i,0)}）が重なって、F(1, 9) の右の裾（${F(a,0)}）になります。`)}function Jt(){let e={x:74,y:30,w:252,h:124,xMin:50,xMax:90,yMax:1},t=`df3-arrow`,n=[{n:`1人目`,v:60,c:D,t:`60点（差 −10）`},{n:`2人目`,v:74,c:D,t:`74点（差 +4）`},{n:`3人目`,v:76,c:A,t:`差は +6 に決まる`}],r=B(e,70),i=n.map((n,i)=>{let a=58+i*38,o=B(e,n.v),s=`<line x1="${N(r)}" y1="${a}" x2="${N(o+(n.v<70?7:-7))}" y2="${a}" stroke="${n.c}" stroke-width="1.8" marker-end="url(#${i===2?t+`-r`:t})" />`,c=i===2?`<circle cx="${N(o)}" cy="${a}" r="6" fill="#fff" stroke="${n.c}" stroke-width="2.2" />`:`<circle cx="${N(o)}" cy="${a}" r="6" fill="${n.c}" />`,l=n.v<70?o-10:r+6,u=n.v<70?`end`:`start`;return`<text x="4" y="${a+4}" font-size="12.4" font-weight="700" fill="${n.c}">${n.n}</text>
    ${s}${c}
    <text x="${N(l)}" y="${a-10}" text-anchor="${u}" font-size="12.4" fill="${n.c}">${n.t}</text>`}).join(``);return G(`${K(344,206,`3人の点数の平均が70点のとき、1人目60点と2人目74点が分かると、差の合計が0になるよう3人目の差は+6に決まり76点になる`)}
    <defs><marker id="${t}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${D}" /></marker><marker id="${t}-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${A}" /></marker></defs>
    <line x1="${N(r)}" y1="30" x2="${N(r)}" y2="${e.y+e.h}" stroke="${M}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(r)}" y="22" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">平均 70</text>
    ${i}
    ${H(e,[50,60,70,80,90])}
    <text x="${344/2}" y="202" text-anchor="middle" font-size="12.4" fill="${j}">差の合計は必ず0。自由に動けるのは2人分</text>
  </svg>`,`平均からの差は、足すと必ず0になります。2人分の差（−10 と +4）が決まると、3人目の差は +6 に決まります。`)}function Yt(){let e=[-4,-2,0,3,4,5,8,10,12,14],t=e.length,n=(n,r,i,a,o,s,c)=>{let l=e.map(e=>e*r),u=l.reduce((e,t)=>e+t,0)/t,d=Math.sqrt(l.reduce((e,t)=>e+(t-u)**2,0)/(t-1)),f=u/(d/Math.sqrt(t)),p={x:14,y:n+30,w:316,h:80,xMin:o,xMax:s,yMax:1},m=e=>N(B(p,e)),h=n+66,g=n+92;return`<text x="2" y="${n+16}" font-size="12.4" font-weight="700" fill="${a}">${i}</text>
    <text x="342" y="${n+16}" text-anchor="end" font-size="13.2" font-weight="700" fill="${A}">T = ${f.toFixed(2)}</text>
    <line x1="${m(0)}" y1="${n+36}" x2="${m(0)}" y2="${p.y+p.h}" stroke="${j}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(p,0)-4)}" y="${n+44}" text-anchor="end" font-size="12.4" fill="${j}">μ = 0</text>
    <line x1="${m(u)}" y1="${n+36}" x2="${m(u)}" y2="${p.y+p.h}" stroke="${a}" stroke-width="1.6" />
    <text x="${N(B(p,u)+4)}" y="${n+44}" font-size="12.4" font-weight="700" fill="${a}">x̄ = ${I(u)}</text>
    ${l.map(e=>`<circle cx="${m(e)}" cy="${h}" r="4.5" fill="${a}" fill-opacity="0.75" />`).join(``)}
    <line x1="${m(u)}" y1="${g}" x2="${m(u+d)}" y2="${g}" stroke="${M}" stroke-width="1.6" />
    <line x1="${m(u+d)}" y1="${g-5}" x2="${m(u+d)}" y2="${g+5}" stroke="${M}" stroke-width="1.6" />
    <text x="${N(B(p,u+d)+5)}" y="${g+4}" font-size="12.4" fill="${M}">s = ${I(d)}</text>
    ${H(p,c)}`};return G(`${K(344,286,`上は薬の例の10人のデータで平均5、標準偏差6、T は2.64。下は散らばりが5倍の母集団から取った場合で、データ全体が5倍に伸び、平均25、標準偏差30になるが、T は同じ2.64`)}
    ${n(0,1,`薬の例の10人（mmHg）`,D,-10,20,[-10,-5,0,5,10,15,20])}
    ${n(146,5,`散らばりが5倍の母集団なら`,k,-50,100,[-50,-25,0,25,50,75,100])}
  </svg>`,`下の目盛りは上の5倍です。データは全体が5倍に伸びるだけで、同じ形に見えます。平均のずれも s も5倍になるので、比の T は変わりません。`)}function Xt(){let e=[{name:`畑1`,order:[`B`,`A`,`C`],y:{A:20,B:23,C:23},shade:.12},{name:`畑2`,order:[`C`,`B`,`A`],y:{A:26,B:27,C:29},shade:.24},{name:`畑3`,order:[`A`,`C`,`B`],y:{A:27,B:30,C:33},shade:.36},{name:`畑4`,order:[`B`,`C`,`A`],y:{A:31,B:34,C:35},shade:.48}],t={A:D,B:O,C:A},n=e.map((e,n)=>{let r=30+n*52,i=(e.y.A+e.y.B+e.y.C)/3,a=e.order.map((n,i)=>{let a=52+i*70;return`<rect x="${a}" y="${r}" width="66" height="44" rx="4" fill="#fff" stroke="${t[n]}" stroke-width="2" />
      <text x="${a+66/2}" y="${r+19}" text-anchor="middle" font-size="14" font-weight="700" fill="${t[n]}">${n}</text>
      <text x="${a+66/2}" y="${r+36}" text-anchor="middle" font-size="12.4" fill="${M}">${e.y[n]} kg</text>`}).join(``);return`<rect x="46" y="${r-4}" width="218" height="52" rx="6" fill="${k}" fill-opacity="${e.shade}" />
    <text x="4" y="${r+44/2+4}" font-size="12.4" font-weight="700" fill="${M}">${e.name}</text>
    ${a}
    <text x="276" y="${r+44/2+4}" font-size="12.4" fill="${j}">平均 ${I(i)}</text>`}).join(``);return G(`${K(344,250,`4枚の畑それぞれを3区画に分け、肥料A・B・Cをくじで1区画ずつ割り当てた配置。下の畑ほど土が良く収量が多い`)}
    <text x="4" y="16" font-size="12.4" fill="${j}">色が濃い畑ほど土が良い</text>
    ${n}
  </svg>`,`どの畑にも A・B・C が1つずつ入り、畑の中の並びはくじで決めます。土の良い畑に特定の肥料が集まらないので、畑の違いは肥料の比較に偏りを生みません。`)}function Zt(){let e=e=>e/243.7*316,t=(t,n)=>{let r=14;return n.map(n=>{let i=e(n.v),a=`<rect x="${N(r)}" y="${t}" width="${N(i)}" height="34" fill="${n.c}" fill-opacity="0.8" />`+(i>75?`<text x="${N(r+i/2)}" y="${t+22}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">${n.t} ${n.v}</text>`:``);return r+=i,a}).join(``)};return G(`${K(344,228,`平方和の分け方。畑を無視すると畑の違い206.3が誤差に入り誤差は211.0、畑をブロックにすると誤差は4.7だけになる`)}
    <text x="14" y="18" font-size="12.4" font-weight="700" fill="${M}">畑を無視した一元配置</text>
    ${t(26,[{v:32.7,c:O,t:`肥料`},{v:211,c:j,t:`誤差`}])}
    <text x="14" y="80" font-size="12.4" fill="${j}">肥料（橙）32.7、誤差の平均平方 ${I(211)}÷9＝23.4 → F＝0.70</text>
    <text x="14" y="122" font-size="12.4" font-weight="700" fill="${M}">畑をブロックにした二元配置</text>
    ${t(130,[{v:32.7,c:O,t:`肥料`},{v:206.3,c:k,t:`畑`},{v:4.7,c:j,t:`誤差`}])}
    <line x1="${N(330-e(4.7)/2)}" y1="166" x2="${N(320)}" y2="180" stroke="${j}" stroke-width="1" />
    <text x="330" y="192" text-anchor="end" font-size="12.4" fill="${j}">誤差 4.7</text>
    <text x="14" y="214" font-size="12.4" fill="${j}">肥料（橙）32.7、誤差の平均平方 4.7÷6＝0.78 → F＝21.0</text>
  </svg>`,`棒の長さは平方和で、どちらも合計 243.7 です。肥料の分（橙）は同じなのに、畑を無視すると畑の違い（緑）が誤差（灰）に入り、肥料の差が埋もれます。`)}function Qt(){let e={x:14,y:30,w:316,h:170,xMin:0,xMax:1,yMax:5.2},t=e=>Math.exp(L(6)-L(e)-L(5-e+1)),n=e=>n=>t(e)*n**(e-1)*(1-n)**(5-e),r=[{k:1,c:j,x:.06,y:4.3,a:`start`,t:`1番目（最小）`},{k:2,c:k,x:.25,y:2.35,a:`middle`,t:`2番目`},{k:3,c:D,x:.5,y:2.1,a:`middle`,t:`3番目（中央値）`},{k:4,c:`#b45309`,x:.75,y:2.35,a:`middle`,t:`4番目`},{k:5,c:A,x:.94,y:4.3,a:`end`,t:`5番目（最大）`}];return G(`${K(344,250,`0から1の一様分布から5個とったときの、小さい方から1番目から5番目の値の分布。1番目は0の近く、5番目は1の近くに山があり、3番目の中央値は0.5を中心に左右対称`)}
    ${r.map(({k:t,c:r})=>U(e,n(t),r,5e-4,.9995,2)).join(``)}
    ${r.map(({c:t,x:n,y:r,a:i,t:a})=>`<text x="${N(B(e,n))}" y="${N(V(e,r))}" text-anchor="${i}" font-size="12.4" font-weight="700" fill="${t}">${a}</text>`).join(``)}
    ${H(e,[0,.2,.4,.6,.8,1])}
    <text x="${344/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝小さい方から k 番目の値</text>
  </svg>`,`5個の値は 0 から 1 をおよそ6等分する位置に並び、k 番目の値の期待値は k/6 です。端の2つ（最小・最大）は端に張りつき、中央値は広がります。`)}function $t(){let e=[{x:62,c:k},{x:112,c:k},{x:172,c:D},{x:236,c:O},{x:290,c:O}];return G(`${K(344,210,`5個のうち3番目の値が x に来るのは、2個が x より小さく、1個が x のあたりにあり、2個が x より大きいとき`)}
    <rect x="20" y="58" width="142" height="48" rx="6" fill="${k}" fill-opacity="0.08" />
    <rect x="182" y="58" width="142" height="48" rx="6" fill="${O}" fill-opacity="0.08" />
    <line x1="20" y1="92" x2="324" y2="92" stroke="${j}" stroke-width="1.2" />
    <line x1="172" y1="52" x2="172" y2="104" stroke="${D}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="172" y="48" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">x</text>
    ${e.map(({x:e,c:t})=>`<circle cx="${e}" cy="92" r="7" fill="${t}" />`).join(``)}
    <text x="${182/2}" y="76" text-anchor="middle" font-size="12.4" fill="${k}">x より小さい</text>
    <text x="${506/2}" y="76" text-anchor="middle" font-size="12.4" fill="#b45309">x より大きい</text>
    <text x="${182/2}" y="126" text-anchor="middle" font-size="13.2" font-weight="700" fill="${k}">2個：F(x)²</text>
    <text x="172" y="148" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">1個：f(x)</text>
    <text x="${506/2}" y="126" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">2個：{1−F(x)}²</text>
    <text x="${344/2}" y="180" text-anchor="middle" font-size="12.4" fill="${M}">どの2個・どの1個・どの2個にするかの分け方</text>
    <text x="${344/2}" y="198" text-anchor="middle" font-size="12.4" fill="${M}">5! ÷ (2! × 1! × 2!) ＝ 30 通り</text>
  </svg>`,`5個のうち3番目（中央値）が x に来るときの例です。3つの組の確率を掛け、分け方の数 30 を掛けたものが密度になります。`)}function en(){let e=Math.sqrt(3),t={x:14,y:30,w:316,h:96,xMin:-2.6,xMax:2.6,yMax:.46},n={x:14,y:196,w:316,h:106,xMin:-1.3,xMax:1.3,yMax:2.1},r=1/(2*e),i=R(0),a=1/(10*i),o=1/(10*r);return G(`${K(344,340,`分散が同じ1の正規分布と一様分布。真ん中の密度は正規分布0.40、一様分布0.29。25個の中央値の分布は、正規分布からのほうが細い。点線は25個の平均の分布（標準偏差0.20）`)}
    <text x="${t.x}" y="${t.y-12}" font-size="12.4" font-weight="700" fill="${M}">元の分布（どちらも平均0・分散1）</text>
    ${U(t,e=>R(e),D)}
    ${(t=>`<polyline points="${N(B(t,-2.6))},${N(V(t,0))} ${N(B(t,-e))},${N(V(t,0))} ${N(B(t,-e))},${N(V(t,r))} ${N(B(t,e))},${N(V(t,r))} ${N(B(t,e))},${N(V(t,0))} ${N(B(t,2.6))},${N(V(t,0))}" fill="none" stroke="#b45309" stroke-width="2" />`)(t)}
    <circle cx="${N(B(t,0))}" cy="${N(V(t,i))}" r="3.5" fill="${D}" />
    <circle cx="${N(B(t,0))}" cy="${N(V(t,r))}" r="3.5" fill="#b45309" />
    <text x="${N(B(t,.12))}" y="${N(V(t,i)-4)}" font-size="12.4" fill="${D}">f(m) = 0.40</text>
    <text x="${N(B(t,0))}" y="${N(V(t,.12))}" text-anchor="middle" font-size="12.4" fill="#b45309">f(m) = 0.29</text>
    <text x="${N(B(t,-2.5))}" y="${N(V(t,.37))}" font-size="12.4" font-weight="700" fill="${D}">正規</text>
    <text x="${N(B(t,2.5))}" y="${N(V(t,.37))}" text-anchor="end" font-size="12.4" font-weight="700" fill="#b45309">一様</text>
    ${H(t,[-2,-1,0,1,2])}
    <text x="${n.x}" y="${n.y-12}" font-size="12.4" font-weight="700" fill="${M}">25個の中央値 M の分布</text>
    ${U(n,e=>R(e,0,a),D)}
    ${U(n,e=>R(e,0,o),`#b45309`)}
    ${U(n,e=>R(e,0,1/5),j,n.xMin,n.xMax,1.6,`5 4`)}
    <text x="${N(B(n,-1.25))}" y="${N(V(n,1.85))}" font-size="12.4" fill="${j}">点線＝平均：0.20</text>
    <text x="${N(B(n,.3))}" y="${N(V(n,1.5))}" font-size="12.4" fill="${D}">正規：標準偏差 ${P(a)}</text>
    <text x="${N(B(n,.62))}" y="${N(V(n,.72))}" font-size="12.4" fill="#b45309">一様：${P(o)}</text>
    ${H(n,[-1,-.5,0,.5,1])}
  </svg>`,`分散は同じでも、真ん中の密度 f(m) が高い正規分布のほうが、中央値の分布は細くなります。f(m) が 0.40 と 0.29 なら、25個の中央値の標準偏差は 0.25 と 0.35 で、どちらも平均の 0.20 より大きくなります。`)}function tn(){let e=6.25/2.25,t=2.101;1/t;let n={x:14,y:30,w:316,h:120,xMin:0,xMax:3,yMax:1.25},r=It(29,29),i={x:14,y:206,w:316,h:54,xMin:0,xMax:7,yMax:1},a=i.y+i.h;return G(`${K(344,312,`F(29,29) 分布の両側2.5%点は0.48と2.10。標本分散の比2.78をそれぞれで割ると、母分散の比の95%信頼区間は1.32から5.84で、1を含まない`)}
    <text x="${n.x}" y="${n.y-12}" font-size="12.4" font-weight="700" fill="${M}">F(29, 29) の両側に 2.5% ずつ</text>
    ${W(n,r,.01,.47596382674916704,A,.4)}${W(n,r,t,3,A,.4)}${U(n,r,D,.01,3,2.2)}
    <text x="${N(B(n,.4))}" y="${N(V(n,.22))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${A}">0.48</text>
    <text x="${N(B(n,t))}" y="${N(V(n,.32))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">2.10</text>
    ${H(n,[0,1,2,3])}
    <text x="${i.x}" y="${i.y-12}" font-size="12.4" font-weight="700" fill="${M}">母分散の比 σ₁²/σ₂² の95%信頼区間</text>
    <line x1="${N(B(i,1))}" y1="${i.y-4}" x2="${N(B(i,1))}" y2="${a}" stroke="${j}" stroke-width="1.2" stroke-dasharray="3 3" />
    <text x="${N(B(i,1)+5)}" y="${i.y+6}" font-size="12.4" fill="${j}">比が1＝等しい</text>
    <line x1="${N(B(i,e/t))}" y1="${a-22}" x2="${N(B(i,e*t))}" y2="${a-22}" stroke="${k}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${N(B(i,e))}" cy="${a-22}" r="5" fill="${M}" />
    <text x="${N(B(i,e))}" y="${a-32}" text-anchor="middle" font-size="12.4" fill="${M}">2.78</text>
    <text x="${N(B(i,e/t))}" y="${a-32}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">1.32</text>
    <text x="${N(B(i,e*t))}" y="${a-32}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">5.84</text>
    ${H(i,[0,1,2,3,4,5,6,7])}
    <text x="${344/2}" y="308" text-anchor="middle" font-size="12.4" fill="${j}">黒丸＝標本分散の比 2.5² / 1.5² ＝ 2.78</text>
  </svg>`,`2.78 を上側の点 2.10 で割ると下端、下側の点 0.48 で割ると上端になります（上と下が入れ替わる）。`)}function nn(){let e={x:34,y:24,w:290,h:150,xMin:0,xMax:3.2,yMax:1.05},t=e=>1-Math.exp(-e),n=[{p:.5,c:k},{p:.9,c:A}].map(e=>({...e,x:-Math.log(1-e.p)}));return G(`${K(340,216,`指数分布の累積分布関数を逆に読む。確率0.5から横へ進むと0.69年、確率0.9からだと2.30年`)}
    <line x1="${e.x}" y1="${e.y+e.h}" x2="${e.x+e.w}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" />
    <line x1="${e.x}" y1="${e.y}" x2="${e.x}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" />
    <text x="${e.x-6}" y="${N(V(e,1)+4)}" text-anchor="end" font-size="12.4" fill="${j}">1</text>
    <text x="${e.x-6}" y="${N(V(e,0)+4)}" text-anchor="end" font-size="12.4" fill="${j}">0</text>
    ${U(e,t,O,0,3.2,2.2)}
    ${n.map(({p:t,c:n,x:r})=>`
    <line x1="${e.x}" y1="${N(V(e,t))}" x2="${N(B(e,r))}" y2="${N(V(e,t))}" stroke="${n}" stroke-width="1.6" stroke-dasharray="5 3" />
    <line x1="${N(B(e,r))}" y1="${N(V(e,t))}" x2="${N(B(e,r))}" y2="${e.y+e.h}" stroke="${n}" stroke-width="1.6" stroke-dasharray="5 3" />
    <polygon points="${N(B(e,r)-4)},${e.y+e.h-8} ${N(B(e,r)+4)},${e.y+e.h-8} ${N(B(e,r))},${e.y+e.h-1}" fill="${n}" />
    <circle cx="${N(B(e,r))}" cy="${N(V(e,t))}" r="3.2" fill="${n}" />
    <text x="${e.x-6}" y="${N(V(e,t)+4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${n}">${t}</text>
    <text x="${N(B(e,r))}" y="${e.y+e.h+15}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${n}">${P(r)}</text>`).join(``)}
    <text x="${N(B(e,2.45))}" y="${N(V(e,.8))}" font-size="12.4" font-weight="700" fill="#b45309">F(x)</text>
    <text x="${N(B(e,.72)+6)}" y="${N(V(e,.5)+16)}" font-size="12.4" fill="${k}">中央値</text>
    <text x="${e.x+e.w/2}" y="212" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 故障までの年数／縦軸 ＝ 確率 F(x)</text>
  </svg>`,`確率 p から横へ進んで曲線に当て、真下の x を読むのが分位点関数です。p ＝ 0.5 なら中央値の ${P(n[0].x)} 年、p ＝ 0.9 なら ${P(n[1].x)} 年です。`)}function rn(){let e=[11,12,13,14,15],t={x:20,y:0,w:300,h:210,xMin:9,xMax:16,yMax:1},n=t=>e.reduce((e,n)=>e+(n-t)**2,0),r=(n,r,i)=>e.map((e,a)=>{let o=r+a*12;return`<line x1="${N(B(t,n))}" y1="${o}" x2="${N(B(t,e))}" y2="${o}" stroke="${i}" stroke-width="2" stroke-opacity="0.55" /><circle cx="${N(B(t,e))}" cy="${o}" r="3.6" fill="${M}" />`}).join(``),i=(e,n,r,i)=>`<line x1="${N(B(t,e))}" y1="${n}" x2="${N(B(t,e))}" y2="${r}" stroke="${i}" stroke-width="1.5" stroke-dasharray="4 3" />`;return G(`${K(340,246,`5個のデータを真の平均10から測るとずれの2乗の和は55、データ自身の平均13から測ると10`)}
    <text x="4" y="18" font-size="12.4" font-weight="700" fill="${A}">真の平均 μ ＝ 10 から：2乗の和 ${n(10)}</text>
    ${i(10,28,92,A)}${r(10,36,A)}
    <text x="4" y="118" font-size="12.4" font-weight="700" fill="${D}">標本平均 x̄ ＝ 13 から：2乗の和 ${n(13)}</text>
    ${i(13,128,192,D)}${r(13,136,D)}
    ${H(t,[9,10,11,12,13,14,15,16])}
    <text x="${340/2}" y="242" text-anchor="middle" font-size="12.4" fill="${j}">差 ${n(10)-n(13)} ＝ 5 ×（13 − 10）² ＝ n(x̄ − μ)²</text>
  </svg>`,`5個のデータ（11〜15）のずれを、上は真の平均 μ ＝ 10 から、下はデータ自身の平均 x̄ ＝ 13 から測りました。`)}function an(){let e=6/Math.sqrt(10),t=1.96*e,n={x:14,y:34,w:312,h:140,xMin:-6.5,xMax:6.5,yMax:.24},r=t=>R(t,0,e),i=n.y+n.h,a=(e,t,r)=>`<line x1="${N(B(n,e))}" y1="${i}" x2="${N(B(n,e))}" y2="${i+4}" stroke="${r}" stroke-width="1.2" /><text x="${N(B(n,e))}" y="${i+17}" text-anchor="middle" font-size="12.4" fill="${r}">${t}</text>`;return G(`${K(340,226,`10人の平均の分布。本当の効果から上下3.72mmHgの内側に95%が入り、外側は左右2.5%ずつ`)}
    ${W(n,r,-t,t,D,.22)}${W(n,r,-6.5,-t,A,.45)}${W(n,r,t,6.5,A,.45)}
    ${U(n,r,D,-6.5,6.5,2.2)}
    <line x1="${n.x}" y1="${i}" x2="${n.x+n.w}" y2="${i}" stroke="${j}" stroke-width="1" />
    ${[-t,t].map(e=>`<line x1="${N(B(n,e))}" y1="${N(V(n,r(e))-14)}" x2="${N(B(n,e))}" y2="${i}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />`).join(``)}
    ${a(-t,`μ − 3.72`,A)}${a(0,`μ`,M)}${a(t,`μ ＋ 3.72`,A)}
    <text x="${N(B(n,0))}" y="${N(V(n,.07))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">95%</text>
    <text x="${N(B(n,-5.2))}" y="${N(V(n,.04))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">2.5%</text>
    <text x="${N(B(n,5.2))}" y="${N(V(n,.04))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">2.5%</text>
    <text x="${340/2}" y="16" text-anchor="middle" font-size="12.4" fill="${j}">10人の平均 X̄ の分布（標準誤差 6/√10 ≈ 1.90 mmHg）</text>
    <text x="${340/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">3.72 ＝ 倍率 1.96 × 標準誤差 1.90</text>
  </svg>`,`薄紫の真ん中の部分が、両側の2.5%ずつを除いた95%の範囲です。`)}function on(){let e=1.96,t=2.262,n={x:14,y:34,w:316,h:146,xMin:1.2,xMax:4,yMax:.2},r=Ft(9),i=e=>R(e);return G(`${K(344,236,`標準正規分布と自由度9のt分布の右の裾を拡大。右に2.5%を残す点は、正規分布では1.96、t分布では2.262`)}
    ${W(n,i,e,4,j,.45)}${W(n,r,t,4,A,.35)}
    ${U(n,i,j,1.2,4,1.8,`4 3`)}${U(n,r,D,1.2,4,2.2)}
    <line x1="${N(B(n,e))}" y1="${n.y+6}" x2="${N(B(n,e))}" y2="${n.y+n.h}" stroke="${j}" stroke-width="1.3" stroke-dasharray="4 3" />
    <line x1="${N(B(n,t))}" y1="${n.y+30}" x2="${N(B(n,t))}" y2="${n.y+n.h}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${N(B(n,e)-4)}" y="${n.y+12}" text-anchor="end" font-size="12.4" font-weight="700" fill="${j}">1.96</text>
    <text x="${N(B(n,t)+4)}" y="${n.y+40}" font-size="12.4" font-weight="700" fill="${A}">2.262</text>
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${D}">t(9)：右に2.5%（赤）</text>
    <text x="342" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="${j}">N(0, 1)（点線）：右に2.5%（灰）</text>
    ${H(n,[1.5,2,2.5,3,3.5,4])}
    <text x="${n.x+n.w/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">右の裾だけを拡大（左の裾も同じ形）</text>
  </svg>`,`t(9) は裾が厚いので、右に同じ2.5%を残すには、正規分布の1.96より外の2.262まで進む必要があります。`)}function sn(){let e=1.2,t=1.96*e,n={x:14,y:30,w:312,h:176,xMin:165,xMax:177,yMax:1},r=rt(nt(1016)),i=Array.from({length:20},()=>171+e*r()),a=i.filter(e=>Math.abs(e-171)>t).length;return G(`${K(340,244,`25人を測って95%信頼区間を作ることを20回くり返した模擬。20本中${a}本が真の平均を外す`)}
    <line x1="${N(B(n,171))}" y1="22" x2="${N(B(n,171))}" y2="${n.y+n.h}" stroke="${A}" stroke-width="1.5" stroke-dasharray="4 3" />
    <text x="${N(B(n,171))}" y="15" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">真の平均 μ ＝ 171（動かない）</text>
    ${i.map((e,r)=>{let i=n.y+6+r*8.4,a=Math.abs(e-171)>t?A:D;return`<line x1="${N(B(n,e-t))}" y1="${N(i)}" x2="${N(B(n,e+t))}" y2="${N(i)}" stroke="${a}" stroke-width="2" /><circle cx="${N(B(n,e))}" cy="${N(i)}" r="2.2" fill="${a}" />`}).join(``)}
    ${H(n,[166,168,170,172,174,176])}
    <text x="${340/2}" y="240" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 身長（cm）／点 ＝ その回の x̄、横線 ＝ x̄ ± 2.35</text>
  </svg>`,`仮に μ ＝ 171、σ ＝ 6 として、25人を測り区間を作ることをコンピュータで20回くり返しました。区間は標本ごとに左右に揺れ、20本中${a}本が μ を外しています（赤）。`)}function cn(){let e=2.7004,t=19.0228,n={x:14,y:30,w:312,h:144,xMin:0,xMax:26,yMax:.115},r=Pt(9),i=n.y+n.h;return G(`${K(340,226,`自由度9のカイ二乗分布。2.70から19.02の間に95%が入り、左右に2.5%ずつ残る。山は左に寄っている`)}
    ${W(n,r,e,t,D,.22)}${W(n,r,.001,e,A,.5)}${W(n,r,t,26,A,.5)}
    ${U(n,r,D,.01,26,2.2)}
    ${[e,t].map(e=>`<line x1="${N(B(n,e))}" y1="${N(V(n,r(e))-16)}" x2="${N(B(n,e))}" y2="${i}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />`).join(``)}
    ${H(n,[0,9])}
    <line x1="${N(B(n,9))}" y1="${N(V(n,r(9)))}" x2="${N(B(n,9))}" y2="${i}" stroke="${M}" stroke-width="1.2" />
    <text x="${N(B(n,e))}" y="${i+14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">2.70</text>
    <text x="${N(B(n,e))}" y="${i+28}" text-anchor="middle" font-size="12.4" fill="${A}">上側97.5%点</text>
    <text x="${N(B(n,t))}" y="${i+14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">19.02</text>
    <text x="${N(B(n,t))}" y="${i+28}" text-anchor="middle" font-size="12.4" fill="${A}">上側2.5%点</text>
    <text x="${N(B(n,6.2))}" y="${N(V(n,.03))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">95%</text>
    <text x="${N(B(n,e)-4)}" y="${N(V(n,r(e))-20)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${A}">2.5%</text>
    <text x="${N(B(n,22))}" y="${N(V(n,.022))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">2.5%</text>
    <text x="${n.x+n.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 9S²/σ²（自由度9のカイ二乗分布）</text>
  </svg>`,`σ² が s² と等しければ 9s²/σ² は9になります（黒い線）。山が左に寄っているので、2つの点は9から等しい距離になく、19.02 の側が遠くにあります（6.3 と 10.0）。`)}function ln(){let e=.0049,t=e=>24+292*e/22,n=e=>24+292*e/.018,r=[{c:2.7,s:.0441/2.7,col:D,lab:`9s² ÷ 2.70`},{c:19.02,s:.0441/19.02,col:O,lab:`9s² ÷ 19.02`}],i=(e,t,n,r,i)=>{let a=Math.atan2(r-t,n-e),o=.45;return`<path d="M${N(n)},${N(r)} L${N(n-9*Math.cos(a-o))},${N(r-9*Math.sin(a-o))} L${N(n-9*Math.cos(a+o))},${N(r-9*Math.sin(a+o))} Z" fill="${i}" />`};return G(`${K(340,250,`カイ二乗分布の左の端2.70は σ² の右の端0.0163に、右の端19.02は σ² の左の端0.00232に対応し、矢印が交差する`)}
    <text x="24" y="18" font-size="12.4" font-weight="700" fill="${M}">上：9s²/σ² の値（カイ二乗分布の両端）</text>
    <line x1="24" y1="58" x2="316" y2="58" stroke="${j}" />
    <line x1="24" y1="150" x2="316" y2="150" stroke="${j}" />
    ${r.map(e=>`<circle cx="${N(t(e.c))}" cy="58" r="4" fill="${e.col}" />
      <text x="${N(t(e.c))}" y="48" text-anchor="middle" font-size="12.4" font-weight="700" fill="${e.col}">${e.c.toFixed(2)}</text>
      <line x1="${N(t(e.c))}" y1="64" x2="${N(n(e.s))}" y2="142" stroke="${e.col}" stroke-width="2" />
      ${i(t(e.c),64,n(e.s),144,e.col)}
      <circle cx="${N(n(e.s))}" cy="150" r="4" fill="${e.col}" />
      <text x="${N(n(e.s))}" y="168" text-anchor="middle" font-size="12.4" font-weight="700" fill="${e.col}">${e.s<.01?e.s.toFixed(5):e.s.toFixed(4)}</text>
      <text x="${N(n(e.s))}" y="184" text-anchor="middle" font-size="12.4" fill="${e.col}">${e.lab}</text>`).join(``)}
    <line x1="${N(n(e))}" y1="150" x2="${N(n(e))}" y2="210" stroke="${M}" stroke-dasharray="3 3" />
    <text x="${N(n(e)+4)}" y="144" font-size="12.4" font-weight="700" fill="${M}">s²＝0.0049</text>
    <line x1="${N(n(.0441/19.02))}" y1="204" x2="${N(n(e))}" y2="204" stroke="${O}" stroke-width="3" />
    <line x1="${N(n(e))}" y1="204" x2="${N(n(.0441/2.7))}" y2="204" stroke="${D}" stroke-width="3" />
    <text x="${N(n(e)-4)}" y="222" text-anchor="end" font-size="12.4" fill="${O}">0.0026</text>
    <text x="${N(n(e)+4)}" y="222" font-size="12.4" fill="${D}">0.0114（2.70 で割った側が遠い）</text>
    <text x="24" y="246" font-size="12.4" font-weight="700" fill="${M}">下：σ² の値（求める区間）と s² からの距離</text>
  </svg>`,`σ² は分母にあるので、小さい方の2.70 で割ると右の端、大きい方の19.02 で割ると左の端になり、矢印が交差します。カイ二乗分布では19.02 の側が遠かったのに、割る数が小さいほど結果は大きく動くので、σ² では右の端が s² から遠くへ伸びます。`)}function un(){let e=1-.025**(1/20),t=.25,n={x:44,y:34,w:282,h:136,xMin:0,xMax:.3,yMax:t},r=e=>(1-e)**20,i=1-t**(1/20),a=n.y+n.h;return G(`${K(340,214,`20人中0人になる確率は p を上げると下がり、p＝0.168 で2.5%になる。0から0.168が区間、それより右は外す`)}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${M}">20人中0人になる確率 (1−p)²⁰</text>
    ${[.1,.2].map(e=>`<line x1="${n.x}" y1="${N(V(n,e))}" x2="${n.x+n.w}" y2="${N(V(n,e))}" stroke="#e2e8f0" /><text x="${n.x-6}" y="${N(V(n,e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <rect x="${n.x}" y="${n.y}" width="${N(B(n,e)-n.x)}" height="${n.h}" fill="${k}" opacity="0.1" />
    <rect x="${N(B(n,e))}" y="${n.y}" width="${N(n.x+n.w-B(n,e))}" height="${n.h}" fill="${A}" opacity="0.08" />
    <line x1="${n.x}" y1="${N(V(n,.025))}" x2="${n.x+n.w}" y2="${N(V(n,.025))}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${n.x+n.w}" y="${N(V(n,.025)-5)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${A}">2.5%</text>
    ${U(n,r,D,i,.3,2.4)}
    <text x="${N(B(n,i)+6)}" y="${n.y+12}" font-size="12.4" fill="${D}">↑ p＝0 では1</text>
    <line x1="${N(B(n,e))}" y1="${n.y}" x2="${N(B(n,e))}" y2="${a}" stroke="${M}" stroke-width="1.2" stroke-dasharray="3 3" />
    <circle cx="${N(B(n,e))}" cy="${N(V(n,.025))}" r="4" fill="${M}" />
    <text x="${N(B(n,.04))}" y="${N(V(n,.05))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">区間に残す</text>
    <text x="${N(B(n,.234))}" y="${N(V(n,.12))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">外す</text>
    ${H(n,[0,.1,.168,.3])}
    <text x="${n.x+n.w/2}" y="210" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 本当の副作用の割合 p（縦軸は0.25まで）</text>
  </svg>`,`本当の割合 p が大きいほど、20人中0人は起きにくくなります。確率が2.5%を切る p＝0.168 より右は、今の結果が珍しすぎるので区間から外します。`)}function dn(){let e=.52,t={x:70,y:40,w:256,h:110,xMin:.44,xMax:.6,yMax:1},n=[250,1e3,4e3].map((n,r)=>{let i=1.96*Math.sqrt(e*(1-e)/n),a=t.y+18+r*36,o=e-i>.5?k:D;return`<text x="${t.x-8}" y="${a+4}" text-anchor="end" font-size="12.4" fill="${M}">${n}人</text>
    <line x1="${N(B(t,e-i))}" y1="${a}" x2="${N(B(t,e+i))}" y2="${a}" stroke="${o}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${N(B(t,e))}" cy="${a}" r="4.5" fill="${M}" />
    <text x="${N(Math.abs(e-i-.5)<.015?B(t,.5)-4:B(t,e-i))}" y="${a-9}" text-anchor="${Math.abs(e-i-.5)<.015?`end`:`middle`}" font-size="12.4" font-weight="700" fill="${o}" stroke="#fff" stroke-width="4" paint-order="stroke">${(e-i).toFixed(3)}</text>
    <text x="${N(Math.abs(e-i-.5)<.015?B(t,e+i)+6:B(t,e+i))}" y="${Math.abs(e-i-.5)<.015?a+4:a-9}" text-anchor="${Math.abs(e-i-.5)<.015?`start`:`middle`}" font-size="12.4" font-weight="700" fill="${o}" stroke="#fff" stroke-width="4" paint-order="stroke">${(e+i).toFixed(3)}</text>`}).join(``);return G(`${K(340,196,`標本比率0.52の95%信頼区間。250人と1000人では0.5をまたぎ、4000人では0.505から0.535で0.5を含まない`)}
    <line x1="${N(B(t,.5))}" y1="${t.y-6}" x2="${N(B(t,.5))}" y2="${t.y+t.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(t,.5))}" y="${t.y-12}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">過半数の境目 0.5</text>
    ${n}
    ${H(t,[.44,.48,.52,.56,.6])}
    <text x="${340/2}" y="192" text-anchor="middle" font-size="12.4" fill="${j}">黒丸 ＝ 標本比率 0.52（どの人数でも同じ）</text>
  </svg>`,`黒丸の標本比率は同じでも、幅は人数の平方根に反比例します。人数を4倍にすると、幅は半分になります。`)}function fn(){let e=2.5/Math.sqrt(30),t=1.5/Math.sqrt(30),n=2.045,r=Math.sqrt(e**2+t**2),i=2.012*r,a={x:70,y:30,w:256,h:64,xMin:46,xMax:52,yMax:1},o={x:70,y:158,w:256,h:50,xMin:-1,xMax:4,yMax:1},s=(e,t,n,r,i,a)=>`
    <text x="${e.x-8}" y="${t+4}" text-anchor="end" font-size="12.4" fill="${M}">${i}</text>
    <line x1="${N(B(e,n-r))}" y1="${t}" x2="${N(B(e,n+r))}" y2="${t}" stroke="${a}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${N(B(e,n))}" cy="${t}" r="4.5" fill="${M}" />`,c=o.y+o.h;return G(`${K(340,262,`工場Aの平均50.0gと工場Bの平均48.0gの区間、その下に差2.0gの95%信頼区間0.93から3.07。差の区間は0を含まない`)}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${M}">それぞれの平均（g）と95%区間</text>
    ${s(a,a.y+14,50,n*e,`工場A`,D)}${s(a,a.y+44,48,n*t,`工場B`,O)}
    ${H(a,[46,48,50,52])}
    <text x="4" y="${o.y-22}" font-size="12.4" font-weight="700" fill="${M}">差 A − B の95%信頼区間</text>
    <line x1="${N(B(o,0))}" y1="${o.y-10}" x2="${N(B(o,0))}" y2="${c}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(o,0)+5)}" y="${o.y-1}" font-size="12.4" fill="${A}">差 0</text>
    ${s(o,c-20,2,i,`A − B`,k)}
    <text x="${N(B(o,2-i))}" y="${c-30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">${P(2-i)}</text>
    <text x="${N(B(o,2+i))}" y="${c-30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">${P(2+i)}</text>
    ${H(o,[-1,0,1,2,3,4])}
    <text x="${340/2}" y="258" text-anchor="middle" font-size="12.4" fill="${j}">差の標準誤差 ＝ √(${P(e)}² ＋ ${P(t)}²) ＝ ${P(r)}</text>
  </svg>`,`差の区間の幅は、2つの区間の幅を足したものより狭くなります。標準誤差は足すのではなく、2乗して足してから平方根をとるからです。区間は0を含みません。`)}function pn(){let e=[150,138,162,145,170,155],t=[144,135,154,141,163,150],n={x:40,y:34,w:130,h:170,xMin:0,xMax:1,yMax:1},r=e=>n.y+n.h-(e-130)/45*n.h,i={x:236,y:34,w:90,h:170,xMin:0,xMax:1,yMax:1},a=e=>i.y+i.h-e/10*i.h,o=e.map((e,n)=>e-t[n]),s=3.537,c=7.463;return G(`${K(340,250,`6人の血圧の前後を線で結んだ図と、6人の下がり幅。人どうしの差は138から170と大きいが、下がり幅は3から8にまとまり、平均5.5の区間は3.54から7.46`)}
    <text x="${n.x+n.w/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">6人の前と後</text>
    ${[130,145,160,175].map(e=>`<text x="${n.x-6}" y="${N(r(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text><line x1="${n.x}" y1="${N(r(e))}" x2="${n.x+n.w}" y2="${N(r(e))}" stroke="#e2e8f0" />`).join(``)}
    ${e.map((e,i)=>`<line x1="${n.x+20}" y1="${N(r(e))}" x2="${n.x+n.w-20}" y2="${N(r(t[i]))}" stroke="${D}" stroke-width="1.6" /><circle cx="${n.x+20}" cy="${N(r(e))}" r="3.4" fill="${D}" /><circle cx="${n.x+n.w-20}" cy="${N(r(t[i]))}" r="3.4" fill="${O}" />`).join(``)}
    <text x="${n.x+20}" y="${n.y+n.h+16}" text-anchor="middle" font-size="12.4" fill="${D}">前</text>
    <text x="${n.x+n.w-20}" y="${n.y+n.h+16}" text-anchor="middle" font-size="12.4" fill="${O}">後</text>
    <text x="${i.x+i.w/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">下がり幅</text>
    ${[0,5,10].map(e=>`<text x="${i.x-6}" y="${N(a(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text><line x1="${i.x}" y1="${N(a(e))}" x2="${i.x+i.w}" y2="${N(a(e))}" stroke="#e2e8f0" />`).join(``)}
    ${o.map((e,t)=>`<circle cx="${i.x+18+t%2*12}" cy="${N(a(e))}" r="3.6" fill="${k}" />`).join(``)}
    <line x1="${i.x+62}" y1="${N(a(s))}" x2="${i.x+62}" y2="${N(a(c))}" stroke="${k}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${i.x+62}" cy="${N(a(5.5))}" r="4.5" fill="${M}" />
    <text x="${i.x+62}" y="${N(a(c)-8)}" text-anchor="middle" font-size="12.4" fill="${k}">${P(c)}</text>
    <text x="${i.x+62}" y="${N(a(s)+16)}" text-anchor="middle" font-size="12.4" fill="${k}">${P(s)}</text>
    <text x="${340/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">縦軸の単位 mmHg／右の縦線 ＝ 下がり幅の平均の95%区間</text>
  </svg>`,`左の6本の線は高さが大きく違いますが、どれも同じくらい右下がりです。人ごとに差をとると人どうしの違いが消え、右の下がり幅は3〜8にまとまります。`)}function mn(){let e={x:14,y:30,w:312,h:84,xMin:-3.6,xMax:3.6,yMax:.42},t={x:14,y:168,w:312,h:84,xMin:-3.6,xMax:3.6,yMax:.42},n=e=>R(e),r=(e,t,r)=>`<line x1="${N(B(e,t))}" y1="${N(V(e,n(t))-12)}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" /><text x="${N(B(e,t))}" y="${e.y+e.h+15}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">${r}</text>`,i=e=>`<line x1="${e.x}" y1="${e.y+e.h}" x2="${e.x+e.w}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" />`;return G(`${K(340,286,`上は両側の区間で、左右の裾に2.5%ずつ残し端は±1.96。下は片側の限界で、右の裾だけに5%を残し端は1.645`)}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${M}">両側の区間：左右に 2.5% ずつ</text>
    ${W(e,n,-1.96,1.96,D,.2)}${W(e,n,-3.6,-1.96,A,.5)}${W(e,n,1.96,3.6,A,.5)}${U(e,n,D,-3.6,3.6,2)}${i(e)}
    ${r(e,-1.96,`−1.96`)}${r(e,1.96,`1.96`)}
    <text x="${N(B(e,0))}" y="${N(V(e,.12))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${D}">95%</text>
    <text x="4" y="${t.y-14}" font-size="12.4" font-weight="700" fill="${M}">下側限界：x̄ が右の5%に出たら外れる</text>
    ${W(t,n,-3.6,1.645,D,.2)}${W(t,n,1.645,3.6,A,.5)}${U(t,n,D,-3.6,3.6,2)}${i(t)}
    ${r(t,1.645,`1.645`)}
    <text x="${N(B(t,-.3))}" y="${N(V(t,.12))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${D}">95%</text>
    <text x="${N(B(t,2.75))}" y="${N(V(t,.1))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">5%</text>
    <text x="${340/2}" y="282" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ (X̄ − μ) ÷ 標準誤差</text>
  </svg>`,`x̄ が右の5%に出たときだけ、下側限界が μ を超えて外れます。端が1.96から1.645に下がるので、「最低でもこれ以上」と言える値が、両側の区間の下端より内側に来ます。`)}function hn(){let e={x:40,y:24,w:286,h:160,xMin:0,xMax:1,yMax:1},t=t=>e.y+e.h-t*e.h,n=e=>{let t=0;for(let n=0;n<=20;n++){let r=n/20,i=1.96*Math.sqrt(r*(1-r)/20);r-i<=e&&e<=r+i&&(t+=he(20,e,n))}return t},r=[];for(let i=4;i<=396;i++){let a=i/400;r.push(`${N(B(e,a))},${N(t(n(a)))}`)}let i=n(.05);return G(`${K(340,236,`20人に聞いて正規近似の式で作った95%区間が、真の比率を含む割合。pが0.5付近では95%前後だが、pが0や1に近いと大きく下がり、p＝0.05で${F(i,0)}`)}
    ${[0,.5,.95].map(n=>`<text x="${e.x-6}" y="${N(t(n)+4)}" text-anchor="end" font-size="12.4" fill="${n===.95?A:j}">${F(n,0)}</text>`).join(``)}
    <line x1="${e.x}" y1="${N(t(.95))}" x2="${e.x+e.w}" y2="${N(t(.95))}" stroke="${A}" stroke-width="1.3" stroke-dasharray="4 3" />
    <line x1="${e.x}" y1="${e.y}" x2="${e.x}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" />
    <polyline points="${r.join(` `)}" fill="none" stroke="${D}" stroke-width="1.4" />
    <circle cx="${N(B(e,.05))}" cy="${N(t(i))}" r="4" fill="${A}" />
    <text x="${N(B(e,.05)+8)}" y="${N(t(i)+4)}" font-size="12.4" font-weight="700" fill="${A}">p ＝ 0.05 で ${F(i,0)}</text>
    ${H(e,[0,.25,.5,.75,1])}
    <text x="${340/2}" y="232" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 真の比率 p／縦軸 ＝ 区間が p を含む確率</text>
  </svg>`,`20人の結果は0〜20人の21通りしかないので、線はギザギザになります。公称は95%でも、p が0や1に近いと大きく下回ります。確率は二項分布から正確に計算しました。`)}function gn(){let e=[3,5,6,8,13],t={x:20,y:30,w:236,h:160,xMin:2,xMax:14,yMax:1},n=e=>e.reduce((e,t)=>e+t,0)/e.length,r=e.map((r,i)=>{let a=t.y+14+i*30,o=n(e.filter((e,t)=>t!==i));return`${e.map((e,n)=>n===i?`<circle cx="${N(B(t,e))}" cy="${a}" r="4.6" fill="none" stroke="${A}" stroke-width="1.6" />`:`<circle cx="${N(B(t,e))}" cy="${a}" r="4.6" fill="${D}" />`).join(``)}
    <line x1="${N(B(t,o))}" y1="${a-10}" x2="${N(B(t,o))}" y2="${a+10}" stroke="${O}" stroke-width="2.4" />
    <text x="${t.x+t.w+14}" y="${a+4}" font-size="12.4" fill="${M}">${o}</text>`}).join(``);return G(`${K(340,236,`5個のデータ3,5,6,8,13から1個ずつ除いた5通りの平均は8,7.5,7.25,6.75,5.5。13を除いたときに最も大きく動く`)}
    <text x="${t.x+t.w+14}" y="${t.y-10}" font-size="12.4" font-weight="700" fill="${O}">残りの平均</text>
    <line x1="${N(B(t,7))}" y1="${t.y-2}" x2="${N(B(t,7))}" y2="${t.y+t.h-8}" stroke="${j}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(t,7))}" y="${t.y-8}" text-anchor="middle" font-size="12.4" fill="${j}">全体の平均 7</text>
    ${r}
    ${H(t,[2,4,6,8,10,12,14])}
    <text x="${340/2}" y="232" text-anchor="middle" font-size="12.4" fill="${j}">白抜き ＝ 除いた1個／縦線 ＝ 残り4個の平均</text>
  </svg>`,`1行に1通りずつ、白抜きの1個を除いて残り4個の平均を縦線で示しました。離れた13を除くと平均が大きく動きます。この動き方の大きさから標準誤差を見積もります。`)}function _n(){let e=.12,t=.09,n=1e3,r=1.96*Math.sqrt(e*(1-e)/n),i=1.96*Math.sqrt(t*(1-t)/n),a=Math.sqrt(e*(1-e)/n+t*(1-t)/n),o=1.96*a,s=e-t,c={x:70,y:30,w:256,h:64,xMin:6,xMax:16,yMax:1},l={x:70,y:158,w:256,h:50,xMin:-1,xMax:7,yMax:1},u=(e,t,n,r,i,a)=>`
    <text x="${e.x-8}" y="${t+4}" text-anchor="end" font-size="12.4" fill="${M}">${i}</text>
    <line x1="${N(B(e,n-r))}" y1="${t}" x2="${N(B(e,n+r))}" y2="${t}" stroke="${a}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${N(B(e,n))}" cy="${t}" r="4.5" fill="${M}" />`,d=100*(e-r),f=100*(t+i),p=l.y+l.h;return G(`${K(340,262,`案Aのクリック率12%の区間10.0から14.0%と案Bの9%の区間7.2から10.8%は一部が重なる。それでも差3ポイントの95%信頼区間0.3から5.7ポイントは0を含まない`)}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${M}">それぞれのクリック率（%）と95%区間</text>
    <rect x="${N(B(c,d))}" y="${c.y}" width="${N(B(c,f)-B(c,d))}" height="${c.h}" fill="${A}" fill-opacity="0.12" />
    <text x="${N((B(c,d)+B(c,f))/2)}" y="${c.y+32}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">重なる</text>
    ${u(c,c.y+12,100*e,100*r,`案A`,D)}${u(c,c.y+52,100*t,100*i,`案B`,O)}
    ${H(c,[6,8,10,12,14,16])}
    <text x="4" y="${l.y-22}" font-size="12.4" font-weight="700" fill="${M}">差 A − B の95%信頼区間（ポイント）</text>
    <line x1="${N(B(l,0))}" y1="${l.y-10}" x2="${N(B(l,0))}" y2="${p}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(l,0)-5)}" y="${l.y-1}" text-anchor="end" font-size="12.4" fill="${A}">差 0</text>
    ${u(l,p-20,100*s,100*o,`A − B`,k)}
    <text x="${N(B(l,100*(s-o)))}" y="${p-30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">${(100*(s-o)).toFixed(1)}</text>
    <text x="${N(B(l,100*(s+o)))}" y="${p-30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k}">${(100*(s+o)).toFixed(1)}</text>
    ${H(l,[-1,0,1,2,3,4,5,6,7])}
    <text x="${340/2}" y="258" text-anchor="middle" font-size="12.4" fill="${j}">差の標準誤差 ＝ √(1.03² ＋ 0.90²) ＝ ${(100*a).toFixed(2)} ポイント</text>
  </svg>`,`上の2本の区間は ${d.toFixed(1)}〜${f.toFixed(1)}% の範囲で重なっていますが、下の差の区間は0を含みません。`)}function vn(){let e=3.5,t=(t,n,r)=>{let i=8*Math.sqrt(2/t),a=1.96*i,o=z((e-a)/i)+z((-a-e)/i),s={x:14,y:n+22,w:312,h:76,xMin:-4,xMax:8,yMax:.34},c=e=>R(e,0,i),l=t=>R(t,e,i),u=s.y+s.h;return`
    <text x="4" y="${n+12}" font-size="12.4" font-weight="700" fill="${M}">${t}人ずつ（標準誤差 ${P(i)}）：検出力 ${P(o)}</text>
    ${W(s,l,-4,a,j,.32)}${W(s,l,a,8,k,.22)}
    ${W(s,c,a,8,A,.55)}${W(s,c,-4,-a,A,.55)}
    ${U(s,c,D)}${U(s,l,k)}
    <line x1="${N(B(s,a))}" y1="${s.y-4}" x2="${N(B(s,a))}" y2="${u}" stroke="${M}" stroke-width="1.2" stroke-dasharray="4 3" />
    <line x1="${N(B(s,-a))}" y1="${s.y+36}" x2="${N(B(s,-a))}" y2="${u}" stroke="${M}" stroke-width="1" stroke-dasharray="4 3" stroke-opacity="0.6" />
    <text x="${N(B(s,a)-4)}" y="${s.y+6}" text-anchor="end" font-size="12.4" fill="${M}" stroke="#fff" stroke-width="4" paint-order="stroke">境界 ${P(a)}</text>
    <text x="${N(B(s,-1.6))}" y="${s.y+22}" text-anchor="end" font-size="12.4" font-weight="700" fill="${D}">差 0</text>
    <text x="${N(B(s,5.6))}" y="${s.y+30}" text-anchor="start" font-size="12.4" font-weight="700" fill="${k}">差 3.5</text>
    <text x="${N(B(s,a-.45))}" y="${u-5}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}" stroke="#fff" stroke-width="3" paint-order="stroke">β</text>
    ${r?`
    <line x1="${N(B(s,0))}" y1="${u+28}" x2="${N(B(s,a))}" y2="${u+28}" stroke="${D}" stroke-width="2" />
    <line x1="${N(B(s,a))}" y1="${u+28}" x2="${N(B(s,e))}" y2="${u+28}" stroke="${k}" stroke-width="2" />
    ${[0,a,e].map(e=>`<line x1="${N(B(s,e))}" y1="${u+23}" x2="${N(B(s,e))}" y2="${u+33}" stroke="${M}" stroke-width="1.2" />`).join(``)}
    <text x="${N(B(s,a/2))}" y="${u+46}" text-anchor="middle" font-size="12.4" fill="${D}">1.96 × SE</text>
    <text x="${N(B(s,e)+4)}" y="${u+46}" text-anchor="start" font-size="12.4" fill="${k}">0.84 × SE</text>`:``}
    ${H(s,[-4,-2,0,2,4,6,8])}`};return G(`${K(340,306,`差が0の山と差が3.5の山。50人ずつでは境界3.14の右に出る確率が0.59、82人ずつでは山が細くなり境界2.45で検出力0.80。境界までの距離は1.96SEと0.84SEの和`)}
    ${t(50,0,!1)}
    ${t(82,136,!0)}
    <text x="${340/2}" y="302" text-anchor="middle" font-size="12.4" fill="${j}">赤 ＝ α（両側で5%）／灰 ＝ β／緑 ＝ 検出力</text>
  </svg>`,`横軸は観測される差（mmHg）。青の山は差が本当に0のとき、緑の山は差が本当に3.5のときの分布です。左右の点線が境界です。人数を増やすと2つの山が細くなり、同じ α のまま検出力が上がります。`)}function yn(){let e=3.5,t={x:40,y:24,w:282,h:176,xMin:0,xMax:8,yMax:1},n=[[20,j],[50,D],[82,k]],r=e=>t=>{let n=8*Math.sqrt(2/e),r=1.96*n;return z((t-r)/n)+z((-r-t)/n)},i=[.05,.5,.8,1].map(e=>`<line x1="${t.x}" y1="${N(V(t,e))}" x2="${t.x+t.w}" y2="${N(V(t,e))}" stroke="#e2e8f0" />
    <text x="${t.x-6}" y="${N(V(t,e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``),a=n.map(([n,i])=>{let a=r(n)(e);return`<circle cx="${N(B(t,e))}" cy="${N(V(t,a))}" r="4" fill="${i}" />
    <text x="${N(B(t,e)-7)}" y="${N(V(t,a)+4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${i}" stroke="#fff" stroke-width="4" paint-order="stroke">${P(a)}</text>`}).join(``),o=n.map(([e,n],r)=>`<line x1="${t.x+196}" y1="${t.y+112+r*18}" x2="${t.x+216}" y2="${t.y+112+r*18}" stroke="${n}" stroke-width="2.4" />
    <text x="${t.x+222}" y="${t.y+116+r*18}" font-size="12.4" fill="${n}">${e}人ずつ</text>`).join(``);return G(`${K(340,250,`本当の差が0から8までの検出力。差0ではどれも0.05。差3.5で20人ずつ0.28、50人ずつ0.59、82人ずつ0.80`)}
    ${i}
    <line x1="${N(B(t,e))}" y1="${t.y}" x2="${N(B(t,e))}" y2="${t.y+t.h}" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    ${n.map(([e,n])=>U(t,r(e),n,0,8,2.2)).join(``)}
    ${a}${o}
    ${H(t,[0,1,2,3,3.5,4,5,6,7,8].filter(e=>e!==3&&e!==4))}
    <text x="${t.x-34}" y="${t.y-10}" font-size="12.4" fill="${j}">検出力</text>
    <text x="${t.x+t.w/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">本当の差（mmHg）</text>
  </svg>`,`標準偏差 8、有意水準 5%（両側）で2群を比べたときの検出力です。`)}function bn(){let e=Array.from({length:40},(e,t)=>10+Math.round(90*t/39)),t=[7.8,9.1,9.4,10.3,13.5,10.8,10.9,17,18.4,17.9,20,13.2,21.9,23.4,20.1,25.4,22.6,29.3,28.3,25.3,30,29.7,36.1,41.3,37.9,45.2,33.3,34.1,41.2,45.1,45,56.2,43,41.5,45.3,41.4,50.1,50.3,59,47.1],n=n=>{let r=0,i=0,a=0,o=0,s=0;e.forEach((e,c)=>{r+=n[c],i+=n[c]*e,a+=n[c]*t[c],o+=n[c]*e*e,s+=n[c]*e*t[c]});let c=(r*s-i*a)/(r*o-i*i);return[(a-c*i)/r,c]},r=n(e.map(()=>1)),i=n(e.map(e=>1/(e*e))),a={x:36,y:20,w:290,h:184,xMin:0,xMax:100,yMax:70},o=e=>a.y+a.h-e/70*a.h,s=[...e.map(e=>`${N(B(a,e))},${N(o(2+.5*e+.16*e))}`),...[...e].reverse().map(e=>`${N(B(a,e))},${N(o(2+.5*e-.16*e))}`)].join(` `),c=(e,t,n=``)=>`<line x1="${N(B(a,5))}" y1="${N(o(e[0]+e[1]*5))}" x2="${N(B(a,100))}" y2="${N(o(e[0]+e[1]*100))}" stroke="${t}" stroke-width="2.2"${n?` stroke-dasharray="${n}"`:``} />`;return G(`${K(340,400,`店の広さ10から100平方メートルの40店の売上。広い店ほど点の散らばりが大きい。最小二乗法と重み付き最小二乗法の直線はほぼ重なる`)}
    ${[0,20,40,60].map(e=>`<line x1="${a.x}" y1="${N(o(e))}" x2="${a.x+a.w}" y2="${N(o(e))}" stroke="#e2e8f0" /><text x="${a.x-6}" y="${N(o(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <polygon points="${s}" fill="${D}" fill-opacity="0.07" />
    ${e.map((e,n)=>`<circle cx="${N(B(a,e))}" cy="${N(o(t[n]))}" r="${N(1.6+30/e)}" fill="${D}" fill-opacity="0.7" />`).join(``)}
    ${c(r,O,`6 4`)}${c(i,k)}
    <text x="${a.x+4}" y="${a.y+12}" font-size="12.4" fill="${O}">点線 ＝ 最小二乗法（傾き ${r[1].toFixed(3)}）</text>
    <text x="${a.x+4}" y="${a.y+30}" font-size="12.4" fill="${k}">実線 ＝ 重み付き（傾き ${i[1].toFixed(3)}）</text>
    ${H(a,[0,20,40,60,80,100])}
    <text x="${a.x-30}" y="${a.y-6}" font-size="12.4" fill="${j}">売上</text>
    <text x="${a.x+a.w/2}" y="246" text-anchor="middle" font-size="12.4" fill="${j}">店の広さ（㎡）　点が大きいほど重みが大きい</text>
    ${(()=>{let t=e.length,n=e.reduce((e,t)=>e+t,0)/t,r=e.reduce((e,t)=>e+(t-n)**2,0),i=Math.sqrt(e.reduce((e,t)=>e+(t-n)**2*(.08*t)**2,0))/r,a=e.map(e=>1/(.08*e)**2),o=a.reduce((e,t)=>e+t,0),s=a.reduce((t,n,r)=>t+n*e[r],0),c=a.reduce((t,n,r)=>t+n*e[r]**2,0),l=Math.sqrt(o/(o*c-s*s)),u=Ce({x0:36,y0:290,w:290,h:72,xMin:.4,xMax:.6,yMin:0,yMax:21});return`<text x="14" y="272" font-size="12.6" font-weight="700" fill="${M}">作り直したときの傾きの分布（数字＝標準偏差）</text>
        ${u.line(e=>R(e,.5,i),O,2.2,.4,.6,`6 4`)}${u.line(e=>R(e,.5,l),k,2.2)}
        ${u.xAxis([.4,.45,.5,.55,.6],.5)}
        ${J(u.X(.48),u.Y(19),`重み付き　${l.toFixed(4)}`,k,{anchor:`end`})}
        ${J(u.X(.47),u.Y(10.5),`最小二乗法　${i.toFixed(4)}`,`#b45309`,{anchor:`end`})}
        <text x="${340/2}" y="396" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝傾きの推定値（真の値 0.5）</text>`})()}
  </svg>`,`模擬データです（真の直線は 売上 ＝ 2 ＋ 0.5 × 広さ、誤差の標準偏差は広さの 0.08 倍）。薄い帯は真の直線から標準偏差2つ分の範囲で、右へ行くほど広がります。この1回では2本の直線はほぼ重なりますが、下段のとおり、重み付きのほうが傾きの推定値が真の値の近くに集まります。`)}function xn(){let e=[2,.4],t=1.5,n=t=>{let n=t[0]-e[0],r=t[1]-e[1];return n*n+2*.5*n*r+r*r},r=e=>{let t=e(0),r=n(t);for(let i=1;i<=4e3;i++){let a=e(2*Math.PI*i/4e3);n(a)<r&&(r=n(a),t=a)}return t},i=e=>{let n=Math.cos(e),r=Math.sin(e),i=t/(Math.abs(n)+Math.abs(r));return[i*n,i*r]},a=e=>[t*Math.cos(e),t*Math.sin(e)],o=-1.6,s=2.8,c=(t,i,a,c)=>{let l=r(c),u=n(l),d=e=>t+(e-o)/(s-o)*136,f=e=>182-(e-o)/(s-o)*136,p=Array.from({length:121},(t,r)=>{let i=2*Math.PI*r/120,a=[Math.cos(i),Math.sin(i)],o=Math.sqrt(u/n([e[0]+a[0],e[1]+a[1]]));return`${N(d(e[0]+o*a[0]))},${N(f(e[1]+o*a[1]))}`}).join(` `),m=Array.from({length:121},(e,t)=>{let n=c(2*Math.PI*t/120);return`${N(d(n[0]))},${N(f(n[1]))}`}).join(` `),h=Math.abs(l[1])<.005?0:l[1];return{p:l,svg:`
    <text x="${t+136/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${a}">${i}</text>
    <line x1="${d(o)}" y1="${N(f(0))}" x2="${d(s)}" y2="${N(f(0))}" stroke="${j}" />
    <line x1="${N(d(0))}" y1="${f(o)}" x2="${N(d(0))}" y2="${f(s)}" stroke="${j}" />
    ${[-1,1].map(e=>`<text x="${N(d(e))}" y="${N(f(0)+14)}" text-anchor="middle" font-size="12" fill="${j}" stroke="#fff" stroke-width="3" paint-order="stroke">${e}</text>`).join(``)}
    ${[-1,1,2].map(e=>`<text x="${N(d(0)-4)}" y="${N(f(e)+4)}" text-anchor="end" font-size="12" fill="${j}" stroke="#fff" stroke-width="3" paint-order="stroke">${e}</text>`).join(``)}
    <text x="${N(d(0)+5)}" y="${f(s)+10}" font-size="12.4" fill="${M}">β₂</text>
    <polygon points="${m}" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.6" />
    <polygon points="${p}" fill="none" stroke="${O}" stroke-width="1.8" />
    <circle cx="${N(d(e[0]))}" cy="${N(f(e[1]))}" r="3.5" fill="${O}" />
    <circle cx="${N(d(l[0]))}" cy="${N(f(l[1]))}" r="4.5" fill="${M}" />
    <text x="${t+136/2}" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="${M}">答え (${P(l[0])}, ${P(h)})</text>`}},l=c(18,`Lasso：ひし形`,D,i),u=c(184,`Ridge：円`,k,a);return G(`${K(340,248,`係数2つの平面。オレンジの点が最小二乗推定量 (2, 0.4)、オレンジの楕円は残差平方和の等高線。Lasso のひし形には角 (${P(l.p[0])}, 0) で触れ、β₂ がちょうど0になる。Ridge の円には (${P(u.p[0])}, ${P(u.p[1])}) で触れ、β₂ は0にならない`)}
    <text x="${340/2}" y="34" text-anchor="middle" font-size="12" fill="${O}">● 最小二乗推定量 (2, 0.4)　◯ 残差平方和の等高線</text>
    ${l.svg}${u.svg}
    <text x="${340/2}" y="246" text-anchor="middle" font-size="12" fill="${j}">横軸 β₁・縦軸 β₂</text>
  </svg>`,`係数が2つ、説明変数の相関が 0.5 の模擬の例です。どちらも係数の大きさを ${t} 以下に抑えた範囲（Lasso は |β₁|＋|β₂| ≤ ${t}、Ridge は β₁²＋β₂² ≤ ${t}²）の中で、残差平方和が最も小さい点（等高線が範囲に初めて触れる黒い点）が答えです。Lasso は角で触れて β₂ がちょうど 0、Ridge は β₂ が ${P(u.p[1])} に縮むだけで 0 になりません。`)}function Sn(){let e={x:40,y:22,w:286,h:170},t=-.2,n=t=>e.x+(t-20)/80*e.w,r=n=>e.y+e.h-(n-t)/(1.1-t)*e.h,i=e=>1/(1+Math.exp(-(-5+.08*e))),a=(i(60)-i(40))/20,o=e=>i(40)+a*(e-40),s=Array.from({length:81},(e,t)=>20+t).map(e=>`${N(n(e))},${N(r(i(e)))}`).join(` `),c=[30,40,50,60,70],l=40+(1-i(40))/a,u=40-i(40)/a;return G(`${K(340,236,`横軸は年齢、縦軸は発症の確率。曲線は −5＋0.08×年齢 から求めた確率で、0と1の間に収まる。灰色の破線は確率をそのまま直線で表した場合で、${Math.round(u)}歳より下で0を下回り、${Math.round(l)}歳より上で1を超える`)}
    ${[0,.5,1].map(t=>`<line x1="${e.x}" y1="${N(r(t))}" x2="${e.x+e.w}" y2="${N(r(t))}" stroke="${t===.5?`#e2e8f0`:`#cbd5e1`}" ${t===.5?``:`stroke-dasharray="3 3"`} /><text x="${e.x-5}" y="${N(r(t)+4)}" text-anchor="end" font-size="12" fill="${j}">${t}</text>`).join(``)}
    <line x1="${e.x}" y1="${e.y+e.h}" x2="${e.x+e.w}" y2="${e.y+e.h}" stroke="${j}" />
    ${[20,40,60,80,100].map(t=>`<text x="${N(n(t))}" y="${e.y+e.h+15}" text-anchor="middle" font-size="12" fill="${j}">${t}</text>`).join(``)}
    <line x1="${N(n(20))}" y1="${N(r(o(20)))}" x2="${N(n(100))}" y2="${N(r(o(100)))}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 3" />
    <polyline points="${s}" fill="none" stroke="${k}" stroke-width="2.4" />
    ${c.map(e=>`<circle cx="${N(n(e))}" cy="${N(r(i(e)))}" r="3.6" fill="${k}" />`).join(``)}
    <text x="${N(n(70)+6)}" y="${N(r(i(70))+14)}" font-size="12" fill="${k}" stroke="#fff" stroke-width="3" paint-order="stroke">70歳 ${P(i(70))}</text>
    <text x="${N(n(30)+8)}" y="${N(r(-.1)+4)}" font-size="12" fill="${k}" stroke="#fff" stroke-width="3" paint-order="stroke">30歳 ${P(i(30))}</text>
    <text x="${N(n(100)-2)}" y="${N(r(1.07)+2)}" text-anchor="end" font-size="12" fill="#64748b" stroke="#fff" stroke-width="3" paint-order="stroke">直線は1を超える</text>
    <text x="${e.x+4}" y="${e.y-8}" font-size="12" fill="${j}">確率 p</text>
    <text x="180" y="232" text-anchor="middle" font-size="12" fill="${j}">年齢（歳）</text>
  </svg>`,`点は下の表の5つの年齢です。曲線は確率が0と1の間に収まり、確率が0.5になる62.5歳で最も急に上がります。灰色の破線は、40歳と60歳の確率を通る直線で確率を表した場合で、${Math.round(u)}歳より下で0を下回り、${Math.round(l)}歳より上で1を超えてしまいます。`)}function Cn(){let e=1.7,t=e=>1/(1+Math.exp(-e)),n=(e,t)=>{let n=0;for(let r=-5;r<=5;r+=.01)n=Math.max(n,Math.abs(e(r)-t(r)));return n},r=n(t,z),i=n(n=>t(e*n),z),a=(e,t,n,r)=>{let i={x:e,y:46,w:136,h:130},a=e=>i.x+(e+4)/8*i.w,o=e=>i.y+i.h-e*i.h,s=e=>Array.from({length:161},(e,t)=>-4+t*.05).map(t=>`${N(a(t))},${N(o(e(t)))}`).join(` `);return`<text x="${e+i.w/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">${t}</text>
    ${[0,.5,1].map(e=>`<line x1="${i.x}" y1="${N(o(e))}" x2="${i.x+i.w}" y2="${N(o(e))}" stroke="#e2e8f0" /><text x="${i.x-4}" y="${N(o(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${[-4,-2,0,2,4].map(e=>`<text x="${N(a(e))}" y="${i.y+i.h+15}" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <polyline points="${s(n)}" fill="none" stroke="${D}" stroke-width="2.2" />
    <polyline points="${s(z)}" fill="none" stroke="${k}" stroke-width="2.2" stroke-dasharray="5 3" />
    <text x="${e+i.w/2}" y="${i.y+i.h+31}" text-anchor="middle" font-size="12" fill="${j}">${r}</text>`};return G(`${K(340,232,`左は同じ線形予測子で比べたロジスティック曲線とΦで、Φの方が急に立ち上がり、差は最大 ${P(r)}。右はロジスティック曲線の横軸を ${e} 倍に縮めたもので、Φとほぼ重なり差は最大 ${i.toFixed(3)}`)}
    <text x="${340/2}" y="34" text-anchor="middle" font-size="12"><tspan fill="${D}">― ロジット</tspan>　<tspan fill="${k}">‐‐ プロビット Φ</tspan></text>
    ${a(30,`同じ線形予測子`,t,`線形予測子`)}
    ${a(196,`ロジット側を ×${e}`,n=>t(e*n),`線形予測子`)}
  </svg>`,`左：同じ値の線形予測子を入れると、プロビットの方が急に上がります（確率の差は最大 ${P(r)}）。右：ロジットの線形予測子を ${e} 倍にすると、2本はほぼ重なり、差は最大 ${i.toFixed(3)} です。ロジットの係数がプロビットの約 ${e} 倍になるのはこのためです。`)}function wn(){let e=[70,110,150],t=[52,92,132,172],n=(e,t,n,r)=>`<line x1="${e+12}" y1="${t}" x2="${n-12}" y2="${r}" stroke="#94a3b8" stroke-width="1.2" />`,r=(e,t,n,r)=>`<circle cx="${e}" cy="${t}" r="12" fill="#fff" stroke="${r}" stroke-width="2" /><text x="${e}" y="${t+4}" text-anchor="middle" font-size="12" fill="${M}">${n}</text>`,i=t=>e.map((e,n)=>r(t,e,`x${`₁₂₃`[n]}`,D)).join(``),a=e.length,o=e.length*t.length+t.length;return G(`${K(340,228,`左は入力3つから出力 p へ直接つながる隠れ層なしのネットワークで、ロジスティック回帰と同じ。重みの線は${a}本。右は間に4つのユニットの隠れ層を置いたもので、重みの線は${o}本`)}
    <text x="${130/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">隠れ層なし</text>
    <text x="${130/2}" y="33" text-anchor="middle" font-size="12" fill="${j}">＝ロジスティック回帰</text>
    <text x="${478/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">隠れ層1層</text>
    <line x1="136" y1="8" x2="136" y2="220" stroke="#e2e8f0" />
    ${e.map(e=>n(26,e,104,110)).join(``)}
    ${e.map(e=>t.map(t=>n(166,e,238,t)).join(``)).join(``)}
    ${t.map(e=>n(238,e,312,110)).join(``)}
    ${i(26)}${r(104,110,`p`,k)}
    ${i(166)}${t.map(e=>r(238,e,``,O)).join(``)}${r(312,110,`p`,k)}
    <text x="26" y="206" text-anchor="middle" font-size="12" fill="${j}">入力</text>
    <text x="104" y="206" text-anchor="middle" font-size="12" fill="${j}">出力</text>
    <text x="166" y="206" text-anchor="middle" font-size="12" fill="${j}">入力</text>
    <text x="238" y="206" text-anchor="middle" font-size="12" fill="${O}">隠れ層</text>
    <text x="312" y="206" text-anchor="middle" font-size="12" fill="${j}">出力</text>
    <text x="${130/2}" y="224" text-anchor="middle" font-size="12" fill="${j}">重み ${a} 個</text>
    <text x="${478/2}" y="224" text-anchor="middle" font-size="12" fill="${j}">重み ${e.length}×${t.length}＋${t.length}＝${o} 個</text>
  </svg>`,`線1本が重み1個です（定数項は除く）。右の隠れ層の丸は、それぞれ入力の線形の式を活性化関数に通した値で、出力 p はその4つの値の線形の式をシグモイド関数に通したものです。`)}function Tn(){let e=[1,3],t=[D,k],n=[[0,3],[1,2],[2,1],[3,0]],r=e=>[1,1,2,6][e],i=(e,t)=>Math.exp(-2*e)*e**3/(r(t[0])*r(t[1])),a=(r,i,a,o,s,c)=>{let l={x:r,y:44,w:132,h:130},u=e=>l.y+l.h-e/o*l.h,d=l.w/4;return`<text x="${r+l.w/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">${i}</text>
    ${s.map(e=>`<line x1="${l.x}" y1="${N(u(e))}" x2="${l.x+l.w}" y2="${N(u(e))}" stroke="#e2e8f0" /><text x="${l.x-4}" y="${N(u(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${c(e)}</text>`).join(``)}
    ${n.map((n,r)=>e.map((e,i)=>{let o=a(e,n);return`<rect x="${N(l.x+r*d+5+i*12)}" y="${N(u(o))}" width="11" height="${N(l.y+l.h-u(o))}" fill="${t[i]}" fill-opacity="0.8" />`}).join(``)+`<text x="${N(l.x+r*d+d/2)}" y="${l.y+l.h+15}" text-anchor="middle" font-size="12" fill="${j}">(${n[0]},${n[1]})</text>`).join(``)}
    <line x1="${l.x}" y1="${l.y+l.h}" x2="${l.x+l.w}" y2="${l.y+l.h}" stroke="${j}" />`};return G(`${K(340,236,`2時間の客数の内訳4通り。左は内訳の確率で、λ=1 と λ=3 で高さが違う。右は合計3人と分かったときの内訳の確率で、どちらの λ でも 1/8・3/8・3/8・1/8 と同じ`)}
    <text x="${340/2}" y="34" text-anchor="middle" font-size="12"><tspan fill="${D}">■ λ = 1</tspan>　<tspan fill="${k}">■ λ = 3</tspan></text>
    ${a(34,`内訳の確率`,i,.08,[0,.04,.08],e=>String(e))}
    ${a(200,`合計3人のときの内訳`,(e,t)=>i(e,t)/(Math.exp(-2*e)*(2*e)**3/6),.5,[0,.25,.5],e=>String(e))}
    <text x="${340/2}" y="232" text-anchor="middle" font-size="12" fill="${j}">(1時間目, 2時間目) の人数・合計はどれも3人</text>
  </svg>`,`左は内訳ごとの確率で、λ によって高さが変わります（λ = 3 では約半分）。右は合計が3人と分かったときの確率で、どちらの λ でも 1/8・3/8・3/8・1/8 と同じです。合計が分かれば、内訳を見ても λ について何も分かりません。`)}function En(){let e=1/10,t=Math.sqrt(3),n=`#b45309`,r={x:44,y:40,w:286,h:170,xMin:-1,xMax:1,yMax:1},i=.2,a=e=>r.x+(e-r.xMin)/(r.xMax-r.xMin)*r.w,o=e=>r.y+r.h-(e-i)/(.8-i)*r.h,s=e=>(e+t)/(2*t),c=e=>Array.from({length:81},(t,n)=>{let r=-.82+1.64*n/80;return`${n?`L`:`M`}${N(a(r))},${N(o(e(r)))}`}).join(``),l=e/R(0),u=e*2*t,d=(t,n,i)=>[-t,t].map(t=>`<line x1="${N(a(t))}" y1="${N(o(t>0?.5+e:.5-e))}" x2="${N(a(t))}" y2="${r.y+r.h+i}" stroke="${n}" stroke-width="1.2" stroke-dasharray="3 3" />`).join(``)+`<line x1="${N(a(-t))}" y1="${r.y+r.h+i}" x2="${N(a(t))}" y2="${r.y+r.h+i}" stroke="${n}" stroke-width="5" />`;return G(`${K(340,250,`累積分布関数の真ん中を拡大。縦の0.4から0.6の帯（25個のうち m 以下に来る割合のぶれ）が、正規分布では横の ±${P(l)}、一様分布では ±${P(u)} に写る`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${D}">正規（傾き 0.40）→ 中央値のぶれ ±${P(l)}</text>
    <text x="4" y="31" font-size="12.4" font-weight="700" fill="${n}">一様（傾き 0.29）→ 中央値のぶれ ±${P(u)}</text>
    <rect x="${r.x}" y="${N(o(.5+e))}" width="${r.w}" height="${N(o(.5-e)-o(.5+e))}" fill="${O}" fill-opacity="0.15" />
    ${[.2,.4,.5,.6,.8].map(e=>`<text x="${r.x-5}" y="${N(o(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="${r.x+4}" y="${N(o(.5)+4)}" font-size="12" fill="${O}">割合のぶれ 0.5 ± ${e}</text>
    <path d="${c(s)}" fill="none" stroke="${n}" stroke-width="2" />
    <path d="${c(z)}" fill="none" stroke="${D}" stroke-width="2.2" />
    ${d(u,n,-4)}${d(l,D,-11)}
    <line x1="${r.x}" y1="${r.y+r.h}" x2="${r.x+r.w}" y2="${r.y+r.h}" stroke="${j}" />
    ${[-.5,0,.5].map(e=>`<text x="${N(a(e))}" y="${r.y+r.h+16}" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="${r.x+r.w/2}" y="246" text-anchor="middle" font-size="12" fill="${j}">x（どちらも平均0・分散1）　縦軸は F(x)</text>
  </svg>`,`25個のうち真の中央値 m 以下に来る割合は、0.5 のまわりで標準偏差 ${e} ぶれます（橙の帯）。この帯を曲線で横軸に写した幅が中央値のぶれで、真ん中の傾き f(m) が急なほど（ここでは正規分布）狭くなります。`)}function Dn(){let e=.2,t=.5,n=1.6449*e,r={x:40,y:40,w:286,h:100,xMin:-.6,xMax:1.1,yMax:2.1},i=t=>R(t,0,e),a=n=>R(n,t,e),o=1-z((n-t)/e),s={x:40,y:196,w:286,h:96},c=e=>s.x+(e-r.xMin)/(r.xMax-r.xMin)*s.w,l=e=>s.y+s.h-(Math.max(-3,Math.min(3,e))- -3)/6*s.h,u=e=>25*(t*e-t*t/2)/Math.LN10,d=``;for(let e=0;e<=120;e++){let t=r.xMin+(r.xMax-r.xMin)*e/120,n=u(t);n<-3||n>3||(d+=`${d?`L`:`M`}${N(c(t))},${N(l(n))}`)}let f=Math.exp(25*(t*n-t*t/2));return G(`${K(340,330,`上段は帰無仮説と対立仮説のもとでの標本平均の分布。標本平均が0.329を超えたら棄却し、αは0.05、検出力は0.80。下段は尤度比で、標本平均が大きいほど大きくなり、0.329でちょうど2.68になる`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${M}">標本平均の分布（25個の平均）</text>
    ${W(r,a,n,1.1,k,.25)}${W(r,i,n,1.1,A,.6)}
    ${U(r,i,D)}${U(r,a,k)}
    <text x="${N(B(r,-.2))}" y="${N(V(r,1.75))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${D}">μ = 0</text>
    <text x="${N(B(r,.72))}" y="${N(V(r,1.75))}" text-anchor="start" font-size="12.4" font-weight="700" fill="${k}">μ = 0.5</text>
    <text x="${N(B(r,.72))}" y="${N(V(r,1.4))}" text-anchor="start" font-size="12.4" fill="${k}" stroke="#fff" stroke-width="3" paint-order="stroke">検出力 ${P(o)}</text>
    <text x="${N(B(r,.36))}" y="${N(V(r,.08)-2)}" text-anchor="start" font-size="12.4" font-weight="700" fill="${A}" stroke="#fff" stroke-width="3" paint-order="stroke">α</text>
    ${H(r,[-.5,0,.5,1])}
    <line x1="${N(B(r,n))}" y1="${r.y-12}" x2="${N(B(r,n))}" y2="${s.y+s.h}" stroke="${M}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(r,n)+4)}" y="${r.y-2}" font-size="12.4" fill="${M}" stroke="#fff" stroke-width="4" paint-order="stroke">k = ${n.toFixed(3)}</text>
    <text x="4" y="${s.y-16}" font-size="12.4" font-weight="700" fill="${M}" stroke="#fff" stroke-width="4" paint-order="stroke">尤度比 Λ ＝ L(0.5) ／ L(0)（対数目盛り）</text>
    ${[[-2,`1/100`],[0,`1`],[2,`100`]].map(([e,t])=>`<line x1="${s.x}" y1="${N(l(e))}" x2="${s.x+s.w}" y2="${N(l(e))}" stroke="#e2e8f0" />
    <text x="${s.x-5}" y="${N(l(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    <line x1="${s.x}" y1="${N(l(Math.log10(f)))}" x2="${s.x+s.w}" y2="${N(l(Math.log10(f)))}" stroke="${O}" stroke-width="1.6" />
    <text x="${s.x+4}" y="${N(l(Math.log10(f))-5)}" font-size="12.4" font-weight="700" fill="${O}" stroke="#fff" stroke-width="3" paint-order="stroke">c = ${f.toFixed(2)}</text>
    <path d="${d}" fill="none" stroke="${M}" stroke-width="2" />
    <circle cx="${N(c(n))}" cy="${N(l(Math.log10(f)))}" r="4" fill="${O}" />
    <line x1="${s.x}" y1="${s.y+s.h}" x2="${s.x+s.w}" y2="${s.y+s.h}" stroke="${j}" />
    ${[-.5,0,.5,1].map(e=>`<text x="${N(c(e))}" y="${s.y+s.h+16}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <text x="${340/2}" y="328" text-anchor="middle" font-size="12.4" fill="${j}">横軸はどちらも標本平均 x̄</text>
  </svg>`,`上段の赤は μ = 0 のときに棄却してしまう確率（α = 0.05）、緑は μ = 0.5 のときに棄却できる確率（検出力）です。下段の「Λ が ${f.toFixed(2)} を超える」と「x̄ が ${n.toFixed(3)} を超える」は同じ棄却域を指します。`)}function On(){let e=.2,t=1.6449*e,n=1.96*e,r={x:40,y:24,w:282,h:180,xMin:-1,xMax:1,yMax:1},i=n=>1-z((t-n)/e),a=n=>z((-t-n)/e),o=t=>1-z((n-t)/e)+z((-n-t)/e),s=[.05,.5,.8,1].map(e=>`<line x1="${r.x}" y1="${N(V(r,e))}" x2="${r.x+r.w}" y2="${N(V(r,e))}" stroke="#e2e8f0" />
    <text x="${r.x-6}" y="${N(V(r,e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``),c=(e,t,n)=>`<text x="${N(B(r,0))}" y="${N(V(r,e))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${n}" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;return G(`${K(340,242,`25個・分散1で水準5%の3つの棄却域の検出力を、本当の平均が-1から1までで描いた図。平均が正の側では右側の棄却域、負の側では左側の棄却域がいちばん上で、両側の棄却域はどちらの側でも2番目。平均0ではどれも0.05`)}
    ${s}
    <line x1="${N(B(r,.5))}" y1="${r.y}" x2="${N(B(r,.5))}" y2="${r.y+r.h}" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    ${U(r,a,D,-1,1,2.2)}${U(r,o,O,-1,1,2.2)}${U(r,i,k,-1,1,2.2)}
    ${c(.95,`右側`,k)}${c(.85,`両側`,O)}${c(.75,`左側`,D)}
    <circle cx="${N(B(r,.5))}" cy="${N(V(r,i(.5)))}" r="4" fill="${k}" />
    <text x="${N(B(r,.5)-7)}" y="${N(V(r,i(.5))+4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${k}" stroke="#fff" stroke-width="4" paint-order="stroke">${P(i(.5))}</text>
    <circle cx="${N(B(r,.5))}" cy="${N(V(r,o(.5)))}" r="4" fill="${O}" />
    <text x="${N(B(r,.5)+7)}" y="${N(V(r,o(.5))+4)}" text-anchor="start" font-size="12.4" font-weight="700" fill="${O}" stroke="#fff" stroke-width="4" paint-order="stroke">${P(o(.5))}</text>
    ${H(r,[-1,-.5,0,.5,1])}
    <text x="${r.x-34}" y="${r.y-10}" font-size="12.4" fill="${j}">検出力（棄却する確率）</text>
    <text x="${r.x+r.w/2}" y="238" text-anchor="middle" font-size="12.4" fill="${j}">本当の平均 μ</text>
  </svg>`,`右側・両側・左側は第1節の表の3つの棄却域です。μ = 0 ではどの線も 0.05 で、これは第1種の過誤の確率です。μ = 0.5 の2つの点が表の値で、左側の棄却域はここでほぼ0です。`)}function kn(){let e=.5,t=32/50,n=e=>32*Math.log(e)+18*Math.log(1-e),r={x:44,y:26,w:282,h:216},i=.38,a=.82,o=-38.4,s=e=>r.x+(e-i)/(a-i)*r.w,c=e=>r.y+r.h-(e-o)/(-31-o)*r.h,l=``;for(let e=0;e<=100;e++){let t=i+(a-i)*e/100,r=n(t);r<o||(l+=`${l?`L`:`M`}${N(s(t))},${N(c(r))}`)}32/e-18/(1-e);let u=t=>n(e)+28*(t-e),d=2*(n(t)-n(e)),f=(t-e)**2/(t*(1-t)/50);784/(50/(e*(1-e)));let p=r.y+r.h;return G(`${K(340,300,`コイン50回で表32回のときの対数尤度の曲線。尤度比検定は山頂とp=0.5の高さの差、ワルド検定は山頂の位置と0.5の横の距離、スコア検定はp=0.5での曲線の傾きを測る`)}
    ${[-38,-36,-34,-32].map(e=>`<line x1="${r.x}" y1="${N(c(e))}" x2="${r.x+r.w}" y2="${N(c(e))}" stroke="#e2e8f0" />
    <text x="${r.x-5}" y="${N(c(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <path d="${l}" fill="none" stroke="${D}" stroke-width="2.2" />
    <line x1="${N(s(.43))}" y1="${N(c(u(.43)))}" x2="${N(s(.57))}" y2="${N(c(u(.57)))}" stroke="${k}" stroke-width="2" />
    <line x1="${N(s(e))}" y1="${N(c(n(e)))}" x2="${N(s(t))}" y2="${N(c(n(e)))}" stroke="${j}" stroke-dasharray="3 3" />
    <line x1="${N(s(t))}" y1="${N(c(n(e)))}" x2="${N(s(t))}" y2="${N(c(n(t)))}" stroke="${A}" stroke-width="2.6" />
    <line x1="${N(s(e))}" y1="${p-14}" x2="${N(s(t))}" y2="${p-14}" stroke="${O}" stroke-width="2.6" />
    ${[e,t].map(e=>`<line x1="${N(s(e))}" y1="${N(c(n(e)))}" x2="${N(s(e))}" y2="${p}" stroke="${j}" stroke-width="1" stroke-dasharray="2 3" />
    <circle cx="${N(s(e))}" cy="${N(c(n(e)))}" r="3.6" fill="${M}" />`).join(``)}
    <text x="${N(s(t)+6)}" y="${N(c(-31.45))}" font-size="12.4" font-weight="700" fill="${A}">尤度比：高さの差</text>
    <text x="${N(s(t)+6)}" y="${N(c(-31.45)+16)}" font-size="12.4" fill="${A}">${(n(t)-n(e)).toFixed(3)}（→ ${P(d)}）</text>
    <text x="${N(s(t)+6)}" y="${p-24}" font-size="12.4" font-weight="700" fill="${O}">ワルド：横の距離</text>
    <text x="${N(s(t)+6)}" y="${p-8}" font-size="12.4" fill="${O}">${P(t-e)}（→ ${P(f)}）</text>
    <text x="${N(s(.39))}" y="${N(c(-32.6))}" font-size="12.4" font-weight="700" fill="${k}">スコア：傾き</text>
    <text x="${N(s(.39))}" y="${N(c(-32.6)+16)}" font-size="12.4" fill="${k}">28（→ ${P(3.92)}）</text>
    <line x1="${r.x}" y1="${p}" x2="${r.x+r.w}" y2="${p}" stroke="${j}" />
    ${[.4,.5,.6,.7,.8].map(e=>`<text x="${N(s(e))}" y="${p+16}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <text x="${N(s(e))}" y="${p+34}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">p<tspan baseline-shift="-2.5" font-size="11">0</tspan></text>
    <text x="${N(s(t))}" y="${p+34}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">p̂ = 0.64</text>
    <text x="${r.x+r.w}" y="${p+34}" text-anchor="end" font-size="12.4" fill="${j}">表の確率 p</text>
    <text x="4" y="13" font-size="12.4" fill="${j}">対数尤度 ℓ(p)</text>
  </svg>`,`50回投げて表が32回のときの対数尤度です。括弧の中は、第2節で χ²(1) と比べる値です。`)}function An(){let e=[[[10.1,5.7],[8.3,4.9],[10.1,6],[10.8,6.3],[9.9,5.9],[11.5,6.8],[11,6.9],[11.3,6.6],[11.2,6.3],[11.1,6.7],[10.4,6.4],[9.2,5.7],[10.9,6.4],[10.9,6.7],[9.9,6]],[[11.1,6],[12.8,6.9],[12.3,6.8],[10.9,6.3],[10.5,5.9],[11.8,6.1],[11,6.3],[10.1,5.5],[12,7.1],[10.6,6.1],[11.6,6.7],[9.9,5],[10.9,6.3],[11.5,6.5],[9.7,5.1]],[[12,6.3],[13.5,6.8],[12.7,6.5],[13.6,6.9],[12.8,6.9],[11.9,6.6],[12.3,6.3],[12.4,6.4],[12.1,6.4],[12.5,6.4],[12.7,6.4],[12.1,6.4],[11.2,5.7],[12.3,6],[13,6.5]]],t=[.598,-.802],n=[D,O,k],r=[`品種A`,`品種B`,`品種C`],i={x:36,y:22,w:290,h:160,xMin:8,xMax:14,yMax:1},a=4.6,o=e=>i.y+i.h-(e-a)/(7.4-a)*i.h,s=e.map((e,t)=>e.map(([e,r])=>`<circle cx="${N(B(i,e))}" cy="${N(o(r))}" r="3.4" fill="${n[t]}" fill-opacity="0.75" />`).join(``)).join(``),c=11.3,l=6.27,u=.9,d=`<line x1="${N(B(i,c-t[0]*u))}" y1="${N(o(l-t[1]*u))}" x2="${N(B(i,c+t[0]*u))}" y2="${N(o(l+t[1]*u))}" stroke="${A}" stroke-width="2.4" marker-end="url(#cdaArrow)" />`,f=(t,r,i,a,o,s)=>{let c=e=>36+(e-a)/(o-a)*290;return`<text x="4" y="${t}" font-size="12.4" font-weight="700" fill="${M}">${r}</text>
    ${e.map((e,r)=>e.map(e=>`<circle cx="${N(c(i(e)))}" cy="${t+14+r*12}" r="3.2" fill="${n[r]}" fill-opacity="0.75" />`).join(``)).join(``)}
    <line x1="36" y1="${t+50}" x2="326" y2="${t+50}" stroke="${j}" />
    ${s.map(e=>`<text x="${N(c(e))}" y="${t+64}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}`};return G(`${K(340,396,`3品種の豆の長さと幅の散布図。長さだけでは品種が重なるが、細長さの向きの軸に射影すると3品種がよく分かれる`)}
    <defs><marker id="cdaArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${A}" /></marker></defs>
    ${[5,6,7].map(e=>`<line x1="${i.x}" y1="${N(o(e))}" x2="${i.x+i.w}" y2="${N(o(e))}" stroke="#e2e8f0" /><text x="${i.x-5}" y="${N(o(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    ${s}${d}
    <text x="${N(B(i,12.3))}" y="${N(o(5.25))}" font-size="12.4" font-weight="700" fill="${A}" stroke="#fff" stroke-width="3" paint-order="stroke">正準軸の向き</text>
    ${H(i,[8,10,12,14])}
    <text x="4" y="13" font-size="12.4" fill="${j}">幅（mm）</text>
    <text x="${i.x+i.w}" y="${i.y+i.h+30}" text-anchor="end" font-size="12.4" fill="${j}">長さ（mm）</text>
    ${r.map((e,t)=>`<circle cx="${i.x+10+t*70}" cy="${i.y+6}" r="4" fill="${n[t]}" /><text x="${i.x+18+t*70}" y="${i.y+10}" font-size="12.4" fill="${n[t]}">${e}</text>`).join(``)}
    ${f(236,`長さだけで並べる`,e=>e[0],8,14,[8,10,12,14])}
    ${f(326,`正準得点 0.60×長さ − 0.80×幅`,e=>t[0]*e[0]+t[1]*e[1],.8,2.8,[1,1.5,2,2.5])}
  </svg>`,`品種ごとに15粒の模擬データです。長さと幅は、どの品種の中でも一緒に増える（大きい豆はどちらも大きい）ので、長さだけで並べると品種が大きく重なります。大きさの違いを打ち消す「細長さ」の向きに並べ直すと、重なりが減ります。`)}function jn(){let e=[11,12,13,14,15,16,60],t=[17,18,19,20,21,22,23],n=[...e,...t].sort((e,t)=>e-t),r=e=>n.indexOf(e)+1,i=e=>e>=50?322:34+(e-10)/14*240,a=(e,t,n,a,o)=>`
    <rect x="10" y="${t-46}" width="${o}" height="19" fill="#ffffff" />
    <text x="14" y="${t-32}" font-size="12.8" font-weight="700" fill="${n}">${a}</text>
    ${e.map(e=>`<text x="${N(i(e))}" y="${t-10}" text-anchor="middle" font-size="12.4" fill="${M}">${r(e)}</text>
    <circle cx="${N(i(e))}" cy="${t}" r="5.5" fill="${n}" />
    <line x1="${N(i(e))}" y1="${t+6}" x2="${N(i(e))}" y2="166" stroke="${n}" stroke-width="0.8" stroke-dasharray="2 3" />`).join(``)}`,o=[10,15,20].map(e=>`<line x1="${N(i(e))}" y1="166" x2="${N(i(e))}" y2="171" stroke="${j}" /><text x="${N(i(e))}" y="185" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``);return G(`${K(350,246,`順位和検定：14人の作業時間を小さい順に並べ、A の順位は1から6と14、B の順位は7から13`)}
    ${a(e,74,D,`A 新しい手順（数字＝順位）`,190)}
    ${a(t,136,`#b45309`,`B 今の手順`,80)}
    <line x1="24" y1="166" x2="296" y2="166" stroke="${j}" stroke-width="1.2" />
    <line x1="304" y1="166" x2="336" y2="166" stroke="${j}" stroke-width="1.2" />
    <line x1="294" y1="172" x2="300" y2="160" stroke="${j}" stroke-width="1.2" />
    <line x1="302" y1="172" x2="308" y2="160" stroke="${j}" stroke-width="1.2" />
    ${o}
    <line x1="322" y1="166" x2="322" y2="171" stroke="${j}" /><text x="322" y="185" text-anchor="middle" font-size="12.4" fill="${j}">60</text>
    <text x="${350/2}" y="203" text-anchor="middle" font-size="12.4" fill="${j}">作業時間（分）</text>
    <text x="14" y="238" font-size="12.8" font-weight="700" fill="${D}">A の順位の和＝1+2+3+4+5+6+14＝35</text>
  </svg>`,`2つのグループの14人を合わせて、作業時間の短い順に順位を付けました。A は7人中6人が B の全員より短く、60分の1人だけが最後の14位です。この人が25分でも60分でも、順位は14のまま変わりません。`)}function Mn(){let e=(e,t,n,r,i=!1)=>n.map((n,a)=>`<text x="${e}" y="${t+a*16}" text-anchor="middle" font-size="12.4"${i?` font-weight="700"`:``} fill="${r}">${n}</text>`).join(``),t=e=>`<line x1="196" y1="${e}" x2="226" y2="${e}" stroke="${j}" stroke-width="1.4" />
    <polygon points="224,${e-4} 224,${e+4} 231,${e}" fill="${j}" />
    <text x="${428/2}" y="${e-6}" text-anchor="middle" font-size="12.4" fill="${j}">はい</text>`,n=(e,t)=>`<line x1="101" y1="${e}" x2="101" y2="${t-6}" stroke="${j}" stroke-width="1.4" />
    <polygon points="97,${t-8} 105,${t-8} 101,${t-1}" fill="${j}" />
    <text x="109" y="${(e+t)/2+4}" font-size="12.4" fill="${j}">いいえ（測った値）</text>`,r=(t,n,r,i,a,o=!1)=>`<rect x="${t}" y="${n}" width="${r}" height="52" rx="6" fill="${i}" fill-opacity="0.08" stroke="${i}" stroke-width="1.3" />
    ${e(t+r/2,n+52/2-(a.length-1)*8+4,a,i===j?M:i,o)}`;return G(`${K(350,300,`検定の選び方。数えたデータなら比率や度数の検定、測った値で外れ値や長い裾・重い裾があれば順位の検定、なければ正規分布を仮定する検定。どれも n がとても小さければ正確検定`)}
    ${r(6,8,190,j,[`数えたデータか`,`（何人中何人・件数・度数の表）`])}${t(34)}
    ${r(232,8,112,k,[`比率・適合度・`,`分割表の検定`],!0)}
    ${n(60,98)}
    ${r(6,98,190,j,[`外れ値が出やすい・裾が`,`長い／重い・順位しか無い`])}${t(124)}
    ${r(232,98,112,`#b45309`,[`順位の検定`,`（表の右の列）`],!0)}
    <line x1="101" y1="150" x2="101" y2="182" stroke="${j}" stroke-width="1.4" />
    <polygon points="97,180 105,180 101,187" fill="${j}" />
    <text x="109" y="173" font-size="12.4" fill="${j}">いいえ</text>
    ${r(6,188,190,D,[`正規分布を仮定する検定`,`（表の左の列：t 検定・分散分析）`],!0)}
    <line x1="6" y1="258" x2="344" y2="258" stroke="${A}" stroke-width="1" stroke-dasharray="4 3" />
    ${e(350/2,278,[`どの道でも n がとても小さく近似が心配なら、`,`二項分布などで直接足す・分け方を数える正確検定`],A)}
  </svg>`,`上から順に問いに答えていくと、使う検定が決まります。「表」は第2節の表で、群の数と対応の有無でどの行を使うかが決まります。`)}function Nn(){let e=e=>44+(63-e)/18*132,t=`#b45309`,n=(n,r,i,a,o,s)=>{let c=(t,i)=>`<line x1="${n}" y1="${N(e(t[0]))}" x2="${r}" y2="${N(e(t[1]))}" stroke="${i}" stroke-width="2.4" />
      <circle cx="${n}" cy="${N(e(t[0]))}" r="4.5" fill="${i}" /><circle cx="${r}" cy="${N(e(t[1]))}" r="4.5" fill="${i}" />`,l=(t,n,r,i)=>s?`<text x="${t}" y="${N(e(n)+(i?19:-10))}" text-anchor="middle" font-size="12.4" fill="${r}">${n}</text>`:``,u=(n+r)/2;return`<rect x="${n-26}" y="38" width="${r-n+52}" height="144" fill="none" stroke="${j}" stroke-width="0.8" />
      ${c(i,t)}${c(a,D)}
      ${l(n,i[0],t,!0)}${l(n,a[0],D,!1)}${l(r,i[1],t,!1)}${l(r,a[1],D,!0)}
      <text x="${u}" y="30" text-anchor="middle" font-size="12.8" font-weight="700" fill="${M}">${o}</text>
      <text x="${n}" y="200" text-anchor="middle" font-size="12.4" fill="${j}">オフィス街</text>
      <text x="${r}" y="200" text-anchor="middle" font-size="12.4" fill="${j}">住宅街</text>`};return G(`${K(350,236,`交互作用プロット：この例では煮玉子とチャーシューの線が交わり、交互作用が無いときは2本が平行になる`)}
    ${n(44,132,[50,54],[60,52],`この例：線が交わる`,!0)}
    ${n(222,310,[50,48],[60,58],`交互作用が無いとき`,!1)}
    <line x1="70" y1="224" x2="92" y2="224" stroke="${D}" stroke-width="2.4" />
    <text x="98" y="228" font-size="12.8" font-weight="700" fill="${D}">チャーシュー</text>
    <line x1="200" y1="224" x2="222" y2="224" stroke="${t}" stroke-width="2.4" />
    <text x="228" y="228" font-size="12.8" font-weight="700" fill="${t}">煮玉子</text>
  </svg>`,`縦は各組み合わせ3日分の平均売上（万円）です。左の実際の例では、オフィス街ではチャーシューが10万円高く、住宅街では煮玉子が2万円高くなり、線が交わります。右のように2本が平行なら、トッピングの差はどちらの立地でも同じです。`)}function Pn(){let e={x:14,y:34,w:316,h:150,xMin:-.5,xMax:13.5,yMax:.22},t=q(0,13),n=1,r=t.map(e=>(e>0&&(n*=e),Math.exp(-4)*4**e/n)),i=1-r.slice(0,9).reduce((e,t)=>e+t,0);return G(`${K(340,226,`平均4のポアソン分布。4件前後が最も出やすく、9件以上の棒を足すと約0.021で、これがP値`)}
    ${H(e,[0,2,4,6,8,10,12])}
    ${Se(e,t.slice(0,9),r.slice(0,9),D,.3)}${Se(e,t.slice(9),r.slice(9),A,.3)}
    <line x1="${N(B(e,8.5))}" y1="${e.y+20}" x2="${N(B(e,8.5))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(B(e,11))}" y="${N(V(e,.075))}" text-anchor="middle" font-size="12.4" fill="${A}">9件以上の合計</text>
    <text x="${N(B(e,11))}" y="${N(V(e,.075)+16)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">P値 ＝ ${i.toFixed(3)}</text>
    <text x="${N(B(e,4))}" y="${e.y-10}" text-anchor="middle" font-size="12.4" fill="${D}">平均 λ ＝ 4 件</text>
    <text x="${e.x+e.w/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸 1年の事故の件数／高さ ＝ 確率（H<tspan baseline-shift="-2.5" font-size="11">0</tspan>: λ ＝ 4）</text>
  </svg>`,`年平均4件が正しいとしたときの、1年の事故の件数の分布です。今年の9件以上になる赤い棒をすべて足した約${(i*100).toFixed(1)}%が P値です。左右対称でなく、右に裾を引いている形にも注目します。`)}function Fn(){let e={x:30,y:24,w:304,h:150,xMin:0,xMax:1,yMax:1.08},t=(e,t)=>n=>Math.exp(t*Math.log(n)+(e-t)*Math.log(1-n)-(t*Math.log(t/e)+(e-t)*Math.log(1-t/e)));return G(`${K(350,220,`尤度関数：10回中7回表なら p=0.7 で最大、100回中70回なら同じ場所でずっと鋭い山になる`)}
    ${H(e,[0,.2,.4,.6,.8,1])}
    ${W(e,t(10,7),.001,.999,D,.12)}
    ${U(e,t(10,7),D,.001,.999)}
    ${U(e,t(100,70),O,.001,.999)}
    <line x1="${N(B(e,.7))}" y1="${e.y}" x2="${N(B(e,.7))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(e,.7)+4)}" y="${e.y+10}" font-size="12.4" fill="${A}">p̂ = 0.7</text>
    <text x="${N(B(e,.3))}" y="${N(V(e,.62))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">10回中7回</text>
    <text x="${N(B(e,.655))}" y="${N(V(e,.95))}" text-anchor="end" font-size="13.2" font-weight="700" fill="#b45309">100回中70回</text>
    <text x="${e.x+e.w/2}" y="216" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝p の候補、縦軸＝尤度（最大を1にそろえた）</text>
  </svg>`,`10回中7回表なら、山の頂上の p = 0.7 が最尤推定値です。同じ7割でも100回中70回なら、頂上は同じ位置のまま山が鋭くなり、p の候補を狭く絞り込めます。`)}function In(){let e=[{t:`母集団（母数 θ は未知）`,e:`表の確率 p`,c:j},{t:`標本 X₁, …, Xₙ`,e:`10回投げた結果`,c:k},{t:`推定量 θ<tspan dx="-6.5" dy="-7" font-size="11">^</tspan><tspan dx="0.5" dy="7"> ＝ データの関数</tspan>`,e:`表の割合 X̄`,c:D},{t:`推定値（1つの数）`,e:`0.7`,c:A}];return G(`${K(344,250,`母集団から標本をとり、推定量という関数に入れて、推定値という1つの数を得る流れ。右はコインの例`)}
    <text x="112" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${j}">一般</text>
    <text x="278" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${j}">コインの例</text>
    ${e.map(({t:e,e:t,c:n},r)=>{let i=28+r*56;return`<rect x="12" y="${i}" width="200" height="36" rx="6" fill="${n}" fill-opacity="0.1" stroke="${n}" stroke-width="1.4" />
        <text x="112" y="${i+36/2+5}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${n===j?M:n}">${e}</text>
        <text x="278" y="${i+36/2+5}" text-anchor="middle" font-size="12.4" fill="${M}">${t}</text>
        ${r<3?`<line x1="112" y1="${i+36+2}" x2="112" y2="${i+36+20-4}" stroke="${j}" stroke-width="1.4" />
        <polygon points="108,${i+36+20-8} 116,${i+36+20-8} 112,${i+36+20-2}" fill="${j}" />`:``}`}).join(``)}
  </svg>`,`推定量はデータを入れると数が出てくる関数で、出てきた1つの数が推定値です。標本が変われば推定値も変わります。`)}function Ln(){let e={x:40,y:30,w:290,h:110,xMin:.2,xMax:1,yMax:1.1},t={x:40,y:212,w:290,h:100,xMin:.2,xMax:1,yMin:-6,yMax:.6},n=e=>7*Math.log(e/.7)+3*Math.log((1-e)/.3),r=e=>t.x+(e-t.xMin)/(t.xMax-t.xMin)*t.w,i=e=>t.y+t.h-(e-t.yMin)/(t.yMax-t.yMin)*t.h,a=[];for(let e=0;e<=120;e++){let t=.2+.78*e/120;a.push(`${N(r(t))},${N(i(n(t)))}`)}let o=[.2,.4,.6,.8,1];return G(`${K(344,350,`10回中7回表のときの尤度（上）と対数尤度（下）。どちらも p=0.7 で最大になり、頂上では傾きが0`)}
    <text x="${e.x}" y="${e.y-12}" font-size="13.2" font-weight="700" fill="${D}">尤度 L(p)（最大を1にそろえた）</text>
    ${W(e,e=>Math.exp(n(e)),.2,.999,D,.12)}${U(e,e=>Math.exp(n(e)),D,.2,.999)}
    ${H(e,o)}
    <text x="${t.x}" y="${t.y-12}" font-size="13.2" font-weight="700" fill="${k}">対数尤度 ℓ(p) ＝ log L(p)</text>
    <polyline points="${a.join(` `)}" fill="none" stroke="${k}" stroke-width="2" />
    <line x1="${N(r(.58))}" y1="${N(i(0))}" x2="${N(r(.82))}" y2="${N(i(0))}" stroke="${M}" stroke-width="1.6" />
    <text x="${N(r(.84))}" y="${N(i(0)+4)}" font-size="12.4" fill="${M}">傾き 0</text>
    <line x1="${t.x}" y1="${t.y+t.h}" x2="${t.x+t.w}" y2="${t.y+t.h}" stroke="${j}" />
    ${o.map(e=>`<text x="${N(r(e))}" y="${t.y+t.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <line x1="${N(B(e,.7))}" y1="${e.y}" x2="${N(r(.7))}" y2="${t.y+t.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(e,.7)+4)}" y="${e.y+8}" font-size="12.4" fill="${A}">p̂ = 0.7</text>
    <text x="${344/2}" y="346" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝表の確率 p の候補</text>
  </svg>`,`対数をとると山の形は変わりますが、頂上の位置は p = 0.7 のままです。頂上では傾きが0なので、対数尤度を微分して0とおけば頂上が求まります。`)}function Rn(){let e={x:10,y:40,w:150,h:130,xMin:0,xMax:2,yMax:1.1},t={x:186,y:40,w:150,h:130,xMin:-6,xMax:6,yMax:1.1},n=[.12,.35,.51,.64,.83],r=Math.max(...n),i=e=>e<r?0:(r/e)**n.length,a=[-3.3,-2.1,2.3,2.9],o=e=>-a.reduce((t,n)=>t+Math.log(1+(n-e)**2),0),s=Array.from({length:1201},(e,t)=>-6+12*t/1200),c=Math.max(...s.map(o)),l=e=>Math.exp(o(e)-c),u=s.filter((e,t)=>t>0&&t<s.length-1&&o(e)>o(s[t-1])&&o(e)>=o(s[t+1])),d=`${K(344,250,`左：一様分布の尤度は最大の観測値で跳び、そこが最大。右：データが2か所に分かれると尤度の山が2つできる`)}
    <text x="${e.x+e.w/2}" y="${e.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">一様分布 U(0, θ)</text>
    <text x="${t.x+t.w/2}" y="${t.y-22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">山が2つある尤度</text>
    <line x1="${N(B(e,0))}" y1="${N(V(e,0))}" x2="${N(B(e,r))}" y2="${N(V(e,0))}" stroke="${D}" stroke-width="2.4" />
    ${U(e,i,D,r,2,2.4)}
    <line x1="${N(B(e,r))}" y1="${N(V(e,0))}" x2="${N(B(e,r))}" y2="${N(V(e,1))}" stroke="${D}" stroke-width="1" stroke-dasharray="2 2" />
    <circle cx="${N(B(e,r))}" cy="${N(V(e,1))}" r="4" fill="${A}" />
    <text x="${N(B(e,r)+6)}" y="${N(V(e,1)+12)}" font-size="12.4" font-weight="700" fill="${A}">最大値 ${r}</text>
    ${n.map(t=>`<circle cx="${N(B(e,t))}" cy="${N(V(e,0)-6)}" r="2.6" fill="${k}" />`).join(``)}
    ${H(e,[0,1,2])}
    ${U(t,l,D,-6,6,2.2)}
    ${a.map(e=>`<circle cx="${N(B(t,e))}" cy="${N(V(t,0)-6)}" r="2.6" fill="${k}" />`).join(``)}
    ${u.map(e=>`<circle cx="${N(B(t,e))}" cy="${N(V(t,l(e)))}" r="3.6" fill="${l(e)>.999?A:O}" />`).join(``)}
    ${H(t,[-4,0,4])}
    <text x="${344/2}" y="228" text-anchor="middle" font-size="12.4" fill="${j}">緑の点＝観測値　縦軸＝尤度（最大を1にそろえた）</text>
    <text x="${344/2}" y="245" text-anchor="middle" font-size="12.4" fill="${j}">右は裾の重いコーシー分布の位置 θ の尤度</text>
  </svg>`,f=u.find(e=>l(e)<.999);return G(d,`左は最大値 ${r} で跳ぶ尤度で、傾きが0になる点がありません。右は頂上 θ ≈ ${N(u.find(e=>l(e)>.999)??0)} のほかに、θ ≈ ${N(f??0)} にも山があります。`)}function zn(){let e={x:14,y:30,w:316,h:160,xMin:.4,xMax:1.6,yMax:10.5},t=e=>Math.exp(L(e+1)),n=e=>{if(e<=0||e>=10)return 0;let n=0;for(let t=0;t<=Math.floor(e);t++)n+=(-1)**t*me(10,t)*(e-t)**9;return n/t(9)},r=e=>5*n(5*e),i=e=>e<=0||e>1?0:10*e**9,a=2*Math.sqrt(1/12/10),o=10/11,s=Math.sqrt(.006887052341597796+(o-1)**2);return G(`${K(344,250,`一様分布 U(0,1) から10個とったときの、モーメント推定量 2X̄ と最尤推定量（最大値）の分布。最尤推定量は1の少し手前に鋭く集まり、モーメント推定量は広く散らばる`)}
    <line x1="${N(B(e,1))}" y1="${e.y-4}" x2="${N(B(e,1))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(e,1)+4)}" y="${e.y+6}" font-size="12.4" fill="${A}">真の θ = 1</text>
    ${W(e,r,.4,1.6,O,.25)}${U(e,r,O,.4,1.6,2)}
    ${W(e,i,.4,1,D,.2)}${U(e,i,D,.4,1,2.2)}
    <line x1="${N(B(e,1))}" y1="${N(V(e,10))}" x2="${N(B(e,1))}" y2="${N(V(e,0))}" stroke="${D}" stroke-width="2.2" />
    ${H(e,[.4,.6,.8,1,1.2,1.4,1.6])}
    <text x="${N(B(e,.88))}" y="${N(V(e,6.5))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${D}">最尤：最大値</text>
    <text x="${N(B(e,1.22))}" y="${N(V(e,2.3))}" font-size="12.4" font-weight="700" fill="#b45309">モーメント：2X̄</text>
    <text x="${e.x+e.w/2}" y="228" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝推定値／縦軸＝密度</text>
    <text x="${e.x+e.w/2}" y="245" text-anchor="middle" font-size="12.4" fill="${j}">U(0, 1) から10個とった場合</text>
  </svg>`,`同じ10個のデータでも、2X̄ は平均は1でも広く散らばり、最大値は1の少し手前（平均 ${P(o)}）に偏りますが鋭く集まります。真の値からのずれの大きさ（二乗誤差の平方根）は、最尤 ${P(s)}、モーメント ${P(a)} です。`)}function Bn(){let e=rt(nt(1515)),t=[{bx:0,by:0,sd:.12,t:`偏りなし・ばらつき小`,s:`不偏で有効`},{bx:0,by:0,sd:.34,t:`偏りなし・ばらつき大`,s:`不偏だが有効とは限らない`},{bx:.42,by:-.3,sd:.12,t:`偏りあり・ばらつき小`,s:`まとまっているが的外れ`},{bx:.42,by:-.3,sd:.34,t:`偏りあり・ばらつき大`,s:`最悪`}].map((t,n)=>{let r=92+n%2*170,i=92+Math.floor(n/2)*150,a=Array.from({length:12},()=>[t.bx+t.sd*e(),t.by+t.sd*e()]),o=a.reduce((e,t)=>e+t[0],0)/12,s=a.reduce((e,t)=>e+t[1],0)/12;return`${[1,.66,.33].map(e=>`<circle cx="${r}" cy="${i}" r="${N(56*e)}" fill="none" stroke="#cbd5e1" />`).join(``)}
      ${a.map(([e,t])=>`<circle cx="${N(r+e*56)}" cy="${N(i-t*56)}" r="2.6" fill="${D}" />`).join(``)}
      <path d="M${N(r+o*56-5)},${N(i-s*56)} h10 M${N(r+o*56)},${N(i-s*56-5)} v10" stroke="${O}" stroke-width="2" />
      <circle cx="${r}" cy="${i}" r="7" fill="none" stroke="${A}" stroke-width="2" />
      <text x="${r}" y="${i+56+16}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">${t.t}</text>
      <text x="${r}" y="${i+56+30}" text-anchor="middle" font-size="12.4" fill="${j}">${t.s}</text>`}).join(``);return G(`${K(350,330,`ダーツのたとえ：偏りの有無とばらつきの大小の4通り`)}${t}</svg>`,`赤い輪が真の値（的の中心）、青い点が1回分のデータから計算した推定値、橙の十字が推定値の平均です。`)}function Vn(){let e={x:14,y:40,w:316,h:150,xMin:0,xMax:3.5,yMax:1.05},t=e=>e<=0?0:Math.exp((4/2-1)*Math.log(e)-e/2-4/2*Math.log(2)-L(4/2)),n=e=>4*t(4*e),r=e=>5*t(5*e),i=4/5;return G(`${K(344,250,`正規分布から5個とったときの、不偏分散 S² と n で割った分散の分布。S² の平均は真の値1、n で割った方は0.8で、少し左にずれるが幅は狭い`)}
    <line x1="${N(B(e,1))}" y1="${e.y-4}" x2="${N(B(e,1))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(e,1)+4)}" y="${e.y+4}" font-size="12.4" fill="${A}">真の σ² = 1</text>
    ${U(e,n,D,.001,3.5,2.2)}${U(e,r,O,.001,3.5,2.2)}
    ${[{m:1,c:D},{m:i,c:O}].map(({m:t,c:n})=>`<line x1="${N(B(e,t))}" y1="${N(V(e,0))}" x2="${N(B(e,t))}" y2="${N(V(e,0)+8)}" stroke="${n}" stroke-width="3" />`).join(``)}
    ${H(e,[0,.5,1,1.5,2,2.5,3])}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="#b45309">n で割る（平均 ${P(i)}）</text>
    <text x="342" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="${D}">S²：n−1 で割る（平均 1）</text>
    <text x="${e.x+e.w/2}" y="228" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝推定値／軸の下の短い線＝分布の平均</text>
    <text x="${e.x+e.w/2}" y="245" text-anchor="middle" font-size="12.4" fill="${j}">正規分布から5個とった場合</text>
  </svg>`,`5個とるたびに計算した値が、どこにどれだけ出るかを表しています。`)}function Hn(){let e={x:10,y:44,w:150,h:150,xMin:-3,xMax:3,yMax:1.9},t={x:186,y:44,w:150,h:150,xMin:-3,xMax:3,yMax:1.9},n=[{n:1,c:j},{n:4,c:k},{n:16,c:D}],r=(e,t,n,r)=>`<text x="${N(e.x+e.w-2)}" y="${e.y+14+r*15}" text-anchor="end" font-size="12.4" font-weight="700" fill="${n}">n = ${t}</text>`;return G(`${K(344,262,`左：標本平均は n を増やすと真の値0に集まる（一致）。右：最初の1個だけを使う推定量は n を増やしても広がったまま（不偏だが一致しない）`)}
    <text x="${e.x+e.w/2}" y="${e.y-24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">標本平均 X̄</text>
    <text x="${t.x+t.w/2}" y="${t.y-24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">最初の1個 X₁</text>
    ${n.map(({n:t,c:n})=>U(e,e=>R(e,0,1/Math.sqrt(t)),n,-3,3,2)).join(``)}
    ${n.map(({n:t,c:n},i)=>r(e,t,n,i)).join(``)}
    ${U(t,e=>R(e),j,-3,3,2)}
    ${n.map(({n:e,c:n},i)=>r(t,e,n,i)).join(``)}
    <text x="${N(B(t,0))}" y="${N(V(t,.75))}" text-anchor="middle" font-size="12.4" fill="${j}">3本とも同じ</text>
    ${H(e,[-2,0,2])}${H(t,[-2,0,2])}
    <text x="${344/2}" y="240" text-anchor="middle" font-size="12.4" fill="${j}">N(0, 1) から n 個とったときの推定値の分布</text>
    <text x="${344/2}" y="257" text-anchor="middle" font-size="12.4" fill="${j}">真の値＝0</text>
  </svg>`,`左は n 個の平均、右は最初の1個だけを使った推定値です。どちらも平均は真の値0です。`)}function Un(){let e={x:14,y:30,w:316,h:150,xMin:-1,xMax:1,yMax:2.2},t=1/5,n=Math.sqrt(Math.PI/50),r=e=>2*z(-.2/e);return G(`${K(344,236,`正規分布から25個とったときの標本平均と標本中央値の分布。どちらも中心は真の値0だが、中央値の方が広い`)}
    ${U(e,e=>R(e,0,n),O,-1,1,2.2)}
    ${U(e,e=>R(e,0,t),D,-1,1,2.2)}
    ${H(e,[-1,-.5,0,.5,1])}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${D}">平均 X̄（分散 σ²/n）</text>
    <text x="342" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="#b45309">中央値（分散 約1.57倍）</text>
    <text x="${e.x+e.w/2}" y="214" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝推定値（真の値 0）</text>
    <text x="${e.x+e.w/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">N(0, 1) から25個（中央値は近似）</text>
  </svg>`,`真の値から0.2以上ずれる確率は、平均が ${F(r(t))}、中央値が ${F(r(n))} です。`)}function Wn(){let e=3.2,t={x:34,y:44,w:300,h:160,xMin:-.5,xMax:.5,yMax:e},n=(e,t)=>25*e*e/(2*t*t),r=t=>r=>e-n(r,t),i=n=>V(t,e+n),a=(e,n)=>[-.2,.2].map(i=>`<circle cx="${N(B(t,i))}" cy="${N(V(t,r(e)(i)))}" r="3.4" fill="${n}" />`).join(``);return G(`${K(344,262,`部品25個の対数尤度。標準偏差1 g の山は鋭く、2 g の山はなだらか。頂上から0.2ずれたとき、下がり方は0.5と0.125`)}
    ${[0,-1,-2,-3].map(e=>`<line x1="${t.x}" y1="${N(i(e))}" x2="${t.x+t.w}" y2="${N(i(e))}" stroke="#e2e8f0" />
    <text x="${t.x-6}" y="${N(i(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    ${[-.2,.2].map(e=>`<line x1="${N(B(t,e))}" y1="${t.y}" x2="${N(B(t,e))}" y2="${t.y+t.h}" stroke="${j}" stroke-dasharray="3 3" />`).join(``)}
    ${U(t,r(2),O,-.5,.5,2.2)}${U(t,r(1),D,-.5,.5,2.2)}
    ${a(2,O)}${a(1,D)}
    ${H(t,[-.4,-.2,0,.2,.4])}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${D}">σ = 1 g：鋭い山</text>
    <text x="2" y="31" font-size="12.4" font-weight="700" fill="#b45309">σ = 2 g：なだらかな山</text>
    <text x="${t.x+t.w/2}" y="240" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝μ と標本平均の差（g）</text>
    <text x="${t.x+t.w/2}" y="257" text-anchor="middle" font-size="12.4" fill="${j}">縦軸＝対数尤度（頂上を0とした値）</text>
  </svg>`,`点線は頂上から0.2 g ずれた所で、対数尤度は ${I(n(.2,1))} と ${n(.2,2).toFixed(3)} 下がります。分散の下限は σ = 1 g で 0.04、σ = 2 g で 0.16 です。`)}function Gn(){let e=(e,t,n,r,i,a,o)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="10" fill="${i}" fill-opacity="0.08" stroke="${i}" stroke-width="1.5" />
    <text x="${e+10}" y="${t+18}" font-size="13.2" font-weight="700" fill="${i===j?M:i}">${a}</text>
    ${o?`<text x="${e+10}" y="${t+34}" font-size="12.4" fill="${j}">${o}</text>`:``}`;return G(`${K(344,250,`すべての推定量の中に不偏推定量があり、その中に線形不偏推定量がある。ガウス・マルコフの定理は線形不偏の中で最小分散、正規誤差ならすべての不偏の中で最小分散`)}
    ${e(6,6,332,238,j,`すべての推定量`,`偏りがあるもの（リッジ回帰など）も含む`)}
    ${e(22,50,300,184,k,`不偏推定量`,`正規誤差なら OLS がこの中で最小分散`)}
    ${e(38,98,268,126,D,`線形不偏推定量`,`y の1次式で、不偏なもの`)}
    <circle cx="172" cy="182" r="22" fill="${A}" fill-opacity="0.15" stroke="${A}" stroke-width="1.6" />
    <text x="172" y="187" text-anchor="middle" font-size="13.2" font-weight="700" fill="${A}">OLS</text>
    <text x="204" y="178" font-size="12.4" fill="${A}">← この中で</text>
    <text x="204" y="194" font-size="12.4" fill="${A}">分散が最小</text>
  </svg>`,`ガウス・マルコフの定理が言えるのは、藍の枠（線形不偏推定量）の中で OLS の分散が最小ということです。誤差が正規分布なら、緑の枠（すべての不偏推定量）の中でも最小になります。`)}function Kn(){let e=rt(nt(20261147)),t=[10,12,13,15,16,18,19,21,22,24,25,27],n=[20,23,25,26,28,30,31,32],r=[...t.map(e=>({t:e,w:0})),...n.map(e=>({t:e,w:1}))].map(t=>({...t,y:15+.3*t.t+3.5*t.w+.6*e()})),i=e=>e.reduce((e,t)=>e+t,0)/e.length,a=((e,t)=>{let n=i(e),r=i(t);return e.reduce((e,i,a)=>e+(i-n)*(t[a]-r),0)/e.reduce((e,t)=>e+(t-n)**2,0)})(r.map(e=>e.t),r.map(e=>e.y)),o=i(r.map(e=>e.y))-a*i(r.map(e=>e.t)),s=[0,1].map(e=>r.filter(t=>t.w===e)),c=0,l=0;for(let e of s){let t=i(e.map(e=>e.t)),n=i(e.map(e=>e.y));for(let r of e)c+=(r.t-t)*(r.y-n),l+=(r.t-t)**2}let u=c/l;return{pts:r,bAll:a,aAll:o,b:u,a:s.map(e=>i(e.map(e=>e.y))-u*i(e.map(e=>e.t)))}}function qn(){let{pts:e,bAll:t,aAll:n,b:r,a:i}=Kn(),a=Ce({x0:34,y0:30,w:304,h:186,xMin:8,xMax:34,yMin:16,yMax:30});return G(`${K(350,270,`暑い日に週末が多いと、気温だけの直線は急になる。週末かどうかをそろえると平日と週末の2本の直線は同じ傾きになる`)}
    ${a.yTicks([18,22,26,30])}${a.xAxis([10,15,20,25,30])}
    <text x="4" y="18" font-size="12.4" fill="${j}">売上（万円）</text>
    ${a.line(e=>n+t*e,j,2,9,33,`5 4`)}
    ${a.line(e=>i[0]+r*e,D,2.2,9,33)}
    ${a.line(e=>i[1]+r*e,O,2.2,9,33)}
    ${e.map(e=>e.w?`<circle cx="${N(a.X(e.t))}" cy="${N(a.Y(e.y))}" r="3.6" fill="#fff" stroke="${O}" stroke-width="1.8" />`:`<circle cx="${N(a.X(e.t))}" cy="${N(a.Y(e.y))}" r="3.4" fill="${D}" />`).join(``)}
    ${J(a.X(9),a.Y(i[1]+r*16.5)-8,`週末　傾き ${P(r)}`,`#b45309`,{bold:!0})}
    ${J(a.X(17),a.Y(i[0]+r*17)+22,`平日　共通の傾き ${P(r)}`,D,{bold:!0})}
    ${J(a.X(33),a.Y(n+t*33)-10,`気温だけ　傾き ${P(t)}`,M,{anchor:`end`,bold:!0})}
    ${we(350,270,[{s:`横軸 ＝ 気温（℃）　イベントの無い20日`}])}
  </svg>`,`白丸の週末は暑い日に偏っています。気温だけで直線を引くと（灰の破線）、週末の上乗せまで気温のせいになり、傾きは ${P(t)} です。週末かどうかを式に入れると、平日の中・週末の中で比べた傾き ${P(r)} が残ります。これが偏回帰係数です。`)}function Jn(){let e={x:14,y:36,w:322,h:140,xMin:-4,xMax:4,yMax:.44},t=1.96,n=2.19;return G(`${K(350,230,`棄却域：帰無仮説のもとで左右合わせて5%しか出ない範囲と、観測した z`)}
    ${W(e,R,-4,-t,A,.45)}${W(e,R,t,4,A,.45)}
    ${U(e,R,D)}
    ${H(e,[-4,-3,-1,0,1,3,4])}
    ${[-t,t].map(n=>`<line x1="${N(B(e,n))}" y1="${e.y+50}" x2="${N(B(e,n))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1" stroke-dasharray="3 2" />
    <text x="${N(B(e,n))}" y="${e.y+e.h+14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">${n<0?`−`:``}${t}</text>`).join(``)}
    <line x1="${N(B(e,n))}" y1="${e.y+6}" x2="${N(B(e,n))}" y2="${e.y+e.h}" stroke="${M}" stroke-width="1.6" />
    <text x="${N(B(e,n)+4)}" y="${e.y+16}" font-size="13.2" font-weight="700" fill="${M}">z ＝ ${n}</text>
    <text x="${N(B(e,3.2))}" y="${N(V(e,.06))}" text-anchor="middle" font-size="12.4" fill="${A}">2.5%</text>
    <text x="${N(B(e,-3.2))}" y="${N(V(e,.06))}" text-anchor="middle" font-size="12.4" fill="${A}">2.5%</text>
    <text x="${N(B(e,0))}" y="${N(V(e,.15))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${D}">95%</text>
    <text x="${350/2}" y="16" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">棄却域 ＝ 赤い左右の端（|z| ≥ 1.96）</text>
    <text x="${e.x+e.w/2}" y="226" text-anchor="middle" font-size="12.4" fill="${j}">帰無仮説（差は0）のもとでの z の分布</text>
  </svg>`,`赤い左右の端が棄却域、黒い線が新薬の z です。`)}function Yn(){let e=e=>20+(e- -1)/9*310,t=3.5,n=1.96*1.6,r=t-n,i=t+n;return G(`${K(350,136,`差の95%信頼区間 [0.36, 6.64] と0の位置：区間が0を含まないので両側5%で棄却`)}
    <line x1="20" y1="88" x2="330" y2="88" stroke="${j}" stroke-width="1" />
    ${[0,2,4,6,8].map(t=>`<line x1="${N(e(t))}" y1="85" x2="${N(e(t))}" y2="91" stroke="${j}" /><text x="${N(e(t))}" y="105" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    <line x1="${N(e(0))}" y1="28" x2="${N(e(0))}" y2="88" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${N(e(0)+4)}" y="38" font-size="12.4" fill="${A}">差＝0</text>
    <line x1="${N(e(r))}" y1="58" x2="${N(e(i))}" y2="58" stroke="${D}" stroke-width="3" />
    <line x1="${N(e(r))}" y1="51" x2="${N(e(r))}" y2="65" stroke="${D}" stroke-width="2" />
    <line x1="${N(e(i))}" y1="51" x2="${N(e(i))}" y2="65" stroke="${D}" stroke-width="2" />
    <circle cx="${N(e(t))}" cy="58" r="4.5" fill="${D}" />
    <text x="${N(e(r)+3)}" y="79" font-size="12.4" fill="${D}">${P(r)}</text>
    <text x="${N(e(i)-3)}" y="79" text-anchor="end" font-size="12.4" fill="${D}">${P(i)}</text>
    <text x="${N(e(t))}" y="46" text-anchor="middle" font-size="12.4" font-weight="700" fill="${D}">観測した差 3.5</text>
    <text x="${350/2}" y="132" text-anchor="middle" font-size="12.4" fill="${j}">新薬とプラセボの差（mmHg）</text>
  </svg>`,`横線が差の95%信頼区間です。左の端 ${P(r)} が0より右にあるので、区間は0を含みません。`)}function Xn(){let e={x:14,y:30,w:322,h:140,xMin:-4,xMax:4,yMax:.42},t=Ft(9),n=2.262,r=2.64;return G(`${K(350,220,`自由度9の t 分布。両側5%の棄却域は ±2.262 より外側で、観測した t = 2.64 は棄却域に入る`)}
    ${W(e,t,-4,-n,A,.4)}${W(e,t,n,4,A,.4)}
    ${U(e,t,D)}
    ${H(e,[-4,-2,0,2,4])}
    ${[-n,n].map(t=>`<line x1="${N(B(e,t))}" y1="${e.y+60}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" stroke-dasharray="2 2" />`).join(``)}
    <text x="${N(B(e,-n)+4)}" y="${e.y+70}" font-size="12.4" fill="${j}">−2.262</text>
    <text x="${N(B(e,n)-4)}" y="${e.y+70}" text-anchor="end" font-size="12.4" fill="${j}">2.262</text>
    <line x1="${N(B(e,r))}" y1="${e.y+6}" x2="${N(B(e,r))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.6" />
    <text x="${N(B(e,r)+4)}" y="${e.y+16}" font-size="13.2" font-weight="700" fill="${A}">t = ${r}</text>
    <text x="${N(B(e,-3.2))}" y="${N(V(e,.05))}" text-anchor="middle" font-size="12.4" fill="${A}">2.5%</text>
    <text x="${N(B(e,3.2))}" y="${N(V(e,.05))}" text-anchor="middle" font-size="12.4" fill="${A}">2.5%</text>
    <text x="${e.x+e.w/2}" y="216" text-anchor="middle" font-size="12.4" fill="${j}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（下がった量の平均は0）のもとでの t の分布（自由度9）</text>
  </svg>`,`赤い部分が両側5%の棄却域で、±2.262 より外側です。観測した t = ${r} は右の棄却域に入ります。`)}function Zn(){let e=17.64,t=16.92,n=19.02,r={x:14,y:40,w:316,h:150,xMin:0,xMax:30,yMax:.115},i=Pt(9);return G(`${K(344,236,`自由度9のカイ二乗分布。片側5%の棄却域は16.92以上で、観測値17.64はその中に入る。両側検定の右の境目19.02には届かない`)}
    ${W(r,i,t,30,A,.4)}${U(r,i,D,.01,30,2.2)}
    <line x1="${N(B(r,t))}" y1="${r.y+32}" x2="${N(B(r,t))}" y2="${r.y+r.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="2 2" />
    <text x="${N(B(r,t)-4)}" y="${r.y+42}" text-anchor="end" font-size="12.4" fill="${A}">片側 16.92</text>
    <line x1="${N(B(r,n))}" y1="${r.y+30}" x2="${N(B(r,n))}" y2="${r.y+r.h}" stroke="${j}" stroke-width="1.2" stroke-dasharray="5 3" />
    <text x="${N(B(r,n)+4)}" y="${r.y+40}" font-size="12.4" fill="${j}">両側 19.02</text>
    <line x1="${N(B(r,e))}" y1="${r.y-14}" x2="${N(B(r,e))}" y2="${r.y+r.h}" stroke="${D}" stroke-width="1.6" />
    <text x="${N(B(r,e)+4)}" y="${r.y-4}" font-size="13.2" font-weight="700" fill="${D}">観測 17.64</text>
    <text x="${N(B(r,24))}" y="${N(V(r,.022))}" text-anchor="middle" font-size="12.4" fill="${A}">16.92より右が5%</text>
    <line x1="${N(B(r,20.6))}" y1="${N(V(r,.022)+4)}" x2="${N(B(r,17.5))}" y2="${N(V(r,.006))}" stroke="${A}" stroke-width="1.2" />
    ${H(r,[0,5,10,15,20,25,30])}
    <text x="${r.x+r.w/2}" y="232" text-anchor="middle" font-size="12.4" fill="${j}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（σ = 0.05）のもとでの (n−1)s²/σ<tspan baseline-shift="-2.5" font-size="11">0</tspan>² の分布（自由度9）</text>
  </svg>`,`赤い部分が片側5%の棄却域で、16.92 より右です。観測した 17.64 はこの中に入りますが、両側検定の境目 19.02 には届きません。`)}function Qn(){let e=.265,t=3.12,n={x:14,y:34,w:316,h:150,xMin:0,xMax:5,yMax:.86},r=It(9,15);return G(`${K(344,230,`F(9,15) 分布。両側5%の棄却域は0.265以下と3.12以上で、観測した比4.0は右の棄却域に入る`)}
    ${W(n,r,.001,e,A,.45)}${W(n,r,t,5,A,.8)}${U(n,r,D,.01,5,2.2)}
    <line x1="${N(B(n,t))}" y1="${n.y+70}" x2="${N(B(n,t))}" y2="${n.y+n.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="2 2" />
    
    <text x="${N(B(n,e)+2)}" y="${n.y+n.h-18}" font-size="12.4" fill="${A}">0.265</text>
    <line x1="${N(B(n,4))}" y1="${n.y+96}" x2="${N(B(n,4))}" y2="${n.y+n.h}" stroke="${D}" stroke-width="1.6" />
    <text x="${N(B(n,4)+4)}" y="${n.y+108}" font-size="13.2" font-weight="700" fill="${D}">F = 4.0</text>
    <text x="${N(B(n,t)+4)}" y="${n.y+80}" font-size="12.4" fill="${A}">3.12より右が2.5%</text>
    ${H(n,[0,1,2,3,4,5])}
    <text x="${n.x+n.w/2}" y="226" text-anchor="middle" font-size="12.4" fill="${j}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（2台の母分散は等しい）のもとでの分散の比の分布</text>
  </svg>`,`F(9, 15) の赤い部分が両側5%の棄却域で、0.265 より左と 3.12 より右に2.5%ずつあります。観測した比 4.0 は右の棄却域に入ります。`)}var $n=[[-2,2],[-2,2],[-2,2],[-1.95,1.72],[-1.95,1.72],[-1.75,1.49],[-1.85,1.18],[-1.85,1.18],[-1.85,1.18],[-1.85,1.18],[-1.85,1.18],[-1.95,.83],[-1.96,.43],[-2.15,-.12],[-2.15,-.12],[-1.72,-.55],[-1.46,-1.36],[-.91,-1.73],[-.91,-1.73],[-1.05,-1.74],[-1.06,-1.59],[-1.06,-1.59],[-1.27,-2.09],[-.78,-1.52],[-.78,-1.52],[-1.03,-1.65],[-.46,-1.9],[-.51,-1.19],[-.53,-.36],[-.74,-.29],[-.74,-.29],[-.74,-.29],[-.74,-.29],[-.74,-.29],[-.74,-.29],[-.17,-.32],[-.02,.03],[-.37,.19],[-.53,0],[-.53,0],[-.41,-.18],[.48,.72],[.13,1.02],[.13,1.02],[.13,1.02],[.29,1.31],[.45,.89],[1,.64],[.79,.97],[.79,.97],[.65,1.05],[1.04,.77],[1.17,.6],[1.29,1.02],[1.16,.03],[1.16,.03],[1.16,.03],[.84,.9],[.38,.63],[.38,.63],[.78,.29]],er=[[-2,2],[1.21,2],[1.21,.86],[1.69,.86],[1.69,1.75],[.42,1.75],[.42,.33],[-.11,.33],[-.11,0],[-.96,0],[-.96,-.62],[-.35,-.62],[-.35,.67],[.73,.67],[.73,.89],[-.18,.89],[-.18,1.21],[-.18,1.21],[-.18,.52],[.22,.52],[.22,-.35],[-.67,-.35],[-.67,-.94],[-.52,-.94],[-.52,-.48],[.51,-.48],[.51,-.69],[-.55,-.69],[-.55,-.98],[-.32,-.98],[-.32,-1.53]];function tr(e,t,n,r,i,a){let o={x0:52,y0:16,w:250,h:250,xMin:-3,xMax:3,yMin:-3,yMax:3},s=Ce(o),c=e=>{let t=[];for(let n=0;n<=72;n++){let r=2*Math.PI*n/72,i=Math.sqrt(e*1.8)*Math.cos(r),a=Math.sqrt(e*.2)*Math.sin(r);t.push(`${N(s.X((i+a)/Math.SQRT2))},${N(s.Y((i-a)/Math.SQRT2))}`)}return`<polygon points="${t.join(` `)}" fill="${j}" fill-opacity="0.08" stroke="${j}" stroke-width="1" />`},l=t.map(e=>`${N(s.X(e[0]))},${N(s.Y(e[1]))}`).join(` `),u=a?t.filter((e,t)=>t%2==0):t;return G(`${K(344,318,r)}
    ${s.yTicks([-2,0,2])}${c(5.991)}${c(1.386)}
    <polyline points="${l}" fill="none" stroke="${n}" stroke-width="1.4" stroke-opacity="0.85" />
    ${u.map(e=>`<circle cx="${N(s.X(e[0]))}" cy="${N(s.Y(e[1]))}" r="2.6" fill="${n}" />`).join(``)}
    <circle cx="${N(s.X(-2))}" cy="${N(s.Y(2))}" r="5" fill="none" stroke="${A}" stroke-width="2" />
    ${J(s.X(-2)+8,s.Y(2)-8,`出発点 (−2, 2)`,A,{bold:!0})}
    ${s.xAxis([-2,0,2])}
    <text x="${o.x0+o.w/2}" y="312" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>
    <text x="14" y="${o.y0+o.h/2}" text-anchor="middle" font-size="12.4" fill="${j}" transform="rotate(-90 14 ${o.y0+o.h/2})">θ₂</text>
  </svg>`,i)}function nr(){let e=0;for(let t=1;t<$n.length;t++)($n[t][0]!==$n[t-1][0]||$n[t][1]!==$n[t-1][1])&&e++;return tr(`横軸 θ₁：メトロポリス法の60歩`,$n,D,`相関0.8の2変量正規分布の等高線の上に、出発点(−2,2)からのメトロポリス法60歩の経路。左上から中心へ向かい、右下の方へ広がる`,`灰色の楕円は事後分布の内側50%と95%の範囲です。60歩のうち移ったのは${e}回で、残りは候補を断ってその場にとどまりました。初めの15歩ほどは、外れの出発点から95%の楕円に入るまでの道のりです。`,!1)}function rr(){return tr(`横軸 θ₁：ギブスサンプリングの15巡`,er,k,`相関0.8の2変量正規分布の等高線の上に、出発点(−2,2)からのギブスサンプリング15巡の経路。横と縦に交互に動く階段状の線`,`横に動くのが θ₁ を、縦に動くのが θ₂ を引き直した1回です。最初の横の1歩で、出発点から θ₁ = 1.21 へ一気に移っています。`,!0)}var ir=[3,5,-1,4,7,2,40,6];function ar(){let e=e=>e<=10?26+(e+4)/14*228:316,t=[...ir].sort((e,t)=>Math.abs(e)-Math.abs(t)),n=e=>t.indexOf(e)+1,r=ir.filter(e=>e<0).reduce((e,t)=>e+n(t),0);return G(`${K(344,172,`短くなった時間8人分を数直線に置いた図。マイナスは−1の1人だけで順位1。40分は右端に離れているが順位は8`)}
    <line x1="26" y1="92" x2="274" y2="92" stroke="${j}" />
    <line x1="286" y1="92" x2="330" y2="92" stroke="${j}" />
    <text x="280" y="97" text-anchor="middle" font-size="13.2" fill="${j}">≈</text>
    <line x1="${N(e(0))}" y1="52" x2="${N(e(0))}" y2="98" stroke="${j}" stroke-dasharray="3 2" />
    ${[-4,-2,0,2,4,6,8,10,40].map(t=>`<text x="${N(e(t))}" y="112" text-anchor="middle" font-size="12" fill="${j}">${t<0?`−`+-t:t}</text>`).join(``)}
    ${ir.map(t=>`<circle cx="${N(e(t))}" cy="84" r="5" fill="${t<0?A:D}" />
      <text x="${N(e(t))}" y="72" text-anchor="middle" font-size="12.4" font-weight="700" fill="${t<0?A:D}">${n(t)}</text>`).join(``)}
    <text x="${N(e(0)-4)}" y="46" text-anchor="end" font-size="12.4" fill="${A}">長くなった</text>
    <text x="${N(e(0)+4)}" y="46" font-size="12.4" fill="${D}">短くなった</text>
    ${we(344,172,[{s:`横軸＝短くなった時間 d（分）、点の上の数字＝|d| の順位`},{s:`赤の順位の和 T₋ = ${r}、青の順位の和 T₊ = ${36-r}`}])}
  </svg>`,`40分は数直線では遠く離れていますが、順位は8で、7分の人の次にすぎません。`)}function or(){let e=[{n:`A`,v:[12,14,15,17,20],c:D},{n:`B`,v:[16,19,21,23,24],c:O},{n:`C`,v:[22,25,26,28,40],c:A}],t=e.flatMap(e=>e.v).sort((e,t)=>e-t),n=e=>30+(e-10)/32*300,r=e.map((e,r)=>{let a=50+r*54,o=e.v.map(e=>t.indexOf(e)+1),s=o.reduce((e,t)=>e+t,0)/o.length;return`<line x1="30" y1="${a}" x2="330" y2="${a}" stroke="${j}" stroke-opacity="0.25" />
      <text x="20" y="${a+5}" text-anchor="end" font-size="13.2" font-weight="700" fill="${e.c}">${e.n}</text>
      ${e.v.map((t,r)=>`<circle cx="${N(n(t))}" cy="${a}" r="5" fill="${e.c}" />
        <text x="${N(n(t))}" y="${r%2==0?a-10:a+20}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${e.c}">${o[r]}</text>`).join(``)}
      ${J(n(r===2?34:i(e.v)),a+5,`順位の平均 ${I(s)}`,e.c,{anchor:r===2?`middle`:`start`})}`}).join(``);function i(e){return e[e.length-1]+2}return G(`${K(344,236,`3つの手順の作業時間を段に分けて数直線に置き、15人の中での順位を添えた図。A は1〜7位、B は4〜11位、C は9〜15位で、順位の平均は3.6、7.8、12.6`)}
    ${r}
    <line x1="30" y1="186" x2="330" y2="186" stroke="${j}" />
    ${[10,20,30,40].map(e=>`<text x="${N(n(e))}" y="202" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${we(344,236,[{s:`横軸＝作業時間（分）、点の上下の数字＝15人の中の順位`}])}
  </svg>`,`A は短い方に、C は長い方に固まっています。`)}function sr(){let e=[1,2,3,5,8,12],t=[30,24,25,20,19,18],n=Ce({x0:44,y0:24,w:284,h:170,xMin:0,xMax:13,yMin:15,yMax:32}),r=[...t].sort((e,t)=>e-t);return G(`${K(344,262,`経験年数と作業時間の散布図。経験が長いほど時間は短いが、減り方は初めに大きく後で小さい。2年と3年の2人だけは経験の長い方が時間も長い`)}
    ${n.yTicks([15,20,25,30])}
    <line x1="${N(n.X(2))}" y1="${N(n.Y(24))}" x2="${N(n.X(3))}" y2="${N(n.Y(25))}" stroke="${O}" stroke-width="3" />
    ${e.map((e,i)=>`<circle cx="${N(n.X(e))}" cy="${N(n.Y(t[i]))}" r="4.5" fill="${D}" />
      ${J(n.X(e)+7,n.Y(t[i])+(e===2?18:-7),`${r.indexOf(t[i])+1}位`,D)}`).join(``)}
    ${J(n.X(3.4),n.Y(27.6),`2年と3年は同じ向き`,`#b45309`)}
    ${n.xAxis([0,2,4,6,8,10,12])}
    ${we(344,262,[{s:`横軸＝経験年数、縦軸＝作業時間（分）`},{s:`点の横＝時間の順位（短い順）`}])}
  </svg>`,`線で結んだ2年と3年の2人だけは、経験の長い方が時間も長くなっています。`)}function cr(){let e=Ce({x0:40,y0:30,w:296,h:170,xMin:14,xMax:36,yMin:17,yMax:33}),t=e=>18.5+.3*e,n=2.056,r=e=>Math.sqrt(.48**2+(.064*(e-25))**2),i=e=>n*r(e),a=e=>n*Math.sqrt(1.69**2+r(e)**2),o=(n,r,i)=>{let a=[],o=[];for(let r=0;r<=60;r++){let i=15+20*r/60;a.push(`${N(e.X(i))},${N(e.Y(t(i)+n(i)))}`),o.unshift(`${N(e.X(i))},${N(e.Y(t(i)-n(i)))}`)}return`<polygon points="${[...a,...o].join(` `)}" fill="${r}" fill-opacity="${i}" />`},s=[17,19,20.5,22,23,24.5,26,27.5,29,31,33],c=[1.2,-1.9,.8,2.1,-.6,-1.4,1.6,-.3,-2.2,.9,1.1],l=t(25);return G(`${K(350,262,`週末でイベントの無い日の売上の式に、平均の売上の95%信頼区間（細い帯）と1日の売上の95%予測区間（広い帯）を重ねた図。25度では予測26万円、平均の区間25.0〜27.0、予測区間22.4〜29.6`)}
    ${e.yTicks([20,25,30])}
    ${o(a,O,.22)}${o(i,D,.35)}
    ${e.line(t,D,2,15,35)}
    ${s.map((n,r)=>`<circle cx="${N(e.X(n))}" cy="${N(e.Y(t(n)+c[r]))}" r="3" fill="${M}" />`).join(``)}
    <line x1="${N(e.X(25))}" y1="${N(e.Y(l+a(25)))}" x2="${N(e.X(25))}" y2="${N(e.Y(l-a(25)))}" stroke="${A}" stroke-width="1.4" stroke-dasharray="3 2" />
    <circle cx="${N(e.X(25))}" cy="${N(e.Y(l))}" r="4" fill="${A}" />
    ${J(e.X(25)+6,e.Y(l+a(25))-4,`25度：26万円`,A,{bold:!0})}
    ${J(e.X(15),e.Y(32.2),`広い帯＝1日の売上の予測区間`,`#b45309`)}
    ${J(e.X(35),e.Y(17.8),`細い帯＝平均の売上の信頼区間`,D,{anchor:`end`})}
    ${e.xAxis([15,20,25,30,35],25)}
    ${we(350,262,[{s:`横軸＝気温（度）、縦軸＝売上（万円）`},{s:`週末でイベントのない日（点はその日の売上）`}])}
  </svg>`,`細い帯は、その気温の日の平均の売上の95%信頼区間です。広い帯は、1日の売上の95%予測区間で、点のほとんどがこの中に入ります。`)}function lr(){let e=[.7,.3],t=[.08/.7,.4],n=[`晴れ`,`雨`],r=[D,A],i=20,a=e.map((e,a)=>{let o=300*e-3,s=160*t[a],c=`<rect x="${N(i)}" y="34" width="${N(o)}" height="${N(160-s)}" fill="${r[a]}" fill-opacity="0.18" stroke="${r[a]}" />
      <rect x="${N(i)}" y="${N(194-s)}" width="${N(o)}" height="${N(s)}" fill="${r[a]}" fill-opacity="0.6" stroke="${r[a]}" />
      <text x="${N(i+o/2)}" y="26" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">${n[a]}（${e}）</text>
      ${J(i+o/2,34+(160-s)/2+4,`遅れなし ${P(e*(1-t[a]))}`,M,{anchor:`middle`})}
      ${J(i+o/2,194-s/2+4,`遅れあり ${P(e*t[a])}`,M,{anchor:`middle`,bold:!0})}
      <text x="${N(i+o/2)}" y="212" text-anchor="middle" font-size="12.4" fill="${r[a]===A?A:D}">高さ ${t[a]<.2?`約0.11`:`0.4`}</text>`;return i+=o+3,c}).join(``);return G(`${K(340,220,`天気と遅れのモザイク図。横幅は晴れ0.7と雨0.3、各列の下の濃い部分は遅れの割合で、晴れは0.11、雨は0.4。面積が同時確率`)}
    ${a}
  </svg>`,`横幅が天気の周辺確率（晴れ0.7、雨0.3）、各列の濃い部分の高さが、その天気で遅れありになる条件付き確率です。四角の面積が同時確率になります。`)}function ur(){let e={x:14,y:30,w:322,h:140,xMin:-4,xMax:4,yMax:.44},t=2.19,n=1.96,r=2*(1-z(t));return G(`${K(350,220,`P値は帰無仮説のもとでの分布で、観測値より外側の面積。棄却域の境 ±1.96 より外にある`)}
    ${W(e,R,-4,-t,A,.45)}${W(e,R,t,4,A,.45)}
    ${U(e,R,D)}
    ${H(e,[-4,-3,-2,-1,0,1,2,3,4])}
    ${[-n,n].map(t=>`<line x1="${N(B(e,t))}" y1="${e.y+52}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${j}" stroke-width="1" stroke-dasharray="2 2" />`).join(``)}
    <text x="${N(B(e,n)-4)}" y="${e.y+62}" text-anchor="end" font-size="12.4" fill="${j}">1.96</text>
    <text x="${N(B(e,-n)+4)}" y="${e.y+62}" font-size="12.4" fill="${j}">−1.96</text>
    <line x1="${N(B(e,t))}" y1="${e.y+6}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.6" />
    <text x="${N(B(e,t)+4)}" y="${e.y+16}" font-size="13.2" font-weight="700" fill="${A}">観測値 ${t}</text>
    <line x1="${N(B(e,-t))}" y1="${e.y+40}" x2="${N(B(e,-t))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1" stroke-dasharray="3 2" />
    <text x="${N(B(e,-t)-4)}" y="${e.y+50}" text-anchor="end" font-size="12.4" fill="${A}">−${t}</text>
    <text x="${N(B(e,3.1))}" y="${N(V(e,.06))}" text-anchor="middle" font-size="12.4" fill="${A}">${(1-z(t)).toFixed(3)}</text>
    <text x="${N(B(e,-3.1))}" y="${N(V(e,.06))}" text-anchor="middle" font-size="12.4" fill="${A}">${(1-z(t)).toFixed(3)}</text>
    <text x="${350/2}" y="16" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">P値 ＝ 赤い面積の合計 ＝ ${r.toFixed(3)}</text>
    <text x="${e.x+e.w/2}" y="216" text-anchor="middle" font-size="12.4" fill="${j}">帰無仮説（差は0）のもとでの z の分布</text>
  </svg>`,`赤い面積は、観測値 ${t} より外側（左右とも）です。灰色の点線は棄却域の境 ±1.96 です。`)}function dr(){let e=Object.entries({煮玉子:[52,48,55,51,49],チャーシュー:[58,61,57,60,59],メンマ:[50,52,48,51,49]}).map(([e,t])=>{let n=t.reduce((e,t)=>e+t,0)/t.length;return[e,[...t,...t.map(e=>2*n-e)]]}),t=e.flatMap(([,e])=>e),n=t.reduce((e,t)=>e+t,0)/t.length,r=e.map(([,e])=>e.reduce((e,t)=>e+t,0)/e.length),i=e.reduce((e,[,t],i)=>e+t.length*(r[i]-n)**2,0),a=e.reduce((e,[,t],n)=>e+t.reduce((e,t)=>e+(t-r[n])**2,0),0),o=e.length,s=t.length;i/(o-1)/(a/(s-o));let c={x:40,y:24,w:296,h:170,xMin:0,xMax:3,yMax:1},l=e=>c.y+c.h-(e-44)/20*c.h,u=[O,A,k],d=e.map(([e,t],n)=>{let i=B(c,n+.5),a={};return`${t.map(e=>{let t=(a[e]=(a[e]||0)+1)-1;return`<circle cx="${N(i-12+t*7)}" cy="${N(l(e))}" r="3.2" fill="${u[n]}" fill-opacity="0.8" />`}).join(``)}
      <line x1="${N(i-34)}" y1="${N(l(r[n]))}" x2="${N(i+34)}" y2="${N(l(r[n]))}" stroke="${u[n]}" stroke-width="2.4" />
      <text x="${N(i)}" y="${c.y+c.h+16}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">${e}</text>
      <text x="${N(i+36)}" y="${N(l(r[n])+4)}" font-size="12.4" fill="${u[n]}">${r[n]}</text>`}).join(``);return G(`${K(350,250,`3つのトッピングの日ごとの売上：群の平均どうしの離れ方（群間）と、群の中の散らばり（群内）`)}
    ${[45,50,55,60].map(e=>`<text x="${c.x-6}" y="${N(l(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text><line x1="${c.x}" y1="${N(l(e))}" x2="${c.x+c.w}" y2="${N(l(e))}" stroke="#f1f5f9" />`).join(``)}
    <line x1="${c.x}" y1="${N(l(n))}" x2="${c.x+c.w}" y2="${N(l(n))}" stroke="${j}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${c.x+c.w-2}" y="${N(l(n)-5)}" text-anchor="end" font-size="12.4" fill="${j}">全体平均 ${N(n)}</text>
    ${d}
    <text x="${350/2}" y="244" text-anchor="middle" font-size="12.4" fill="${j}">点＝1日の売上（万円）・太線＝そのトッピングの平均</text>
  </svg>`,`<strong>群間変動</strong>は太線が全体平均（点線）からどれだけ離れているか、<strong>群内変動</strong>は同じ色の点が太線のまわりにどれだけ散らばっているかです。チャーシューの太線が群内の散らばりよりはるかに大きく離れているので、F が大きくなります。`)}var fr=[[`A`,1,1],[`B`,1.5,1.4],[`C`,1.2,2.2],[`D`,5,5],[`E`,5.6,4.6],[`F`,5.2,6.2]];function pr(){let e=fr,t=e.map((e,t)=>({ids:[t],h:0})),n=(t,n)=>Math.hypot(e[t][1]-e[n][1],e[t][2]-e[n][2]),r=(e,t)=>{let r=0;return e.ids.forEach(e=>t.ids.forEach(t=>r+=n(e,t))),r/(e.ids.length*t.ids.length)},i=[];for(;t.length>1;){let e=[0,1],n=1/0;for(let i=0;i<t.length;i++)for(let a=i+1;a<t.length;a++){let o=r(t[i],t[a]);o<n&&(n=o,e=[i,a])}let[a,o]=e,s={ids:[...t[a].ids,...t[o].ids],h:n,l:t[a],r:t[o]};i.push(n),t=t.filter((e,t)=>t!==a&&t!==o).concat(s)}let a=t[0],o=[],s=e=>{e.l?(s(e.l),s(e.r)):o.push(e.ids[0])};s(a);let c={x:16,y:34,w:130,h:130,xMin:0,xMax:7,yMax:7},l={x:176,y:34,w:160,h:150},u=a.h*1.1,d=e=>l.y+l.h-e/u*l.h,f=t=>l.x+10+o.indexOf(t)*(l.w-20)/(e.length-1),p=e=>{if(!e.l)return e.x=f(e.ids[0]),``;let t=p(e.l),n=p(e.r);return e.x=(e.l.x+e.r.x)/2,t+n+`<path d="M${N(e.l.x)},${N(d(e.l.h))} V${N(d(e.h))} H${N(e.r.x)} V${N(d(e.r.h))}" fill="none" stroke="${D}" stroke-width="1.6" />`},m=p(a),h=(a.h+a.l.h+0)/2>Math.max(a.l.h,a.r.h)?(a.h+Math.max(a.l.h,a.r.h))/2:a.h*.6,g=`${K(350,250,`6人の顧客の散布図と、近い順に併合していくデンドログラム`)}
    <text x="${c.x}" y="${c.y-12}" font-size="13.2" font-weight="700" fill="${M}">顧客の位置（2つの指標）</text>
    <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="none" stroke="#e2e8f0" />
    ${e.map(([e,t,n],r)=>`<circle cx="${N(B(c,t))}" cy="${N(c.y+c.h-n/7*c.h)}" r="4" fill="${r<3?O:k}" /><text x="${N(B(c,t)+(e===`A`||e===`D`?-7:7))}" y="${N(c.y+c.h-n/7*c.h+4)}"${e===`A`||e===`D`?` text-anchor="end"`:``} font-size="13.2" fill="${M}">${e}</text>`).join(``)}
    <text x="${l.x}" y="${l.y-12}" font-size="13.2" font-weight="700" fill="${M}">デンドログラム</text>
    ${m}
    <line x1="${l.x}" y1="${N(d(h))}" x2="${l.x+l.w}" y2="${N(d(h))}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${l.x+l.w}" y="${N(d(h)-4)}" text-anchor="end" font-size="12.4" fill="${A}">ここで切ると2群</text>
    ${e.map(([e],t)=>`<text x="${N(f(t))}" y="${l.y+l.h+14}" text-anchor="middle" font-size="13.2" fill="${M}">${e}</text>`).join(``)}
    <text x="${l.x-4}" y="${N(d(0)+4)}" text-anchor="end" font-size="12.4" fill="${j}">0</text>
    <text x="${l.x-4}" y="${N(d(a.h)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${N(a.h)}</text>
    <text x="${350/2}" y="244" text-anchor="middle" font-size="12.4" fill="${j}">縦軸＝群どうしの距離（測り方は下の群平均法）</text>
  </svg>`,_=[...i].sort((e,t)=>e-t),v=e=>e.l?e.h===_[0]?e:v(e.l)??v(e.r):void 0,y=(v(a)?.ids??[]).map(t=>e[t][0]).sort().join(` と `);return G(g,`左の6人を、距離の近い組から順に1つずつまとめていった過程が右の樹形図です。最初に結ばれるのは距離 ${P(_[0])} の ${y} で、低い位置の横線ほど似ている組です。A・B・C と D・E・F はそれぞれ距離 ${N(Math.max(a.l.h,a.r.h))} 以下でまとまりますが、2つの群どうしは距離 ${N(a.h)} になってようやく結ばれます。赤い点線の高さで切ると2つのクラスターに分かれます。切る高さを下げるほど、クラスターの数は増えます。`)}function mr(){let e=fr,t=[0,1,2],n=[3,4,5],r=(t,n)=>Math.hypot(e[t][1]-e[n][1],e[t][2]-e[n][2]),i=t.flatMap(e=>n.map(t=>({i:e,j:t,v:r(e,t)}))),a=i.reduce((e,t)=>t.v<e.v?t:e),o=i.reduce((e,t)=>t.v>e.v?t:e),s=i.reduce((e,t)=>e+t.v,0)/i.length,c=t=>[t.reduce((t,n)=>t+e[n][1],0)/t.length,t.reduce((t,n)=>t+e[n][2],0)/t.length],l=c(t),u=c(n),d=t.length*n.length/(t.length+n.length)*((l[0]-u[0])**2+(l[1]-u[1])**2),f={x:30,y:16,w:200,h:200,xMin:0,xMax:7,yMax:7},p=e=>B(f,e),m=e=>f.y+f.h-e/7*f.h,h=(t,n,r,i)=>`<line x1="${N(p(e[t][1]))}" y1="${N(m(e[t][2]))}" x2="${N(p(e[n][1]))}" y2="${N(m(e[n][2]))}" stroke="${r}" stroke-width="2"${i?` stroke-dasharray="${i}"`:``} />`;return G(`${K(350,250,`同じ2つの群でも、最も近い組で測るか、最も遠い組で測るかで、群どうしの距離が変わる`)}
    <rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="none" stroke="#e2e8f0" />
    ${h(a.i,a.j,A,``)}
    ${h(o.i,o.j,D,`6 4`)}
    ${e.map(([e,t,n],r)=>`<circle cx="${N(p(t))}" cy="${N(m(n))}" r="4.5" fill="${r<3?O:k}" /><text x="${N(p(t)+(e===`A`||e===`D`?-7:7))}" y="${N(m(n)+4)}"${e===`A`||e===`D`?` text-anchor="end"`:``} font-size="13" fill="${M}">${e}</text>`).join(``)}
    <text x="246" y="40" font-size="12.4" font-weight="700" fill="${A}">単リンク法</text>
    <text x="246" y="56" font-size="12.4" fill="${M}">最も近い組 ${e[a.i][0]}–${e[a.j][0]}</text>
    <text x="246" y="72" font-size="12.4" fill="${M}">距離 ${P(a.v)}</text>
    <text x="246" y="100" font-size="12.4" font-weight="700" fill="${D}">完全リンク法</text>
    <text x="246" y="116" font-size="12.4" fill="${M}">最も遠い組 ${e[o.i][0]}–${e[o.j][0]}</text>
    <text x="246" y="132" font-size="12.4" fill="${M}">距離 ${P(o.v)}</text>
    <text x="246" y="160" font-size="12.4" font-weight="700" fill="${M}">群平均法</text>
    <text x="246" y="176" font-size="12.4" fill="${M}">9組の平均 ${P(s)}</text>
    <text x="246" y="204" font-size="12.4" font-weight="700" fill="${M}">ウォード法</text>
    <text x="246" y="220" font-size="12.4" fill="${M}">平方和の増分 ${N(d)}</text>
  </svg>`,`デンドログラムと同じ6人で、A・B・C の群と D・E・F の群の距離を測ります。赤の実線は最も近い組、青の点線は最も遠い組です。どの組の距離を使うかで ${P(a.v)}〜${P(o.v)} と変わります。ウォード法だけは距離ではなく、まとめたときに群の中の平方和がどれだけ増えるか（距離の2乗の単位）で比べます。`)}var hr=[[1,1],[1.6,2.2],[2.2,1.2],[2.6,2.6],[5,4.2],[5.8,5],[6.4,4],[5.4,3.2]];function gr(){let e=hr,t=(e,t)=>(e[0]-t[0])**2+(e[1]-t[1])**2,n=[[...e[1]],[...e[3]]],r=[];for(let i=0;i<10;i++){let i=e.map(e=>t(e,n[0])<=t(e,n[1])?0:1);r.push({C:n.map(e=>[...e]),a:i,w:e.reduce((e,r,a)=>e+t(r,n[i[a]]),0)});let a=[0,1].map(t=>{let n=e.filter((e,n)=>i[n]===t);return[n.reduce((e,t)=>e+t[0],0)/n.length,n.reduce((e,t)=>e+t[1],0)/n.length]});if(a.every((e,r)=>t(e,n[r])<1e-12))break;n=a}let i=(t,n)=>{let i=r[t],a=t*117+2,o=e=>a+6+e/7*96,s=e=>136-e/6*96,c=e=>e===0?O:k;return`<text x="${a+108/2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">${n}</text>
      <rect x="${a}" y="34" width="108" height="108" fill="#fff" stroke="#e2e8f0" />
      ${e.map((e,t)=>`<line x1="${N(o(e[0]))}" y1="${N(s(e[1]))}" x2="${N(o(i.C[i.a[t]][0]))}" y2="${N(s(i.C[i.a[t]][1]))}" stroke="${c(i.a[t])}" stroke-opacity="0.45" />`).join(``)}
      ${e.map((e,t)=>`<circle cx="${N(o(e[0]))}" cy="${N(s(e[1]))}" r="4" fill="${c(i.a[t])}" />`).join(``)}
      ${t===1?e.map((e,t)=>r[0].a[t]===i.a[t]?``:`<circle cx="${N(o(e[0]))}" cy="${N(s(e[1]))}" r="8.5" fill="none" stroke="${A}" stroke-width="1.8" />`).join(``):``}
      ${i.C.map((e,t)=>`<path d="M${N(o(e[0])-6)},${N(s(e[1])-6)} L${N(o(e[0])+6)},${N(s(e[1])+6)} M${N(o(e[0])+6)},${N(s(e[1])-6)} L${N(o(e[0])-6)},${N(s(e[1])+6)}" stroke="${t===0?`#b45309`:k}" stroke-width="3" />`).join(``)}
      <text x="${a+108/2}" y="160" text-anchor="middle" font-size="12.4" fill="${M}">平方和 ${N(i.w)}</text>`},a=r.length-1,o=`${K(350,200,`k-means の手順：重心に近い方へ割り当て、群の平均へ重心を移すことをくり返すと、平方和が減って止まる`)}
    ${i(0,`① 初めの重心`)}
    ${i(1,`② 重心を移す`)}
    ${i(a,`③ ${a===2?`もう一度`:`止まる`}`)}
    <text x="${350/2}" y="192" text-anchor="middle" font-size="12.4" fill="${j}">× ＝重心・線＝割り当て先・平方和＝線の長さの2乗の合計</text>
  </svg>`,s=r[0].a.filter((e,t)=>e!==r[1].a[t]).length;return G(o,`8人を k＝2 で分けます。① 重心を左下の2人の位置に置くと、右の4人も近い方の重心に割り当てられ、平方和は ${N(r[0].w)} です。② 重心をそれぞれの群の平均へ移して割り当て直すと、${s}人（赤い丸）が群を移り、平方和は ${N(r[1].w)} に減ります。③ もう一度移しても割り当てが変わらないので止まり、平方和は ${N(r[a].w)} です。`)}var _r=[[1,1.2],[1.6,.8],[1.4,1.8],[2,1.4],[.8,1.6],[5,1.4],[5.6,.8],[6,1.6],[5.4,2],[4.8,.9],[3.2,4.6],[3.8,5.2],[3,5.4],[3.6,4.2],[4.2,4.8]];function vr(){let e=_r,t=e.length,n=(e,t)=>(e[0]-t[0])**2+(e[1]-t[1])**2,r=t=>{let r=t,i=[];for(let t=0;t<30;t++){i=e.map(e=>{let t=0;return r.forEach((i,a)=>{n(e,i)<n(e,r[t])&&(t=a)}),t});let t=r.map((t,n)=>{let r=e.filter((e,t)=>i[t]===n);return r.length?[r.reduce((e,t)=>e+t[0],0)/r.length,r.reduce((e,t)=>e+t[1],0)/r.length]:t});if(t.every((e,t)=>n(e,r[t])<1e-12))break;r=t}return{a:i,w:e.reduce((e,t,a)=>e+n(t,r[i[a]]),0)}},i=n=>{let i={a:[],w:1/0},a=(o,s)=>{if(s.length===n){let t=r(s.map(t=>[...e[t]]));t.w<i.w-1e-9&&(i=t);return}for(let e=o;e<t;e++)a(e+1,[...s,e])};return a(0,[]),i},a=(t,r)=>Math.sqrt(n(e[t],e[r])),o=(n,r)=>{let i=0;for(let o=0;o<t;o++){let t=e.map((e,t)=>t).filter(e=>e!==o&&n[e]===n[o]);if(!t.length)continue;let s=t.reduce((e,t)=>e+a(o,t),0)/t.length,c=1/0;for(let t=0;t<r;t++){if(t===n[o])continue;let r=e.map((e,t)=>t).filter(e=>n[e]===t);r.length&&(c=Math.min(c,r.reduce((e,t)=>e+a(o,t),0)/r.length))}i+=(c-s)/Math.max(s,c)}return i/t},s=[1,2,3,4,5],c=s.map(e=>{let t=i(e);return{k:e,w:t.w,s:e>1?o(t.a,e):NaN}}),l={x:36,y:34,w:124,h:140},u={x:206,y:34,w:118,h:140},d=Math.ceil(c[0].w/20)*20,f=(e,t)=>e.x+(t-1)/4*e.w,p=e=>l.y+l.h-e/d*l.h,m=e=>u.y+u.h-e/1*u.h,h=e=>s.map(t=>`<text x="${N(f(e,t))}" y="${e.y+e.h+15}" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>`).join(``),g=c.filter(e=>e.k>1),_=g.reduce((e,t)=>t.s>e.s?t:e);return G(`${K(350,230,`15人のデータで k を1から5まで変えたときの平方和とシルエット係数。平方和は k＝3 で急に減り方が緩くなり、シルエット係数は k＝3 で最大`)}
    <text x="${l.x-30}" y="${l.y-16}" font-size="12.4" font-weight="700" fill="${M}">エルボー法（平方和）</text>
    <text x="${u.x-26}" y="${u.y-16}" font-size="12.4" font-weight="700" fill="${M}">平均シルエット係数</text>
    <line x1="${l.x}" y1="${l.y+l.h}" x2="${l.x+l.w}" y2="${l.y+l.h}" stroke="${j}" /><line x1="${l.x}" y1="${l.y}" x2="${l.x}" y2="${l.y+l.h}" stroke="${j}" />
    <line x1="${u.x}" y1="${u.y+u.h}" x2="${u.x+u.w}" y2="${u.y+u.h}" stroke="${j}" /><line x1="${u.x}" y1="${u.y}" x2="${u.x}" y2="${u.y+u.h}" stroke="${j}" />
    ${[0,d/2,d].map(e=>`<text x="${l.x-5}" y="${N(p(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    ${[0,.5,1].map(e=>`<text x="${u.x-5}" y="${N(m(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    ${h(l)}${h(u)}
    <polyline points="${c.map(e=>`${N(f(l,e.k))},${N(p(e.w))}`).join(` `)}" fill="none" stroke="${D}" stroke-width="2" />
    ${c.map(e=>`<circle cx="${N(f(l,e.k))}" cy="${N(p(e.w))}" r="${e.k===3?5.5:3.5}" fill="${e.k===3?A:D}" />`).join(``)}
    <text x="${N(f(l,3)+4)}" y="${N(p(c[2].w)-10)}" font-size="12.4" fill="${A}">肘 k＝3</text>
    <polyline points="${g.map(e=>`${N(f(u,e.k))},${N(m(e.s))}`).join(` `)}" fill="none" stroke="${k}" stroke-width="2" />
    ${g.map(e=>`<circle cx="${N(f(u,e.k))}" cy="${N(m(e.s))}" r="${e.k===_.k?5.5:3.5}" fill="${e.k===_.k?A:k}" /><text x="${N(f(u,e.k))}" y="${N(m(e.s)+(e.k===_.k?-10:18))}" text-anchor="middle" font-size="12.4" fill="${e.k===_.k?A:M}">${P(e.s)}</text>`).join(``)}
    <text x="${350/2}" y="222" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝クラスターの数 k（15人・3つのまとまり）</text>
  </svg>`,`3つのまとまりがある15人のデータに、k＝1〜5 で k-means を当てはめました。平方和は k＝2 で ${N(c[1].w)}、k＝3 で ${N(c[2].w)} と大きく減り、その先は ${N(c[3].w)}・${N(c[4].w)} とほとんど減りません。この曲がり目（肘）が k＝3 です。平均シルエット係数も k＝3 の ${P(c[2].s)} が最も大きく、2つの方法の答えがそろいます。`)}function yr(){let e=331.25,t=1.25,n=n=>e+t*n-181.25*Math.cos(2*Math.PI*n/12),r={x:40,y:24,w:296,h:150,xMin:0,xMax:35,yMax:1},i=e=>r.y+r.h-(e-0)/600*r.h,a=Array.from({length:36},(e,t)=>`${N(B(r,t))},${N(i(n(t)))}`).join(` `);return G(`${K(350,230,`アイスクリームの月次売上：夏に高く冬に低い季節性と、少しずつ伸びるトレンド`)}
    ${[100,300,500].map(e=>`<text x="${r.x-6}" y="${N(i(e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text><line x1="${r.x}" y1="${N(i(e))}" x2="${r.x+r.w}" y2="${N(i(e))}" stroke="#f1f5f9" />`).join(``)}
    <polyline points="${a}" fill="none" stroke="${D}" stroke-width="2" />
    ${Array.from({length:36},(e,t)=>`<circle cx="${N(B(r,t))}" cy="${N(i(n(t)))}" r="2.2" fill="${D}" />`).join(``)}
    <line x1="${N(B(r,0))}" y1="${N(i(e))}" x2="${N(B(r,35))}" y2="${N(i(e+t*35))}" stroke="${O}" stroke-width="1.8" stroke-dasharray="5 3" />
    <text x="${N(B(r,35))}" y="${N(i(e+t*35)-6)}" text-anchor="end" font-size="12.4" fill="#b45309">トレンド</text>
    ${[0,12,24].map((e,t)=>`<text x="${N(B(r,e))}" y="${r.y+r.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${t+1}年目1月</text>`).join(``)}
    <text x="${N(B(r,6))}" y="${N(i(n(6))-8)}" text-anchor="middle" font-size="12.4" fill="${M}">7月 ${Math.round(n(6))}</text>
    <text x="${N(B(r,0)+4)}" y="${N(i(n(0))+16)}" font-size="12.4" fill="${M}">1月 ${Math.round(n(0))}</text>
    <text x="${r.x+r.w/2}" y="226" text-anchor="middle" font-size="12.4" fill="${j}">月次売上（万円）の3年分</text>
  </svg>`,`本文の数字（1月 ${Math.round(n(0))}万円・7月 ${Math.round(n(6))}万円・翌1月 ${Math.round(n(12))}万円）に合わせて3年分を描いたものです（不規則な揺れは省いています）。12か月ごとに山と谷をくり返す波が<strong>季節性</strong>、波の中心が少しずつ上がっていく橙の点線が<strong>トレンド</strong>です。`)}function br(){let e=[[2,!0],[3,!1],[5,!0],[6,!1],[8,!0],[8,!0],[10,!1],[10,!1],[10,!1],[10,!1]],t=1,n=e.length,r=[[0,1]],i=[],a=[...new Set(e.map(e=>e[0]))].sort((e,t)=>e-t);for(let o of a){let a=e.filter(e=>e[0]===o&&e[1]).length,s=e.filter(e=>e[0]===o&&!e[1]).length;a>0&&(t*=1-a/n,r.push([o,t])),s>0&&o<10&&i.push([o,t]),n-=a+s}let o={x:36,y:26,w:296,h:160,xMin:0,xMax:10.5,yMax:1.05},s=`M${N(B(o,0))},${N(V(o,1))}`;for(let e=1;e<r.length;e++)s+=` H${N(B(o,r[e][0]))} V${N(V(o,r[e][1]))}`;return s+=` H${N(B(o,10))}`,G(`${K(350,236,`カプラン・マイヤー曲線：死亡のたびに階段状に下がり、打ち切りは印だけで下がらない`)}
    ${H(o,[0,2,4,6,8,10])}
    ${[0,.5,1].map(e=>`<text x="${o.x-6}" y="${N(V(o,e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <path d="${s}" fill="none" stroke="${D}" stroke-width="2.2" />
    ${r.slice(1).map(([,e],t)=>`<text x="${N(B(o,(t+2<r.length?r[t+2][0]:10)-1))}" y="${N(V(o,e)+16)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${D}">${P(e)}</text>`).join(``)}
    ${i.map(([e,t])=>`<line x1="${N(B(o,e))}" y1="${N(V(o,t)-7)}" x2="${N(B(o,e))}" y2="${N(V(o,t)+7)}" stroke="${O}" stroke-width="2.4" />`).join(``)}
    <text x="${o.x+o.w}" y="${o.y-10}" text-anchor="end" font-size="12.4" fill="#b45309">｜＝打ち切り（下がらない）</text>
    <text x="${o.x+o.w/2}" y="232" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝追跡か月／縦軸＝推定した生存割合 Ŝ(t)</text>
  </svg>`,`上の表の10人を描いた曲線です。下がるのは死亡が起きた2・5・8か月だけで、橙の打ち切り（3・6か月）では下がらずに次の段の分母が1人減ります。10か月で調査が終わったとき、4人はまだ生存しています。`)}function xr(){let e=[{h:()=>.2,S:e=>Math.exp(-.2*e),c:D,name:`一定`,a:0},{h:e=>2*e/25,S:e=>Math.exp(-((e/5)**2)),c:A,name:`増える`,a:0},{h:e=>.5/Math.sqrt(5*e),S:e=>Math.exp(-Math.sqrt(e/5)),c:k,name:`減る`,a:.6}],t={x:34,y:34,w:130,h:140,xMin:0,xMax:5,yMax:.45},n={x:210,y:34,w:130,h:140,xMin:0,xMax:5,yMax:1.05},r=Math.exp(-1);return G(`${K(350,238,`ハザードが一定・増える・減るの3通りと、それぞれの生存関数。5年での生存割合はどれも0.37`)}
    <text x="${t.x}" y="16" font-size="12.4" font-weight="700" fill="${M}">ハザード h(t)</text>
    <text x="${n.x}" y="16" font-size="12.4" font-weight="700" fill="${M}">生存関数 S(t)</text>
    ${H(t,[0,1,2,3,4,5])}${H(n,[0,1,2,3,4,5])}
    ${[0,.2,.4].map(e=>`<text x="${t.x-5}" y="${N(V(t,e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${[0,.37,1].map(e=>`<text x="${n.x-5}" y="${N(V(n,e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <line x1="${n.x}" y1="${N(V(n,r))}" x2="${n.x+n.w}" y2="${N(V(n,r))}" stroke="${j}" stroke-dasharray="3 3" />
    ${e.map(e=>U(t,e.h,e.c,e.a||.001,5,2.2)).join(``)}
    ${e.map(e=>U(n,e.S,e.c,0,5,2.2)).join(``)}
    <circle cx="${N(B(n,5))}" cy="${N(V(n,r))}" r="3.5" fill="${M}" />
    ${e.map((e,t)=>`<line x1="${34+t*108}" y1="216" x2="${52+t*108}" y2="216" stroke="${e.c}" stroke-width="3" /><text x="${56+t*108}" y="220" font-size="12.4" fill="${e.c}" font-weight="700">${e.name}</text>`).join(``)}
    <text x="${t.x+t.w}" y="${t.y+t.h+30}" text-anchor="end" font-size="12" fill="${j}">（年）</text>
    <text x="${n.x+n.w}" y="${n.y+n.h+30}" text-anchor="end" font-size="12" fill="${j}">（年）</text>
  </svg>`,`3本とも5年までのハザードの面積（累積ハザード）が1なので、5年での生存割合は同じ e<sup>−1</sup> ≈ ${P(r)} です。ハザードが減る（初期の故障が多い）と最初に急に下がり、増える（摩耗・老化）と後で急に下がります。`)}function Sr(){let e=Math.exp(-.5),t=e=>Math.LN2*(e/5)**2,n=e=>2*Math.LN2*e/25,r=e=>Math.exp(-t(e)),i=n=>Math.exp(-e*t(n)),a={x:34,y:34,w:130,h:140,xMin:0,xMax:5,yMax:.3},o={x:206,y:34,w:104,h:140,xMin:0,xMax:5,yMax:1.05},s=t=>`<line x1="${N(B(a,t))}" y1="${N(V(a,n(t))+3)}" x2="${N(B(a,t))}" y2="${N(V(a,e*n(t))-4)}" stroke="${j}" stroke-width="1.2" marker-end="url(#arCox)" />`;return G(`${K(350,244,`Cox モデル：新薬群のハザードはどの時点でも従来薬群の0.61倍で、5年生存割合は0.50から0.66になる`)}
    <defs><marker id="arCox" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${j}" /></marker></defs>
    <text x="${a.x}" y="16" font-size="12.4" font-weight="700" fill="${M}">ハザード h(t)</text>
    <text x="${o.x}" y="16" font-size="12.4" font-weight="700" fill="${M}">生存関数 S(t)</text>
    ${H(a,[0,1,2,3,4,5])}${H(o,[0,1,2,3,4,5])}
    ${[0,.1,.2].map(e=>`<text x="${a.x-5}" y="${N(V(a,e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${[0,.5,1].map(e=>`<text x="${o.x-5}" y="${N(V(o,e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${U(a,n,O,0,5,2.2)}${U(a,t=>e*n(t),D,0,5,2.2)}
    ${s(2.5)}${s(4.5)}
    <text x="${N(B(a,2.5)+5)}" y="${N(V(a,.8*n(3.1))+5)}" font-size="12" fill="${j}">×${P(e)}</text>
    <text x="${N(B(a,4.5)-5)}" y="${N(V(a,.8*n(4.5))+5)}" text-anchor="end" font-size="12" fill="${j}">×${P(e)}</text>
    ${U(o,r,O,0,5,2.2)}${U(o,i,D,0,5,2.2)}
    <circle cx="${N(B(o,5))}" cy="${N(V(o,r(5)))}" r="3.5" fill="${O}" /><circle cx="${N(B(o,5))}" cy="${N(V(o,i(5)))}" r="3.5" fill="${D}" />
    <text x="${N(B(o,5)+6)}" y="${N(V(o,i(5))+4)}" font-size="12.4" font-weight="700" fill="${D}">${P(i(5))}</text>
    <text x="${N(B(o,5)+6)}" y="${N(V(o,r(5))+4)}" font-size="12.4" font-weight="700" fill="#b45309">${P(r(5))}</text>
    <line x1="40" y1="222" x2="58" y2="222" stroke="${O}" stroke-width="3" /><text x="62" y="226" font-size="12.4" fill="#b45309" font-weight="700">従来薬（x=0）</text>
    <line x1="190" y1="222" x2="208" y2="222" stroke="${D}" stroke-width="3" /><text x="212" y="226" font-size="12.4" fill="${D}" font-weight="700">新薬（x=1）</text>
    <text x="${a.x+a.w}" y="${a.y+a.h+30}" text-anchor="end" font-size="12" fill="${j}">（年）</text>
    <text x="${o.x+o.w}" y="${o.y+o.h+30}" text-anchor="end" font-size="12" fill="${j}">（年）</text>
  </svg>`,`左：新薬群のハザードは、どの時点でも従来薬群の ${P(e)} 倍（比が時間で変わらない＝比例ハザード）。右：同じ比でも生存割合は ${P(r(5))} → ${P(i(5))} で、6割にはなりません。`)}function Cr(){let e=nt(3606),t=Array.from({length:500},()=>[e(),e()]),n=t.filter(([e,t])=>e*e+t*t<=1).length,r=4*n/500,i=Array.from({length:61},(e,t)=>{let n=Math.PI/2*(t/60);return`${N(20+Math.cos(n)*190)},${N(210-Math.sin(n)*190)}`}).join(` `);return G(`${K(340,250,`正方形に500点を打ち、四分円の内側に入った割合から円周率を推定する`)}
    <rect x="20" y="20" width="190" height="190" fill="none" stroke="${j}" />
    <polyline points="${i}" fill="none" stroke="${M}" stroke-width="1.6" />
    ${t.map(([e,t])=>`<circle cx="${N(20+e*190)}" cy="${N(210-t*190)}" r="1.7" fill="${e*e+t*t<=1?D:O}" />`).join(``)}
    <text x="224" y="40" font-size="13.2" fill="${M}">点の数 500</text>
    <text x="224" y="60" font-size="13.2" fill="${D}">内側 ${n}</text>
    <text x="224" y="80" font-size="13.2" fill="#b45309">外側 ${500-n}</text>
    <text x="224" y="112" font-size="13.2" font-weight="700" fill="${M}">4 × ${n} ÷ 500</text>
    <text x="224" y="130" font-size="13.2" font-weight="700" fill="${M}">＝ ${r.toFixed(3)}</text>
    <text x="224" y="154" font-size="12.4" fill="${j}">（π ＝ 3.142）</text>
  </svg>`,`一辺1の正方形に 500 個の点を一様にばらまき、半径1の四分円の内側に落ちた点（青）を数えました。四分円の面積は π/4 なので、内側に落ちる割合の4倍が π の推定値です。`)}function wr(){let e={x:30,y:26,w:296,h:120,xMin:.5,xMax:6.5,yMax:.25},t=3.5,n=35/12;return G(`${K(340,200,`サイコロの目は1から6まで同じ確率1/6の離散一様分布`)}
    ${H(e,[1,2,3,4,5,6])}
    ${Se(e,[1,2,3,4,5,6],[,,,,,,].fill(1/6),D,.4)}
    <text x="${e.x-4}" y="${N(V(e,1/6)+4)}" text-anchor="end" font-size="12.4" fill="${j}">1/6</text>
    <line x1="${N(B(e,t))}" y1="${e.y}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${O}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${N(B(e,t))}" y="${e.y-8}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">期待値 3.5</text>
    <line x1="${N(B(e,t-Math.sqrt(n)))}" y1="${e.y+e.h+26}" x2="${N(B(e,t+Math.sqrt(n)))}" y2="${e.y+e.h+26}" stroke="${k}" stroke-width="2" />
    <text x="${N(B(e,t))}" y="${e.y+e.h+42}" text-anchor="middle" font-size="12.4" fill="${k}">期待値 ± 標準偏差 √(35/12) ≈ ${P(Math.sqrt(n))}</text>
  </svg>`,`サイコロの目の分布です。棒の高さはどれも 1/6 で、山も谷もない平らな形が<strong>一様</strong>という名前の意味です。緑の線は、期待値から標準偏差 ${P(Math.sqrt(n))} だけ左右に広げた範囲です。`)}function Tr(){let e={x:22,y:36,w:120,h:130,xMin:-.5,xMax:1.5,yMax:1},t={x:186,y:36,w:150,h:130,xMin:0,xMax:1,yMax:.3},n=.2;return G(`${K(350,220,`ベルヌーイ分布は0と1の2本の棒。分散 p(1−p) は p=0.5 で最大の0.25`)}
    <text x="${e.x}" y="16" font-size="13.2" font-weight="700" fill="${M}">p = ${n} のとき</text>
    ${H(e,[0,1])}
    ${Se(e,[0,1],[1-n,n],D,.45)}
    <text x="${N(B(e,0))}" y="${N(V(e,1-n)-6)}" text-anchor="middle" font-size="13.2" fill="${M}">${1-n}</text>
    <text x="${N(B(e,1))}" y="${N(V(e,n)-6)}" text-anchor="middle" font-size="13.2" fill="${M}">${n}</text>
    <text x="${N(B(e,0))}" y="${e.y+e.h+28}" text-anchor="middle" font-size="12.4" fill="${j}">良品</text>
    <text x="${N(B(e,1))}" y="${e.y+e.h+28}" text-anchor="middle" font-size="12.4" fill="${j}">不良</text>
    <text x="${t.x}" y="16" font-size="13.2" font-weight="700" fill="${M}">分散 p(1−p) と p の関係</text>
    ${H(t,[0,.5,1])}
    ${U(t,e=>e*(1-e),k)}
    <circle cx="${N(B(t,.5))}" cy="${N(V(t,.25))}" r="3.5" fill="${k}" />
    <text x="${N(B(t,.5))}" y="${N(V(t,.25)-8)}" text-anchor="middle" font-size="12.4" fill="${k}">p=0.5 で最大 0.25</text>
    <circle cx="${N(B(t,n))}" cy="${N(V(t,n*(1-n)))}" r="3.5" fill="${D}" />
    <text x="${N(B(t,n)-6)}" y="${N(V(t,n*(1-n))+16)}" text-anchor="end" font-size="12.4" fill="${D}">${P(n*(1-n))}</text>
    <text x="${t.x+t.w/2}" y="${t.y+t.h+28}" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 不良の確率 p</text>
  </svg>`,`左は p = ${n} のベルヌーイ分布で、1（不良）の棒が ${n}、0（良品）の棒が ${1-n} です。右は分散 p(1−p) を p の関数として描いたものです。分散は p = 0.5 のとき最大の 0.25 になります。不良か良品か、どちらが出るかいちばん予想しにくいからです。p が0や1に近いと結果がほぼ決まるので、分散は0に近づきます。`)}function Er(){let e=e=>me(10,e)*me(40,10-e)/me(50,10),t=e=>he(10,10/50,e),n=q(0,6),r={x:30,y:30,w:296,h:140,xMin:-.5,xMax:6.5,yMax:.46},i=(B(r,1)-B(r,0))*.34,a=(e,t,n,a)=>{let o=V(r,t);return`<rect x="${N(B(r,e)+n)}" y="${N(o)}" width="${N(i)}" height="${N(r.y+r.h-o)}" fill="${a}" fill-opacity="0.8" />`};return G(`${K(340,220,`不良品10個・良品40個の箱から10個取り出す超幾何分布と、大量生産から10個調べる二項分布 B(10, 0.2) の比較`)}
    ${H(r,n)}
    ${n.map(n=>a(n,e(n),-i,A)+a(n,t(n),0,D)).join(``)}
    <rect x="${r.x+104}" y="${r.y-2}" width="10" height="10" fill="${D}" /><text x="${r.x+118}" y="${r.y+7}" font-size="12.4" fill="${M}">大量生産から（二項 B(10, 0.2)）</text>
    <rect x="${r.x+104}" y="${r.y+14}" width="10" height="10" fill="${A}" /><text x="${r.x+118}" y="${r.y+23}" font-size="12.4" fill="${M}">50個の箱から（超幾何）</text>
    <text x="${r.x+r.w/2}" y="216" text-anchor="middle" font-size="12.4" fill="${j}">横軸 ＝ 10個のうちの不良品の数 k（7個以上はほぼ0）</text>
  </svg>`,`紫が大量に作られる部品から調べる場合（二項分布 B(10, 0.2)、第3節の図と同じ色）、赤が50個の箱から取り出す場合（超幾何分布）です。赤の方が真ん中の2個のあたりに集まり、0個や5個以上が出にくくなっています。`)}function Dr(){let e=e=>3*Math.cos(2*Math.PI*e/12)+1.5*Math.cos(2*Math.PI*e/6),t=t=>{let n=0,r=0;for(let i=1;i<=48;i++)n+=e(i)*Math.cos(2*Math.PI*t*i/48),r+=e(i)*Math.sin(2*Math.PI*t*i/48);return(n*n+r*r)/48},n={x:30,y:30,w:300,h:90,xMin:0,xMax:49,yMax:1},r=e=>n.y+n.h/2-e/5*(n.h/2),i=Array.from({length:48},(t,i)=>`${N(B(n,i+1))},${N(r(e(i+1)))}`).join(` `),a={x:30,y:180,w:300,h:100,xMin:0,xMax:25,yMax:120},o=(B(a,1)-B(a,0))*.6,s=Array.from({length:24},(e,n)=>{let r=n+1,i=V(a,t(r));return`<rect x="${N(B(a,r)-o/2)}" y="${N(i)}" width="${N(o)}" height="${N(Math.max(.8,a.y+a.h-i))}" fill="${r===4||r===8?D:j}" />`}).join(``);return G(`${K(350,330,`上は48か月の系列で、12か月と6か月の波を足したもの。下はそのペリオドグラムで、k=4（周期12か月）に高さ108、k=8（周期6か月）に高さ27の棒が立ち、ほかは0`)}
    <text x="${n.x}" y="${n.y-10}" font-size="12.4" fill="${M}">系列（48か月）</text>
    <line x1="${n.x}" y1="${N(r(0))}" x2="${n.x+n.w}" y2="${N(r(0))}" stroke="${j}" stroke-width="0.8" stroke-dasharray="3 3" />
    <polyline points="${i}" fill="none" stroke="${k}" stroke-width="1.8" />
    ${[12,24,36,48].map(e=>`<text x="${N(B(n,e))}" y="${n.y+n.h+14}" text-anchor="middle" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    <text x="${a.x}" y="${a.y-12}" font-size="12.4" fill="${M}">ペリオドグラム I(f) （k = 1, …, 24）</text>
    ${H(a,[1,4,8,12,16,20,24])}
    ${s}
    <text x="${N(B(a,4)+8)}" y="${N(V(a,108)+10)}" font-size="12.4" fill="${D}">k=4：周期12か月（108）</text>
    <text x="${N(B(a,8)+8)}" y="${N(V(a,27)-4)}" font-size="12.4" fill="${D}">k=8：周期6か月（27）</text>
    <text x="${350/2}" y="326" text-anchor="middle" font-size="12.4" fill="${j}">横軸 k ＝ 48か月に入る波の数（周期は 48/k か月）</text>
  </svg>`,`上の系列は、振幅3の12か月の波と、振幅1.5の6か月の波を足したもの（説明のための系列）。下のペリオドグラムは、その2つの周期だけに棒が立ちます。振幅が半分の6か月の波は、高さが4分の1です。`)}function Or(){let e=.7,t=Ce({x0:40,y0:22,w:296,h:150,xMin:.05,xMax:.95,yMin:-2.4,yMax:0}),n=t=>e*Math.log(t)+(1-e)*Math.log(1-t);return 1/(e*(1-e)),G(`${K(350,232,`コイン1回分の対数尤度。表のときの曲線は右上がり、裏のときは右下がりで、どちらも山になりません。7対3で平均すると 0.7 を頂上とする山になる`)}
    ${t.yTicks([0,-1,-2])}
    <line x1="${N(t.X(e))}" y1="${N(t.Y(n(e)))}" x2="${N(t.X(e))}" y2="${N(t.Y(-1.2))}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${t.line(Math.log,D,1.6)}
    ${t.line(e=>Math.log(1-e),k,1.6)}
    ${t.line(n,O,3)}
    ${J(t.X(.3),t.Y(-1.93),`表のとき log p`,D)}
    ${J(t.X(.85),t.Y(-2.27),`裏のとき log(1−p)`,k,{anchor:`end`})}
    ${J(t.X(.47),t.Y(-1.58),`0.7×表 ＋ 0.3×裏（太線）`,`#b45309`,{anchor:`middle`,bold:!0})}
    ${t.xAxis([.1,.3,.5,.7,.9],e)}
    ${we(350,232,[{s:`横軸＝p の候補、縦軸＝1回分の対数尤度`},{s:`仮に真の確率が 0.7 なら`,color:A}])}
  </svg>`,`真の確率が仮に ${e} なら、コインは表を7割、裏を3割出します。その割合で2本の曲線を平均した太線は ${e} を頂上とする山になり、頂上での曲がり具合が I(${e}) = ${P(4.761904761904762)} です。`)}function kr(){let e=.7,t=(t,n,r,i)=>{let a={x:14,y:n,w:322,h:84,xMin:.3,xMax:1.1,yMax:r},o=Math.sqrt(e*(1-e)/t),s=t=>R(t,e,o),c=Math.max(1.6,(B(a,1/t)-B(a,0))*.8),l=q(Math.ceil(.34*t),t).map(n=>{let r=V(a,he(t,e,n)*t);return`<rect x="${N(B(a,n/t)-c/2)}" y="${N(r)}" width="${N(c)}" height="${N(a.y+a.h-r)}" fill="${D}" fill-opacity="0.45" />`}).join(``);return`<text x="${a.x}" y="${n-8}" font-size="12.4" font-weight="700" fill="${M}">${i}</text>
      ${l}${W(a,s,1,1.1,A,.55)}${U(a,s,O,.3,1.1,2.2)}
      <line x1="${N(B(a,1))}" y1="${n}" x2="${N(B(a,1))}" y2="${n+a.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="${a.x+2}" y="${n+12}" font-size="12.4" fill="${j}">標準誤差 ${o.toFixed(3)}</text>
      ${H(a,[.4,.5,.6,.7,.8,.9,1])}`};return G(`${K(350,296,`真の確率0.7のコインで、推定値の出方を二項分布の棒と正規分布の曲線で比べる。10回では棒と曲線が合わず曲線が1の外へはみ出します。100回ではほぼ重なります`)}
    ${t(10,26,3.2,`10回：棒と曲線が合わず、1の外へはみ出す`)}
    ${t(100,156,10,`100回：棒と曲線がほぼ重なる`)}
    <text x="${350/2}" y="274" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝推定値（表の割合）</text>
    <text x="${350/2}" y="290" text-anchor="middle" font-size="12.4" fill="${j}"><tspan fill="${D}">棒</tspan>＝正確な分布、<tspan fill="#b45309">曲線</tspan>＝正規分布での近似</text>
  </svg>`,`真の確率が ${e} のコインで同じ実験をくり返したときの、推定値の出方です（コインは二項分布で正確に計算できます）。回数が増えると、散らばりは狭くなり、形は正規分布に近づきます。`)}function Ar(){let e=.21,t={x:12,y:46,w:152,h:112,xMin:-.45,xMax:.45,yMax:29},n={x:186,y:46,w:152,h:112,xMin:-1.6,xMax:1.6,yMax:1},r=t=>Math.sqrt(e/t);return G(`${K(350,206,`推定値と真の値の差の分布は、nが10、100、1000と増えると1点に潰れます。ルートn倍すると、nによらず同じ正規分布になる`)}
    <text x="${t.x+t.w/2}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">推定値 − 真の値</text>
    <text x="${t.x+t.w/2}" y="31" text-anchor="middle" font-size="12.4" fill="${j}">n が増えると潰れる</text>
    ${U(t,e=>R(e,0,r(10)),D,-.45,.45,2)}
    ${U(t,e=>R(e,0,r(100)),O,-.45,.45,2)}
    ${U(t,e=>R(e,0,r(1e3)),A,-.2,.2,2)}
    <text x="${N(B(t,.04))}" y="${t.y+12}" font-size="12.4" fill="${A}">n＝1000</text>
    <text x="${N(B(t,.08))}" y="${N(V(t,7.5))}" font-size="12.4" fill="#b45309">100</text>
    <text x="${N(B(t,.2))}" y="${N(V(t,3.2))}" font-size="12.4" fill="${D}">10</text>
    ${H(t,[-.4,0,.4])}
    <text x="${n.x+n.w/2}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">√n ×（推定値 − 真の値）</text>
    <text x="${n.x+n.w/2}" y="31" text-anchor="middle" font-size="12.4" fill="${j}">n が大きければ同じ形</text>
    ${W(n,t=>R(t,0,Math.sqrt(e)),-1.6,1.6,k,.15)}
    ${U(n,t=>R(t,0,Math.sqrt(e)),k,-1.6,1.6,2.4)}
    ${H(n,[-1,0,1])}
    <text x="${350/2}" y="200" text-anchor="middle" font-size="12.4" fill="${j}">コイン（p＝0.7）の例。右は N(0, ${e})、${e}＝1/I(0.7)</text>
  </svg>`,`左は n を増やすほど幅が 1/√n に縮みます。√n 倍に引き伸ばすと縮みが打ち消され、右のように n を含まない1つの分布で書けます。`)}function jr(){let e=e=>20+(e-.4)/.75*316,t=e=>Math.log(e/(1-e)),n=e=>1/(1+Math.exp(-e)),r=(e,t)=>{let n=Math.sqrt(t*(1-t)/e);return[t-1.96*n,t+1.96*n]},i=(e,r)=>{let i=1/Math.sqrt(e*r*(1-r));return[n(t(r)-1.96*i),n(t(r)+1.96*i)]},a=(t,n,[r,i],a,o)=>`
    <text x="20" y="${t}" font-size="12.4" fill="${o}">${n} ${P(r)}〜${P(i)}</text>
    <line x1="${N(e(r))}" y1="${t+10}" x2="${N(e(Math.min(i,1)))}" y2="${t+10}" stroke="${o}" stroke-width="6" />
    ${i>1?`<line x1="${N(e(1))}" y1="${t+10}" x2="${N(e(i))}" y2="${t+10}" stroke="${A}" stroke-width="6" />`:``}
    <circle cx="${N(e(a))}" cy="${t+10}" r="4.5" fill="#fff" stroke="${M}" stroke-width="1.6" />`;return G(`${K(350,196,`95%区間の比較。10回中9回では、そのまま作った区間は1を超えるが、対数オッズで作って確率に戻した区間は1より下に収まります。100回中70回では2つの区間はほぼ同じ`)}
    <line x1="${N(e(1))}" y1="6" x2="${N(e(1))}" y2="168" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="20" y="14" font-size="12.4" font-weight="700" fill="${M}">10回中9回</text>
    ${a(32,`そのまま`,r(10,.9),.9,D)}
    ${a(60,`対数オッズで作って戻す`,i(10,.9),.9,k)}
    <text x="20" y="98" font-size="12.4" font-weight="700" fill="${M}">100回中70回</text>
    ${a(116,`そのまま`,r(100,.7),.7,D)}
    ${a(144,`対数オッズで作って戻す`,i(100,.7),.7,k)}
    <line x1="20" y1="168" x2="336" y2="168" stroke="${j}" />
    ${[.4,.5,.6,.7,.8,.9,1].map(t=>`<text x="${N(e(t))}" y="183" text-anchor="middle" font-size="12" fill="${t===1?A:j}">${t}</text>`).join(``)}
  </svg>`,`白丸が推定値、帯が95%区間です。対数オッズで作って戻した区間は、推定値の左右で長さが違い、1に近い側が短くなります。100回中70回は回数が多く1からも遠いので、2つの区間はほぼ同じです。`)}function Mr(){let e=.03,t=.45,n=-.3,r=e=>52+(e-t)/(1-t)*284,i=e=>226-(e-n)/(3.6-n)*212,a=e=>Math.log(e/(1-e)),o=e=>1/(e*(1-e)),s=Array.from({length:101},(e,n)=>{let o=t+(.972-t)*n/100;return`${n?`L`:`M`}${N(r(o))},${N(i(a(o)))}`}).join(``),c=(t,n,s,c,l,u)=>{let d=o(t),f=d*e,p=.075;return`<rect x="${N(r(t-e))}" y="${N(i(a(t)))}" width="${N(r(t+e)-r(t-e))}" height="${N(226-i(a(t)))}" fill="${n}" fill-opacity="0.16" />
      <rect x="52" y="${N(i(a(t)+f))}" width="${N(r(t)-52)}" height="${N(i(a(t)-f)-i(a(t)+f))}" fill="${n}" fill-opacity="0.16" />
      <line x1="${N(r(t-p))}" y1="${N(i(a(t)-d*p))}" x2="${N(r(t+p))}" y2="${N(i(a(t)+d*p))}" stroke="${M}" stroke-width="1.2" stroke-dasharray="5 3" />
      <line x1="${N(r(t-e))}" y1="226" x2="${N(r(t+e))}" y2="226" stroke="${n}" stroke-width="6" />
      <line x1="52" y1="${N(i(a(t)-f))}" x2="52" y2="${N(i(a(t)+f))}" stroke="${n}" stroke-width="6" />
      <circle cx="${N(r(t))}" cy="${N(i(a(t)))}" r="3.6" fill="${s}" />
      <text x="60" y="${N(i(a(t))+4)}" font-size="12.4" font-weight="700" fill="${s}">縦の揺れ ±${P(f)}</text>
      <text x="${N(r(c))}" y="${N(i(l))}" text-anchor="${u}" font-size="12.4" font-weight="700" fill="${s}">傾き ${N(d)}</text>`};return G(`${K(350,282,`対数オッズの曲線と接線。横に同じ ±${e} 揺れても、傾き 4.8 の 0.7 では縦に ±0.14、傾き 11.1 の 0.9 では縦に ±0.33 揺れる`)}
    ${[0,1,2,3].map(e=>`<text x="44" y="${N(i(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${c(.7,D,D,.745,.5,`start`)}
    ${c(.9,O,`#b45309`,.885,2.78,`end`)}
    <path d="${s}" fill="none" stroke="${M}" stroke-width="2.2" />
    <line x1="52" y1="14" x2="52" y2="226" stroke="${j}" /><line x1="52" y1="226" x2="336" y2="226" stroke="${j}" />
    ${[.5,.6,.7,.8,.9,1].map(e=>`<text x="${N(r(e))}" y="242" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="60" y="26" font-size="12.4" fill="${j}">縦軸＝対数オッズ</text>
    <text x="194" y="260" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝推定値（表の割合）</text>
    <text x="194" y="276" text-anchor="middle" font-size="12.4" fill="${M}">横の揺れ（標準誤差）を仮に ±${e} とすると</text>
  </svg>`,`曲線を、その点での接線（点線）で置き換えて考えます。横の揺れが同じでも、接線の傾きが大きい所ほど縦の揺れは大きくなります。`)}function Nr(){let e={x:30,y:24,w:304,h:144,xMin:.4,xMax:.95,yMax:6},t=.7,n=e=>n=>{let r=6+e*(t*Math.log(n/t)+(1-t)*Math.log((1-n)/(1-t)));return r<0?NaN:r};return G(`${K(350,236,`対数尤度の曲がり具合：同じ 7 割でも、100回のデータの山は10回のデータの山より鋭く、曲率が10倍になる`)}
    ${H(e,[.4,.5,.6,.7,.8,.9])}
    ${U(e,n(10),D,.4,.95,2.4)}
    ${U(e,n(100),O,.4,.95,2.4)}
    <line x1="${N(B(e,t))}" y1="${e.y}" x2="${N(B(e,t))}" y2="${e.y+e.h}" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${N(B(e,t)+5)}" y="${N(V(e,.35))}" font-size="12.4" fill="${A}">頂上 ${t}</text>
    <text x="${N(B(e,.41))}" y="${e.y+3}" font-size="13.2" font-weight="700" fill="${D}">10回中7回</text>
    <text x="${N(B(e,.55))}" y="${N(V(e,2))}" text-anchor="end" font-size="13.2" font-weight="700" fill="#b45309">100回中70回</text>
    <text x="${e.x+e.w/2}" y="216" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝p の候補</text>
    <text x="${e.x+e.w/2}" y="231" text-anchor="middle" font-size="12.4" fill="${j}">縦軸＝対数尤度（頂上を 0 とし、下は −6 で打ち切り）</text>
  </svg>`,`同じ「表が7割」でも、回数で山の鋭さが変わります。山が鋭いほど、頂上から少しずれた候補はすぐに尤もらしくなくなり、p を狭く絞り込めます。鋭さ（曲がり具合）は回数に比例して10倍、山の幅は約1/3になります。`)}function Pr(){let e=rt(nt(7)),t=Array.from({length:30},()=>e()).sort((e,t)=>e-t),n=e=>(e+.5)/30,r=(e,t)=>{let n=-40,r=40;for(let i=0;i<80;i++){let i=(n+r)/2;e(i)<t?n=i:r=i}return(n+r)/2},i=Array.from({length:30},(e,t)=>-Math.log(1-n(t))),a=e=>.5+(e/(Math.sqrt(3)*(1+e*e/3))+Math.atan(e/Math.sqrt(3)))/Math.PI,o=Array.from({length:30},(e,t)=>r(a,n(t))),s=Array.from({length:30},(e,t)=>r(z,n(t))),c=e=>{let t=e.reduce((e,t)=>e+t,0)/e.length,n=Math.sqrt(e.reduce((e,n)=>e+(n-t)**2,0)/(e.length-1));return e.map(e=>(e-t)/n)},l=3.4,u=[18,132,246],d=[[c(t),D,`正規分布`,`直線上に並ぶ`,``],[c(i),`#b45309`,`右に裾が長い`,`左下は浮き、`,`右上は上へそる`],[c(o),k,`両裾が重い`,`左下は下、`,`右上は上へ離れる`]].map(([e,t,n,r,i],a)=>{let o=u[a],c=e=>o+(e+l)/(2*l)*96,d=e=>130-(e+l)/(2*l)*96,f=e.map((e,n)=>`<circle cx="${N(c(s[n]))}" cy="${N(d(Math.max(-l,Math.min(l,e))))}" r="2.6" fill="${t}" fill-opacity="0.85" />`).join(``),p=[-2,0,2].map(e=>`<text x="${N(c(e))}" y="144" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``);return`<rect x="${o}" y="34" width="96" height="96" fill="none" stroke="${j}" stroke-width="1" />
    <line x1="${N(c(-l))}" y1="${N(d(-l))}" x2="${N(c(l))}" y2="${N(d(l))}" stroke="${j}" stroke-width="1.1" stroke-dasharray="4 3" />
    ${f}${p}
    <text x="${o+96/2}" y="24" text-anchor="middle" font-size="12.8" font-weight="700" fill="${t}">${n}</text>
    <text x="${o+96/2}" y="162" text-anchor="middle" font-size="12" fill="${t}">${r}</text>
    <text x="${o+96/2}" y="177" text-anchor="middle" font-size="12" fill="${t}">${i}</text>`}).join(``);return G(`${K(350,236,`正規 Q-Q プロット3例：正規分布のデータは直線上、右に裾の長いデータは弓なりで右上が上へそり、両裾の重いデータは左下が下に右上が上に離れる`)}
    ${d}
    <text x="${350/2}" y="214" text-anchor="middle" font-size="12" fill="${j}">横軸＝正規分布なら来るはずの値</text>
    <text x="${350/2}" y="230" text-anchor="middle" font-size="12" fill="${j}">縦軸＝データを小さい順に並べて標準化した値</text>
  </svg>`,`どれも30個のデータです。左は正規乱数、中央は指数分布、右は自由度3の t 分布から作りました。正規分布でないデータは、どちらの端がどちら向きに直線から離れるかで見分けられます。`)}function Fr(e=!1){let t=e?300:150,n=[.8,.7,.6],r=[`人前で話せる`,`友人が多い`,`パーティー好き`],i=[50,90,130],a=(e,t,n,r,i)=>`<line x1="${N(e)}" y1="${N(t)}" x2="${N(n)}" y2="${N(r)}" stroke="${i}" stroke-width="1.8" marker-end="url(#pa-arrow)" />`,o=r.map((e,t)=>{let r=i[t],o={x:272/2,y:(90+r)/2},s=(90+(r-90)*.35+r)/2;return`
    <rect x="172" y="${r-28/2}" width="112" height="28" rx="3" fill="#ffffff" stroke="${D}" stroke-width="1.6" />
    <text x="228" y="${r+4.5}" text-anchor="middle" font-size="12.3" fill="${M}">${e}</text>
    ${a(100,90+(r-90)*.35,171,r,D)}
    <text x="${N(o.x-(t===2?10:0))}" y="${N(s+(t===2?16:-7))}" text-anchor="middle" font-size="12.3" font-weight="700" fill="${D}">${N(n[t])}</text>
    ${a(302,r,285,r,O)}
    <circle cx="322" cy="${r}" r="15" fill="#fff7ed" stroke="${O}" stroke-width="1.6" />
    <text x="322" y="${r+4.5}" text-anchor="middle" font-size="12.3" fill="#b45309">u${t+1}</text>`}).join(``),s=[206,246,286],c=r.map((e,t)=>`
    <rect x="20" y="${s[t]-28/2}" width="112" height="28" rx="3" fill="#ffffff" stroke="${j}" stroke-width="1.6" />
    <text x="76" y="${s[t]+4.5}" text-anchor="middle" font-size="12.3" fill="${M}">${e}</text>
    ${a(133,s[t],242,246+(s[t]-246)*.35,j)}`).join(``),l=`${K(350,t,e?`上は因子分析のパス図で、因子から各観測変数へ矢印が出て、各変数には独自因子が付く。下は主成分分析で、向きが逆で観測変数から主成分を作り、独自因子が無い`:`因子分析のパス図：潜在因子から各観測変数へ矢印が出て、各変数には独自因子が付く`)}
    <defs><marker id="pa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${j}" /></marker></defs>
    <text x="10" y="16" font-size="13" font-weight="700" fill="${M}">因子分析：因子が変数を生む</text>
    <ellipse cx="62" cy="90" rx="38" ry="26" fill="#eef2ff" stroke="${D}" stroke-width="1.8" />
    <text x="62" y="88" text-anchor="middle" font-size="12.3" font-weight="700" fill="${D}">外向性</text>
    <text x="62" y="102" text-anchor="middle" font-size="12.3" fill="${D}">（因子 F）</text>
    ${o}
    ${e?`<text x="10" y="176" font-size="13" font-weight="700" fill="${M}">主成分分析：変数から軸を作る</text>
    ${c}
    <ellipse cx="280" cy="246" rx="38" ry="26" fill="#f1f5f9" stroke="${j}" stroke-width="1.8" />
    <text x="280" y="250.5" text-anchor="middle" font-size="12.3" font-weight="700" fill="${M}">主成分 Z</text>`:``}
  </svg>`,u=n.map(e=>P(e*e)),d=n.map(e=>P(1-e*e));return G(l,e?`下の主成分分析は矢印が逆向きで、3つの質問を合成して主成分を作ります。上の因子分析にある独自因子 u の丸がありません。因子分析は「原因（因子）から結果（変数）」、主成分分析は「結果（変数）から要約（主成分）」の向きです。`:`矢印の上の数が因子負荷量 λ で、「外向性が高いほど、その行動をとりやすい」強さを表します。各変数を標準化すると、λ の2乗が因子で説明できる割合（共通性）で、${u.join(`・`)} になります。残りの ${d.join(`・`)} は、その変数だけに固有の独自因子 u の分です。`)}var Ir=[[`人前で話せる`,.8,.1],[`友人が多い`,.7,.2],[`パーティー好き`,.6,0],[`計画的`,.1,.7],[`約束を守る`,.2,.8],[`きれい好き`,0,.5]];function Lr(){let e=40*Math.PI/180,t=Math.cos(e),n=Math.sin(e),r=Ir.map(([,e,r])=>({u:e*t+r*n,v:-e*n+r*t,a:e,b:r})),i=e=>70+e*190,a=e=>175-e*190,o=[t,-n],s=[n,t],c=.95,l=r[0],u=l.a**2+l.b**2,d=r.map((e,t)=>{let n=t<3?D:O;return`<circle cx="${N(i(e.u))}" cy="${N(a(e.v))}" r="5" fill="${n}" />
    <text x="${N(i(e.u)+(t===2?-16:8))}" y="${N(a(e.v)+(t===2?16:4))}" font-size="12" font-weight="700" fill="${n}" stroke="#fff" stroke-width="3" paint-order="stroke">${t+1}</text>`}).join(``),f=[-.5,.5].map(e=>`<line x1="${i(-.04)}" y1="${N(a(e))}" x2="${i(.04)}" y2="${N(a(e))}" stroke="${j}" /><text x="${i(-.06)}" y="${N(a(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)+[.5,1].map(e=>`<line x1="${N(i(e))}" y1="${a(-.04)}" x2="${N(i(e))}" y2="${a(.04)}" stroke="${j}" /><text x="${N(i(e))}" y="164" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``);return G(`${K(340,340,`因子負荷量を点で描いた図。初期解の軸では6項目とも横軸に0.3から0.7で負荷し、縦軸の符号で2組に分かれる。軸を40度回すと、1から3は回転後の外向性の軸に、4から6は誠実性の軸に乗る。原点からの距離の2乗が共通性で、回転しても変わらない`)}
    <line x1="${i(-.25)}" y1="175" x2="${i(1.4)}" y2="175" stroke="${j}" stroke-width="1.4" />
    <line x1="70" y1="${a(-.72)}" x2="70" y2="${a(.82)}" stroke="${j}" stroke-width="1.4" />
    <text x="${i(1.4)}" y="191" text-anchor="end" font-size="12" fill="${j}">初期解 F1</text>
    <text x="64" y="${a(.82)+10}" text-anchor="end" font-size="12" fill="${j}">初期解 F2</text>
    ${f}
    <line x1="70" y1="175" x2="${N(i(o[0]*1))}" y2="${N(a(o[1]*1))}" stroke="${D}" stroke-width="1.8" stroke-dasharray="6 4" />
    <line x1="70" y1="175" x2="${N(i(s[0]*c))}" y2="${N(a(s[1]*c))}" stroke="${O}" stroke-width="1.8" stroke-dasharray="6 4" />
    <text x="${N(i(o[0]*1)+6)}" y="${N(a(o[1]*1)+4)}" font-size="12" font-weight="700" fill="${D}">回転後の軸：外向性</text>
    <text x="${N(i(s[0]*c)+6)}" y="${N(a(s[1]*c)+4)}" font-size="12" font-weight="700" fill="#b45309">回転後の軸：誠実性</text>
    <path d="M${N(i(.3))},175 A${.3*190},${.3*190} 0 0 1 ${N(i(.3*t))},${N(a(-.3*n))}" fill="none" stroke="${M}" stroke-width="1.2" />
    <text x="${N(i(.33))}" y="${N(a(-.12))}" font-size="12" fill="${M}">40°</text>
    <line x1="70" y1="175" x2="${N(i(l.u))}" y2="${N(a(l.v))}" stroke="${M}" stroke-width="1" stroke-dasharray="2 3" />
    ${d}
    <text x="${i(-.3)}" y="332" font-size="12" fill="${M}">1 の原点からの距離² ＝ ${P(u)}（共通性）</text>
  </svg>`,`点の番号は上の負荷量の表の行です。初期解では、6項目とも F1 に ${P(Math.min(...r.map(e=>e.u)))}〜${P(Math.max(...r.map(e=>e.u)))} で負荷し、F2 の符号で2組に分かれるだけで、F1 に名前が付けられません。軸を 40° 回すと、1〜3 は外向性の軸に、4〜6 は誠実性の軸に乗ります。`)}function Rr(){let e=[`#60a5fa`,`#a78bfa`,`#f472b6`],t=(t,n,r,i)=>r.map((r,a)=>{let o=t+12+a%4*17,s=n+16+Math.floor(a/4)*22;return i[a]?`<circle cx="${o}" cy="${s}" r="6" fill="${e[r]}" stroke="${M}" stroke-width="2.2" />`:`<circle cx="${o}" cy="${s}" r="6" fill="${e[r]}" fill-opacity="0.38" />`}).join(``),n=(e,n,r,i,a,o)=>`<rect x="${e}" y="${n}" width="78" height="58" rx="4" fill="${o?`#f8fafc`:`#ffffff`}" stroke="${o?M:j}" stroke-width="${o?2:1}" />
    ${t(e,n,i,a)}
    <text x="${e+39}" y="${n+74}" text-anchor="middle" font-size="12.3" fill="${j}">${r}</text>`,r=[0,1,1,2].map(e=>Array(8).fill(e)),i=e=>Array.from({length:8},(e,t)=>t===1||t===6),a=[0,1,2,1,0,2,1,1],o=[8,92,176,260];return G(`${K(350,286,`層化抽出と集落抽出：層化は似たものどうしの層から少しずつ、集落抽出は縮図になっている集落を丸ごと1つ選ぶ`)}
    <text x="8" y="16" font-size="13" font-weight="700" fill="${M}">層化抽出：各層から 2 個ずつ（計 8 個）</text>
    ${r.map((e,t)=>n(o[t],28,`層`+`ABCD`[t],e,i(t),!0)).join(``)}
    <text x="8" y="160" font-size="13" font-weight="700" fill="${M}">集落抽出：集落を丸ごと 1 つ選ぶ（計 8 個）</text>
    ${[0,1,2,3].map(e=>n(o[e],172,`集落`+(e+1),a,Array(8).fill(e===2),e===2)).join(``)}
    <text x="8" y="280" font-size="12.3" fill="${j}">色＝調べたい値（低・中・高）。濃い輪郭が選ばれた個体</text>
  </svg>`,`どちらも 32 個の母集団から 8 個を選んでいますが、選び方が違います。上の層化抽出は、層の中が似ている（同じ色）ように分け、各層から2個ずつ抜くので、低・中・高がもれなく入ります。下の集落抽出は、集落ごとに低・中・高が混ざっている（全体の縮図になっている）ことを前提に、1つの集落を丸ごと選びます。層化は<strong>層の中が似ているほど</strong>、集落抽出は<strong>集落の中が全体の縮図であるほど</strong>精度がよくなります。逆に集落の中が似た個体ばかりだと、1つ選んだだけでは偏ります。`)}function zr(){let e=6371,t=[{n:`東京`,lat:35.68,lon:139.69},{n:`名古屋`,lat:35.18,lon:136.91},{n:`大阪`,lat:34.69,lon:135.5},{n:`福岡`,lat:33.59,lon:130.4}],n=e=>e*Math.PI/180,r=(t,r)=>{let i=n(r.lat-t.lat),a=n(r.lon-t.lon),o=Math.sin(i/2)**2+Math.cos(n(t.lat))*Math.cos(n(r.lat))*Math.sin(a/2)**2;return 2*e*Math.asin(Math.sqrt(o))},i=t.length,a=t.map(e=>t.map(t=>r(e,t))).map(e=>e.map(e=>e*e)),o=a.map(e=>e.reduce((e,t)=>e+t,0)/i),s=o.reduce((e,t)=>e+t,0)/i,c=a.map((e,t)=>e.map((e,n)=>-.5*(e-o[t]-o[n]+s))),l=[],u=c.map(e=>e.slice());for(let e=0;e<2;e++){let t=Array.from({length:i},(t,n)=>1+.3*Math.sin(n*1.7+e)),n=0;for(let e=0;e<400;e++){let e=u.map(e=>e.reduce((e,n,r)=>e+n*t[r],0)),r=Math.sqrt(e.reduce((e,t)=>e+t*t,0))||1;t=e.map(e=>e/r),n=r}l.push({val:n,vec:t}),u=u.map((e,r)=>e.map((e,i)=>e-n*t[r]*t[i]))}let d=t.map((e,t)=>({x:l[0].vec[t]*Math.sqrt(l[0].val),y:l[1].vec[t]*Math.sqrt(l[1].val)})),f=n(35),p=t.map(t=>({x:e*Math.cos(f)*n(t.lon),y:e*n(t.lat)})),m=e=>({x:e.reduce((e,t)=>e+t.x,0)/i,y:e.reduce((e,t)=>e+t.y,0)/i}),h=m(p),g=m(d),_=p.map(e=>({x:e.x-h.x,y:e.y-h.y})),v=e=>{let t=d.map(t=>({x:t.x-g.x,y:e?-(t.y-g.y):t.y-g.y})),n=0,r=0;t.forEach((e,t)=>{n+=e.x*_[t].y-e.y*_[t].x,r+=e.x*_[t].x+e.y*_[t].y});let i=Math.atan2(n,r),a=t.map(e=>({x:e.x*Math.cos(i)-e.y*Math.sin(i),y:e.x*Math.sin(i)+e.y*Math.cos(i)}));return{Q:a,err:a.reduce((e,t,n)=>e+(t.x-_[n].x)**2+(t.y-_[n].y)**2,0)}},y=v(!1),b=v(!0),ee=y.err<=b.err?y:b,te=Math.max(...ee.Q.map((e,t)=>Math.hypot(e.x-_[t].x,e.y-_[t].y))),x=_.map(e=>e.x).concat(ee.Q.map(e=>e.x)),S=_.map(e=>e.y).concat(ee.Q.map(e=>e.y)),ne=Math.min(...x),re=Math.max(...x),C=Math.min(...S),w=Math.max(...S),ie=Math.min(256/(re-ne),152/(w-C)),ae=44+(256-(re-ne)*ie)/2,oe=34+(152-(w-C)*ie)/2,se=e=>ae+(e-ne)*ie,ce=e=>oe+(w-e)*ie,T=[6,8,-8,-4],le=[`start`,`start`,`end`,`start`],ue=ee.Q.map((e,n)=>`
    <circle cx="${N(se(_[n].x))}" cy="${N(ce(_[n].y))}" r="7" fill="none" stroke="${j}" stroke-width="1.6" />
    <circle cx="${N(se(e.x))}" cy="${N(ce(e.y))}" r="4" fill="${D}" />
    <text x="${N(se(_[n].x)+T[n]*(le[n]===`end`?1:1.4))}" y="${N(ce(_[n].y)-12)}" text-anchor="${le[n]}" font-size="12.4" font-weight="700" fill="${M}">${t[n].n}</text>`).join(``);return G(`${K(350,252,`多次元尺度法：都市間の距離だけから都市の位置を復元すると、実際の地図の位置にほぼ重なる`)}
    <text x="8" y="18" font-size="13" font-weight="700" fill="${M}">距離（km）だけから位置を復元</text>
    ${ue}
    <text x="8" y="214" font-size="12.4" fill="${j}">灰の輪＝実際の位置／青の点＝復元した位置</text>
    <text x="8" y="230" font-size="12.4" fill="${j}">入力は上の表の距離 6 個だけ</text>
    <text x="8" y="246" font-size="12.4" fill="${j}">北は上（向きは実際にそろえた）</text>
  </svg>`,`復元した位置（青）は、実際の位置（灰の輪）と最大 ${Math.round(te)} km のずれにおさまります。距離から座標を作ると、回転や反転の自由度が残ります（距離は回しても裏返しても変わらないため）。図では実際の向きにそろえて重ねました。表の距離は球面上の値なので平面の距離と少し食い違い、それが次の図の負の固有値に出ますが、食い違いは小さく済みます。`)}function Br(){let e=.8,t=[-1.2,.6],n=[1.2,-.6],r=e=>175+e*34,i=e=>124-e*34,a=1.8,o=a*Math.sqrt(1+e),s=a*Math.sqrt(1-e),c=(e,t)=>`<ellipse cx="${N(r(e[0]))}" cy="${N(i(e[1]))}" rx="${N(o*34)}" ry="${N(s*34)}" transform="rotate(-45 ${N(r(e[0]))} ${N(i(e[1]))})" fill="${t}" fill-opacity="0.12" stroke="${t}" stroke-width="1.6" />`,l=rt(nt(11)),u=(t,n)=>Array.from({length:n},()=>{let n=l(),r=l();return[t[0]+n,t[1]+e*n+Math.sqrt(1-e*e)*r]}),d=(e,t)=>e.map(e=>`<circle cx="${N(r(e[0]))}" cy="${N(i(e[1]))}" r="2.8" fill="${t}" fill-opacity="0.85" />`).join(``),f=1-e*e,p=[t[0]-n[0],t[1]-n[1]],m=[(p[0]-e*p[1])/f,(-e*p[0]+p[1])/f],h=[(t[0]+n[0])/2,(t[1]+n[1])/2],g=(e,t,n)=>{let a=[-e[1],e[0]],o=5/Math.hypot(a[0],a[1]),s=[h[0]-a[0]*o,h[1]-a[1]*o],c=[h[0]+a[0]*o,h[1]+a[1]*o];return`<line x1="${N(r(s[0]))}" y1="${N(i(s[1]))}" x2="${N(r(c[0]))}" y2="${N(i(c[1]))}" stroke="${t}" stroke-width="2.2" ${n?`stroke-dasharray="${n}"`:``} />`},_=e=>Math.round(Math.atan2(e[1],e[0])*180/Math.PI);return G(`${K(350,300,`線形判別分析の境界：2群が同じ向きの楕円状に広がるとき、LDA の境界は中点の垂直二等分線ではなく、楕円の形に合わせて傾く`)}
    <rect x="8" y="14" width="334" height="220" fill="none" stroke="${j}" stroke-width="1" />
    ${c(t,D)}${c(n,O)}
    ${d(u(t,16),D)}${d(u(n,16),O)}
    <clipPath id="lda-clip"><rect x="8" y="14" width="334" height="220" /></clipPath>
    <g clip-path="url(#lda-clip)">${g(p,j,`5 4`)}${g(m,A,``)}</g>
    <circle cx="${N(r(t[0]))}" cy="${N(i(t[1]))}" r="4.5" fill="#ffffff" stroke="${D}" stroke-width="2" />
    <circle cx="${N(r(n[0]))}" cy="${N(i(n[1]))}" r="4.5" fill="#ffffff" stroke="${O}" stroke-width="2" />
    <text x="14" y="30" font-size="13" font-weight="700" fill="${D}">グループ 1</text>
    <text x="336" y="226" text-anchor="end" font-size="13" font-weight="700" fill="#b45309">グループ 2</text>
    <line x1="14" y1="252" x2="40" y2="252" stroke="${A}" stroke-width="2.2" />
    <text x="46" y="256" font-size="12.4" fill="${M}">LDA の境界（楕円の形を考慮）</text>
    <line x1="14" y1="272" x2="40" y2="272" stroke="${j}" stroke-width="2.2" stroke-dasharray="5 4" />
    <text x="46" y="276" font-size="12.4" fill="${M}">2 つの平均の中点で垂直に切る境界</text>
    <text x="14" y="293" font-size="12.3" fill="${j}">輪＝各群の平均／楕円＝各群の点の大半が入る範囲</text>
  </svg>`,`2群は同じ向きの楕円に広がっています（相関 ${e}）。平均の中点で垂直に切る灰の破線では、楕円の長い向きに伸びた裾が相手側にはみ出します。LDA の境界（赤）は楕円の形に合わせて灰の破線から約 ${Math.abs(_(m)-_(p))} 度回り、裾を分けます。`)}function Vr(){let e=Array.from({length:5},(e,t)=>{let n=Array.from({length:5},(e,n)=>{let r=n===t,i=70+n*52,a=34+t*30,o=[0,1].map(e=>`<circle cx="${N(i+16+e*18)}" cy="${N(a+26/2)}" r="4" fill="${r?`#ffffff`:D}" />`).join(``);return`<rect x="${i+2}" y="${a}" width="48" height="26" rx="4" fill="${r?A:D}" fill-opacity="${r?.9:.16}" stroke="${r?A:D}" stroke-width="1" />${o}`}).join(``);return`<text x="62" y="${N(34+t*30+26/2+4)}" text-anchor="end" font-size="12.4" fill="${M}">${t+1}回目</text>${n}`}).join(``),t=Array.from({length:5},(e,t)=>`<text x="${70+t*52+52/2}" y="24" text-anchor="middle" font-size="12" fill="${j}">塊${t+1}</text>`).join(``);return G(`${K(340,232,`10点を5つの塊に分け、5回のそれぞれで1つの塊を検証に、残りを学習に使う。どの点もちょうど1回だけ検証に使われる`)}
    ${t}${e}
    <rect x="70" y="198" width="18" height="12" rx="3" fill="${A}" fill-opacity="0.9" /><text x="94" y="209" font-size="12.4" fill="${M}">検証に使う塊（2点）</text>
    <rect x="70" y="218" width="18" height="12" rx="3" fill="${D}" fill-opacity="0.16" stroke="${D}" /><text x="94" y="229" font-size="12.4" fill="${M}">学習に使う塊（残り8点）</text>
  </svg>`,`10点を5つの塊（2点ずつ）に分けた例です。赤い塊は対角線に並び、どの点もちょうど1回だけ検証に使われます。5回の検証誤差を平均したものが予測誤差の推定値です。塊を1点ずつにすると、列が 10 本になり LOOCV（学習 10 回）になります。`)}function Hr(){let e=1e3,t=rt(nt(1123)),n=Array.from({length:30},(e,t)=>-1+2*t/29),r=n.map(e=>1+e+1.5*e*e),i=(e,t)=>-15*Math.log(2*Math.PI)-e.reduce((e,n,r)=>e+(n-t[r])**2,0)/2,a=(e,t)=>{let r=Array.from({length:e},(t,r)=>Array.from({length:e},(e,t)=>n.reduce((e,n)=>e+n**(r+t),0))).map((e,r)=>[...e,n.reduce((e,n,i)=>e+t[i]*n**r,0)]);for(let t=0;t<e;t++){let n=t;for(let i=t+1;i<e;i++)Math.abs(r[i][t])>Math.abs(r[n][t])&&(n=i);[r[t],r[n]]=[r[n],r[t]];for(let n=t+1;n<e;n++){let i=r[n][t]/r[t][t];for(let a=t;a<=e;a++)r[n][a]-=i*r[t][a]}}let i=Array(e).fill(0);for(let t=e-1;t>=0;t--){let n=r[t][e];for(let a=t+1;a<e;a++)n-=r[t][a]*i[a];i[t]=n/r[t][t]}return n.map(e=>i.reduce((t,n,r)=>t+n*e**r,0))},o=Array(9).fill(0),s=Array(9).fill(0);for(let n=0;n<e;n++){let n=r.map(e=>e+t()),c=r.map(e=>e+t());for(let t=1;t<=8;t++){let r=a(t,n);o[t]+=i(n,r)/e,s[t]+=i(c,r)/e}}let c=q(1,8),l=Ce({x0:46,y0:22,w:276,h:170,xMin:.6,xMax:8.4,yMin:-54,yMax:-37}),u=(e,t,n,r=``)=>`<polyline points="${c.map(t=>`${N(l.X(t))},${N(l.Y(e[t]))}`).join(` `)}" fill="none" stroke="${t}" stroke-width="${n}"${r?` stroke-dasharray="${r}"`:``} />`,d=c.map(e=>o[e]-e),f=c.reduce((e,t)=>s[t]>s[e]?t:e);return G(`${K(340,316,`手元のデータの対数尤度は係数を増やすほど上がるが、新しいデータでの対数尤度は ${f} 個で最大。2本の差はほぼ k で、手元の値から k を引くと新しいデータでの値に重なる`)}
    ${l.yTicks([-50,-45,-40])}${l.xAxis(c,f)}<text x="8" y="14" font-size="12.4" fill="${j}">対数尤度</text>
    ${u(o,j,1.8,`5 4`)}${u(s,A,2.4)}
    ${c.map(e=>`<circle cx="${N(l.X(e))}" cy="${N(l.Y(s[e]))}" r="3" fill="${A}" />`).join(``)}
    ${c.map(e=>`<circle cx="${N(l.X(e))}" cy="${N(l.Y(d[e-1]))}" r="5.5" fill="none" stroke="${D}" stroke-width="1.8" />`).join(``)}
    <line x1="${N(l.X(6))}" y1="${N(l.Y(o[6]))}" x2="${N(l.X(6))}" y2="${N(l.Y(s[6]))}" stroke="${M}" stroke-width="1.4" />
    ${J(l.X(6)+6,(l.Y(o[6])+l.Y(s[6]))/2+4,`差 ${(o[6]-s[6]).toFixed(1)}（k＝6）`,M,{bold:!0})}
    ${J(l.X(f),l.Y(s[f])-12,`最大：k＝${f}`,A,{anchor:`middle`,bold:!0})}
    <line x1="14" y1="236" x2="40" y2="236" stroke="${j}" stroke-width="1.8" stroke-dasharray="5 4" /><text x="46" y="240" font-size="12.4" fill="${M}">手元のデータでの最大対数尤度</text>
    <line x1="14" y1="256" x2="40" y2="256" stroke="${A}" stroke-width="2.4" /><text x="46" y="260" font-size="12.4" fill="${M}">同じ推定値で新しいデータを測った値</text>
    <circle cx="27" cy="275" r="5.5" fill="none" stroke="${D}" stroke-width="1.8" /><text x="46" y="280" font-size="12.4" fill="${M}">手元の値 − k（AIC を −2 で割った値）</text>
    ${we(340,316,[{s:`横軸＝多項式の係数の数 k（次数＋1）`}])}
  </svg>`,`候補に真のモデルを含むよう、真の式 y＝1＋x＋1.5x²（係数3個）に誤差を足した 30 点を ${e} 回取り直し、係数 k 個の多項式を当てはめた平均です。手元のデータでの値（灰）は k とともに上がり続けますが、新しいデータでの値（赤）は k＝${f} で最大になります。2本の差はどの k でもほぼ k なので、k を引いた青い丸は赤に重なり、同じ k＝${f} を選びます。`)}function Ur(){let e=[[1,2.4],[2,3.1],[3,3.3],[4,4.1],[5,4.4],[6,5.2],[7,5.4],[8,6.1]],t=[14,4],n=[4.5,7.6],r=[...e,t,n],i=e=>{let t=e.length,n=e.reduce((e,t)=>e+t[0],0)/t,r=e.reduce((e,t)=>e+t[1],0)/t,i=e.reduce((e,t)=>e+(t[0]-n)**2,0),a=e.reduce((e,t)=>e+(t[0]-n)*(t[1]-r),0)/i;return{b0:r-a*n,b1:a,mx:n,sxx:i,n:t}},a=i(r),o=r.map(e=>e[1]-(a.b0+a.b1*e[0])),s=o.reduce((e,t)=>e+t*t,0)/(a.n-2),c=e=>1/a.n+(e-a.mx)**2/a.sxx,l=e=>{let t=c(r[e][0]);return o[e]**2/(2*s)*(t/(1-t)**2)},u=r.length-2,d=r.length-1,f=c(t[0]),p=c(n[0]),m=l(u),h=l(d),g=i(r.filter((e,t)=>t!==u)),_=i(r.filter((e,t)=>t!==d)),v=Ce({x0:36,y0:20,w:290,h:190,xMin:0,xMax:15,yMin:0,yMax:9}),y=(e,t,n=``,r=2.2)=>v.line(t=>e.b0+e.b1*t,t,r,0,15,n),b=(e,t,n=3.4)=>`<circle cx="${N(v.X(e[0]))}" cy="${N(v.Y(e[1]))}" r="${n}" fill="${t}" />`;return G(`${K(340,300,`右端の点Aはてこ比 ${P(f)} で直線を引っ張り、クックの距離は ${P(m)}。中央の点Bは残差が大きいがてこ比 ${P(p)} で、クックの距離は ${P(h)}`)}
    ${v.yTicks([0,3,6,9])}${v.xAxis([0,5,10,15])}
    ${v.line(e=>g.b0+g.b1*e,j,1.8,0,Math.min(15,(8.8-g.b0)/g.b1),`5 4`)}${y(a,A)}
    ${e.map(e=>b(e,D)).join(``)}
    ${b(t,O,5.5)}${b(n,k,5.5)}
    ${J(v.X(t[0])-4,v.Y(t[1])+22,`A：てこ比 ${P(f)}`,`#b45309`,{anchor:`end`,bold:!0})}
    ${J(v.X(t[0])-4,v.Y(t[1])+38,`クック ${P(m)}`,`#b45309`,{anchor:`end`})}
    ${J(v.X(n[0])+10,v.Y(n[1])-2,`B：てこ比 ${P(p)}`,k,{bold:!0})}
    ${J(v.X(n[0])+10,v.Y(n[1])+14,`クック ${P(h)}`,k)}
    <line x1="14" y1="252" x2="40" y2="252" stroke="${A}" stroke-width="2.2" /><text x="46" y="256" font-size="12.4" fill="${M}">全10点の回帰直線</text>
    <line x1="14" y1="272" x2="40" y2="272" stroke="${j}" stroke-width="1.8" stroke-dasharray="5 4" /><text x="46" y="276" font-size="12.4" fill="${M}">A を除いた回帰直線</text>
    <text x="14" y="294" font-size="12.3" fill="${j}">横軸＝説明変数 x、縦軸＝目的変数 y</text>
  </svg>`,`A は説明変数の端にあり（てこ比 ${P(f)}、平均 ${P(2/a.n)} の約${(f/(2/a.n)).toFixed(1)}倍）、A を除くと傾きが ${P(a.b1)} から ${P(g.b1)} に変わります。クックの距離 ${P(m)} は 1 を超えるので、まず入力の誤りを疑い、除く前と後の結果を並べて示します。B は残差が大きくても中央にあり（てこ比 ${P(p)}）、除いても傾きは ${P(_.b1)} とほぼ変わらず、クックの距離は ${P(h)} です。`)}function Wr(){let e=rt(nt(20261122)),t=Array.from({length:36},(e,t)=>1+9*t/35),n=[{t:`① 模様なし：前提どおり`,c:k,e:t=>1.1*e()+0*t},{t:`② 曲がる：式の形が合っていない`,c:O,e:t=>.27*(t-5.5)**2-1.8+.5*e()},{t:`③ 右へ広がる：分散がそろっていない`,c:A,e:t=>.24*t*e()}];return G(`${K(340,330,`残差プロットの3つの形。1つ目は0の上下に模様なく散らばる。2つ目は両端で上、中央で下に曲がって並ぶ。3つ目は右へ行くほど上下に広がる`)}
    ${n.map((e,n)=>{let r={x0:36,y0:30+n*96,w:290,h:62},i={...r,...Ce({...r,xMin:0,xMax:10.5,yMin:-5,yMax:5})};return`<text x="14" y="${22+n*96}" font-size="12.6" font-weight="700" fill="${e.c===O?`#b45309`:e.c}">${e.t}</text>
      <rect x="${i.x0}" y="${i.y0}" width="${i.w}" height="${i.h}" fill="none" stroke="#e2e8f0" />
      <line x1="${i.x0}" y1="${N(i.Y(0))}" x2="${i.x0+i.w}" y2="${N(i.Y(0))}" stroke="${j}" stroke-dasharray="4 3" />
      <text x="${i.x0-6}" y="${N(i.Y(0)+4)}" text-anchor="end" font-size="12" fill="${j}">0</text>
      ${t.map(t=>{let n=e.e(t);if(n<-5||n>5)throw Error(`f-resid：点が枠の外（${n}）＝種か係数を変える`);return`<circle cx="${N(i.X(t))}" cy="${N(i.Y(n))}" r="3" fill="${e.c}" fill-opacity="0.8" />`}).join(``)}`}).join(``)}
    ${we(340,330,[{s:`横軸＝予測値（右ほど大きい）、縦軸＝残差`}])}
  </svg>`,`②は直線では表せない曲がりが残差に残った形で、2乗の項を足すなど式の形を見直します。③は予測値が大きいほどズレも大きい形で、y の尺度を変える Box-Cox 変換か、y はそのままで点に重みを付ける重み付き最小二乗法（第3節）で扱います。`)}function Gr(){let e=.7,t=.6,n=1+e,r=1+t,i=2*.3,a=(n+r)/2,o=Math.sqrt(((n-r)/2)**2+i*i),s=a+o,c=a-o,l=e=>{let t=i,r=e-n,a=Math.hypot(t,r);return[t/a,r/a]},[u,d]=l(s),[f,p]=l(c),m=f>0?-1:1;return{lam:[s,c,1-t,1-e].sort((e,t)=>t-e),load:{mr:[Math.sqrt(s)*u/Math.SQRT2,m*Math.sqrt(c)*f/Math.SQRT2],ke:[Math.sqrt(s)*d/Math.SQRT2,m*Math.sqrt(c)*p/Math.SQRT2]}}}function Kr(){let{lam:e}=Gr(),t=e.reduce((e,t)=>e+t,0),n={x0:40,y0:44,w:286,h:150,xMin:.5,xMax:4.5,yMin:0,yMax:2.5},r={...n,...Ce(n)},i=0,a=e.map((e,n)=>{i+=e/t;let a=r.X(n+1),o=e>=1,s=o?D:`#94a3b8`;return`<rect x="${N(a-40/2)}" y="${N(r.Y(e))}" width="40" height="${N(r.Y(0)-r.Y(e))}" fill="${s}" fill-opacity="0.8" />
      <text x="${N(a)}" y="${N(r.Y(e)-6)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${o?D:j}">${P(e)}</text>
      <text x="${N(a)}" y="${r.y0+r.h+16}" text-anchor="middle" font-size="12.4" fill="${M}">第${n+1}</text>
      <text x="${N(a)}" y="${r.y0+r.h+33}" text-anchor="middle" font-size="12" fill="${j}">${F(e/t,1)}</text>
      <text x="${N(a)}" y="${r.y0+r.h+49}" text-anchor="middle" font-size="12" fill="${o?k:j}"${o?` font-weight="700"`:``}>${F(i,1)}</text>`}).join(``);return G(`${K(340,268,`4科目の主成分の固有値は大きい順に ${e.map(P).join(`、`)}。固有値1の線を超えるのは第1と第2で、そこまでの累積寄与率は ${F((e[0]+e[1])/t,0)}`)}
    <text x="14" y="18" font-size="12.4" fill="${j}">固有値</text>
    ${r.yTicks([0,1,2],!1)}
    <line x1="${r.x0}" y1="${r.y0+r.h}" x2="${r.x0+r.w}" y2="${r.y0+r.h}" stroke="${j}" />
    ${a}
    <line x1="${r.x0}" y1="${N(r.Y(1))}" x2="${r.x0+r.w}" y2="${N(r.Y(1))}" stroke="${A}" stroke-width="1.6" stroke-dasharray="5 4" />
    ${J(r.x0+r.w,r.Y(1)-6,`カイザー基準（固有値 1）`,A,{anchor:`end`})}
    <text x="8" y="${r.y0+r.h+33}" font-size="12" fill="${j}">寄与</text>
    <text x="8" y="${r.y0+r.h+49}" font-size="12" fill="${j}">累積</text>
  </svg>`,`固有値の和は ${I(t)} です。固有値が1を超える第1と第2（濃い棒）を残し、灰色の棒は捨てます。2つの累積寄与率は ${F((e[0]+e[1])/t,1)} です。`)}function qr(){let{load:e}=Gr(),t={x0:44,y0:24,w:270,h:220,xMin:-.2,xMax:1,yMin:-.8,yMax:.8},n={...t,...Ce(t)},r=(e,t)=>`<line x1="${N(n.X(0))}" y1="${N(n.Y(0))}" x2="${N(n.X(e[0]))}" y2="${N(n.Y(e[1]))}" stroke="${t}" stroke-width="2.4" />
    <circle cx="${N(n.X(e[0]))}" cy="${N(n.Y(e[1]))}" r="5" fill="${t}" />`,{mr:i,ke:a}=e,o=e=>e<0?`−`+P(-e):P(e);return G(`${K(340,300,`主成分負荷量。数学と理科は第1主成分 ${P(i[0])}・第2主成分 ${P(i[1])}、国語と英語は第1主成分 ${P(a[0])}・第2主成分 ${P(a[1])}`)}
    ${n.yTicks([-.8,-.4,0,.4,.8])}
    ${n.xAxis([0,.5,1])}
    <line x1="${N(n.X(0))}" y1="${n.y0}" x2="${N(n.X(0))}" y2="${n.y0+n.h}" stroke="${j}" stroke-opacity="0.5" />
    ${r(i,D)}${r(a,O)}
    ${J(Math.min(336,n.X(i[0])+34),n.Y(i[1])+24,`数学・理科（${P(i[0])}, ${o(i[1])}）`,D,{anchor:`end`,bold:!0})}
    ${J(Math.min(336,n.X(a[0])+34),n.Y(a[1])-14,`国語・英語（${P(a[0])}, ${o(a[1])}）`,`#b45309`,{anchor:`end`,bold:!0})}
    ${we(340,300,[{s:`横軸＝第1主成分との相関、縦軸＝第2主成分との相関`}])}
  </svg>`,`例の相関が対称なので、2科目ずつ同じ点に重なります。横軸がすべて正なので、第1主成分は「総合的な学力」です。縦軸は理系2科目が負、文系2科目が正なので、第2主成分は「文系寄りか理系寄りか」を表します。`)}function Jr(){let e=[-1.1,.6],t=[1.2,-.5],n=[[.5,.4],[.4,.5]],r=[[2.5,-.75],[-.75,2.5]],i=e=>{let t=e[0][0]*e[1][1]-e[0][1]*e[1][0];return{I:[[e[1][1]/t,-e[0][1]/t],[-e[1][0]/t,e[0][0]/t]],d:t}},a=(e,t,n,r)=>{let{I:a}=i(e),o=n-t[0],s=r-t[1];return a[0][0]*o*o+2*a[0][1]*o*s+a[1][1]*s*s},o=(o,s)=>a(n,e,o,s)+Math.log(i(n).d)-a(r,t,o,s)-Math.log(i(r).d),s=[[(n[0][0]+r[0][0])/2,(n[0][1]+r[0][1])/2],[(n[1][0]+r[1][0])/2,(n[1][1]+r[1][1])/2]],c=(n,r)=>a(s,e,n,r)-a(s,t,n,r),l=[-4.9,4.9],u=[-3.2,3.2],d=e=>175+e*34,f=e=>124-e*34,p=(e,t,n)=>{let r=[],i=(l[1]-l[0])/90,a=(u[1]-u[0])/90;for(let t=0;t<90;t++)for(let n=0;n<90;n++){let o=l[0]+t*i,s=u[0]+n*a,c=[[o,s],[o+i,s],[o+i,s+a],[o,s+a]],p=c.map(t=>e(t[0],t[1])),m=[];for(let e=0;e<4;e++){let t=e,n=(e+1)%4;if(p[t]>0!=p[n]>0){let e=p[t]/(p[t]-p[n]);m.push([c[t][0]+e*(c[n][0]-c[t][0]),c[t][1]+e*(c[n][1]-c[t][1])])}}m.length===2&&r.push(`M${N(d(m[0][0]))},${N(f(m[0][1]))}L${N(d(m[1][0]))},${N(f(m[1][1]))}`)}return`<path d="${r.join(``)}" fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round"${n?` stroke-dasharray="${n}"`:``} />`},m=(e,t,n)=>{let r=e[0][0]+e[1][1],i=e[0][0]*e[1][1]-e[0][1]**2,a=r/2+Math.sqrt(r*r/4-i),o=r/2-Math.sqrt(r*r/4-i),s=Math.abs(e[0][1])<1e-9?0:Math.atan2(a-e[0][0],e[0][1])*180/Math.PI,c=1.8;return`<ellipse cx="${N(d(t[0]))}" cy="${N(f(t[1]))}" rx="${N(c*Math.sqrt(a)*34)}" ry="${N(c*Math.sqrt(o)*34)}" transform="rotate(${N(-s)} ${N(d(t[0]))} ${N(f(t[1]))})" fill="${n}" fill-opacity="0.12" stroke="${n}" stroke-width="1.6" />`};return G(`${K(350,300,`2次判別分析の境界：群1は右上がりの細い楕円、群2は大きく丸い楕円。群ごとの分散共分散行列で距離を測ると、境界は群1の楕円を包むように曲がる。共通の行列を使う LDA の境界は直線`)}
    <rect x="8" y="14" width="334" height="220" fill="none" stroke="${j}" stroke-width="1" />
    <clipPath id="qda-clip"><rect x="8" y="14" width="334" height="220" /></clipPath>
    <g clip-path="url(#qda-clip)">${m(n,e,D)}${m(r,t,O)}${(()=>{let e=c(0,0),t=c(1,0)-e,n=c(0,1)-e,r=r=>-(e+t*r)/n;return`<line x1="${N(d(-5))}" y1="${N(f(r(-5)))}" x2="${N(d(5))}" y2="${N(f(r(5)))}" stroke="${j}" stroke-width="2.2" stroke-dasharray="5 4" />`})()}${p(o,A,``)}</g>
    <circle cx="${N(d(e[0]))}" cy="${N(f(e[1]))}" r="4.5" fill="#ffffff" stroke="${D}" stroke-width="2" />
    <circle cx="${N(d(t[0]))}" cy="${N(f(t[1]))}" r="4.5" fill="#ffffff" stroke="${O}" stroke-width="2" />
    <text x="14" y="30" font-size="13" font-weight="700" fill="${D}">群 1（相関 0.8・分散 0.5）</text>
    <text x="336" y="226" text-anchor="end" font-size="13" font-weight="700" fill="#b45309" stroke="#fff" stroke-width="3" paint-order="stroke">群 2（相関 −0.3・分散 2.5）</text>
    <line x1="14" y1="252" x2="40" y2="252" stroke="${A}" stroke-width="2.2" /><text x="46" y="256" font-size="12.4" fill="${M}">QDA の境界（群ごとの Σ で距離を測る）</text>
    <line x1="14" y1="272" x2="40" y2="272" stroke="${j}" stroke-width="2.2" stroke-dasharray="5 4" /><text x="46" y="276" font-size="12.4" fill="${M}">LDA の境界（2群に共通の Σ）</text>
    <text x="14" y="293" font-size="12.3" fill="${j}">輪＝各群の平均／楕円＝各群の点の大半が入る範囲</text>
  </svg>`,`群1は小さく細く右上がり、群2は大きく丸く広がっています。QDA は群ごとの分散共分散行列でマハラノビス距離を測り、log|Σₖ| を足して比べます。群2は広がりが大きいので、群1の楕円から少し離れた所はもう群2のほうが近くなり、境界（赤）は群1を囲む楕円になります。2群に共通の行列を使う LDA の境界（灰の破線）は直線のままで、群1の左上の外側まで群1に入れてしまいます。`)}function Yr(){let e=2.5,t=1.25,n=1-z(t),r=1-z(t-e),i=z(e/Math.SQRT2),a=Math.round(800*n),o=Math.round(200*r),s={x:20,y:40,w:310,h:92,lo:-3,hi:5.5},c=e=>s.x+(e-s.lo)/(s.hi-s.lo)*s.w,l=e=>s.y+s.h-e/.42*s.h,u=(e,t,n,r)=>{let i=Array.from({length:81},(e,r)=>t+(n-t)*r/80).map((t,n)=>`${n?`L`:`M`}${N(c(t))},${N(l(R(t,e)))}`).join(``);return r?`${i}L${N(c(n))},${s.y+s.h}L${N(c(t))},${s.y+s.h}Z`:i},d={x:96,y:186,s:150},f=e=>d.x+e*d.s,p=e=>d.y+d.s-e*d.s,m=Array.from({length:121},(t,n)=>{let r=6-10*n/120;return`${n?`L`:`M`}${N(f(1-z(r)))},${N(p(1-z(r-e)))}`}).join(``);return G(`${K(340,372,`上は正常とスパムの判別得点の分布と閾値 ${t}。閾値より右の正常が偽陽性 ${F(n)}、右のスパムが真陽性 ${F(r)}。下は閾値を動かしたときの ROC 曲線で、この閾値は点 (${P(a/800)}, ${P(o/200)})、AUC は ${P(i)}`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${M}">判別得点の分布と閾値</text>
    <text x="4" y="31" font-size="12"><tspan fill="${k}">■ 正常（陰性）</tspan>　<tspan fill="${A}">■ スパム（陽性）</tspan></text>
    <path d="${u(e,t,s.hi,!0)}" fill="${A}" fill-opacity="0.25" />
    <path d="${u(0,t,s.hi,!0)}" fill="${k}" fill-opacity="0.45" />
    <path d="${u(0,s.lo,s.hi,!1)}" fill="none" stroke="${k}" stroke-width="1.8" />
    <path d="${u(e,s.lo,s.hi,!1)}" fill="none" stroke="${A}" stroke-width="1.8" />
    <line x1="${s.x}" y1="${s.y+s.h}" x2="${s.x+s.w}" y2="${s.y+s.h}" stroke="${j}" />
    ${[-2,0,2,4].map(e=>`<text x="${N(c(e))}" y="${s.y+s.h+14}" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <line x1="${N(c(t))}" y1="${s.y-4}" x2="${N(c(t))}" y2="${s.y+s.h}" stroke="${M}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${N(c(t)+4)}" y="${s.y+6}" font-size="12" fill="${M}">閾値</text>
    <text x="${N(c(t)+6)}" y="${N(l(.05))}" font-size="12" fill="${k}" stroke="#fff" stroke-width="3" paint-order="stroke">偽陽性 ${F(n)}</text>
    <text x="${N(c(e)+12)}" y="${N(l(.3))}" font-size="12" fill="${A}" stroke="#fff" stroke-width="3" paint-order="stroke">真陽性 ${F(r)}</text>
    <text x="4" y="${d.y-14}" font-size="12.4" font-weight="700" fill="${M}">閾値を動かすと → ROC 曲線（AUC ${P(i)}）</text>
    <path d="${m}L${f(1)},${p(0)}Z" fill="${D}" fill-opacity="0.12" />
    <rect x="${d.x}" y="${d.y}" width="${d.s}" height="${d.s}" fill="none" stroke="${j}" />
    <line x1="${f(0)}" y1="${p(0)}" x2="${f(1)}" y2="${p(1)}" stroke="${j}" stroke-dasharray="4 3" />
    <path d="${m}" fill="none" stroke="${D}" stroke-width="2.2" />
    <circle cx="${N(f(n))}" cy="${N(p(r))}" r="5" fill="${M}" />
    <text x="${N(f(n)+8)}" y="${N(p(r)+16)}" font-size="12" fill="${M}" stroke="#fff" stroke-width="3" paint-order="stroke">第3節の閾値 (${P(a/800)}, ${P(o/200)})</text>
    <text x="${N(f(.97))}" y="${N(p(.08))}" text-anchor="end" font-size="12" fill="${j}">破線＝対角線（AUC 0.5）</text>
    ${[0,.5,1].map(e=>`<text x="${N(f(e))}" y="${d.y+d.s+14}" text-anchor="middle" font-size="12" fill="${j}">${e}</text><text x="${d.x-4}" y="${N(p(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="${d.x+d.s/2}" y="368" text-anchor="middle" font-size="12" fill="${j}">横軸 偽陽性率</text>
    <text x="${d.x-30}" y="${d.y+d.s/2}" text-anchor="middle" font-size="12" fill="${j}" transform="rotate(-90 ${d.x-30} ${d.y+d.s/2})">縦軸 真陽性率</text>
  </svg>`,`正常 800通・スパム 200通の得点の分布（模擬）です。閾値より右が「スパムと判定」で、正常の ${F(n)}（約 ${a}通）と、スパムの ${F(r)}（約 ${o}通）が入ります。閾値を右へ動かすと、点は ROC 曲線を左下へ進みます。`)}function Xr(){let e=.3,t=e=>Math.sin(Math.PI*(e+.3)),n=rt(nt(5)),r=Array.from({length:15},(e,t)=>-1+2*t/14),i=Array.from({length:41},(e,t)=>-1+t/20),a=(e,t)=>{let n=t.length,r=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<n;e++){let t=e;for(let i=e+1;i<n;i++)Math.abs(r[i][e])>Math.abs(r[t][e])&&(t=i);[r[e],r[t]]=[r[t],r[e]];for(let t=e+1;t<n;t++){let i=r[t][e]/r[e][e];for(let a=e;a<=n;a++)r[t][a]-=i*r[e][a]}}let i=Array(n).fill(0);for(let e=n-1;e>=0;e--){let t=r[e][n];for(let a=e+1;a<n;a++)t-=r[e][a]*i[a];i[e]=t/r[e][e]}return i},o=Array.from({length:9},(o,s)=>{let c=s+1,l=c+1,u=[],d=0;for(let o=0;o<300;o++){let o=r.map(r=>t(r)+e*n()),s=a(Array.from({length:l},(e,t)=>Array.from({length:l},(e,n)=>r.reduce((e,r)=>e+r**(t+n),0))),Array.from({length:l},(e,t)=>r.reduce((e,n,r)=>e+o[r]*n**t,0))),c=e=>s.reduce((t,n,r)=>t+n*e**r,0);d+=r.reduce((e,t,n)=>e+(c(t)-o[n])**2,0)/15,u.push(i.map(c))}let f=i.map((e,t)=>u.reduce((e,n)=>e+n[t],0)/300),p=i.reduce((e,n,r)=>e+(f[r]-t(n))**2,0)/i.length,m=i.reduce((e,t,n)=>e+u.reduce((e,t)=>e+(t[n]-f[n])**2,0)/300,0)/i.length;return{d:c,train:d/300,bias2:p,vr:m,test:p+m+e*e}}),s=.55,c=e=>42+(e-1)/8*292,l=e=>194-Math.min(e,s)/s*170,u=(e,t,n,r=``)=>`<polyline points="${o.map(t=>`${N(c(t.d))},${N(l(t[e]))}`).join(` `)}" fill="none" stroke="${t}" stroke-width="${n}" ${r?`stroke-dasharray="${r}"`:``} />`,d=o.reduce((e,t)=>t.test<e.test?t:e);return G(`${K(350,300,`バイアスとバリアンスのトレードオフ：多項式の次数を上げるとバイアスは減りバリアンスは増え、将来データの誤差は中くらいの次数で最小になる`)}
    <rect x="42" y="24" width="292" height="170" fill="none" stroke="${j}" stroke-width="1" />
    ${[0,.2,.4].map(e=>`<line x1="42" y1="${N(l(e))}" x2="334" y2="${N(l(e))}" stroke="${j}" stroke-opacity="0.2" /><text x="36" y="${N(l(e)+4)}" text-anchor="end" font-size="12.3" fill="${j}">${e}</text>`).join(``)}
    ${o.map(e=>`<text x="${N(c(e.d))}" y="210" text-anchor="middle" font-size="12.3" fill="${j}">${e.d}</text>`).join(``)}
    <text x="42" y="16" font-size="12.3" fill="${j}">2乗誤差</text>
    <line x1="42" y1="${N(l(e*e))}" x2="334" y2="${N(l(e*e))}" stroke="${j}" stroke-width="1.2" stroke-dasharray="2 3" />
    ${u(`train`,j,1.8,`5 4`)}${u(`bias2`,O,2.2)}${u(`vr`,D,2.2)}${u(`test`,A,3)}
    <circle cx="${N(c(d.d))}" cy="${N(l(d.test))}" r="5" fill="#ffffff" stroke="${A}" stroke-width="2" />
    <text x="${N(c(d.d))}" y="${N(l(d.test)-10)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">最小：${d.d} 次</text>
    <text x="188" y="228" text-anchor="middle" font-size="12.4" fill="${j}">横軸＝当てはめる多項式の次数（右ほど複雑）</text>
    <line x1="14" y1="250" x2="38" y2="250" stroke="${A}" stroke-width="3" /><text x="44" y="254" font-size="12.4" fill="${M}">将来データの誤差（バイアス²＋バリアンス＋ノイズ）</text>
    <line x1="14" y1="266" x2="38" y2="266" stroke="${O}" stroke-width="2.2" /><text x="44" y="270" font-size="12.4" fill="${M}">バイアス²</text>
    <line x1="112" y1="266" x2="136" y2="266" stroke="${D}" stroke-width="2.2" /><text x="142" y="270" font-size="12.4" fill="${M}">バリアンス</text>
    <line x1="210" y1="266" x2="234" y2="266" stroke="${j}" stroke-width="1.8" stroke-dasharray="5 4" /><text x="240" y="270" font-size="12.4" fill="${M}">手元データの誤差</text>
    <text x="14" y="297" font-size="12.3" fill="${j}">点線＝ノイズの分散 ${P(e*e)}。データ 15 点・300 回の平均</text>
  </svg>`,`真の曲線（波形）から 15 点のデータを 300 回取り直し、次数を変えて多項式を当てはめた結果です。次数が低いと、曲線が真の形を捉えられず（<strong>バイアス</strong>が大きい）、どのデータを使っても同じようにずれます。次数を上げるとバイアス²は ${P(o[0].bias2)} から ${P(o[8].bias2)} へ下がりますが、データごとに曲線が揺れる量（<strong>バリアンス</strong>）が ${P(o[0].vr)} から ${P(o[8].vr)} へ増えます。将来データの誤差はこの2つとノイズの合計なので、${d.d} 次で最小（${P(d.test)}）になります。灰の破線の手元データの誤差は次数とともに減り続けるため、これだけで次数を選ぶと複雑すぎるモデルを選んでしまいます。AIC などの情報量規準は、この差を補正して選ぶ道具です。`)}function Zr(e,t,n){let r=Object.fromEntries(e.map(e=>[e.id,e]));return t.map(([e,t,i])=>{let a=r[e],o=r[t],s=o.x-a.x,c=o.y-a.y,l=Math.hypot(s,c),u=s/l,d=c/l,f=i??M;return`<line x1="${N(a.x+u*18)}" y1="${N(a.y+d*18)}" x2="${N(o.x-u*20)}" y2="${N(o.y-d*20)}" stroke="${f}" stroke-width="2" marker-end="url(#${n})" />`}).join(``)+e.map(e=>`
    <circle cx="${e.x}" cy="${e.y}" r="17" fill="${e.hidden?`#f8fafc`:`#ffffff`}" stroke="${e.hidden?j:D}" stroke-width="1.8"${e.hidden?` stroke-dasharray="4 3"`:``} />
    <text x="${e.x}" y="${e.y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${e.hidden?j:D}">${e.label}</text>`).join(``)}function Qr(){let e=`dag-arrow`,t=(e,t,n)=>`<text x="10" y="${e}" font-size="13" font-weight="700" fill="${M}">${t}</text><text x="10" y="${e+16}" font-size="12.3" fill="${j}">${n}</text>`,n=Zr([{id:`Z`,x:255,y:28,label:`Z`},{id:`X`,x:200,y:96,label:`X`},{id:`Y`,x:310,y:96,label:`Y`}],[[`Z`,`X`,O],[`Z`,`Y`,O],[`X`,`Y`]],e),r=Zr([{id:`X`,x:190,y:220,label:`X`},{id:`M`,x:250,y:220,label:`M`},{id:`Y`,x:310,y:220,label:`Y`}],[[`X`,`M`,k],[`M`,`Y`,k]],e),i=Zr([{id:`X`,x:200,y:296,label:`X`},{id:`Y`,x:310,y:296,label:`Y`},{id:`C`,x:255,y:340,label:`C`}],[[`X`,`C`,A],[`Y`,`C`,A]],e);return G(`${K(350,372,`因果グラフ（DAG）の基本3形：交絡（Zが共通原因）、媒介（XからMを通ってY）、合流点（XとYがCに向かう）`)}
    <defs><marker id="${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    ${t(24,`① 交絡（分岐）`,`Z が X と Y の共通原因`)}
    ${n}
    <line x1="10" y1="132" x2="340" y2="132" stroke="#e2e8f0" />
    ${t(176,`② 媒介（連鎖）`,`X が M を介して Y へ`)}
    ${r}
    <line x1="10" y1="252" x2="340" y2="252" stroke="#e2e8f0" />
    ${t(270,`③ 合流点`,`X と Y の結果が C`)}
    ${i}
  </svg>`,`矢印は原因から結果の向き。条件づけたときの開き方・閉じ方は下の表のとおりです。`)}function $r(){let e=`dagf-arrow`,t=Zr([{id:`U`,x:175,y:28,label:`U`,hidden:!0},{id:`X`,x:60,y:108,label:`X`},{id:`M`,x:175,y:108,label:`M`},{id:`Y`,x:290,y:108,label:`Y`}],[[`U`,`X`,j],[`U`,`Y`,j],[`X`,`M`,k],[`M`,`Y`,k]],e);return G(`${K(350,150,`フロントドア基準のDAG：観測できない U が X と Y の両方に影響し、X から M を通って Y に届く経路がある`)}
    <defs><marker id="${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    ${t}
    <text x="218" y="40" font-size="12.3" fill="${j}">観測できない交絡</text>
    <text x="175" y="146" text-anchor="middle" font-size="12.3" fill="${k}">X→M と M→Y を別々にたどる</text>
  </svg>`,`点線の U は測れない共通原因。X と Y を直接比べても U の影響が混ざるが、途中の M を観測できれば、X→M と M→Y の2段に分けて効果を求められる。`)}function ei(){let e=`dagiv-arrow`,t=Zr([{id:`U`,x:230,y:30,label:`U`,hidden:!0},{id:`Z`,x:40,y:108,label:`Z`},{id:`X`,x:160,y:108,label:`X`},{id:`Y`,x:300,y:108,label:`Y`}],[[`Z`,`X`,k],[`X`,`Y`,D],[`U`,`X`,j],[`U`,`Y`,j]],e);return G(`${K(350,170,`操作変数のDAG：くじで配ったクーポン Z が利用時間 X を動かし、X が点数 Y に届く。測れないやる気 U は X と Y の両方に影響するが、Z とはつながっていない`)}
    <defs><marker id="${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    ${t}
    <text x="252" y="26" font-size="12.3" fill="${j}">やる気</text>
    <text x="252" y="42" font-size="12.3" fill="${j}">（測れない）</text>
    <text x="40" y="142" text-anchor="middle" font-size="12.3" fill="${k}">クーポン</text>
    <text x="40" y="158" text-anchor="middle" font-size="12.3" fill="${k}">（くじ）</text>
    <text x="160" y="142" text-anchor="middle" font-size="12.3" fill="${M}">利用時間</text>
    <text x="300" y="142" text-anchor="middle" font-size="12.3" fill="${M}">点数</text>
  </svg>`,`Z から Y へは X を通る道しか無く、Z は U とつながっていません。Z が動かした分の X の変化だけを使えば、U の混ざらない効果が求まります。`)}function ti(){let e={1:.8,0:.2},t={1:.7,0:.3},n=[{x:1,x0:44},{x:0,x0:208}],r=e=>e.toFixed(2).replace(/0$/,``),i=n.map(({x:n,x0:i})=>{let a=[{m:1,w:e[n],col:k},{m:0,w:1-e[n],col:O}],o=i,s=a.map(e=>{let n=e.w*130,i=t[e.m]*120,a=`<rect x="${N(o)}" y="${N(166-i)}" width="${N(n)}" height="${N(i)}" fill="${e.col}" fill-opacity="0.35" stroke="${e.col}" stroke-width="1.5" />
        <text x="${N(o+n/2)}" y="${N(166-i-5)}" text-anchor="middle" font-size="12.3" fill="${e.col}">${r(t[e.m])}</text>
        <text x="${N(o+n/2)}" y="182" text-anchor="middle" font-size="12.3" fill="${e.col}">${r(e.w)}</text>`;return o+=n,a}).join(``),c=e[n]*t[1]+(1-e[n])*t[0];return`<text x="${i+130/2}" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="${M}">X = ${n} に固定</text>
      <rect x="${i}" y="46" width="130" height="120" fill="none" stroke="#cbd5e1" stroke-dasharray="4 3" />
      ${s}
      <text x="${i+130/2}" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="${D}">面積 ${r(c)}</text>`}).join(``),a=[0,.5,1].map(e=>`<line x1="40" y1="${N(166-e*120)}" x2="44" y2="${N(166-e*120)}" stroke="${j}" />
    <text x="36" y="${N(166-e*120+4)}" text-anchor="end" font-size="12.3" fill="${j}">${e===.5?`0.5`:e.toFixed(0)}</text>`).join(``),o=e[1]*t[1]+(1-e[1])*t[0],s=e[0]*t[1]+(1-e[0])*t[0];return G(`${K(350,280,`フロントドア基準の計算：Xを1に固定するとM=1の割合0.8、0に固定すると0.2。M=1なら高さ0.7、M=0なら0.3。塗った面積がP(y|do(x))で、0.62と0.38、差は0.24`)}
    ${a}
    <text x="10" y="32" font-size="12.3" fill="${j}">g(m)</text>
    ${i}
    <rect x="10" y="222" width="12" height="12" fill="${k}" fill-opacity="0.35" stroke="${k}" />
    <text x="28" y="232" font-size="12.3" fill="${M}">M = 1</text>
    <rect x="80" y="222" width="12" height="12" fill="${O}" fill-opacity="0.35" stroke="${O}" />
    <text x="98" y="232" font-size="12.3" fill="${M}">M = 0</text>
    <text x="10" y="254" font-size="12.3" fill="${M}">横幅 = 1段目 P(m｜x)、高さ = 2段目 g(m)</text>
    <text x="10" y="276" font-size="13" font-weight="700" fill="${D}">効果 = ${r(o)} − ${r(s)} = ${r(o-s)}</text>
  </svg>`,`X を変えると横幅（M のなりやすさ）だけが変わり、高さ g(m) は共通です（説明のための数字）。`)}function ni(){let e=`med-arrow`,t=(t,n)=>{let r={x:40,y:t+100},i={x:130,y:t+38},a={x:220,y:t+100},o=n?`#cbd5e1`:k,s=Zr([{id:`X`,...r,label:`X`},{id:`M`,...i,label:`M`},{id:`Y`,...a,label:`Y`}],[[`X`,`M`,o],[`M`,`Y`,o],[`X`,`Y`,D]],e),c=n?`<circle cx="${i.x}" cy="${i.y}" r="17" fill="#c7d2fe" stroke="${D}" stroke-width="1.8" /><text x="${i.x}" y="${i.y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${D}">M</text>
      <text x="${i.x+24}" y="${i.y+6}" font-size="15" font-weight="700" fill="${A}">×</text>`:``,l=`<text x="${(r.x+i.x)/2-14}" y="${(r.y+i.y)/2-4}" text-anchor="end" font-size="12.3" fill="${o===k?k:j}">a=0.5</text>
      <text x="${(i.x+a.x)/2+14}" y="${(i.y+a.y)/2-4}" font-size="12.3" fill="${o===k?k:j}">b=0.8</text>
      <text x="${(r.x+a.x)/2}" y="${r.y+22}" text-anchor="middle" font-size="12.3" fill="${D}">c=0.3</text>`,u=`<text x="10" y="${t+14}" font-size="13" font-weight="700" fill="${M}">${n?`M を調整する（回帰に M を入れる）`:`M を調整しない`}</text>`,d=n?`<text x="258" y="${t+66}" font-size="12.3" fill="${j}">間接：塞がる</text>
         <text x="258" y="${t+88}" font-size="12.3" fill="${D}">直接 0.3</text>
         <text x="258" y="${t+114}" font-size="13" font-weight="700" fill="${M}">求まる 0.3</text>`:`<text x="258" y="${t+66}" font-size="12.3" fill="${k}">間接 0.5×0.8</text>
         <text x="258" y="${t+82}" font-size="12.3" fill="${k}">　　= 0.4</text>
         <text x="258" y="${t+102}" font-size="12.3" fill="${D}">直接 0.3</text>
         <text x="258" y="${t+126}" font-size="13" font-weight="700" fill="${M}">総合 0.7</text>`;return u+s+c+l+d};return G(`${K(350,300,`直接効果と間接効果：X→M が0.5、M→Y が0.8、X→Y が0.3。Mを調整しなければ間接0.4と直接0.3で総合0.7、Mを調整すると間接の道が塞がり直接0.3だけが求まる`)}
    <defs><marker id="${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    ${t(0,!1)}
    <line x1="10" y1="148" x2="340" y2="148" stroke="#e2e8f0" />
    ${t(152,!0)}
  </svg>`,`間接効果は道に沿った係数の積、総合効果は直接と間接の和です。`)}function ri(){let e=`dsep-arrow`,t={A:30,B:90,C:150,D:210},n=[{s:`S = ∅（何も条件づけない）`,cond:[],cut:[`C`],res:[`閉じる`,`独立`],open:!1},{s:`S = {B}`,cond:[`B`],cut:[`B`,`C`],res:[`閉じる`,`独立`],open:!1},{s:`S = {C}`,cond:[`C`],cut:[],res:[`開く`,`独立でない`],open:!0},{s:`S = {B, C}`,cond:[`B`,`C`],cut:[`B`],res:[`閉じる`,`条件付き独立`],open:!1}].map((n,r)=>{let i=8+r*72,a=i+48,o=n.open?A:j,s=(r,i)=>{let s=Math.sign(t[i]-t[r]);return`<line x1="${t[r]+s*17}" y1="${a}" x2="${t[i]-s*19}" y2="${a}" stroke="${o}" stroke-width="2" marker-end="url(#${e}-${n.open?`o`:`c`})" />`},c=[`A`,`B`,`C`,`D`].map(e=>{let r=n.cond.includes(e);return`<circle cx="${t[e]}" cy="${a}" r="16" fill="${r?`#c7d2fe`:`#ffffff`}" stroke="${D}" stroke-width="1.8" />
        <text x="${t[e]}" y="${a+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${D}">${e}</text>`}).join(``),l=n.cut.map(e=>`<text x="${t[e]}" y="${a-16-3}" text-anchor="middle" font-size="15" font-weight="700" fill="${A}">×</text>`).join(``);return`${r>0?`<line x1="10" y1="${i-4}" x2="340" y2="${i-4}" stroke="#e2e8f0" />`:``}<text x="10" y="${i+12}" font-size="12.3" fill="${M}">${n.s}</text>
      ${s(`A`,`B`)}${s(`B`,`C`)}${s(`D`,`C`)}${c}${l}
      <text x="262" y="${a-3}" font-size="13" font-weight="700" fill="${n.open?A:M}">${n.res[0]}</text>
      <text x="262" y="${a+14}" font-size="12.3" fill="${j}">${n.res[1]}</text>`}).join(``);return G(`${K(350,318,`A→B→C←D で条件づける変数を4通りに変えたときの経路の開閉：何もしない・Bだけは閉じる、Cだけは開く、BとCは閉じる`)}
    <defs>
      <marker id="${e}-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${j}" /></marker>
      <marker id="${e}-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${A}" /></marker>
    </defs>
    ${n}
    <circle cx="16" cy="306" r="7" fill="#c7d2fe" stroke="${D}" stroke-width="1.5" />
    <text x="28" y="310" font-size="12.3" fill="${M}">条件に入れた変数</text>
    <text x="150" y="311" font-size="15" font-weight="700" fill="${A}">×</text>
    <text x="164" y="310" font-size="12.3" fill="${M}">経路が閉じる所</text>
  </svg>`,`経路は × が1つでもあれば閉じます。S = {B, C} では合流点 C が開いても、B で閉じたままです。`)}function ii(){let e={mild:[90,100],severe:[240,400]},t={mild:[340,400],severe:[50,100]},n=e=>e[0]/e[1],r=.5,i=[[`軽症`,n(e.mild),n(t.mild)],[`重症`,n(e.severe),n(t.severe)],[`全体（そのまま）`,(e.mild[0]+e.severe[0])/(e.mild[1]+e.severe[1]),(t.mild[0]+t.severe[0])/(t.mild[1]+t.severe[1])],[`調整公式`,r*n(e.mild)+r*n(e.severe),r*n(t.mild)+r*n(t.severe)]],a=`simp-arrow`,o=Zr([{id:`Z`,x:175,y:30,label:`Z`},{id:`X`,x:70,y:100,label:`X`},{id:`Y`,x:280,y:100,label:`Y`}],[[`Z`,`X`,O],[`Z`,`Y`,O],[`X`,`Y`,D]],a),s={x:140,y:168,w:190,h:0,xMin:.4,xMax:1,yMax:1},c=e=>180+e*46+(e>=2?10:0),l=e=>Math.round(e*1e3)%10==0?P(e):e.toFixed(3),u=i.map(([e,t,n],r)=>{let i=c(r);return`<text x="10" y="${i+4}" font-size="12.8" fill="${M}">${e}</text>
      <line x1="${s.x}" y1="${i}" x2="${s.x+s.w}" y2="${i}" stroke="#e2e8f0" />
      <line x1="${N(B(s,t))}" y1="${i}" x2="${N(B(s,n))}" y2="${i}" stroke="${j}" stroke-width="1.5" />
      <circle cx="${N(B(s,t))}" cy="${i}" r="6" fill="${D}" />
      <circle cx="${N(B(s,n))}" cy="${i}" r="6" fill="#ffffff" stroke="${O}" stroke-width="2.2" />
      <text x="${N(B(s,t))}" y="${i-10}" text-anchor="middle" font-size="12.8" fill="${D}">${l(t)}</text>
      <text x="${N(B(s,n))}" y="${i+20}" text-anchor="middle" font-size="12.8" fill="${O}">${l(n)}</text>`}).join(``),d=c(3)+34,f=[.4,.6,.8,1].map(e=>`<line x1="${N(B(s,e))}" y1="${d}" x2="${N(B(s,e))}" y2="${d+4}" stroke="${j}" />
    <text x="${N(B(s,e))}" y="${d+17}" text-anchor="middle" font-size="12.8" fill="${j}">${e.toFixed(1)}</text>`).join(``);return G(`${K(350,414,`薬X・重症度Z・回復YのDAGと回復率の比較：軽症と重症のどちらの層でも、また調整公式でも治療群が上回るが、そのまま合わせた全体だけ逆になる`)}
    <defs><marker id="${a}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${M}" /></marker></defs>
    ${o}
    <text x="200" y="26" font-size="12.8" fill="${j}">重症度</text>
    <text x="70" y="136" text-anchor="middle" font-size="12.8" fill="${M}">薬</text>
    <text x="280" y="136" text-anchor="middle" font-size="12.8" fill="${M}">回復</text>
    <text x="40" y="58" font-size="12.8" fill="${O}">バックドア経路</text>
    <text x="175" y="94" text-anchor="middle" font-size="12.8" fill="${D}">薬の効果</text>
    <line x1="10" y1="150" x2="340" y2="150" stroke="#e2e8f0" />
    <text x="${s.x}" y="164" font-size="12.8" fill="${j}">回復率</text>
    ${u}
    <line x1="10" y1="${c(2)-28}" x2="340" y2="${c(2)-28}" stroke="#cbd5e1" stroke-dasharray="4 3" />
    <line x1="${s.x}" y1="${d}" x2="${s.x+s.w}" y2="${d}" stroke="${j}" />
    ${f}
    <circle cx="16" cy="${d+36}" r="6" fill="${D}" />
    <text x="28" y="${d+40}" font-size="12.8" fill="${M}">治療群</text>
    <circle cx="96" cy="${d+36}" r="6" fill="#ffffff" stroke="${O}" stroke-width="2.2" />
    <text x="108" y="${d+40}" font-size="12.8" fill="${M}">非治療群</text>
  </svg>`,`右ほど回復率が高い。層ごとでも調整公式でも治療群が上回り、そのまま合わせた全体だけ逆になります。全体では治療群の8割が重症なので、軽症と重症を 0.2 と 0.8 の重みで平均した値になり、調整公式は両群とも 0.5 ずつで平均します。`)}function ai(e){let t=e.length,n=e.map(e=>e.slice()),r=Array.from({length:t},(e,n)=>Array.from({length:t},(e,t)=>n===t?1:0));for(let e=0;e<100;e++){let e=0,i=1,a=0;for(let r=0;r<t;r++)for(let o=r+1;o<t;o++)Math.abs(n[r][o])>a&&(a=Math.abs(n[r][o]),e=r,i=o);if(a<1e-14)break;let o=(n[i][i]-n[e][e])/(2*n[e][i]),s=Math.sign(o||1)/(Math.abs(o)+Math.sqrt(o*o+1)),c=1/Math.sqrt(s*s+1),l=s*c;for(let r=0;r<t;r++){if(r===e||r===i)continue;let t=n[r][e],a=n[r][i];n[r][e]=n[e][r]=c*t-l*a,n[r][i]=n[i][r]=l*t+c*a}let u=n[e][e],d=n[i][i],f=n[e][i];n[e][e]=u-s*f,n[i][i]=d+s*f,n[e][i]=n[i][e]=0;for(let n=0;n<t;n++){let t=r[n][e],a=r[n][i];r[n][e]=c*t-l*a,r[n][i]=l*t+c*a}}return{vals:n.map((e,t)=>e[t]),vecs:r}}var oi={rows:[`20代`,`40代`,`60代`],cols:[`コーヒー`,`紅茶`,`緑茶`,`ジュース`],counts:[[30,10,5,35],[25,25,20,10],[10,20,45,5]]};function si(){let e=oi.counts,t=e.length,n=e[0].length,r=e.flat().reduce((e,t)=>e+t,0),i=e.map(e=>e.reduce((e,t)=>e+t,0)/r),a=Array.from({length:n},(t,n)=>e.reduce((e,t)=>e+t[n],0)/r),o=e.map((e,t)=>e.map((e,n)=>(e/r-i[t]*a[n])/Math.sqrt(i[t]*a[n]))),{vals:s,vecs:c}=ai(Array.from({length:t},(e,n)=>Array.from({length:t},(e,t)=>o[n].reduce((e,n,r)=>e+n*o[t][r],0)))),l=s.map((e,t)=>t).sort((e,t)=>s[t]-s[e]),u=o.flat().reduce((e,t)=>e+t*t,0),d=l.slice(0,2).map(e=>{let t=Math.sqrt(Math.max(s[e],0)),r=c.map(t=>t[e]),l=Array.from({length:n},(e,n)=>o.reduce((e,t,i)=>e+t[n]*r[i],0)/t);return{d:t,share:s[e]/u,rows:r.map((e,n)=>e*t/Math.sqrt(i[n])),cols:l.map((e,n)=>e*t/Math.sqrt(a[n]))}});return d[0].rows[0]>0&&(d[0].rows=d[0].rows.map(e=>-e),d[0].cols=d[0].cols.map(e=>-e)),{n:r,inertia:u,chi2:r*u,axes:d}}function ci(){let e=oi.counts,t=[`#92400e`,A,k,O],n=[`#fff`,`#fff`,`#fff`,M],r=oi.cols.map((t,n)=>e.reduce((e,t)=>e+t[n],0)),i=e.map((e,t)=>({lab:oi.rows[t],v:e.map(t=>t/e.reduce((e,t)=>e+t,0))}));i.push({lab:`全体`,v:r.map(e=>e/r.reduce((e,t)=>e+t,0))});let a=e=>46+e*40+(e===3?8:0),o=oi.cols.map((e,n)=>{let r=8+n*84;return`<rect x="${r}" y="10" width="12" height="12" fill="${t[n]}" /><text x="${r+16}" y="21" font-size="12.4" fill="${M}">${e}</text>`}).join(``),s=i.map((e,n)=>{let r=0,i=e.v.map((e,i)=>{let o=52+r*284,s=e*284;return r+=e,`<rect x="${N(o)}" y="${a(n)}" width="${N(s)}" height="30" fill="${t[i]}" stroke="#fff" stroke-width="1" />`}).join(``);return`<text x="8" y="${a(n)+20}" font-size="12.4" font-weight="700" fill="${M}">${e.lab}</text>${i}`}).join(``),c=[];i[3].v.slice(0,3).reduce((e,t)=>(c.push(52+(e+t)*284),e+t),0);let l=i.map((e,r)=>{let i=0;return e.v.map((e,o)=>{let s=52+i*284,l=e*284;i+=e;let u=s+l/2;return c.forEach(e=>{Math.abs(u-e)<13&&l>40&&(u=e+(u>=e?14:-14))}),`<text x="${N(u)}" y="${a(r)+20}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${n[o]}" stroke="${t[o]}" stroke-width="4" paint-order="stroke">${Math.round(e*100)}</text>`}).join(``)}).join(``),u=0,d=i[3].v.slice(0,3).map(e=>{u+=e;let t=52+u*284;return`<line x1="${N(t)}" y1="40" x2="${N(t)}" y2="${a(3)+30+4}" stroke="${M}" stroke-width="1.4" stroke-dasharray="4 3" />`}).join(``);return G(`${K(350,232,`年代ごとの好きな飲み物の割合の帯。破線は全体の区切りで、20代はジュース、60代は緑茶の所で破線から大きくずれる`)}
    ${o}${s}${d}${l}
    <text x="8" y="226" font-size="12.4" fill="${j}">数字は各年代80人の中の割合（%）。破線＝全体の区切り</text>
  </svg>`,`年代と飲み物が独立なら、どの年代の帯も破線の所で区切られるはずです。20代はジュースが、60代は緑茶が破線を大きくはみ出します。`)}function li(){let e=(e,t,n,r,i)=>`
    <rect x="8" y="${e}" width="324" height="${t}" rx="8" fill="${i}" fill-opacity="0.08" stroke="${i}" stroke-width="1.4" />
    <text x="20" y="${e+21}" font-size="13" font-weight="700" fill="${i}">${n}</text>
    ${r.map((t,n)=>`<text x="20" y="${e+41+n*17}" font-size="12.4" fill="${M}">${t}</text>`).join(``)}`,t=e=>`<path d="M170,${e} v12 m-5,-5 l5,5 l5,-5" fill="none" stroke="${j}" stroke-width="1.6" />`;return G(`${K(340,313,`古典的多次元尺度法の3段：距離を2乗し、二重中心化で内積の表にし、固有値分解して座標を得る`)}
    ${e(4,62,`① 距離を2乗する`,[`東京と名古屋なら 258² = 66564（6組すべて）`],D)}
    ${t(68)}
    ${e(84,97,`② 内積の表 B にする（二重中心化）`,[`d²ᵢⱼ＝|xᵢ|²＋|xⱼ|²−2xᵢ·xⱼ を内積 xᵢ·xⱼ について解く`,`（各行・各列の平均を引き、−1/2 を掛ける）`,`B の (i, j) 成分＝重心から見た i と j の内積`],k)}
    ${t(183)}
    ${e(199,110,`③ B を固有値分解する`,[`B＝(座標)(座標)ᵀ なので`,`座標＝固有ベクトル × √固有値`,`表の距離での固有値は 410487・271・0・−135`,`負は0とみなすと、第1軸で 99.9%`],`#b45309`)}
  </svg>`,`③は主成分分析と同じ固有値分解です。固有値の大きい順に軸をとり、固有値の合計に占める割合で何次元あれば足りるかを決めます。`)}function ui(){let{axes:e}=si(),t=.95,n=.34,r=e=>20+(e+t)/(2*t)*310,i=e=>135-(e+n)/(2*n)*111,a=[[0,`u`],[1,`u`],[2,`u`]],o=[[0,`u`],[1,`r`],[2,`d`],[3,`d`]],s=(e,t,n,a,o)=>{let s=a===`r`?9:0,c=a===`u`?-9:a===`d`?19:4;return`<text x="${N(r(e)+s)}" y="${N(i(t)+c)}" text-anchor="${a===`r`?`start`:`middle`}" font-size="12.5" font-weight="700" fill="${o}">${n}</text>`},c=a.map(([t,n])=>{let a=e[0].rows[t],o=e[1].rows[t];return`<rect x="${N(r(a)-5)}" y="${N(i(o)-5)}" width="10" height="10" fill="${D}" />${s(a,o,oi.rows[t],n,D)}`}).join(``),l=o.map(([t,n])=>{let a=e[0].cols[t],o=e[1].cols[t];return`<circle cx="${N(r(a))}" cy="${N(i(o))}" r="5.5" fill="${O}" />${s(a,o,oi.cols[t],n,`#b45309`)}`}).join(``),u=(e[0].share*100).toFixed(1),d=(e[1].share*100).toFixed(1);return G(`${K(350,175,`対応分析の散布図：年代（四角）と好きな飲み物（丸）を同じ平面に置く。20代はジュースとコーヒー、40代は紅茶、60代は緑茶の近く`)}
    <line x1="20" y1="${N(i(0))}" x2="330" y2="${N(i(0))}" stroke="#cbd5e1" stroke-width="1" />
    <line x1="${N(r(0))}" y1="18" x2="${N(r(0))}" y2="141" stroke="#cbd5e1" stroke-width="1" />
    ${l}${c}
    <text x="330" y="167" text-anchor="end" font-size="12.5" fill="${j}">第1軸（寄与率 ${u}%）</text>
    <text x="${N(r(0)-6)}" y="16" text-anchor="end" font-size="12.5" fill="${j}">第2軸（寄与率 ${d}%）</text>
  </svg>`,`四角が年代、丸が飲み物。同じ平面に置くので、四角と丸が同じ方向にあれば、おおまかに「その年代にその飲み物が多い」傾向を表します。原点は全体の平均的な好みです。数値は、上の表の各マスの (O−E)/√(nE) を並べた表を特異値分解して計算しました（特異値の2乗が各軸の慣性）。`)}function di(){let e=[0,1,0,1,1],t=e=>20+e*62,n=e=>t(e)+50/2,r=e.map((e,r)=>e?`<rect x="${t(r)}" y="44" width="50" height="44" rx="6" fill="${D}" fill-opacity="0.85" /><text x="${n(r)}" y="72" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">表</text>`:`<rect x="${t(r)}" y="44" width="50" height="44" rx="6" fill="none" stroke="${j}" stroke-width="1.4" /><text x="${n(r)}" y="72" text-anchor="middle" font-size="16" fill="${j}">裏</text>`).join(``),i=e.map((e,t)=>`<text x="${n(t)}" y="104" text-anchor="middle" font-size="12.4" fill="${j}">${t+1}回目</text>`).join(``),a=[[0,1,`X₁ = 2`],[2,3,`X₂ = 2`],[4,4,`X₃ = 1`]].map(([e,n,r])=>`<path d="M${t(e)+2},112 v6 H${t(n)+50-2} v-6" fill="none" stroke="${O}" stroke-width="1.6" /><text x="${N((t(e)+t(n)+50)/2)}" y="134" text-anchor="middle" font-size="12.4" fill="#b45309">${r}</text>`).join(``);return G(`${K(340,186,`コインで表が3回出るまで投げ、5回目で終わった並び。最後の5回目は必ず表で、前の4回に表が2回ある。待ち回数は2回・2回・1回に分かれる`)}
    <path d="M${t(0)+2},34 v-6 H${t(3)+50-2} v6" fill="none" stroke="${M}" stroke-width="1.2" />
    <text x="${N((t(0)+t(3)+50)/2)}" y="20" text-anchor="middle" font-size="12.4" fill="${M}">前の4回に表が2回（₄C₂ = 6 通り）</text>
    <text x="${n(4)}" y="20" text-anchor="middle" font-size="12.4" fill="${M}">必ず表</text>
    ${r}${i}${a}
    <text x="20" y="164" font-size="12.4" font-weight="700" fill="${M}">X = X₁ + X₂ + X₃ = 5 回</text>
    <text x="20" y="181" font-size="12.4" fill="${j}">X₁, X₂, X₃ は互いに独立で、どれも幾何分布</text>
  </svg>`,`コインで表が3回出るまで投げ、5回目で終わった並びの1つです。`)}function fi(){let e=1/6,t=292/12,n={y0:30,h:96},r={y0:190,h:96},i=t=>(1-e)**(t-1)*e,a=e*1.05,o=e=>34+e*t,s=(e,n,r,i,s,c)=>`<rect x="${N(o(e)+2)}" y="${N(r+i-n/a*i)}" width="${N(t-4)}" height="${N(n/a*i)}" fill="${s}" fill-opacity="${c}" />`,c=Array.from({length:12},(e,t)=>s(t,i(t+1),n.y0,n.h,t+1>5?O:D,t+1>5?.85:.55)).join(``),l=1/(1-e)**5,u=Array.from({length:7},(e,t)=>s(t,i(5+t+1)*l,r.y0,r.h,O,.85)).join(``),d=Array.from({length:7},(e,n)=>`<rect x="${N(o(n)+2)}" y="${N(r.y0+r.h-i(n+1)/a*r.h)}" width="${N(t-4)}" height="${N(i(n+1)/a*r.h)}" fill="none" stroke="${D}" stroke-width="1.6" />`).join(``),f=(e,n,r)=>Array.from({length:r},(r,i)=>`<text x="${N(o(i)+t/2)}" y="${e}" text-anchor="middle" font-size="12.4" fill="${j}">${n+i}</text>`).join(``);return G(`${K(340,316,`サイコロで初めて6が出るまでの回数の分布。5回外れた後の残りの部分だけを切り出して高さを伸ばすと、最初の分布と同じ形に重なる`)}
    <text x="34" y="18" font-size="13.2" font-weight="700" fill="${M}">最初から：初めて6が出るまでの回数</text>
    <line x1="34" y1="${n.y0+n.h}" x2="326" y2="${n.y0+n.h}" stroke="${j}" />
    ${c}${f(n.y0+n.h+15,1,12)}
    <text x="${N(o(5)+4)}" y="${n.y0+14}" font-size="12.4" fill="#b45309">5回外れた後に残る部分</text>
    <text x="34" y="178" font-size="13.2" font-weight="700" fill="${M}">残りを切り出し、高さを ${l.toFixed(2)} 倍に伸ばす</text>
    <line x1="34" y1="${r.y0+r.h}" x2="326" y2="${r.y0+r.h}" stroke="${j}" />
    ${u}${d}${f(r.y0+r.h+15,1,7)}
    <text x="326" y="${r.y0+14}" text-anchor="end" font-size="12.4" fill="${D}">青い枠：最初の分布</text>
    <text x="326" y="${r.y0+30}" text-anchor="end" font-size="12.4" fill="#b45309">橙：切り出した残り</text>
  </svg>`,`上は、サイコロを振って初めて6が出るまでの回数の分布です。5回目まで外れた場合に残る部分（橙）だけを取り出し、1回目から数え直して高さを ${l.toFixed(2)} 倍に伸ばしたのが下の橙の棒で、青い枠で示した最初の分布にぴったり重なります。何回外れていても、そこから先の待ち方は変わらないことが、形として見えます。`)}function pi(){let e=1.5,t={y0:30,h:96},n={y0:190,h:96},r=e=>34+e/5*292,i=(e,t)=>t.y0+t.h-e/1.05*t.h,a=(e,t,n,a)=>Array.from({length:101},(o,s)=>{let c=n+(a-n)*s/100;return`${N(r(c))},${N(i(e(c),t))}`}).join(` `),o=e=>1*Math.exp(-1*e),s=`${a(o,t,e,5)} ${N(r(5))},${N(t.y0+t.h)} ${N(r(e))},${N(t.y0+t.h)}`,c=t=>o(e+t)*Math.exp(1*e),l=[0,1,2,3,4,5],u=(e,t)=>`<line x1="34" y1="${e.y0+e.h}" x2="326" y2="${e.y0+e.h}" stroke="${j}" />`+l.map(n=>`<text x="${N(r(n))}" y="${e.y0+e.h+15}" text-anchor="middle" font-size="12.4" fill="${j}">${(n+t)*20}</text>`).join(``);return G(`${K(340,316,`平均20分の指数分布の密度。30分待った後の残りの部分だけを切り出して高さを伸ばすと、最初の曲線と同じ形に重なる`)}
    <text x="34" y="18" font-size="13.2" font-weight="700" fill="${M}">最初から：次の電話までの待ち時間（分）</text>
    ${u(t,0)}
    <polygon points="${s}" fill="${O}" fill-opacity="0.35" />
    <polyline points="${a(o,t,0,5)}" fill="none" stroke="${D}" stroke-width="2" />
    <line x1="${N(r(e))}" y1="${t.y0}" x2="${N(r(e))}" y2="${t.y0+t.h}" stroke="${O}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${N(r(e)+6)}" y="${t.y0+14}" font-size="12.4" fill="#b45309">${e*20} 分待った後に残る部分</text>
    <text x="34" y="178" font-size="13.2" font-weight="700" fill="${M}">残りを切り出し、高さを ${Math.exp(1*e).toFixed(2)} 倍に伸ばす</text>
    ${u(n,0)}
    <polyline points="${a(o,n,0,5)}" fill="none" stroke="${D}" stroke-width="4.5" stroke-opacity="0.35" />
    <polyline points="${a(c,n,0,5)}" fill="none" stroke="${O}" stroke-width="1.8" />
    <text x="326" y="${n.y0+14}" text-anchor="end" font-size="12.4" fill="${D}">太い青：最初の曲線</text>
    <text x="326" y="${n.y0+30}" text-anchor="end" font-size="12.4" fill="#b45309">橙：切り出した残り</text>
  </svg>`,`上は窓口の待ち時間（平均20分）の密度で、橙は ${e*20} 分待った後に残る部分（面積 ${Math.exp(-1*e).toFixed(2)}）です。これを左端に寄せ、面積が1になるよう高さを ${Math.exp(1*e).toFixed(2)} 倍に伸ばすと、下のように最初の曲線とぴったり重なります。`)}function mi(){let e=e=>24+(e-124)/72*302,t=(e,t)=>Math.exp(-((e-t)**2)/200),n=e=>164-e*124,r=r=>Array.from({length:73},(i,a)=>{let o=124+a;return`${N(e(o))},${N(n(t(o,r)))}`}).join(` `),i=t(155,150),a=t(155,170),o=i/(i+a);return G(`${K(340,236,`女性の山（平均150）と男性の山（平均170）を同じ軸に描き、身長155cmでの2つの高さの比から、女性である確率0.73を求める`)}
    <line x1="24" y1="164" x2="326" y2="164" stroke="${j}" />
    ${[130,150,170,190].map(t=>`<text x="${N(e(t))}" y="179" text-anchor="middle" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    <text x="326" y="195" text-anchor="end" font-size="12.4" fill="${j}">身長（cm）</text>
    <polyline points="${r(150)}" fill="none" stroke="${A}" stroke-width="2" />
    <polyline points="${r(170)}" fill="none" stroke="${D}" stroke-width="2" />
    <text x="${N(e(150)-6)}" y="42" text-anchor="end" font-size="13.2" font-weight="700" fill="${A}">女性（平均150）</text>
    <text x="${N(e(170)+6)}" y="42" text-anchor="start" font-size="13.2" font-weight="700" fill="${D}">男性（平均170）</text>
    <line x1="${N(e(155))}" y1="30" x2="${N(e(155))}" y2="164" stroke="${O}" stroke-width="1.6" stroke-dasharray="4 3" />
    <circle cx="${N(e(155))}" cy="${N(n(i))}" r="4.5" fill="${A}" />
    <circle cx="${N(e(155))}" cy="${N(n(a))}" r="4.5" fill="${D}" />
    <text x="${N(e(155)-7)}" y="${N(n(i)+17)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${A}">${i.toFixed(2)}</text>
    <text x="${N(e(155)+7)}" y="${N(n(a)+17)}" font-size="12.4" font-weight="700" fill="${D}">${a.toFixed(2)}</text>
    <text x="${N(e(155))}" y="195" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">155</text>
    <text x="${340/2}" y="230" text-anchor="middle" font-size="13.2" font-weight="700" fill="${M}">女性の確率 ＝ ${i.toFixed(2)} ÷ (${i.toFixed(2)}＋${a.toFixed(2)}) ＝ ${o.toFixed(2)}</text>
  </svg>`,`女性（平均150cm）と男性（平均170cm）の身長が、標準偏差10cmの正規分布に従うと仮に置いた図です。高さは山の頂上を1とした相対的な値ですが、比を取れば同じ確率になります。`)}function hi(){let e={x:40,y:22,w:280,h:170,xMin:0,xMax:2.5,yMax:1},t=e=>1-Math.exp(-2*e),n=e=>-Math.log(1-e)/2,r=Array.from({length:10},(e,t)=>.05+.1*t),i=e.y+e.h,a=(t,r,a)=>`
    <line x1="${e.x}" y1="${N(V(e,t))}" x2="${N(B(e,n(t)))}" y2="${N(V(e,t))}" stroke="${r}" stroke-width="${a}" stroke-dasharray="4 3" />
    <line x1="${N(B(e,n(t)))}" y1="${N(V(e,t))}" x2="${N(B(e,n(t)))}" y2="${i}" stroke="${r}" stroke-width="${a}" stroke-dasharray="4 3" />`;return G(`${K(340,250,`縦軸の一様乱数uを、指数分布の累積分布関数F(x)=1−e^(−2x)で横軸に写す。u=0.5はx=0.35、u=0.9はx=1.15になり、等間隔のuが横軸では0の近くに詰まる`)}
    <line x1="${e.x}" y1="${e.y}" x2="${e.x}" y2="${i}" stroke="${j}" />
    ${[0,.5,.9,1].map(t=>`<text x="${e.x-6}" y="${N(V(e,t)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${t}</text>`).join(``)}
    ${r.map(t=>`<circle cx="${e.x}" cy="${N(V(e,t))}" r="3" fill="${D}" /><circle cx="${N(B(e,n(t)))}" cy="${i}" r="3" fill="${D}" />`).join(``)}
    ${a(.5,O,1.6)}${a(.9,A,1.6)}
    ${U(e,t,M,0,2.5,2)}
    <text x="${N(B(e,1.6))}" y="${N(V(e,t(1.6))+18)}" font-size="12.4" fill="${M}">F(x) ＝ 1 − e<tspan baseline-shift="super" font-size="10">−2x</tspan></text>
    <text x="${N(B(e,n(.5))+5)}" y="${i-6}" font-size="12.4" font-weight="700" fill="#b45309">0.35</text>
    <text x="${N(B(e,n(.9))+5)}" y="${i-6}" font-size="12.4" font-weight="700" fill="${A}">1.15</text>
    ${H(e,[0,.5,1,1.5,2,2.5])}
    <text x="${340/2}" y="244" text-anchor="middle" font-size="12.4" fill="${j}">縦軸 ＝ 一様乱数 u／横軸 ＝ 写した値 x</text>
  </svg>`,`縦軸に等間隔に置いた10個の u（0.05, 0.15, …, 0.95）を、曲線で横軸へ写しました。横軸では0の近くに詰まり、右へ行くほどまばらになります。これが指数分布の形です。`)}function gi(){let e=nt(3608),t=1.5,n=e=>6*e*(1-e),r=Array.from({length:300},()=>[e(),e()*t]),i=r.filter(([e,t])=>t<=n(e)).length,a={x:34,y:26,w:290,h:160,xMin:0,xMax:1,yMax:t};return G(`${K(340,236,`高さ1.5の箱に300点を打ち、密度6x(1−x)の山の下に入った点だけを残す。残ったのは約3分の2`)}
    <rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" fill="none" stroke="${j}" />
    ${r.map(([e,t])=>`<circle cx="${N(B(a,e))}" cy="${N(V(a,t))}" r="2" fill="${t<=n(e)?D:O}" />`).join(``)}
    ${U(a,n,M,0,1,2)}
    <line x1="${a.x}" y1="${a.y}" x2="${a.x+a.w}" y2="${a.y}" stroke="${A}" stroke-width="2.4" />
    <text x="${a.x+4}" y="${a.y-6}" font-size="12.4" font-weight="700" fill="${A}">箱の高さ M ＝ 1.5（山の頂上）</text>
    ${[0,1.5].map(e=>`<text x="${a.x-6}" y="${N(V(a,e)+4)}" text-anchor="end" font-size="12.4" fill="${j}">${e}</text>`).join(``)}
    ${H(a,[0,.25,.5,.75,1])}
    <text x="${340/2}" y="230" text-anchor="middle" font-size="12.4" fill="${j}">青 ＝ 山の下で採択 ${i}／橙 ＝ 棄却 ${300-i}</text>
  </svg>`,`横の位置 x は0〜1の一様乱数、高さは0〜1.5の一様乱数です。山 f(x) = 6x(1−x) の下に入った点の x だけを残すと、その x は山の形の分布に従います。残る割合は面積の比 1/1.5 ≈ 0.67（今回は ${i}/300）です。`)}function _i(){let e=[3,5,6,8,13],t=nt(3607),n=1e3,r=[],i=[];for(let a=0;a<n;a++){let n=Array.from({length:5},()=>e[Math.floor(t()*5)]);a<3&&i.push(n),r.push(n.reduce((e,t)=>e+t,0)/5)}let a=[...r].sort((e,t)=>e-t),o=a[24],s=a[974],c=r.reduce((e,t)=>e+t,0)/n,l=Math.sqrt(r.reduce((e,t)=>e+(t-c)**2,0)/(n-1)),u=new Map;r.forEach(e=>{let t=Math.round(e*5);u.set(t,(u.get(t)||0)+1)});let d={x:20,y:132,w:304,h:120,xMin:3,xMax:13,yMax:Math.max(...u.values())},f=(B(d,.2)-B(d,0))*.85,p=(e,t,n,r)=>`
    <text x="20" y="${e}" font-size="12.4" fill="${j}">${n}</text>
    <text x="104" y="${e}" font-size="13.2" fill="${r}">${t.join(`　`)}</text>
    <text x="324" y="${e}" text-anchor="end" font-size="13.2" font-weight="700" fill="${r}">平均 ${I(t.reduce((e,t)=>e+t,0)/5)}</text>`;return G(`${K(340,300,`データ3,5,6,8,13から復元抽出で5個ずつ選び直し、平均を1000回計算した。平均の分布の標準偏差は${P(l)}、小さい順に25番目と975番目は${o}と${s}`)}
    ${p(18,e,`元のデータ`,M)}
    ${i.map((e,t)=>p(42+t*20,e,`作り直し ${t+1}`,D)).join(``)}
    <text x="20" y="102" font-size="12.4" fill="${j}">…これを ${n} 回</text>
    ${[...u.entries()].map(([e,t])=>{let n=e/5,r=n<o||n>s;return`<rect x="${N(B(d,n)-f/2)}" y="${N(V(d,t))}" width="${N(f)}" height="${N(d.y+d.h-V(d,t))}" fill="${r?O:D}" fill-opacity="0.8" />`}).join(``)}
    ${[o,s].map(e=>`<line x1="${N(B(d,e))}" y1="${d.y-4}" x2="${N(B(d,e))}" y2="${d.y+d.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="4 3" /><text x="${N(B(d,e))}" y="${d.y-8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">${e}</text>`).join(``)}
    ${H(d,[3,5,7,9,11,13])}
    <text x="${340/2}" y="294" text-anchor="middle" font-size="12.4" fill="${j}">作り直した標本の平均 ${n} 個／橙 ＝ 両端の2.5%ずつ</text>
  </svg>`,`同じ値が2回選ばれたり、選ばれない値があったりするので、平均は毎回変わります。`)}function vi(){let e=(e,t,n,r,i,a=1.8)=>`<line x1="${N(e)}" y1="${N(t)}" x2="${N(n)}" y2="${N(r)}" stroke="${i}" stroke-width="${a}" marker-end="url(#sem-arrow-${i===A?`r`:`i`})" />`,t=(e,t,n,r)=>`
    <rect x="${e-n/2}" y="${t-14}" width="${n}" height="28" rx="3" fill="#ffffff" stroke="${D}" stroke-width="1.6" />
    <text x="${e}" y="${t+4.5}" text-anchor="middle" font-size="12.3" fill="${M}">${r}</text>`,n=(e,t,n)=>`
    <ellipse cx="${e}" cy="${t}" rx="44" ry="25" fill="#eef2ff" stroke="${D}" stroke-width="1.8" />
    <text x="${e}" y="${t+4.5}" text-anchor="middle" font-size="12.3" font-weight="700" fill="${D}">${n}</text>`,r=(e,t,n,r=D,i=`middle`)=>`<text x="${N(e)}" y="${N(t)}" text-anchor="${i}" font-size="12.3" font-weight="700" fill="${r}">${n}</text>`,i=[{x:48,t:`自習時間`,l:.8},{x:132,t:`宿題提出`,l:.6}],a=[{x:190,t:`語彙`,l:.8},{x:258,t:`読解`,l:.7},{x:326,t:`計算`,l:.6}],o=i.map(n=>{let i=90+(n.x-90)*.45;return`${t(n.x,58,76,n.t)}${e(i,108,n.x,73,D)}${r((i+n.x)/2+(n.x<90?-20:20),96.5,N(n.l))}`}).join(``),s=a.map(n=>{let i=258+(n.x-258)*.45;return`${t(n.x,220,56,n.t)}${e(i,156,n.x,205,D)}${r((i+n.x)/2+(n.x<258?-20:n.x>258?20:16),184.5,N(n.l))}`}).join(``);return G(`${K(360,352,`共分散構造分析のパス図：学習意欲（潜在変数）が自習時間と宿題提出に表れ、学力（潜在変数）が語彙・読解・計算に表れる。学習意欲から学力へ係数0.5の矢印。自習時間と語彙の相関はモデルでは0.8×0.5×0.8＝0.32`)}
    <defs>
      <marker id="sem-arrow-i" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${D}" /></marker>
      <marker id="sem-arrow-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${A}" /></marker>
    </defs>
    <text x="8" y="18" font-size="12.3" fill="${M}">楕円＝潜在変数（直接測れない）</text>
    <text x="8" y="34" font-size="12.3" fill="${M}">四角＝観測変数（実際に測った値）</text>
    ${r(352,54,`測定モデル`,D,`end`)}${r(352,70,`（青の矢印）`,D,`end`)}
    ${o}
    ${n(90,132,`学習意欲`)}
    ${n(258,132,`学力`)}
    ${e(135,132,212,132,A,2.6)}
    ${r(348/2,124,`0.5`,A)}
    ${r(348/2,154,`構造モデル`,A)}
    ${s}
    <line x1="8" y1="252" x2="352" y2="252" stroke="#cbd5e1" stroke-width="1" />
    <text x="8" y="274" font-size="12.3" font-weight="700" fill="${M}">モデルが表す相関（矢印に沿って掛ける）</text>
    <text x="8" y="296" font-size="12.3" fill="${M}">自習時間と語彙：0.8 × 0.5 × 0.8 ＝ 0.32</text>
    <text x="8" y="316" font-size="12.3" fill="${M}">語彙と読解：0.8 × 0.7 ＝ 0.56</text>
    <text x="8" y="340" font-size="12.3" fill="${j}">各四角の誤差（独自因子）は省略</text>
  </svg>`,`こうしてモデルから求めた相関を、データで測った相関と組ごとに比べます。`)}function yi(){let e=[{g:`ある`,q:`量的（金額など）`,a:[`重回帰分析`,`数量化 I 類`]},{g:`ある`,q:`質的（グループ）`,a:[`判別分析・数量化 II 類`,`ロジスティック回帰`]},{g:`ない`,q:`変数を少数にまとめる`,a:[`主成分分析・因子分析`]},{g:`ない`,q:`個体をグループに分ける`,a:[`クラスター分析`]},{g:`ない`,q:`距離や分割表を図にする`,a:[`多次元尺度法`,`対応分析（III 類）`]},{g:`ない`,q:`2組の変数の関連を測る`,a:[`正準相関分析`]},{g:`ない`,q:`仮説のモデルを確かめる`,a:[`共分散構造分析`]}],t=64,n=``,r=``;return e.forEach(e=>{e.g!==r&&(r&&(t+=14),n+=`<text x="8" y="${t+4}" font-size="12.3" font-weight="700" fill="${e.g===`ある`?k:D}">${e.g===`ある`?`目的変数がある：その型は？`:`目的変数がない：何を見たい？`}</text>`,t+=16,r=e.g);let i=e.g===`ある`?k:D;n+=`
      <rect x="8" y="${t}" width="162" height="40" rx="4" fill="#f8fafc" stroke="${i}" stroke-width="1.4" />
      <text x="16" y="${t+40/2+4.5}" font-size="12.3" fill="${M}">${e.q}</text>
      <line x1="172" y1="${t+40/2}" x2="186" y2="${t+40/2}" stroke="${i}" stroke-width="1.6" marker-end="url(#mvc-arrow)" />
      <rect x="190" y="${t}" width="162" height="40" rx="4" fill="#ffffff" stroke="${i}" stroke-width="1.4" />
      ${e.a.map((n,r)=>`<text x="198" y="${t+40/2+4.5+(r-(e.a.length-1)/2)*15}" font-size="12.3" font-weight="700" fill="${i}">${n}</text>`).join(``)}`,t+=48}),G(`${K(360,t+4,`多変量解析の手法の選び方：目的変数があれば、その型（量的か質的か）で重回帰・数量化I類、または判別分析・ロジスティック回帰・数量化II類。目的変数がなければ、何を見たいかで主成分分析・因子分析、クラスター分析、多次元尺度法・対応分析、正準相関分析、共分散構造分析`)}
    <defs><marker id="mvc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${j}" /></marker></defs>
    <rect x="8" y="8" width="344" height="32" rx="4" fill="#fdf4ff" stroke="#c026d3" stroke-width="1.6" />
    <text x="180" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="${M}">当てたい値（目的変数）があるか</text>
    ${n}
  </svg>`,`数量化 I・II 類は説明変数がカテゴリのときの手法、III 類はカテゴリの回答を図にする手法です。`)}function bi(){let e=.3,t=e*.8,n=(1-e)*.05,r=t+n,i=(e,t,n,r,i,a=!1)=>`<rect x="${N(t)}" y="${e}" width="${N(Math.max(n,1.5))}" height="30" fill="${r}" fill-opacity="${i}" stroke="${r}" stroke-width="1.2"${a?` stroke-dasharray="4 3"`:``} />`,a=(e,t,n,r=M,i=`start`,a=!1)=>`<text x="${N(e)}" y="${t}" text-anchor="${i}" font-size="12.4"${a?` font-weight="700"`:``} fill="${r}">${n}</text>`;return G(`${K(360,296,`迷惑メールのベイズ更新：事前分布はスパム0.3・正常0.7。尤度0.8と0.05を掛けると0.24と0.035が残る。合計0.275で割るとスパム${P(t/r)}・正常${P(n/r)}`)}
    ${a(12,26,`① 事前分布：メール全体`,M,`start`,!0)}
    ${i(36,12,336*e,A,.55)}${i(36,12+336*e,336*(1-e),j,.25)}
    ${a(18,56,`スパム 0.3`,`#ffffff`,`start`,!0)}${a(12+336*e+6,56,`正常 0.7`)}
    ${a(12,106,`② × 尤度：2語を含むメールだけ残す`,M,`start`,!0)}
    ${i(116,12,336*e,A,.08,!0)}${i(116,12+336*e,336*(1-e),j,.06,!0)}
    ${i(116,12,336*t,A,.55)}${i(116,12+336*e,336*n,j,.6)}
    ${a(16,164,`0.3×0.8＝${P(t)}`,A,`start`,!0)}${a(12+336*e+4,164,`0.7×0.05＝0.035`,M,`start`,!0)}
    ${a(12,182,`残った合計 ${P(t)}＋0.035＝${r.toFixed(3)}（ベイズの定理の分母）`,j)}
    ${a(12,226,`③ 合計 ${r.toFixed(3)} で割る：事後分布`,M,`start`,!0)}
    ${i(236,12,t/r*336,A,.55)}${i(236,12+t/r*336,n/r*336,j,.6)}
    ${a(18,256,`スパム ${P(t/r)}`,`#ffffff`,`start`,!0)}${a(12+t/r*336-4,284,`正常 ${P(n/r)}`,M,`end`)}
  </svg>`,`帯の幅が確率です。②で点線の部分（2語を含まないメール）は、見たデータと合わないので消えます。残った2本の比 ${P(t)} : 0.035 は③でも変わらず、全体を1に戻すために合計で割るだけです。`)}function xi(){let e=7/10,t=[{a:1,b:1,y:40,name:`弱い事前分布 Beta(1, 1)（一様）`},{a:5,b:5,y:196,name:`強い事前分布 Beta(5, 5)（0.5 のまわり）`}],n=``;return t.forEach(t=>{let r=t.a+7,i=t.b+10-7,a=r/(r+i),o={x:14,y:t.y+16,w:330,h:90,xMin:0,xMax:1,yMax:3.8};n+=`<text x="14" y="${t.y}" font-size="12.4" font-weight="700" fill="${M}">${t.name}</text>
      ${W(o,ye(r,i),.001,.999,D,.25)}
      ${U(o,ye(r,i),D,.001,.999,2)}
      ${U(o,ye(t.a,t.b),j,.001,.999,1.6,`5 4`)}
      <line x1="${N(B(o,e))}" y1="${o.y}" x2="${N(B(o,e))}" y2="${o.y+o.h}" stroke="${A}" stroke-width="1.4" stroke-dasharray="3 3" />
      <line x1="${N(B(o,a))}" y1="${o.y+6}" x2="${N(B(o,a))}" y2="${o.y+o.h}" stroke="${D}" stroke-width="1.6" />
      <text x="${N(B(o,a)-4)}" y="${o.y+4}" text-anchor="end" font-size="12.4" font-weight="700" fill="${D}">事後 Beta(${r}, ${i})・平均 ${P(a)}</text>
      ${H(o,[0,.5,1])}
      <text x="${N(B(o,e))}" y="${o.y+o.h+14}" text-anchor="middle" font-size="12.4" fill="${A}">0.7</text>`}),G(`${K(360,330,`コインを10回投げて7回表。一様な事前分布Beta(1,1)では事後分布Beta(8,4)で平均0.67。0.5のまわりの事前分布Beta(5,5)では事後分布Beta(12,8)で平均0.60と、0.5の側へ引き寄せられる`)}
    <text x="14" y="16" font-size="12.4" fill="${j}">点線＝事前分布　塗り＝事後分布　赤の点線＝最尤推定 0.7</text>
    ${n}
  </svg>`,`横軸は表の確率 p です。同じ「10回中7回」でも、0.5 のまわりに山のある事前分布から始めると、事後分布の山は 0.7 まで動ききりません。`)}function Si(){let e=[{name:`A`,n:50,m:70},{name:`B`,n:5,m:75},{name:`C`,n:40,m:52},{name:`D`,n:4,m:45}].map(e=>{let t=e.n/10**2/(e.n/10**2+1/5**2);return{...e,wgt:t,est:60+t*(e.m-60)}}),t={x:92,y:0,w:256,h:0,xMin:40,xMax:80,yMax:1},n={A:D,B:A,C:k,D:O},r=e.map((e,r)=>{let i=n[e.name],a=44+r*40,o=B(t,e.m),s=B(t,e.est),c=s>o?1:-1;return`<text x="8" y="${a+4.5}" font-size="12.4" font-weight="700" fill="${i}">${e.name}校 ${e.n}人</text>
      <line x1="${N(o+c*7)}" y1="${a}" x2="${N(s-c*8)}" y2="${a}" stroke="${i}" stroke-width="2" marker-end="url(#shr-arrow-${e.name})" />
      <circle cx="${N(o)}" cy="${a}" r="5.5" fill="#ffffff" stroke="${i}" stroke-width="2" />
      <circle cx="${N(s)}" cy="${a}" r="5.5" fill="${i}" />
      ${Math.abs(s-o)<26?`<text x="${N((o+s)/2)}" y="${a-10}" text-anchor="middle" font-size="12" font-weight="700" fill="${i}">${e.m}→${I(e.est)}</text>`:`<text x="${N(o)}" y="${a-10}" text-anchor="middle" font-size="12" fill="${i}">${e.m}</text>
      <text x="${N(s)}" y="${a-10}" text-anchor="middle" font-size="12" font-weight="700" fill="${i}">${I(e.est)}</text>`}`}).join(``),i=44+e.length*40-10;return G(`${K(360,i+44,`4校の平均点を別々に推定した値（白丸）と、階層ベイズで推定した値（塗り）。50人のA校は70から69.3、40人のC校は52から52.7とほとんど動かず、5人のB校は75から68.3、4人のD校は45から52.5へ、全体の平均60点の側へ大きく寄る`)}
    <defs>${Object.entries(n).map(([e,t])=>`<marker id="shr-arrow-${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${t}" /></marker>`).join(``)}</defs>
    <text x="8" y="16" font-size="12.4" fill="${j}">白丸＝学校ごとの平均　塗り＝階層ベイズ</text>
    <line x1="${N(B(t,60))}" y1="22" x2="${N(B(t,60))}" y2="${i}" stroke="${j}" stroke-dasharray="4 3" />
    ${r}
    ${H({...t,y:i-0,h:0},[40,50,60,70,80])}
    <text x="${N(B(t,60))}" y="${i+32}" text-anchor="middle" font-size="12.4" fill="${j}">全体の平均 60</text>
  </svg>`,`点数の標準偏差を10点、学校の平均どうしのばらつきを5点、全体の平均を60点とした図です（実際はこれらもデータから推定します）。推定値は、学校の平均と60点を重み n/(n＋4) で混ぜた値で（4 は、点数の分散 10² を学校間の分散 5² で割った値）、50人のA校は重み0.93、5人のB校は0.56です。75点だったB校は、70点のA校より下になります。`)}function Ci(){let e=20261103,t=()=>(e=(e*1103515245+12345)%2147483648,e/2147483648),n=Array.from({length:60},()=>Math.sqrt(-2*Math.log(t()+1e-12))*Math.cos(2*Math.PI*t())),r=[];n.forEach((e,t)=>r.push((t?r[t-1]:0)+e));let i=(e,t,n,r,i,a,o,s)=>{let c=e=>40+e/59*296,l=e=>t+n-(e-r)/(i-r)*n,u=e.map((e,t)=>`${N(c(t))},${N(l(e))}`).join(` `);return`<text x="8" y="${t-8}" font-size="12.4" font-weight="700" fill="${a}">${o}</text>
      ${s.map(e=>`<line x1="40" y1="${N(l(e))}" x2="336" y2="${N(l(e))}" stroke="${e===0?`#cbd5e1`:`#f1f5f9`}" /><text x="34" y="${N(l(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
      <polyline points="${u}" fill="none" stroke="${a}" stroke-width="1.8" />`},a=Math.floor(Math.min(...r)/2)*2,o=Math.ceil(Math.max(...r)/2)*2,s=[a,Math.round(a/2),0];return G(`${K(350,300,`上：ランダムウォーク。平均の位置が時間とともにさまよい、定常ではない。下：その隣どうしの差。0のまわりを同じ幅で上下する定常な系列になる`)}
    ${i(r,24,110,a,o,D,`元の系列（ランダムウォーク）`,s)}
    ${i(n,172,90,-3,3,k,`差分（隣どうしの差）＝ 誤差 ε だけ`,[-3,0,3])}
    ${[0,20,40,59].map(e=>`<text x="${N(40+e/59*296)}" y="280" text-anchor="middle" font-size="12" fill="${j}">${e+1}</text>`).join(``)}
    <text x="188" y="296" text-anchor="middle" font-size="12" fill="${j}">時点 t（乱数で作った60期）</text>
  </svg>`,`上は乱数で作ったランダムウォークで、時間がたつほど出発点から離れやすくなり、ばらつきが一定になりません。下は同じ系列の差分で、0のまわりを同じ幅で上下します。`)}function wi(){let e=.8,t=.8,n=q(1,6),r=n.map(t=>e**t),i=n.map(t=>t===1?e:0),a=n.map(e=>e===1?t/(1+t*t):0),o=n.map(e=>-((-t)**e)*(1-t*t)/(1-t**(2*(e+1)))),s=(e,t,n,r)=>{let i=n+84/2,a=e=>i-84/2*e,o=e=>t+20+(e-1)*23;return`<rect x="${t}" y="${N(a(.2))}" width="160" height="${N(a(-.2)-a(.2))}" fill="#e2e8f0" fill-opacity="0.7" />
      <line x1="${t}" y1="${i}" x2="${t+160}" y2="${i}" stroke="${j}" />
      ${e.map((e,t)=>{let s=t+1,c=Math.min(a(e),i),l=Math.abs(a(e)-i);return`<rect x="${N(o(s)-14/2)}" y="${N(c)}" width="14" height="${N(Math.max(l,.8))}" fill="${r}" fill-opacity="0.8" />
        <text x="${N(o(s))}" y="${n+84+13}" text-anchor="middle" font-size="11.5" fill="${j}">${s}</text>`}).join(``)}
      <text x="${N(o(1))}" y="${N(c(e[0],a,i))}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${r}">${P(e[0])}</text>`},c=(e,t,n)=>e>=0?t(e)-3:n+12;return G(`${K(360,296,`AR(1)（係数0.8）とMA(1)（係数0.8）のコレログラム。AR(1)は自己相関がゆっくり減り偏自己相関が1期で途切れる。MA(1)は自己相関が1期で途切れ偏自己相関がゆっくり減る`)}
    <text x="120" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${D}">AR(1)　係数 0.8</text>
    <text x="272" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">MA(1)　係数 0.8</text>
    <text x="4" y="36" font-size="12" fill="${M}">自己相関</text>
    <text x="4" y="158" font-size="12" fill="${M}">偏自己相関</text>
    ${s(r,40,44,D)}${s(a,192,44,A)}
    ${s(i,40,166,D)}${s(o,192,166,A)}
    <text x="${360/2}" y="280" text-anchor="middle" font-size="12" fill="${j}">横軸：ラグ k　灰色の帯：±0.2（n＝100 のとき）</text>
  </svg>`,`理論上の値です。AR(1) の自己相関は 0.8、0.64、0.51 と0.8倍ずつ減り、偏自己相関は1期で途切れます。MA(1) は逆で、自己相関が1期（${P(a[0])}）で途切れ、偏自己相関が符号を変えながら減ります。`)}function Ti(){let e=[70,175,280],t=[`t−1`,`t`,`t＋1`],n=(e,t,n,r,i)=>`<circle cx="${e}" cy="${t}" r="21" fill="${r}" stroke="${i}" stroke-width="2" /><text x="${e}" y="${t+5}" text-anchor="middle" font-size="13" font-weight="700" fill="${M}">${n}</text>`;return G(`${K(350,176,`状態空間モデルの構造。上の段の見えない真の水準 μ が1期ずつ前の値から少し動き、各時点で下の段の観測値 y に誤差が乗って現れる`)}
    <defs><marker id="ss-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${j}" /></marker></defs>
    <text x="6" y="22" font-size="12" fill="${D}">見えない状態</text>
    <text x="6" y="146" font-size="12" fill="${k}">観測値</text>
    ${e.map(e=>n(e,50,`μ`,`#eef2ff`,D)).join(``)}
    ${e.map(e=>n(e,120,`y`,`#f0fdfa`,k)).join(``)}
    ${e.map((e,n)=>`<text x="${e}" y="170" text-anchor="middle" font-size="12" fill="${j}">${t[n]}</text>`).join(``)}
    ${[0,1].map(t=>`<line x1="${e[t]+23}" y1="50" x2="${e[t+1]-24}" y2="50" stroke="${j}" stroke-width="1.6" marker-end="url(#ss-arr)" /><text x="${(e[t]+e[t+1])/2}" y="42" text-anchor="middle" font-size="12" fill="${D}">＋w</text>`).join(``)}
    ${e.map(e=>`<line x1="${e}" y1="73" x2="${e}" y2="96" stroke="${j}" stroke-width="1.6" marker-end="url(#ss-arr)" /><text x="${e+8}" y="89" font-size="12" fill="${k}">＋v</text>`).join(``)}
  </svg>`,`上の段の水準 μ は前の期の値に揺らぎ w を足して動き（状態方程式）、各時点の観測値 y は μ に誤差 v が乗ったものです（観測方程式）。見えるのは下の段だけです。`)}function Ei(){let e=[1],t=[0];for(let n=1;n<=8;n++){let r=e[n-1],i=t[n-1];e.push(.8*r+.4*(1-r)),t.push(.8*i+.4*(1-i))}let n=e=>44+e/8*292,r=e=>186-e*160,i=(e,t,i=``)=>`<polyline points="${e.map((e,t)=>`${N(n(t))},${N(r(e))}`).join(` `)}" fill="none" stroke="${t}" stroke-width="2" ${i?`stroke-dasharray="${i}"`:``} />
    ${e.map((e,i)=>`<circle cx="${N(n(i))}" cy="${N(r(e))}" r="3.2" fill="${t}" />`).join(``)}`,a=(e,t,i,a)=>`<text x="${N(n(t)+13)}" y="${N(r(e[t])+a)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i}">${e[t]===1||e[t]===0?e[t]:P(e[t])}</text>`;return G(`${K(350,230,`今日が晴れでも雨でも、何日か先に晴れである確率は 2/3 に近づく`)}
    ${[0,.5,1].map(e=>`<line x1="44" y1="${N(r(e))}" x2="336" y2="${N(r(e))}" stroke="#e2e8f0" /><text x="38" y="${N(r(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <line x1="44" y1="${N(r(2/3))}" x2="336" y2="${N(r(2/3))}" stroke="${M}" stroke-dasharray="4 3" />
    <text x="336" y="${N(r(2/3)-6)}" text-anchor="end" font-size="12" font-weight="700" fill="${M}">2/3</text>
    ${i(e,O)}${i(t,D)}
    ${[1,2,3].map(t=>a(e,t,`#b45309`,-8)).join(``)}
    ${[1,2,3].map(e=>a(t,e,D,17)).join(``)}
    <text x="${N(n(0)+8)}" y="${N(r(1)+4)}" font-size="12" font-weight="700" fill="#b45309">今日が晴れ</text>
    <text x="${N(n(0)+8)}" y="${N(r(0)-6)}" font-size="12" font-weight="700" fill="${D}">今日が雨</text>
    ${q(0,8).map(e=>`<text x="${N(n(e))}" y="202" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="${380/2}" y="222" text-anchor="middle" font-size="12" fill="${j}">何日後か　（縦軸：その日が晴れの確率）</text>
  </svg>`,`今日が晴れなら 1 → 0.8 → 0.72 → 0.688、雨なら 0 → 0.4 → 0.56 → 0.624 と進み、どちらも 2/3（点線）に近づきます。2本の差は1日ごとに 0.4 倍に縮みます。`)}function Di(){let e=(e,t,n,r,i)=>`<circle cx="${e}" cy="${t}" r="20" fill="${i}" stroke="${r}" stroke-width="2" /><text x="${e}" y="${t+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${M}">${n}</text>`,t=(e,t,n)=>`<path d="M${e+n*18},${t-9} C${e+n*46},${t-26} ${e+n*46},${t+26} ${e+n*19},${t+9}" fill="none" stroke="${j}" stroke-width="1.5" marker-end="url(#mf-arr)" /><text x="${e+n*50}" y="${t+4}" text-anchor="${n>0?`start`:`end`}" font-size="12" fill="${j}">1</text>`;return G(`${K(350,236,`左：行き来できない2つの状態。どちらから出発したかで長期の割合が変わる。右：必ず交互に移る2つの状態。A にいる確率が1と0をくり返し、近づかない`)}
    <defs><marker id="mf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${j}" /></marker></defs>
    <text x="88" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">既約でない</text>
    <text x="262" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${A}">周期 2</text>
    <line x1="175" y1="8" x2="175" y2="230" stroke="#e2e8f0" />
    ${e(88,60,`A`,D,`#eef2ff`)}${t(88,60,1)}
    ${e(88,130,`B`,k,`#f0fdfa`)}${t(88,130,1)}
    <text x="40" y="99" text-anchor="middle" font-size="12" fill="${j}">行き来</text>
    <text x="40" y="114" text-anchor="middle" font-size="12" fill="${j}">なし</text>
    ${e(222,92,`A`,D,`#eef2ff`)}${e(302,92,`B`,k,`#f0fdfa`)}
    <path d="M238,80 Q262,60 286,80" fill="none" stroke="${j}" stroke-width="1.5" marker-end="url(#mf-arr)" />
    <path d="M286,104 Q262,124 238,104" fill="none" stroke="${j}" stroke-width="1.5" marker-end="url(#mf-arr)" />
    <text x="262" y="60" text-anchor="middle" font-size="12" fill="${j}">1</text>
    <text x="262" y="134" text-anchor="middle" font-size="12" fill="${j}">1</text>
    <text x="88" y="180" text-anchor="middle" font-size="12" fill="${M}">A から出発 → ずっと A</text>
    <text x="88" y="198" text-anchor="middle" font-size="12" fill="${M}">B から出発 → ずっと B</text>
    <text x="88" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="${A}">出発点で行き先が変わる</text>
    <text x="262" y="180" text-anchor="middle" font-size="12" fill="${M}">A にいる確率</text>
    <text x="262" y="198" text-anchor="middle" font-size="12" fill="${M}">1, 0, 1, 0, 1, …</text>
    <text x="262" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="${A}">どの値にも近づかない</text>
  </svg>`,`左は (1, 0) も (0, 1) も定常分布で、1つに決まりません。右の定常分布は (1/2, 1/2) ですが、A にいる確率はそこへ近づかず揺れ続けます。`)}function Oi(){let e=20261104,t=()=>(e=(e*1103515245+12345)%2147483648,e/2147483648),n=Array.from({length:6},()=>{let e=[0];for(let n=1;n<=100;n++)e.push(e[n-1]+(t()<.5?1:-1));return e}),r=e=>40+e/100*296,i=e=>216/2-e/25*(196/2),a=e=>{let t=q(0,100).map(t=>`${N(r(t))},${N(i(e*Math.sqrt(t)))}`).join(` `),n=q(0,100).map(t=>`${N(r(t))},${N(i(-e*Math.sqrt(t)))}`).join(` `);return`<polyline points="${t}" fill="none" stroke="${A}" stroke-width="1.6" stroke-dasharray="${e===1?``:`4 3`}" /><polyline points="${n}" fill="none" stroke="${A}" stroke-width="1.6" stroke-dasharray="${e===1?``:`4 3`}" />`},o=[D,k,O,`#7c3aed`,j,`#0369a1`];return G(`${K(350,250,`±1 ずつ動くランダムウォークを6本。散らばりは歩数 t の平方根に比例して広がり、100歩で標準偏差10`)}
    ${[-20,-10,0,10,20].map(e=>`<line x1="40" y1="${N(i(e))}" x2="336" y2="${N(i(e))}" stroke="${e===0?`#cbd5e1`:`#f1f5f9`}" /><text x="34" y="${N(i(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${n.map((e,t)=>`<polyline points="${e.map((e,t)=>`${N(r(t))},${N(i(e))}`).join(` `)}" fill="none" stroke="${o[t]}" stroke-width="1.3" stroke-opacity="0.85" />`).join(``)}
    ${a(1)}${a(2)}
    <line x1="46" y1="${N(i(22))}" x2="66" y2="${N(i(22))}" stroke="${A}" stroke-width="1.6" /><text x="70" y="${N(i(22)+4)}" font-size="12" font-weight="700" fill="${A}">±√t（100歩で ±10）</text>
    <line x1="46" y1="${N(i(17.5))}" x2="66" y2="${N(i(17.5))}" stroke="${A}" stroke-width="1.6" stroke-dasharray="4 3" /><text x="70" y="${N(i(17.5)+4)}" font-size="12" font-weight="700" fill="${A}">±2√t</text>
    ${[0,25,50,75,100].map(e=>`<text x="${N(r(e))}" y="222" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="${376/2}" y="242" text-anchor="middle" font-size="12" fill="${j}">歩数 t（乱数で作った6本・縦軸は位置）</text>
  </svg>`,`100歩後の位置は、およそ3本に2本が ±10 の内側、ほとんどが ±20 の内側に入ります。100歩で100進むことはまずありません。`)}function ki(){let e=e=>me(11,e)*me(9,10-e)/me(20,10),t=e(8),n=n=>e(n)<=t+1e-12,r=q(8,10).reduce((t,n)=>t+e(n),0),i=q(1,10).filter(n).reduce((t,n)=>t+e(n),0),a=292/10,o=e=>44+(e-1+.5)*a,s=e=>180-e/.35*150;return G(`${K(350,236,`行計と列計を固定したときの、喫煙者10人中の肺がん有の人数 a の確率。観測の8以上と、反対側の3以下を合わせて両側 p 値 ${i.toFixed(3)}`)}
    ${[0,.1,.2,.3].map(e=>`<line x1="44" y1="${N(s(e))}" x2="336" y2="${N(s(e))}" stroke="${e===0?`#cbd5e1`:`#f1f5f9`}" /><text x="38" y="${N(s(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e.toFixed(1)}</text>`).join(``)}
    ${q(1,10).map(t=>`<rect x="${N(o(t)-a*.36)}" y="${N(s(e(t)))}" width="${N(a*.72)}" height="${N(180-s(e(t)))}" fill="${n(t)?A:D}" fill-opacity="${n(t)?.9:.35}" /><text x="${N(o(t))}" y="196" text-anchor="middle" font-size="12" fill="${t===8?A:j}" font-weight="${t===8?700:400}">${t}</text>`).join(``)}
    <text x="${N(o(8))}" y="${N(s(e(8))-6)}" text-anchor="middle" font-size="12" fill="${A}">${e(8).toFixed(3)}</text>
    <text x="${N(o(3))}" y="${N(s(e(3))-6)}" text-anchor="middle" font-size="12" fill="${A}">${e(3).toFixed(3)}</text>
    <text x="336" y="18" text-anchor="end" font-size="12" font-weight="700" fill="${A}">8 以上：${r.toFixed(3)}</text>
    <text x="48" y="18" text-anchor="start" font-size="12" font-weight="700" fill="${A}">3 以下：${(i-r).toFixed(3)}</text>
    <text x="${380/2}" y="222" text-anchor="middle" font-size="12" fill="${j}">喫煙者10人中の肺がん有の人数 a（観測は 8）</text>
  </svg>`,`赤い棒（観測の 8 と同じかそれより起きにくい表）の確率を足した ${i.toFixed(3)} が両側 p 値です。`)}function Ai(){let e=[{name:`暑い日 40日`,sold:[15,15],not:[5,5]},{name:`涼しい日 40日`,sold:[1,9],not:[3,27]}],t={name:`合わせた 80日`,sold:[16,24],not:[8,32]},n=[...e,t],r=e=>e[0]/(e[0]+e[1]),i=e=>e.sold[0]*e.not[1]/(e.sold[1]*e.not[0]),a=e=>160-e/.6*108,o=(e,t)=>{let n=6+t*116,o=[n+34,n+80],s=[e.sold,e.not].map((e,t)=>`<rect x="${o[t]-15}" y="${N(a(r(e)))}" width="30" height="${N(160-a(r(e)))}" fill="${t===0?O:k}" fill-opacity="0.85" /><text x="${o[t]}" y="${N(a(r(e))-5)}" text-anchor="middle" font-size="12" fill="${M}">${Math.round(r(e)*100)}%</text><text x="${o[t]}" y="176" text-anchor="middle" font-size="12" fill="${j}">${t===0?`売れた`:`売れず`}</text>`).join(``),c=i(e);return`<text x="${n+57}" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="${t===2?A:M}">${e.name}</text>
      <line x1="${n+10}" y1="160" x2="${n+104}" y2="160" stroke="#cbd5e1" />${s}
      <text x="${n+57}" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${t===2?A:M}">オッズ比 ${Math.abs(c-1)<1e-9?`1`:P(c)}</text>`},s=(e,t,n)=>`<rect x="${e-34}" y="${t-15}" width="68" height="30" rx="15" fill="#f8fafc" stroke="${D}" stroke-width="1.6" /><text x="${e}" y="${t+4}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${M}">${n}</text>`;return G(`${K(350,330,`事故があった日の割合。暑い日も涼しい日も、アイスが売れた日と売れなかった日で同じ。合わせると売れた日のほうが高く見える。下は気温だけが両方につながるグラフ`)}
    <text x="${350/2}" y="16" text-anchor="middle" font-size="12" fill="${j}">棒＝事故があった日の割合</text>
    ${n.map(o).join(``)}
    <line x1="10" y1="214" x2="340" y2="214" stroke="#e2e8f0" />
    <line x1="175" y1="244" x2="72" y2="282" stroke="${D}" stroke-width="1.6" /><line x1="175" y1="244" x2="278" y2="282" stroke="${D}" stroke-width="1.6" />
    <line x1="108" y1="290" x2="242" y2="290" stroke="${j}" stroke-dasharray="4 4" /><text x="175" y="306" text-anchor="middle" font-size="12" fill="${j}">辺なし</text>
    ${s(175,238,`気温`)}${s(72,290,`アイス`)}${s(278,290,`事故`)}
  </svg>`,`どちらの気温でも事故の割合はアイスと無関係です。暑い日に「売れた日」が多いため、合わせると関連が現れます（説明のための数字）。下のグラフでは、アイスと事故の間に辺がありません。`)}function ji(){let e=1.2,t=ve(3),n=n=>t(n/e)/e,r=e=>n(11-e),i=e=>1-Math.exp(-e)*(1+e+e*e/2),a=0,o=10;for(let e=0;e<60;e++){let e=(a+o)/2;i(e)<.5?a=e:o=e}let s=2*e,c=a*e,l=3*e,u=2/Math.sqrt(3),d=(e,t,n,r,i)=>{let a={x:22,y:e+22,w:304,h:70,xMin:0,xMax:11,yMax:.25},o=a.y+a.h,s=i.map(e=>{let n=B(a,e.v),r=o+18+e.row*16,i=e.anchor===`end`?-3:e.anchor===`start`?3:0;return`<line x1="${N(n)}" y1="${N(V(a,t(e.v)))}" x2="${N(n)}" y2="${N(r-11)}" stroke="${e.c}" stroke-width="1.6" stroke-dasharray="${e.row===2?``:`4 2`}" />
        <text x="${N(n+i)}" y="${N(r)}" text-anchor="${e.anchor}" font-size="12.4" font-weight="700" fill="${e.c}">${e.name} ${I(e.v)}</text>`}).join(``);return`<text x="${a.x}" y="${e+12}" font-size="13.2" font-weight="700" fill="${r}">${n}</text>
      ${W(a,t,0,11,r,.16)}
      ${U(a,t,r)}
      <line x1="${a.x}" y1="${o}" x2="${a.x+a.w}" y2="${o}" stroke="${j}" stroke-width="1" />
      ${[0,2,4,6,8,10].map(e=>`<text x="${N(B(a,e))}" y="${o+13}" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
      ${s}`},f=j,p=k,m=`#b45309`;return G(`${K(340,316,`右に裾が長い分布では最頻値・中央値・平均の順に右へ並び、左に裾が長い分布では逆に並ぶ`)}
    ${d(0,n,`右に裾が長い（歪度 +${P(u)}）`,D,[{v:s,name:`最頻値`,c:f,row:1,anchor:`end`},{v:c,name:`中央値`,c:p,row:2,anchor:`middle`},{v:l,name:`平均`,c:m,row:1,anchor:`start`}])}
    ${d(158,r,`左に裾が長い（歪度 −${P(u)}）`,A,[{v:11-l,name:`平均`,c:m,row:1,anchor:`end`},{v:11-c,name:`中央値`,c:p,row:2,anchor:`middle`},{v:11-s,name:`最頻値`,c:f,row:1,anchor:`start`}])}
  </svg>`,`最頻値は山の頂点、中央値は面積を半分に分ける点です。平均は長い裾の側の大きく外れた値に引っ張られ、右に裾が長いと<strong>最頻値 ＜ 中央値 ＜ 平均</strong>、左に裾が長いと逆の順になります。ただしこの並びは多くの分布で見られる目安で、歪度の符号から必ず言えるわけではありません。`)}function Mi(){let e=Array.from({length:21},(e,t)=>-2+t*.2),t=e.map(e=>e*e),n=e.reduce((e,t)=>e+t,0)/e.length,r=t.reduce((e,t)=>e+t,0)/t.length,i=e.reduce((e,i,a)=>e+(i-n)*(t[a]-r),0),a=Math.abs(i)<1e-12?0:i/Math.sqrt(e.reduce((e,t)=>e+(t-n)**2,0)*t.reduce((e,t)=>e+(t-r)**2,0)),o=e=>34+(e+2.2)/4.4*292,s=e=>160-(e+.2)/4.4*134,c=e.map((e,n)=>`<circle cx="${N(o(e))}" cy="${N(s(t[n]))}" r="3.4" fill="${D}" fill-opacity="0.85" />`).join(``);return G(`${K(340,196,`Y = X² の点は放物線にのり、Y は X で決まるのに、相関係数は 0 になる`)}
    <text x="34" y="14" font-size="13" font-weight="700" fill="${D}">Y = X²（X は 0 を中心に左右対称）　r = ${P(a)}</text>
    <line x1="${N(o(0))}" y1="26" x2="${N(o(0))}" y2="160" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${N(o(0)+4)}" y="36" font-size="12" fill="${j}">x̄</text>
    <line x1="34" y1="${N(s(r))}" x2="326" y2="${N(s(r))}" stroke="${j}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="326" y="${N(s(r)-5)}" text-anchor="end" font-size="12" fill="${j}">ȳ</text>
    <line x1="34" y1="160" x2="326" y2="160" stroke="${j}" stroke-width="1" />
    <line x1="34" y1="26" x2="34" y2="160" stroke="${j}" stroke-width="1" />
    ${[-2,-1,0,1,2].map(e=>`<text x="${N(o(e))}" y="174" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${[0,1,2,3,4].map(e=>`<text x="28" y="${N(s(e)+4)}" text-anchor="end" font-size="12" fill="${j}">${e}</text>`).join(``)}
    <text x="${360/2}" y="192" text-anchor="middle" font-size="12" fill="${j}">横軸 X／縦軸 Y</text>
    ${c}
  </svg>`,`Y は X で完全に決まるのに、右上・左下（積が正）の点と左上・右下（積が負）の点が打ち消し合い、共分散も r も 0 になります。r が測るのは直線の関係だけです。`)}function Ni(){let e=[{name:`男性`,p:.6,m:170,v:36,c:D},{name:`女性`,p:.4,m:157,v:25,c:A}],t=e.reduce((e,t)=>e+t.p*t.m,0),n=e.reduce((e,t)=>e+t.p*t.v,0),r=e.reduce((e,n)=>e+n.p*(n.m-t)**2,0),i={x:18,y:40,w:304,h:130,xMin:135,xMax:190,yMax:.042},a=i.y+i.h,o=t=>e.reduce((e,n)=>e+n.p*R(t,n.m,Math.sqrt(n.v)),0),s=e.map(e=>{let t=t=>e.p*R(t,e.m,Math.sqrt(e.v));return`${W(i,t,i.xMin,i.xMax,e.c,.16)}${U(i,t,e.c)}`}).join(``),c=e.map((e,t)=>{let n=Math.sqrt(e.v),r=V(i,e.p*R(e.m+n,e.m,n))-2,a=B(i,e.m-n),o=B(i,e.m+n),s=t===0?o+4:a-4;return`<line x1="${N(a)}" y1="${N(r)}" x2="${N(o)}" y2="${N(r)}" stroke="${e.c}" stroke-width="2.4" />
      <text x="${N(s)}" y="${N(r+4)}" text-anchor="${t===0?`start`:`end`}" font-size="12" font-weight="700" fill="${e.c}">${e.name} σ²=${e.v}</text>`}).join(``),l=e.map((e,n)=>{let r=a+30+n*18,o=B(i,e.m),s=B(i,t),c=e.m-t,l=s+(o<s?-1:1)*0;return`<line x1="${N(o)}" y1="${N(r)}" x2="${N(l)}" y2="${N(r)}" stroke="${e.c}" stroke-width="2" />
      <circle cx="${N(o)}" cy="${N(r)}" r="3" fill="${e.c}" />
      <text x="${N(n===0?o+6:o-6)}" y="${N(r+4)}" text-anchor="${n===0?`start`:`end`}" font-size="12" font-weight="700" fill="${e.c}">差 ${c>0?`+`:`−`}${I(Math.abs(c))}</text>`}).join(``);return G(`${K(340,262,`男性と女性の身長の分布を比率で重ねた図。群内のばらつきは各山の幅、群間のばらつきは各群の平均と全体平均の差`)}
    <text x="${i.x}" y="14" font-size="13" font-weight="700" fill="${M}">身長（cm）：山の面積＝比率</text>
    ${s}
    ${U(i,o,M,i.xMin,i.xMax,1.4,`4 3`)}
    ${c}
    <line x1="${i.x}" y1="${a}" x2="${i.x+i.w}" y2="${a}" stroke="${j}" stroke-width="1" />
    ${[140,150,160,170,180,190].map(e=>`<text x="${N(B(i,e))}" y="${a+14}" text-anchor="middle" font-size="12" fill="${j}">${e}</text>`).join(``)}
    ${e.map(t=>`<line x1="${N(B(i,t.m))}" y1="${N(V(i,t.p*R(t.m,t.m,Math.sqrt(t.v))))}" x2="${N(B(i,t.m))}" y2="${N(a+30+(t===e[0]?0:18))}" stroke="${t.c}" stroke-width="1" stroke-dasharray="3 2" />`).join(``)}
    <line x1="${N(B(i,t))}" y1="${i.y}" x2="${N(B(i,t))}" y2="${a+54}" stroke="${M}" stroke-width="1.6" />
    <text x="${i.x+i.w}" y="14" text-anchor="end" font-size="12" font-weight="700" fill="${M}">黒線＝全体平均 ${I(t)}</text>
    ${l}
    <text x="${i.x}" y="256" font-size="12" fill="${j}">点線＝全員を合わせた分布</text>
  </svg>`,`山の幅（横棒は平均±σ）が群内のばらつき、各群の平均と全体平均の差が群間のばらつきです。比率で重み付けて平均すると、群内 ${I(n)}、群間 ${P(r)}、合わせて全体の分散 ${P(n+r)} になります。`)}var Pi={"f-pmf":Te,"f-pdf":Ee,"f-density-over-1":De,"f-survival":Oe,"f-same-moments":ke,"f-skew-mean-median":ji,"f-zero-corr":Mi,"f-total-var":Ni,"f-linear-transform":Ae,"f-binomial":je,"f-uniform":wr,"f-bernoulli":Tr,"f-hypergeo":Er,"f-poisson":Pe,"f-poisson-slice":Me,"f-poisson-binom":Ne,"f-continuity":Fe,"f-geometric":Ie,"f-exponential":ze,"f-wait-total":Ve,"f-ratio-dist":He,"f-lognormal":Ue,"f-cauchy":We,"f-normal-areas":Ge,"f-normal-params":Ke,"f-standardize":qe,"f-normal-affine":Je,"f-normal-plus":Ye,"f-clt-coin":Xe,"f-bayes-tree":Qe,"f-factory-tree":Ze,"f-venn3":tt,"f-dice-venn":et,"f-pass-grid":$e,"f-overfit":lt,"f-bivariate":ut,"f-cov-matrix":ft,"f-transform-strips":dt,"f-conditional":pt,"f-max-shift":mt,"f-mahalanobis":ht,"f-uncorr-dependent":vt,"f-fold-square":yt,"f-wait-pair":bt,"f-shear-area":xt,"f-shear-half":St,"f-max-cdf":wt,"f-gev-types":Et,"f-return-level":Tt,"f-marginal":Dt,"f-linear-uv":gt,"f-independent-slices":_t,"f-min-parts":Ot,"f-lln":kt,"f-mean-narrow":At,"f-dist-family":jt,"f-noncentral-t":Mt,"f-chi2-tail":Lt,"f-t-tail":Gt,"f-t-fold":qt,"f-df-three":Jt,"f-t-scale":Yt,"f-rcbd-layout":Xt,"f-rcbd-ss":Zt,"f-f-tail":Kt,"f-order-stats":Qt,"f-order-split":$t,"f-median-spread":en,"f-var-ratio-ci":tn,"f-poisson-test":Pn,"f-gof-dice":Rt,"f-corr-crit":Vt,"f-fisher-z":Wt,"f-quantile":nn,"f-nminus1":rn,"f-ci-z":an,"f-ci-t":on,"f-ci-coverage":sn,"f-ci-chi2":cn,"f-ci-chi2-flip":ln,"f-ci-prop-n":dn,"f-ci-exact":un,"f-ci-diff":fn,"f-paired":pn,"f-one-sided":mn,"f-wald-coverage":hn,"f-jackknife":gn,"f-np-region":Dn,"f-ump-power":On,"f-three-tests":kn,"f-canonical-disc":An,"f-ci-ad":_n,"f-power-design":vn,"f-power-curve":yn,"f-wls":bn,"f-lasso-ridge":xn,"f-logit-age":Sn,"f-logit-probit":Cn,"f-nn-layers":wn,"f-suff-poisson":Tn,"f-median-cdf":En,"f-likelihood":Fn,"f-estimator-flow":In,"f-likelihood-peak":Ln,"f-likelihood-trouble":Rn,"f-mm-vs-mle":zn,"f-darts":Bn,"f-variance-estimators":Vn,"f-consistency":Hn,"f-mean-vs-median":Un,"f-info-sharpness":Wn,"f-estimator-classes":Gn,"f-weekend-slope":qn,"f-reject":Jn,"f-ci-test":Yn,"f-ttest-one":Xn,"f-mh-path":nr,"f-gibbs-path":rr,"f-signed-rank":ar,"f-kw-ranks":or,"f-rank-scatter":sr,"f-chi2-test":Zn,"f-f-test":Qn,"f-pred-interval":cr,"f-joint-mosaic":lr,"f-pvalue":ur,"f-anova":dr,"f-dendrogram":pr,"f-linkage":mr,"f-kmeans-steps":gr,"f-elbow":vr,"f-timeseries":yr,"f-ts-diff":Ci,"f-ts-acf":wi,"f-state-space":Ti,"f-markov-converge":Ei,"f-markov-fail":Di,"f-random-walk":Oi,"f-periodogram":Dr,"f-km":br,"f-hazard-shapes":xr,"f-cox-ph":Sr,"f-fisher-exact":ki,"f-cond-indep":Ai,"f-montecarlo":Cr,"f-loglik":Nr,"f-loglik-mix":Or,"f-mle-sampling":kr,"f-sqrtn":Ar,"f-logit-interval":jr,"f-delta-slope":Mr,"f-qq":Pr,"f-rank-ab":jn,"f-test-choice":Mn,"f-interaction":Nn,"f-factor-path":()=>Fr(!1),"f-factor-vs-pca":()=>Fr(!0),"f-factor-rotation":Lr,"f-strata-cluster":Rr,"f-mds":zr,"f-lda":Br,"f-qda":Jr,"f-cook":Ur,"f-resid":Wr,"f-pca-scree":Kr,"f-pca-loading":qr,"f-cv-grid":Vr,"f-aic-optimism":Hr,"f-roc":Yr,"f-biasvar":Xr,"f-dag-basic":Qr,"f-dsep-practice":ri,"f-simpson":ii,"f-dag-front":$r,"f-dag-iv":ei,"f-frontdoor-calc":ti,"f-mediation":ni,"f-ca":ui,"f-ca-profile":ci,"f-mds-steps":li,"f-sem-path":vi,"f-mv-choose":yi,"f-bayes-spam":bi,"f-conjugate-coin":xi,"f-shrinkage":Si,"f-memoryless-geo":fi,"f-negbin-strip":di,"f-memoryless-cont":pi,"f-em":mi,"f-inverse-cdf":hi,"f-rejection":gi,"f-bootstrap":_i},Fi=11.05,Ii=316;function Li(e){let t=e.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);if(!t)return e;let n=Fi*+t[1]/Ii;return e.replace(/font-size="([\d.]+)"/g,(e,t)=>+t<n?`font-size="${n.toFixed(1)}"`:e)}var Ri=Object.fromEntries(Object.entries(Pi).map(([e,t])=>[e,()=>Li(t())])),Y=[{id:`1.1-probability`,updatedAt:`2026-11-06`,title:`確率の公理と包除原理`,chapter:1,description:`コルモゴロフの公理・補事象・包除原理で、確率論の数学的基礎を学びます。`,content:`💡 **このモジュールで学ぶこと**

「サイコロで偶数か3の倍数が出る確率は？」を正確に解くための土台として、確率が守るルール（**コルモゴロフの公理**）と、重なりのある事象を足すときのルール（**包除原理**）を学びます。

---

### 1. コルモゴロフの公理：確率が守る3つのルール

まず、サイコロを1回振る場面で言葉をそろえます。

| 用語 | 意味 | サイコロの例 |
|---|---|---|
| 標本空間 $\\Omega$ | 起こりうる結果の全体 | $\\{1, 2, 3, 4, 5, 6\\}$ |
| 事象 | 標本空間の一部 | 偶数 $A = \\{2, 4, 6\\}$ |
| 和事象 $A \\cup B$ | $A$ または $B$ | 偶数か3の倍数 $\\{2, 3, 4, 6\\}$ |
| 積事象 $A \\cap B$ | $A$ かつ $B$ | 偶数かつ3の倍数 $\\{6\\}$ |
| 補事象 $A^c$ | $A$ が起きない | 奇数 $\\{1, 3, 5\\}$ |
| 空事象 $\\emptyset$ | 何も含まない | 7が出る |

確率 $P$ は、次の3つを満たすものと決めます。これが**コルモゴロフの公理**です。

1. **公理1（非負性）**：どの事象 $A$ でも $P(A) \\geq 0$
2. **公理2（全体は1）**：$P(\\Omega) = 1$
3. **公理3（加法性）**：$A$ と $B$ が排反（同時に起きない）なら $P(A \\cup B) = P(A) + P(B)$

公理3は、厳密には排反な事象が無限個あっても成り立つ形（可算加法性）で置かれます。この3つから、よく使う性質が導けます。

- **空事象の確率は0**：$A$ と $\\emptyset$ は排反で $A \\cup \\emptyset = A$ なので、公理3より $P(A) = P(A) + P(\\emptyset)$。よって $P(\\emptyset) = 0$
- **補事象の確率**：$A$ と $A^c$ は排反で $A \\cup A^c = \\Omega$ なので、公理2と3より $P(A) + P(A^c) = 1$。よって $P(A^c) = 1 - P(A)$

🎯 **押さえどころ**：$P(A^c) = 1 - P(A)$ は最もよく使う公式の1つです。「少なくとも1回」のように直接数えにくい確率は、1回も起きない確率を1から引いて求めます。

---

### 2. 包除原理：重なりを二重に数えない

クラス40人のうち、数学が得意な人が20人、英語が得意な人が15人、両方得意な人が5人います。「少なくとも一方が得意な人」は $20 + 15 = 35$ 人ではありません。両方得意な5人を二重に数えているので、$20 + 15 - 5 = 30$ 人です。確率でも同じで、この「足して、重なりを引く」計算を**包除原理**（Inclusion-Exclusion Principle）と呼びます。

$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$

冒頭の問いでは、偶数が $P(A) = 3/6$、3の倍数が $P(B) = 2/6$、両方（6の目）が $P(A \\cap B) = 1/6$ なので、$P(A \\cup B) = 3/6 + 2/6 - 1/6 = 2/3$ です。図で偶数か3の倍数の目を数えても4つです。$A$ と $B$ が排反なら $P(A \\cap B) = 0$ で、公理3の式に戻ります。

[[f-dice-venn]]

#### 3つの事象の場合

2つずつの重なりを引くと、3つ全部が重なる部分を引きすぎるので、最後に1回足し戻します。

$$\\begin{aligned} &P(A \\cup B \\cup C) \\\\ &= P(A) + P(B) + P(C) \\\\ &\\quad - P(A \\cap B) - P(B \\cap C) \\\\ &\\quad - P(A \\cap C) + P(A \\cap B \\cap C) \\end{aligned}$$

[[f-venn3]]

#### ド・モルガンの法則

「$A$ も $B$ も起きない」は「$A$ が起きない、かつ $B$ が起きない」と同じです。サイコロでは $A^c \\cap B^c = \\{1, 3, 5\\} \\cap \\{1, 2, 4, 5\\} = \\{1, 5\\}$ で、上の図の灰色の部分です。「どちらか一方でも起きない」は「$A$ が起きない、または $B$ が起きない」と同じです。

$$(A \\cup B)^c = A^c \\cap B^c$$

$$(A \\cap B)^c = A^c \\cup B^c$$

🎯 **使いどころ**：「少なくとも一方が起きる」確率は、補事象と組み合わせて $P(A \\cup B) = 1 - P(A^c \\cap B^c)$ と求められます。サイコロでは $1 - 2/6 = 2/3$ で、包除原理と同じ答えです。`,keyFormulas:[{label:`補事象`,formula:`P(A^c) = 1 - P(A)`},{label:`包除原理（2事象）`,formula:`\\begin{aligned} &P(A \\cup B) \\\\ &= P(A) + P(B) - P(A \\cap B) \\end{aligned}`},{label:`包除原理（3事象）`,formula:`\\begin{aligned} &P(A \\cup B \\cup C) \\\\ &= P(A)+P(B)+P(C) \\\\ &\\quad -P(A\\cap B)-P(B\\cap C) \\\\ &\\quad -P(A\\cap C)+P(A\\cap B\\cap C) \\end{aligned}`}],quiz:[{id:`p1-11`,question:`コルモゴロフの確率の公理から導かれる性質として正しいものはどれか？`,options:[`空事象の確率は $P(\\emptyset) = 0$ が成り立つ`,`$P(A \\cup B) = P(A) + P(B)$ がすべての事象 $A, B$ で成立する`,`$P(A \\cap B) = P(A) \\cdot P(B)$ がすべての事象 $A, B$ で成立する`,`$P(A) \\geq P(B)$ ならば $A \\supseteq B$ が必ず成立する`],correctAnswer:0,explanation:`公理3（加法性）から $A$ と $\\emptyset$ は互いに排反なので $P(A) + P(\\emptyset) = P(A \\cup \\emptyset) = P(A)$、よって $P(\\emptyset) = 0$ が導かれる。選択肢2は排反な場合にのみ成立（一般には $-P(A \\cap B)$ が必要）。選択肢3は一般には成り立たない（サイコロで $A = B =$ 偶数なら左辺 $1/2$、右辺 $1/4$）。選択肢4も成り立たない（$A = \\{1, 2\\}$、$B = \\{6\\}$）。`},{id:`p1-12`,question:`10枚のコインを同時に投げるとき、少なくとも1枚が表になる確率として正しいものはどれか（各コインの表裏は等確率）？`,options:[`$\\left(\\dfrac{1}{2}\\right)^{10}$`,`$1 - \\left(\\dfrac{1}{2}\\right)^{10}$`,`$\\dfrac{10}{2^{10}}$`,`$\\dfrac{10 \\cdot 2^9}{2^{10}}$`],correctAnswer:1,explanation:`表裏の出方は $2^{10} = 1024$ 通りでどれも等確率、そのうち「1枚も表が出ない（全部裏）」は1通りなので、その確率は $(1/2)^{10}$。よって、少なくとも1枚表 $= 1 - (1/2)^{10} \\approx 0.999$。「少なくとも1回」は、このように補事象から求めるほうが簡単です。`},{id:`p1-13`,question:`$P(A) = 0.4$, $P(B) = 0.3$, $P(A \\cap B) = 0.1$ のとき、$P(A \\cup B)$ はいくらか？`,options:[`$0.12$`,`$0.5$`,`$0.6$`,`$0.7$`],correctAnswer:2,explanation:`包除原理 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.4 + 0.3 - 0.1 = 0.6$ です。両方が同時に起きる確率（$0.1$）を引かないと二重計算になります。`},{id:`p1-4`,question:`クラス30人で、読書が好きな人18人・音楽が好きな人12人・両方好きな人6人のとき、少なくともどちらか一方が好きな人の割合はいくらか？`,options:[`$24/30$`,`$30/30$`,`$12/30$`,`$18/30$`],correctAnswer:0,explanation:`包除原理 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ より $18/30 + 12/30 - 6/30 = 24/30$ です。単純に足すと両方が好きな6人を二重に数えてしまうため、引く必要があります。`},{id:`p1-16`,question:`標本空間 $\\Omega$ とはどのような集合か？`,options:[`実験で最も確率が高い結果だけの集合`,`実験で起こりうるすべての結果の集合`,`確率が0より大きい結果の集合`,`実際に観測された結果の集合`],correctAnswer:1,explanation:`標本空間 $\\Omega$ は「その実験で起こりうるすべての結果」の集合です。例えばサイコロ投げでは $\\Omega = \\{1,2,3,4,5,6\\}$。コルモゴロフの公理2では $P(\\Omega) = 1$（必ずどれかが起きる）が要請されます。`},{id:`p1-17`,question:`公理1「$P(A) \\geq 0$」が意味することとして正しいものはどれか？`,options:[`確率は整数でなければならない`,`確率は必ず1より小さい`,`確率は負にならない（0以上）`,`確率は必ず0か1のどちらか`],correctAnswer:2,explanation:`公理1は「確率は非負（0以上）」を要請します。「まったく起こらない」に対応するのが確率0で、負の確率は意味を持ちません。確率が1を超えないことも、$P(A) = 1 - P(A^c)$ と $P(A^c) \\geq 0$ から導かれます。`},{id:`p1-18`,question:`ド・モルガンの法則 $(A \\cup B)^c$ と等しい集合はどれか？`,options:[`$A \\cap B$`,`$A^c \\cup B$`,`$A^c \\cup B^c$`,`$A^c \\cap B^c$`],correctAnswer:3,explanation:`ド・モルガンの法則：$(A \\cup B)^c = A^c \\cap B^c$（「『AまたはB』ではない」＝「AでもなくBでもない」）です。確率では $P(A^c \\cap B^c) = 1 - P(A \\cup B)$ として使います。`},{id:`p1-19`,question:`互いに排反な事象 $A$, $B$ のとき $P(A \\cup B)$ はどうなるか？`,options:[`$P(A) + P(B)$`,`$P(A) - P(B)$`,`$P(A) \\cdot P(B)$`,`$P(A) + P(B) - P(A \\cap B)$`],correctAnswer:0,explanation:`排反な事象では $P(A \\cap B) = 0$ なので、包除原理 $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ が $P(A) + P(B)$ になります。これはコルモゴロフの公理3そのものです。`},{id:`p1-20`,question:`$P(A) = 0.6$、$P(B) = 0.5$、$P(A \\cup B) = 0.8$ のとき、$P(A \\cap B)$ はいくらか？`,options:[`$0.1$`,`$0.2$`,`$0.3$`,`$0.4$`],correctAnswer:2,explanation:`包除原理を変形すると $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.6 + 0.5 - 0.8 = 0.3$ です。包除原理は逆方向にも使えます。`},{id:`p1-21`,question:`3事象 $A$, $B$, $C$ が互いに排反（どの2つも同時に起きない）なとき、$P(A \\cup B \\cup C)$ はどうなるか？`,options:[`$1 - P(A^c) \\cdot P(B^c) \\cdot P(C^c)$`,`$P(A) \\cdot P(B) \\cdot P(C)$`,`$P(A) + P(B) + P(C) - P(A \\cap B \\cap C)$`,`$P(A) + P(B) + P(C)$`],correctAnswer:3,explanation:`どの2つも排反なら $P(A \\cap B) = P(B \\cap C) = P(A \\cap C) = P(A \\cap B \\cap C) = 0$ なので、3事象の包除原理が $P(A) + P(B) + P(C)$ になります。コルモゴロフの公理3（加法性）を3事象に当てはめた結果です。`}]},{id:`1.2-conditional`,updatedAt:`2026-11-07`,title:`条件付き確率と統計的独立`,chapter:1,description:`条件付き確率の定義・乗法定理・統計的独立で、「前提が変わると確率が変わる」仕組みを学びます。`,content:`💡 **このモジュールで学ぶこと**

「天気予報は降水確率30%」でも朝から空が曇っていたら、あなたの感じる雨の確率は30%より高くなるはずです。このように「ある情報が得られたとき、確率がどう変わるか」を数学にしたのが**条件付き確率**です。また、コインを何度投げても前の結果が次に影響しないように「情報が確率を変えない」状態を**統計的独立**と呼びます。この2つは全確率の定理・ベイズの定理（どちらも次のモジュール[全確率の定理とベイズの定理](/stats-pre1/1.3-total-prob/)で学びます）の直接の土台です。

---

### 1. 条件付き確率：「前提が変わると確率も変わる」

あるクラスで男子20人・女子20人が試験を受けました。合格者は30人で、うち女子は18人でした。無作為に選んだ1人が「合格者だった」とわかったとき、その人が女子である確率は？

全体で見ると女子は50%ですが、「合格者の中での女子の割合」は $18/30 = 60\\%$ です。「合格者」という情報が確率を変えました。これが**条件付き確率**（Conditional Probability）です。

[[f-pass-grid]]

$$P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} \\quad (P(A) > 0)$$

$P(B \\mid A)$ は「$A$ が起きたという条件のもとで $B$ が起きる確率」と読みます。縦棒「$|$」は「〜が与えられたとき（given that）」を意味します。図の例では $A$＝合格、$B$＝女子で、$P(A)$ で割ることが合格者だけに絞ることに当たります。

この定義を変形すると**乗法定理**が得られます：

$$P(A \\cap B) = P(B \\mid A) \\cdot P(A) = P(A \\mid B) \\cdot P(B)$$

「$A$ と $B$ が同時に起きる確率」＝「$A$ が起きる確率」×「$A$ のもとで $B$ が起きる確率」という分解です。例では $18/40 = (30/40) \\times (18/30)$ です。

---

### 2. 統計的独立：「知っても確率が変わらない」

条件付き確率の定義から自然に「$A$ を知っても $B$ の確率が変わらない」状態を定義できます。

コインを2回投げます。1回目の結果は2回目の確率に何も影響しません。1回目が表（事象 $A$）でも裏でも、2回目が表（事象 $B$）になる確率は常に $1/2$ です。これを**統計的独立**（Statistical Independence）と呼びます。

$$A \\text{ と } B \\text{ が独立} \\iff P(A \\cap B) = P(A) \\cdot P(B)$$

条件付き確率の式に代入すると $P(B \\mid A) = P(B)$ となり、「$A$ を知っても $B$ の確率が変わらない」ことと同値です。節1のクラスは $P(\\text{女子} \\mid \\text{合格}) = 0.6 \\neq P(\\text{女子}) = 0.5$ なので独立ではありません（独立なら合格者30人のうち女子は15人）。

3つ以上の事象が「互いに独立」とは、どの2つ・どの3つ…をとっても、同時に起きる確率がそれぞれの確率の積になることです。

📖 **「排反」と「独立」の混同に注意**

| | 排反 | 独立 |
|---|---|---|
| 意味 | 同時には起きない | 知っても確率が変わらない |
| 式 | $P(A \\cap B) = 0$ | $P(B \\mid A) = P(B)$ |
| 例 | サイコロ1回で「1」と「2」 | コイン2回の「1回目が表」と「2回目が表」 |

$P(A) > 0$ かつ $P(B) > 0$ のとき、排反と独立は**同時に成立しません**。排反なら $P(A \\cap B) = 0$ ですが、独立なら $P(A \\cap B) = P(A) \\cdot P(B) > 0$ となり矛盾します。`,keyFormulas:[{label:`条件付き確率`,formula:`P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}`},{label:`乗法定理`,formula:`P(A \\cap B) = P(B \\mid A) \\cdot P(A)`},{label:`統計的独立`,formula:`P(A \\cap B) = P(A) \\cdot P(B)`}],quiz:[{id:`p1-1`,question:`条件付き確率 $P(B \\mid A)$ の定義として正しいものはどれか？`,options:[`$P(A) \\cdot P(B)$`,`$\\dfrac{P(A \\cap B)}{P(A)}$`,`$\\dfrac{P(A \\cap B)}{P(B)}$`,`$P(A) + P(B)$`],correctAnswer:1,explanation:`条件付き確率は「$A$ と $B$ が同時に起きる確率」を「$A$ が起きる確率」で割ったものです。$P(A)$ で割ることで「$A$ が起きた世界を全体として見直す」操作になります。`},{id:`p1-14`,question:`$P(A) = 0.5$, $P(B \\mid A) = 0.6$ のとき $P(A \\cap B)$ はいくらか？`,options:[`$0.5$`,`$0.8$`,`$0.1$`,`$0.3$`],correctAnswer:3,explanation:`乗法定理 $P(A \\cap B) = P(B \\mid A) \\times P(A) = 0.6 \\times 0.5 = 0.3$ です。条件付き確率の定義 $P(B \\mid A) = P(A \\cap B)/P(A)$ を変形した形です。`},{id:`p1-3`,question:`事象 $A$ と $B$ が統計的に独立である条件として正しいものはどれか？`,options:[`$P(B \\mid A) = P(A)$`,`$P(A \\cap B) = 0$`,`$P(A \\cup B) = P(A) + P(B)$`,`$P(A \\cap B) = P(A) \\cdot P(B)$`],correctAnswer:3,explanation:`独立の定義は $P(A \\cap B) = P(A) \\cdot P(B)$ です。$P(A \\cap B) = 0$ は「排反」の条件であり、独立とは異なります。また独立なら $P(B \\mid A) = P(B)$（$A$ ではなく $B$）になります。`},{id:`p1-8`,question:`互いに排反な2つの事象 $A$, $B$（$P(A)>0$, $P(B)>0$）は統計的独立と言えるか？`,options:[`言えない（排反と独立は別の概念）`,`場合による`,`$P(A)=P(B)$ のときのみ言える`,`言える（排反なら独立）`],correctAnswer:0,explanation:`排反は $P(A \\cap B) = 0$、独立は $P(A \\cap B) = P(A) \\cdot P(B) > 0$（$P(A), P(B)>0$ のとき）を意味するので矛盾します。排反な事象は「片方が起きると、もう片方は絶対起きない」のですから、むしろ強い依存関係があります。`},{id:`p1-9`,question:`事象 $A$, $B$, $C$ が互いに独立なとき、$P(A \\cap B \\cap C)$ はどう表されるか？`,options:[`$P(A) \\cdot P(B)$`,`$P(A) \\cdot P(B) \\cdot P(C)$`,`$P(A \\cup B \\cup C)$`,`$P(A) + P(B) + P(C)$`],correctAnswer:1,explanation:`「互いに独立」は、どの2つについても積の式が成り立ち、さらに3つについても $P(A \\cap B \\cap C) = P(A) \\cdot P(B) \\cdot P(C)$ が成り立つことです。2つずつの独立だけでは、3つの積の式は導けません。`},{id:`p1-15`,question:`標本空間 $\\Omega = \\{1,2,3,4,5,6\\}$ でサイコロを振るとき、事象 $A=\\{2,4,6\\}$（偶数）と事象 $B=\\{3,4,5,6\\}$（3以上）は独立か？`,options:[`独立（$P(A \\cap B) = P(A)P(B)$ が成立）`,`独立でない（成立しない）`,`排反なので独立`,`情報不足で判断できない`],correctAnswer:0,explanation:`$P(A) = 1/2$, $P(B) = 4/6 = 2/3$, $P(A \\cap B) = P(\\{4,6\\}) = 2/6 = 1/3$。$P(A) \\cdot P(B) = 1/2 \\times 2/3 = 1/3 = P(A \\cap B)$ が成立するため独立です。直感と異なりますが、計算で確認することが重要です。`},{id:`p1-22`,question:`$P(A) = 0.6$、$P(A \\cap B) = 0.3$ のとき $P(B \\mid A)$ はいくらか？`,options:[`$0.5$`,`$0.3$`,`$0.9$`,`$0.18$`],correctAnswer:0,explanation:`$P(B \\mid A) = P(A \\cap B) / P(A) = 0.3 / 0.6 = 0.5$ です。条件付き確率は「$A$ が起きた世界の中での $B$ の割合」であり、$P(A \\cap B)$ を $P(A)$ で割って $A$ の中での割合に直しています。`},{id:`p1-23`,question:`2つのサイコロを振るとき、1つ目が4（事象 $A$）、2つ目が3（事象 $B$）として、$P(B \\mid A)$ はいくらか？`,options:[`$1/12$`,`$1/6$`,`$1/2$`,`$1/36$`],correctAnswer:1,explanation:`2つのサイコロは独立なので、1つ目の結果は2つ目に影響しません。$P(B \\mid A) = P(B) = 1/6$ です。独立な場合、条件付き確率は元の確率と同じになります。`},{id:`p1-24`,question:`赤玉3個・白玉2個の袋から1個取り出す（事象 $A$：赤玉）、もう1個取り出す（事象 $B$：赤玉）。戻さない場合、$P(B \\mid A)$ はいくらか？`,options:[`$2/5$`,`$3/5$`,`$2/4$`,`$3/4$`],correctAnswer:2,explanation:`1個目で赤玉（$A$）を取り出した後は、残り4個（赤2・白2）から取り出します。$P(B \\mid A) = 2/4 = 1/2$ です。戻さない場合は1回目と2回目が独立でなくなります（非復元抽出）。`},{id:`p1-25`,question:`$P(B \\mid A) = P(A \\mid B)$ が成り立つ条件はどれか？`,options:[`$P(A \\cap B) = 0$ のとき`,`常に成り立つ`,`$A$ と $B$ が独立なとき`,`$P(A) = P(B)$ のとき`],correctAnswer:3,explanation:`$P(B \\mid A) = P(A \\cap B)/P(A)$、$P(A \\mid B) = P(A \\cap B)/P(B)$ なので、両辺が等しいのは $P(A) = P(B)$ のときです。一般に $P(B \\mid A) \\neq P(A \\mid B)$ であることに注意（例：「感染者が検査で陽性になる確率」と「検査陽性の人が感染者である確率」は違う）。`}]},{id:`1.3-total-prob`,updatedAt:`2026-06-29`,title:`全確率の定理とベイズの定理`,chapter:1,description:`「結果から原因を推測する」全確率の定理とベイズの定理を具体的な病気検査の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

「病気の検査で陽性と出ました。では、あなたが本当に病気である確率はどのくらいでしょうか？」直感では「陽性＝ほぼ病気」と思いがちですが、実際は検査の精度と病気の少なさによって大きく変わります。この問いに答えるために、原因ごとに分けて確率を足し合わせる「全確率の定理」と、結果から原因を逆算する「ベイズの定理」を学びます。どちらも[条件付き確率と統計的独立](/stats-pre1/1.2-conditional/)で学んだ乗法定理 $P(A \\cap B) = P(A \\mid B) \\cdot P(B)$ の組み合わせです。

---

### 1. 全確率の定理：原因ごとに分けて足す

例：工場Aが製品全体の60%、工場Bが40%を生産しています。不良品率はそれぞれ2%・5%です。無作為に選んだ1個が不良品である確率は？

製品1000個で数えると、次の樹形図になります。

[[f-factory-tree]]

1本の枝が乗法定理1回分です（工場Aかつ不良 $= 0.6 \\times 0.02 = 0.012$）。2本の枝を足します：

$$\\begin{aligned}P(\\text{不良}) &= 0.02 \\times 0.6 + 0.05 \\times 0.4 \\\\ &= 0.012 + 0.020 = 0.032\\end{aligned}$$

一般に、互いに排反で全体を覆う事象の組 $B_1, B_2, \\ldots, B_n$（**完全系**と呼びます。例では工場Aと工場B）があれば、任意の事象 $A$ について次が成り立ちます。これが**全確率の定理**（Total Probability Theorem）です：

$$P(A) = \\sum_{i=1}^{n} P(A \\mid B_i) \\cdot P(B_i)$$

各項 $P(A \\mid B_i) \\cdot P(B_i)$ が原因 $B_i$ の枝の寄与です。次のベイズの定理では、この合計が分母になります。

---

### 2. ベイズの定理：「結果から原因を推測する」

節1は「どの工場か」から「不良品が出る確率」を求めました。逆に「結果を観測したとき、各原因がどのくらい疑わしいか」を問うのがベイズの定理です。冒頭の検査の問いに戻り、3つの数値を1000人で数えます（1000人あたりの平均の人数なので小数になります）：

- **有病率 1%**：1000人のうち、実際に病気なのは10人
- **感度 95%**：病気の10人中 9.5人が「陽性」と正しく検出される
- **特異度 90%**：健康な990人中 891人が「陰性」と正しく判定される → 残り **99人が誤って「陽性」**（偽陽性）

[[f-bayes-tree]]

この数え方を式にしたものがベイズの定理です。分子は「病気かつ陽性」の枝、分母は全確率の定理で求める陽性の合計です（健康な人が陽性になる確率は $1 - 0.90 = 0.10$）：

$$P(\\text{病気} \\mid \\text{陽性}) = \\frac{P(\\text{陽性} \\mid \\text{病気}) \\cdot P(\\text{病気})}{P(\\text{陽性})}$$

$$\\begin{aligned}P(\\text{陽性}) &= 0.95 \\times 0.01 + 0.10 \\times 0.99 \\\\ &= 0.0095 + 0.0990 = 0.1085\\end{aligned}$$

$$P(\\text{病気} \\mid \\text{陽性}) = \\frac{0.0095}{0.1085} \\approx 0.088$$

陽性の人が本当に病気である確率が約9%にとどまるのは、もともと病気の人が少ない（有病率1%）ため、健康な人の10%が誤って出す陽性が陽性の大半を占めるからです。

**ベイズの定理の一般形：**

$$P(B_i \\mid A) = \\frac{P(A \\mid B_i) \\cdot P(B_i)}{\\sum_{j=1}^{n} P(A \\mid B_j) \\cdot P(B_j)}$$

- $P(B_i)$：**事前確率**（Prior Probability）、観察前にわかっている確率（例：有病率 0.01）
- $P(A \\mid B_i)$：**尤度**（Likelihood）、原因 $B_i$ のもとで結果 $A$ が起きる確率（例：感度 0.95）
- $P(B_i \\mid A)$：**事後確率**（Posterior Probability）、結果 $A$ を観測した後に更新された確率（例：0.088）

#### 分母は合計を1にそろえる割り算

検査の例を原因ごとに並べると、分母の役割が見えます。

| 原因 | 事前×尤度 | ÷合計＝事後 |
|---|---|---|
| 病気 | 0.0095 | 0.088 |
| 健康 | 0.0990 | 0.912 |
| 合計 | 0.1085＝分母 | 1 |

分母はどの原因でも同じ数なので、事後確率の**大小関係**は分子だけで決まります（健康の分子 0.0990 が病気の分子 0.0095 の約10倍）。これを「$\\propto$（比例する）」で書きます：

$$P(B_i \\mid A) \\propto P(A \\mid B_i) \\cdot P(B_i)$$

値が必要なときは、表のように分子を合計で割って合計を1にそろえます。この意味で分母を**正規化定数**（normalizing constant）と呼びます。

🎯 **押さえどころ**：事後確率は「事前確率 × 尤度」に比例し、分母（正規化定数）はそれを合計1にそろえる割り算です。この形は[ベイズ統計](/stats-pre1/3.1-bayes/)の土台になります。`,keyFormulas:[{label:`全確率の定理`,formula:`P(A) = \\sum_{i} P(A \\mid B_i) \\cdot P(B_i)`},{label:`ベイズの定理`,formula:`P(B_i \\mid A) = \\dfrac{P(A \\mid B_i) \\cdot P(B_i)}{\\sum_j P(A \\mid B_j) \\cdot P(B_j)}`},{label:`事後確率の比例形`,formula:`P(B_i \\mid A) \\propto P(A \\mid B_i) \\cdot P(B_i)`}],quiz:[{id:`p1-2`,question:`ベイズの定理 $P(B_i \\mid A) = \\dfrac{P(A \\mid B_i) \\cdot P(B_i)}{\\sum_j P(A \\mid B_j) P(B_j)}$ において、$P(B_i)$ を何と呼ぶか？`,options:[`尤度`,`事後確率`,`事前確率`,`周辺確率`],correctAnswer:2,explanation:`$P(B_i)$ はデータ $A$ を観察する前から持っている確率であり、事前確率（Prior Probability）と呼びます。観察後に更新された $P(B_i \\mid A)$ が事後確率、$P(A \\mid B_i)$ が尤度です。`},{id:`p1-5`,question:`工場Xが製品の70%を作り不良率2%、工場Yが30%を作り不良率6%のとき、無作為に1個選んだ製品が不良品である確率はいくらか？`,options:[`$0.020$`,`$0.032$`,`$0.060$`,`$0.040$`],correctAnswer:1,explanation:`全確率の定理より $P(\\text{不良}) = 0.02 \\times 0.7 + 0.06 \\times 0.3 = 0.014 + 0.018 = 0.032$ です。2つの工場からの寄与を「各工場のシェア × 不良率」で計算して足し合わせます。`},{id:`p1-6`,question:`袋に赤玉4個・青玉2個。1個取り出して戻さずにもう1個取る。両方赤の確率はいくらか？`,options:[`$\\dfrac{8}{15}$`,`$\\dfrac{4}{15}$`,`$\\dfrac{2}{5}$`,`$\\dfrac{2}{3}$`],correctAnswer:2,explanation:`乗法定理より $P(\\text{1個目赤}) \\times P(\\text{2個目赤} \\mid \\text{1個目赤}) = \\frac{4}{6} \\times \\frac{3}{5} = \\frac{12}{30} = \\frac{2}{5}$ です。1個目を取り出した後は残り5個のうち赤が3個になる点に注意します。`},{id:`p1-7`,question:`ある病気の有病率が0.1%（1000人に1人）、検査の感度95%・特異度99%のとき、陽性結果の人が実際に病気である確率に最も近いものはどれか？`,options:[`$\\approx 50\\%$`,`$\\approx 95\\%$`,`約1%`,`$\\approx 9\\%$`],correctAnswer:3,explanation:`$P(\\text{陽性}) = 0.95 \\times 0.001 + 0.01 \\times 0.999 = 0.00095 + 0.00999 = 0.01094$。よって $P(\\text{病気} \\mid \\text{陽性}) = 0.00095 / 0.01094 \\approx 0.087 \\approx 9\\%$。有病率が低いと陽性の人の大半が偽陽性になり、陽性の人が病気である確率は感度より大幅に低くなります。`},{id:`p1-10`,question:`ベイズの定理で事後確率を求める際、分母（全確率）の役割として最も適切な説明はどれか？`,options:[`原因ごとに異なる値をとり、事後確率の大きさの順番を決める数として働く`,`事前確率をデータに合わせて大きくする量として働く`,`尤度の値を0から1の範囲に収めるための数として働く`,`事後確率の合計が1になるようにそろえる正規化定数として働く`],correctAnswer:3,explanation:`分母 $P(A) = \\sum_j P(A \\mid B_j) P(B_j)$ はすべての原因についての寄与を足し合わせた値で、これで割ることで「すべての原因の事後確率の合計が1」になります。この意味で「正規化定数（normalizing constant）」と呼ばれます。`},{id:`tp1-1`,question:`全確率の定理で使う「完全系」とはどのような事象の組か？`,options:[`すべての確率が等しい事象の組`,`互いに排反で全事象 $\\Omega$ を覆う事象の組 $B_1, \\ldots, B_n$`,`独立な事象の組`,`確率が0の事象を除いた組`],correctAnswer:1,explanation:`完全系（分割）とは $B_1 \\cup B_2 \\cup \\cdots \\cup B_n = \\Omega$（全体を覆う）かつ $B_i \\cap B_j = \\emptyset$（$i \\neq j$ のとき排反）を満たす事象の組です。工場A・工場Bがすべての製品を分担する例がこれにあたります。`},{id:`tp1-2`,question:`乗法定理 $P(A \\cap B) = P(B \\mid A) \\cdot P(A)$ を一般化した3事象版 $P(A \\cap B \\cap C)$ はどれか？`,options:[`$P(A \\cap B) + P(A \\cap C)$`,`$P(A) + P(B) + P(C)$`,`$P(C \\mid A \\cap B) \\cdot P(B \\mid A) \\cdot P(A)$`,`$P(A) \\cdot P(B) \\cdot P(C)$`],correctAnswer:2,explanation:`乗法定理を2回適用すると $P(A \\cap B \\cap C) = P(C \\mid A \\cap B) \\cdot P(A \\cap B) = P(C \\mid A \\cap B) \\cdot P(B \\mid A) \\cdot P(A)$ となります。事象が独立のとき各条件付き確率が条件なしの確率に等しくなり、$P(A) \\cdot P(B) \\cdot P(C)$ に一致します。`},{id:`tp1-3`,question:`ベイズの定理で事前確率が等しい（$P(B_1) = P(B_2) = \\cdots$）とき、事後確率の大小は何で決まるか？`,options:[`事前確率そのもの`,`全確率 $P(A)$ の大小`,`事象の数`,`尤度 $P(A \\mid B_i)$ の大小`],correctAnswer:3,explanation:`事前確率がすべて等しいとき、$P(B_i \\mid A) \\propto P(A \\mid B_i) \\cdot P(B_i) = P(A \\mid B_i) \\cdot \\text{定数}$ となり、尤度の大きさだけが事後確率の順序を決めます。「観測した結果を最もよく説明する原因が、最も確からしい」ということです。`},{id:`tp1-4`,question:`次の状況でベイズの定理を使う。赤袋（赤玉2・白玉1）と青袋（赤玉1・白玉2）から1つを等確率で選び、赤玉を取り出しました。選んだ袋が赤袋だった確率は？`,options:[`$2/3$`,`$1/3$`,`$3/4$`,`$1/2$`],correctAnswer:0,explanation:`事前確率 $P(\\text{赤袋}) = P(\\text{青袋}) = 1/2$。$P(\\text{赤} \\mid \\text{赤袋}) = 2/3$、$P(\\text{赤} \\mid \\text{青袋}) = 1/3$。全確率 $P(\\text{赤}) = 2/3 \\times 1/2 + 1/3 \\times 1/2 = 1/2$。事後確率 $= (2/3 \\times 1/2)/(1/2) = 2/3$。`},{id:`tp1-5`,question:`ベイズの定理 $P(B_i \\mid A) \\propto P(A \\mid B_i) P(B_i)$ の表現で「$\\propto$」が使われる理由は？`,options:[`分子と分母の値が近く、近似式として扱えるから`,`分母（全確率）が原因ごとに異なる値になり、等式の形では書けないから`,`分母（全確率）がどの原因でも同じなので、省いて比例で書けるから`,`事前確率がわからないとき、尤度だけで事後確率をおおまかに書くから`],correctAnswer:2,explanation:`分母 $P(A) = \\sum_j P(A \\mid B_j) P(B_j)$ はすべての $i$ に対して共通の定数です。事後確率の大小関係は分子 $P(A \\mid B_i) P(B_i)$ だけで決まるため、「比例する（$\\propto$）」という表現を使うことができます。実際の値が必要なときは分母で正規化します。`}]},{id:`1.4-dist-basics`,updatedAt:`2026-11-25`,title:`確率分布の基礎：分布関数と密度`,chapter:2,description:`PMF、PDF、CDF、生存関数、分位点関数で、確率分布の形全体を数学的に書き表す道具を学びます。`,content:`💡 **このモジュールで学ぶこと**

「この試験の平均点は60点」という情報だけでは、「80点以上が何%いるか」はわかりません。どの値がどのくらい出やすいかという分布の形全体を書き表すには、確率分布という道具が必要です。

読み終えると、次の3つができるようになります。

1. 離散型では確率質量関数（PMF）、連続型では確率密度関数（PDF）で確率を表し、区間の確率を面積として求められる
2. 累積分布関数（CDF）と生存関数で「$x$ 以下」「$x$ より大きい」確率を読み、CDF を微分して PDF に戻せる
3. 分位点関数を使い、確率から値（中央値や上側 $\\alpha$ 点）を逆に求められる

💡 **離散と連続：確率の表し方は2種類ある**

確率変数（Random Variable）$X$ とは、試行の結果に応じて値が決まる変数です。たとえばサイコロを1回振った目の数は確率変数で、値は必ず整数（1〜6）になります。

このように飛び飛びの値をとるものを**離散型**確率変数と呼びます。一方、日本人男性の身長のように連続的な値をとるものは**連続型**確率変数と呼び、2種類で確率の表し方が変わります。

---

### 1. 確率質量関数（PMF）と確率密度関数（PDF）

**離散型**では「$X = x$ になる確率」を直接 $P(X = x)$ と書けます。この対応を**確率質量関数**（Probability Mass Function, PMF）と呼びます。サイコロの例では $P(X=1) = \\cdots = P(X=6) = 1/6$ で、全部足すと1になります。

[[f-pmf]]

**連続型**（身長など）では「区間に入る確率」を考えます。棒グラフの各棒の面積（高さ×幅）を確率とみなし、幅を限りなく細かくして「面積 = 確率」のまま連続化した関数が**確率密度関数**（Probability Density Function, PDF）$f(x)$ です：

$$P(a \\le X \\le b) = \\int_a^b f(x)\\,dx$$

[[f-pdf]]

幅が0の1点（身長がぴったり170.0000…cm）は面積が0なので、連続型では1点の確率は0です。そのため端点を含むかどうかで確率は変わりません（離散型では変わります）：

$$P(a < X < b) = P(a \\le X \\le b)$$

PMF と PDF に共通する性質：
- すべての値で $f(x) \\geq 0$（確率は負にならない）
- 合計（離散）または全区間の積分（連続）が 1 になる

🎯 **つまずきやすい点**：PDF の値 $f(x_0)$ 自体は確率ではありません（1より大きくなることもあります）。確率はあくまで「面積（積分）」で表されます。

[[f-density-over-1]]

---

### 2. 累積分布関数（CDF）と生存関数

PMF や PDF が「各点の出やすさ」を表すのに対し、「$x$ 以下になる確率」をまとめて表すのが**累積分布関数**（Cumulative Distribution Function, CDF）です：

$$F(x) = P(X \\le x)$$

試験の得点分布を例にすると、$F(60) = 0.5$ は「60点以下が全体の50%」を意味します。CDF の性質：$F(-\\infty) = 0$、$F(\\infty) = 1$、単調非減少（$x$ が増えても $F(x)$ は減らない）。

**生存関数**（Survival Function）$S(x) = 1 - F(x) = P(X > x)$ は、信頼性工学や医学研究で「$x$ 時間より長く生存する確率」として使われます。CDF と生存関数は互いに補完する関係にあり、一方から他方が計算できます。

下の図は、機械が故障するまでの年数のような「待ち時間」によく使う**指数分布**で描いた例です（指数分布は[指数分布とガンマ分布](/stats-pre1/1.8-continuous/)で詳しく学びます。ここでは $F(x) = 1 - e^{-x}$ という式の形だけ使います）。

[[f-survival]]

連続型では CDF を微分すると PDF が得られます。$F(x) = \\int_{-\\infty}^x f(t)\\,dt$ なので、両辺を $x$ で微分すると $f(x) = F'(x)$ です（微積分の基本定理）：

$$f(x) = \\frac{d}{dx} F(x)$$

上の図と同じ指数分布を例に、この対応を図で確かめます。同じ $x$ について、確率 $F(x)$ が、PDF では「0 から $x$ までの面積」、CDF では「$x$ での曲線の高さ」として表れます。

[[cdf-pdf]]

#### 確率から値を逆に読む：分位点関数

CDF は「値 $x$ から、$x$ 以下になる確率」を読む関数でした。逆に「確率から値」を知りたい場面もあります。「部品の90%が壊れるのは何年後か」「得点の上位10%に入るには何点要るか」です。

確率 $p$ に対して $F(x) = p$ となる $x$ を返す関数を**分位点関数**（quantile function）と呼び、CDF の逆関数として $F^{-1}(p)$ と書きます。$F^{-1}(p)$ の値を、$p$ の**分位点**（下側 $100p$% 点）と呼びます。

$$Q(p) = F^{-1}(p)$$

上の指数分布 $F(x) = 1 - e^{-x}$ なら、$1 - e^{-x} = p$ を $x$ について解きます。$e^{-x} = 1 - p$ の両辺の自然対数（$e \\approx 2.718$ を底とする対数で、$\\ln$ と書きます。$\\ln y$ は「$e$ を何乗すると $y$ になるか」）をとると、次の式になります。

$$Q(p) = -\\ln(1 - p)$$

[[f-quantile]]

- $Q(0.5) = \\ln 2 \\approx 0.69$：中央値。生存関数の図で、2本の曲線が交わった点と同じ
- $Q(0.9) = \\ln 10 \\approx 2.30$：90%の部品が壊れるまでの年数
- $Q(0.25)$ と $Q(0.75)$ を**四分位点**と呼び、その差が四分位範囲

離散型では CDF が階段の形になり、$F(x) = p$ がちょうど成り立つ $x$ が無いことがあります。そのときは $F(x) \\ge p$ となる最小の $x$ を分位点とします。信頼区間や検定で使う「上側 $\\alpha$ 点」は、それより大きくなる確率が $\\alpha$ の点なので $Q(1 - \\alpha)$ です（[信頼区間：考え方と母平均](/stats-pre1/1.16-ci/)で使います）。

---

分布全体を1〜2個の数に要約する期待値と分散は、次のモジュール[確率分布の基礎：期待値と分散](/stats-pre1/1.4b-mean-variance/)で学びます。`,keyFormulas:[{label:`PDF の確率`,formula:`P(a \\le X \\le b) = \\int_a^b f(x)\\,dx`},{label:`CDF`,formula:`F(x) = P(X \\le x)`}],quiz:[{id:`d1-1`,question:`確率密度関数（PDF）$f(x)$ の値について正しい説明はどれか？`,options:[`$f(x_0)$ は $X = x_0$ になる確率を表す`,`$f(x_0)$ は確率ではなく、区間内の積分が確率を表す`,`$f(x)$ の値域は必ず $[0,1]$ に収まる`,`$f(x_0)$ は常に1以下である`],correctAnswer:1,explanation:`連続型では特定の1点の確率は0です。$f(x)$ は確率密度であり、$P(a \\le X \\le b) = \\int_a^b f(x)dx$ という面積（積分）が確率を表します。$f(x)$ 自体は1を超えることもあります。`},{id:`d1-2`,question:`累積分布関数（CDF）$F(x) = P(X \\le x)$ の性質として誤っているものはどれか？`,options:[`$F(-\\infty) = 0$ かつ $F(\\infty) = 1$`,`連続型では微分すると PDF が得られる`,`値域は $(-\\infty, \\infty)$ である`,`単調非減少関数である`],correctAnswer:2,explanation:`CDF の値域は $[0, 1]$ です（確率なので0以上1以下）。$F(-\\infty)=0$、$F(\\infty)=1$、単調非減少は正しい性質です。連続型では $f(x) = F'(x)$ が成立します。`},{id:`d1-21`,question:`PMF（確率質量関数）とPDF（確率密度関数）の最大の違いはどれか？`,options:[`両者に違いはない`,`PDFは値が常に1以下で、その値が確率を表す`,`PMFは連続型、PDFは離散型の確率変数に使う`,`PMFは値そのものが確率、PDFは積分が確率`],correctAnswer:3,explanation:`PMFは離散型確率変数に使い、$P(X=k)$ が直接確率（0〜1の値）です。PDFは連続型に使い、$f(x)$ の値は密度（1を超えることもある）であり、$P(a \\le X \\le b) = \\int_a^b f(x)dx$ という積分が確率を与えます。`},{id:`d1-22`,question:`連続型確率変数 $X$ で $P(X = x_0) = 0$ となる理由はどれか？`,options:[`PDF を1点で積分すると $\\int_{x_0}^{x_0} f(x)dx = 0$ だから`,`確率変数の定義が誤っているから`,`連続分布では確率が定義されないから`,`$f(x_0) = 0$ だから`],correctAnswer:0,explanation:`連続型では確率は積分（面積）で定義されるため、$P(X=x_0) = \\int_{x_0}^{x_0} f(x)dx = 0$ です。$f(x_0) > 0$ であっても1点の確率はゼロです。この性質から連続型では端点を含むか否かで確率は変わらず、$P(a < X < b) = P(a \\le X \\le b)$ が成り立ちます（離散型では端点の扱いで確率が変わります）。`},{id:`d1-25`,question:`生存関数 $S(x) = 1 - F(x)$ の解釈として最も適切なものはどれか？`,options:[`$x$ での PDF の値 $f(x)$`,`CDF の逆関数 $F^{-1}(x)$`,`$x$ 以下になる確率 $P(X \\le x)$`,`$x$ より大きくなる確率 $P(X > x)$`],correctAnswer:3,explanation:`生存関数 $S(x) = P(X > x) = 1 - F(x)$ は「$x$ より大きい値をとる確率」です。信頼性工学では「機器が時刻 $x$ まで故障しない確率（生存確率）」として使われます。`},{id:`d1-27`,question:`離散型確率変数のPMFが満たすべき必要十分条件はどれか？`,options:[`$\\sum_x P(X=x) = 1$ のみ`,`$P(X=x) \\geq 0$ かつ $\\sum_x P(X=x) = 1$`,`$P(X=x) > 0$ のみ`,`$P(X=x) \\leq 1$ かつ $\\sum_x P(X=x) \\leq 1$`],correctAnswer:1,explanation:`PMFが正当な確率分布である条件は「すべての $x$ で $P(X=x) \\geq 0$（非負性）」かつ「すべての $x$ の確率を合計すると $\\sum_x P(X=x) = 1$（合計が1になる条件）」です。この2条件を満たす関数がPMFとして使えます。`},{id:`d1-61`,question:`待ち時間 $X$（年）の CDF が $F(x) = 1 - e^{-x}$（$x \\ge 0$）のとき、$P(1 < X \\le 2)$ はおよそいくらか？`,options:[`約 0.63`,`約 0.86`,`約 0.23`,`約 0.37`],correctAnswer:2,explanation:`区間の確率は CDF の差で求められ、$P(1 < X \\le 2) = F(2) - F(1) = e^{-1} - e^{-2} \\approx 0.368 - 0.135 = 0.23$ です。0.63 は $F(1)$、0.86 は $F(2)$、0.37 は $e^{-1}$ で、どれも区間の確率ではありません。`},{id:`d1-62`,question:`CDF が $F(x) = 1 - e^{-x}$ の分布で、下側75%点 $Q(0.75)$ はおよそいくらか？`,options:[`約 1.39（$\\ln 4$）`,`約 0.29（$-\\ln 0.75$）`,`約 0.75（$p$ と同じ）`,`約 2.30（$\\ln 10$）`],correctAnswer:0,explanation:`分位点関数は $Q(p) = -\\ln(1 - p)$ なので、$Q(0.75) = -\\ln 0.25 = \\ln 4 \\approx 1.39$ です。$-\\ln 0.75 \\approx 0.29$ は $Q(0.25)$、$\\ln 10 \\approx 2.30$ は $Q(0.9)$ です。`},{id:`d1-63`,question:`$X$ の PDF が $f(x) = 2x$（$0 \\le x \\le 1$、ほかは0）のとき、$P(X \\le 0.5)$ はいくらか？`,options:[`0.5`,`1`,`0.75`,`0.25`],correctAnswer:3,explanation:`$P(X \\le 0.5) = \\int_0^{0.5} 2x\\,dx = [x^2]_0^{0.5} = 0.25$ です。$f(0.5) = 1$ や $f(1) = 2$ のように PDF の値は確率ではなく、1を超えることもあります。`},{id:`d1-64`,question:`離散型の $X$ が 1、2、3 をそれぞれ確率 0.2、0.5、0.3 でとる。$F(x) \\ge 0.5$ となる最小の $x$ を中央値とするとき、中央値はいくらか？`,options:[`1`,`2`,`2.5`,`3`],correctAnswer:1,explanation:`CDF は $F(1) = 0.2$、$F(2) = 0.2 + 0.5 = 0.7$、$F(3) = 1$ です。$F(x) \\ge 0.5$ を初めて満たすのは $x = 2$ なので、中央値は2です。CDF が階段の形なので、$F(x) = 0.5$ がちょうど成り立つ $x$ はありません。`}]},{id:`1.4b-mean-variance`,updatedAt:`2026-11-25`,title:`確率分布の基礎：期待値と分散`,chapter:2,description:`期待値、分散、モーメントで分布の中心と広がりを数に要約し、線形変換や和での変わり方を学びます。`,content:`💡 **このモジュールで学ぶこと**

[確率分布の基礎：分布関数と密度](/stats-pre1/1.4-dist-basics/)では、PMF、PDF、CDF を使って分布の形全体を書き表せるようになりました。けれども、2つの試験の得点分布を比べたいとき、関数をまるごと並べるだけでは「どちらが高いか」「どちらがばらつくか」を一言で言えません。

そこで、分布の中心と広がりを1〜2個の数に要約する期待値と分散を扱います。読み終えると、次の3つができるようになります。

1. 離散型と連続型の確率分布から、期待値と分散を計算できる
2. 生モーメントと中心モーメントの関係を、分散、歪度、尖度と結び付けて説明できる
3. 期待値の線形性と分散の変換公式を使い、$aX+b$ や $X+Y$ の期待値と分散を求められる

---

### 1. 期待値・分散とモーメント

分布の形を数で要約するとき、まず知りたいのは「中心はどこか」と「どれだけ広がっているか」です。中心を表すのが**期待値**、広がりを表すのが**分散**です。この2つは、節の後半で学ぶ**モーメント**という1つの道具の1次と2次にあたります。モーメントは次数を上げるほど分布の形を細かく区別できる「ものさし」です。

**期待値**（Expected Value）$E[X]$ は確率による加重平均です。サイコロ（1〜6が等確率）の期待値は $(1+2+3+4+5+6)/6 = 3.5$ です。一般形：

$$\\begin{aligned}E[X] &= \\sum_x x \\cdot P(X=x) && \\text{（離散）} \\\\ E[X] &= \\int_{-\\infty}^{\\infty} x f(x)\\,dx && \\text{（連続）}\\end{aligned}$$

**分散**（Variance）$\\text{Var}(X) = E[(X - \\mu)^2]$（$\\mu = E[X]$）は「期待値からのズレの二乗の平均」で、広がりを表します。この定義式を展開すると計算で便利な形が導かれます：

$$\\begin{aligned}\\text{Var}(X) &= E[(X-\\mu)^2] \\\\ &= E[X^2 - 2\\mu X + \\mu^2] \\\\ &= E[X^2] - 2\\mu E[X] + \\mu^2 \\\\ &= E[X^2] - (E[X])^2\\end{aligned}$$

（途中で、定数を $E$ の外に出し、和の期待値を期待値の和に分けています。次の節で学ぶ期待値の線形性です。）サイコロなら $E[X^2] = (1+4+\\cdots+36)/6 = 91/6$ なので $\\text{Var}(X) = 91/6 - 3.5^2 = 35/12 \\approx 2.92$。標準偏差は $\\sigma = \\sqrt{\\text{Var}(X)}$ です。

分散の式に出てくる $E[X^2]$ は $X^2$ の期待値でした。これを一般化した $E[X^n]$ を**$n$ 次モーメント**（Moment）と呼びます。


モーメントには、$E[X^n]$ をそのまま使う**生モーメント**と、平均からのずれ $E[(X-\\mu)^n]$ を使う**中心モーメント**の2種類があります。同じ次数で並べると、2つの関係がはっきりします：

| 次数 $n$ | 生モーメント $E[X^n]$ | 中心モーメント $E[(X-\\mu)^n]$ |
| --- | --- | --- |
| 1 | 期待値 $\\mu$ | 常に $0$ |
| 2 | $E[X^2]$ | **分散 $\\sigma^2$** |
| 3 | $E[X^3]$ | 歪度の分子 |
| 4 | $E[X^4]$ | 尖度の分子 |

🎯 この表がモーメントの要点です。**(a) 分散は2次中心モーメント**です（さきほど $E[X^2]-(E[X])^2$ まで展開した式と $E[(X-\\mu)^2]$ は同じものを指しています）。**(b) 1次中心モーメントは必ず0**になります（平均からのずれそのものの平均は0になるため）。そのため中心モーメントは2次から意味を持ちます。3次中心モーメントを $\\sigma^3$ で割ったものが**歪度**（分布の左右の非対称さ）、4次中心モーメントを $\\sigma^4$ で割ったものが**尖度**（裾の重さ：極端な値の出やすさ）です。詳細は次のモジュールで学びます。

[[f-same-moments]]

---

### 2. 期待値・分散の基本性質

「給与を全員一律に10万円上げたら、平均と分散はどう変わるか？」この問いへの答えが、どんな分布でも成り立つ変換のルールです。

**期待値の線形性**：定数 $a$, $b$ に対して

$$E[aX + b] = aE[X] + b$$

定数倍・定数加算は期待値の外に出せます。また分布の種類を問わず $E[X + Y] = E[X] + E[Y]$ も成立します（独立かどうかは問いません）。独立（一方の値を知っても他方の確率が変わらない）な場合はさらに $E[XY] = E[X] \\cdot E[Y]$ が成立します。

🎯 **押さえどころ**：期待値の線形性は $E[X]$ が有限に存在する限り成立します。期待値が存在しない分布（例：コーシー分布）では使えません。

**分散の変換公式**：

$$\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$$

$b$（平行移動）は分散に影響しません（給与を一律10万円上げると平均は10万円上がり、分散は同じ）。$a$ のスケール変換は二乗されます。

[[f-linear-transform]]

**独立な確率変数の和の分散**：$X$ と $Y$ が独立なとき：

$$\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y)$$

サイコロ2個の目の和なら $35/12 + 35/12 = 35/6 \\approx 5.83$ です。独立でない場合は**共分散**（Covariance：2つの変数が一緒に動く度合い。[相関・偏相関・条件付き期待値](/stats-pre1/1.5b-correlation/)で詳しく学びます）$\\text{Cov}(X,Y) = E[(X-\\mu_X)(Y-\\mu_Y)]$ が加わります：

$$\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y) + 2\\,\\text{Cov}(X, Y)$$`,keyFormulas:[{label:`期待値（連続型）`,formula:`E[X] = \\int_{-\\infty}^{\\infty} x\\,f(x)\\,dx`},{label:`分散`,formula:`\\text{Var}(X) = E[X^2] - (E[X])^2`}],quiz:[{id:`d1-4`,question:`確率変数 $X$ の分散を計算する公式 $\\text{Var}(X) = E[X^2] - (E[X])^2$ を用いて、$E[X]=3$、$E[X^2]=13$ のとき分散はいくらか？`,options:[`$4$`,`$10$`,`$13$`,`$9$`],correctAnswer:0,explanation:`$\\text{Var}(X) = E[X^2] - (E[X])^2 = 13 - 3^2 = 13 - 9 = 4$ です。この公式は $\\text{Var}(X) = E[(X-\\mu)^2]$ を展開して導かれ、計算が楽になります。`},{id:`d1-23`,question:`期待値の線形性 $E[aX + b] = aE[X] + b$ はどんな分布でも成立するか？`,options:[`すべての分布で成立する`,`$E[X]$ が有限のとき成立する`,`正規分布のみ`,`離散型のみ`],correctAnswer:1,explanation:`$E[aX+b] = aE[X] + b$ は期待値の線形性と呼ばれ、分布の種類を問わず $E[X]$ が存在（有限）すれば成立します。コーシー分布のように期待値が存在しない場合は適用できません。`},{id:`d1-24`,question:`分散の性質 $\\text{Var}(aX+b)$ はどれか？`,options:[`$a\\,\\text{Var}(X) + b$`,`$a^2\\,\\text{Var}(X) + b^2$`,`$a^2\\,\\text{Var}(X)$`,`$|a|\\,\\text{Var}(X)$`],correctAnswer:2,explanation:`$\\text{Var}(aX+b) = a^2\\,\\text{Var}(X)$ です。定数 $b$（平行移動）は分散に影響しません（分布の形を変えずにシフトするだけ）。係数 $a$ は二乗されます。なお $\\text{Var}(aX+b) = E[(aX+b-aE[X]-b)^2] = E[a^2(X-E[X])^2] = a^2\\text{Var}(X)$ と導けます。`},{id:`d1-26`,question:`$n$ 次モーメント $E[X^n]$ について、1次モーメント $E[X]$ は何を表すか？`,options:[`期待値（平均）`,`尖度`,`分散`,`歪度`],correctAnswer:0,explanation:`1次モーメント $E[X^1] = E[X]$ は期待値（平均）です。2次モーメント $E[X^2]$ は分散の計算に使われます。$n$ 次中心モーメント $E[(X-\\mu)^n]$ は3次が歪度、4次が尖度の計算に使われます。`},{id:`d1-65`,question:`$X$ が 0、1、2 をそれぞれ確率 0.5、0.3、0.2 でとるとき、$\\text{Var}(X)$ はいくらか？`,options:[`0.70`,`1.10`,`0.21`,`0.61`],correctAnswer:3,explanation:`$E[X] = 0 \\times 0.5 + 1 \\times 0.3 + 2 \\times 0.2 = 0.7$、$E[X^2] = 0 + 0.3 + 4 \\times 0.2 = 1.1$ です。したがって $\\text{Var}(X) = 1.1 - 0.7^2 = 0.61$ です。0.70 は期待値、1.10 は $E[X^2]$ です。`},{id:`d1-66`,question:`$X$ の PDF が $f(x) = 2x$（$0 \\le x \\le 1$、ほかは0）のとき、$E[X]$ はいくらか？`,options:[`$1/2$`,`$1/3$`,`$2/3$`,`$3/4$`],correctAnswer:2,explanation:`$E[X] = \\int_0^1 x \\cdot 2x\\,dx = \\int_0^1 2x^2\\,dx = [2x^3/3]_0^1 = 2/3$ です。密度が右ほど高いので、期待値は区間の真ん中の $1/2$ より大きくなります。`},{id:`d1-67`,question:`月給 $X$（万円）の平均が30、分散が16です。全員の月給を1.1倍してから5万円を足した $Y = 1.1X + 5$ の平均と分散はどれか？`,options:[`平均 38、分散 22.6`,`平均 38、分散 19.36`,`平均 33、分散 17.6`,`平均 38、分散 17.6`],correctAnswer:1,explanation:`$E[Y] = 1.1 \\times 30 + 5 = 38$、$\\text{Var}(Y) = 1.1^2 \\times 16 = 1.21 \\times 16 = 19.36$ です。定数の5は分散に影響せず、係数1.1は2乗されて分散にかかります。`},{id:`d1-68`,question:`$\\text{Var}(X) = 4$、$\\text{Var}(Y) = 9$、$\\text{Cov}(X, Y) = -2$ のとき、$\\text{Var}(X + Y)$ はいくらか？`,options:[`13`,`11`,`17`,`9`],correctAnswer:3,explanation:`$\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y) + 2\\,\\text{Cov}(X, Y) = 4 + 9 + 2 \\times (-2) = 9$ です。13 は共分散を無視した値で、独立なときにだけ成り立ちます。`},{id:`d1-69`,question:`1次中心モーメント $E[X - \\mu]$（$\\mu = E[X]$）について正しいものはどれか？`,options:[`どんな分布でも常に0になる`,`分散 $\\sigma^2$ に等しい`,`期待値 $\\mu$ に等しい`,`歪度の分子に等しい`],correctAnswer:0,explanation:`期待値の線形性から $E[X - \\mu] = E[X] - \\mu = 0$ で、平均からのずれの平均は必ず0です。そのため中心モーメントは2次から意味を持ち、2次中心モーメントが分散、3次が歪度の分子になります。`},{id:`d1-70`,question:`$X$ と $Y$ は独立で、$E[X] = 2$、$E[Y] = 3$ です。$E[2X + 3Y - 1]$ と $E[XY]$ の組はどれか？`,options:[`12 と 5`,`13 と 6`,`12 と 6`,`11 と 6`],correctAnswer:2,explanation:`線形性から $E[2X + 3Y - 1] = 2 \\times 2 + 3 \\times 3 - 1 = 12$ です。独立なので $E[XY] = E[X] \\cdot E[Y] = 2 \\times 3 = 6$ です。`}]},{id:`1.4c-joint-conditional`,updatedAt:`2026-12-02`,title:`同時分布・周辺分布・条件付き分布と独立`,chapter:2,description:`朝の天気と電車の遅れを例に、2つの確率変数の同時分布から周辺分布と条件付き分布を求め、独立かどうかを判断します。連続型の同時密度と、尤度へのつながりも扱います。`,content:`💡 **このモジュールで学ぶこと**

朝、雨が降ると電車は遅れやすいのでしょうか。これを確かめるには、「雨かどうか」と「遅れたかどうか」の2つを、ばらばらではなく組にして見る必要があります。

[確率分布の基礎](/stats-pre1/1.4-dist-basics/)では、1つの確率変数の分布を扱いました。ここでは、2つの確率変数をまとめて扱う道具を学びます。

読み終えると、次のことができるようになります。

- 2つの確率変数の同時分布から、周辺分布と条件付き分布を求められる
- 2つの確率変数が独立かどうかを、同時分布から判断できる
- 連続型の同時密度から、周辺密度を積分で、条件付き密度を割り算で求められる

---

### 1. 2つをまとめた分布：同時分布

ある駅で、朝の天気と電車の遅れを長い期間記録しました。天気を $X$（雨なら1、晴れなら0）、遅れを $Y$（遅れありなら1、なしなら0）とします。天気と遅れの組み合わせごとに、起きた割合を次の表にまとめました。

| | 遅れなし | 遅れあり |
|---|---|---|
| 晴れ | 0.62 | 0.08 |
| 雨 | 0.18 | 0.12 |

たとえば「雨で、しかも遅れあり」の朝の確率は $P(X=1, Y=1) = 0.12$ です。カンマは「かつ」の意味です。

このように、2つの確率変数の値の組ごとに確率を与えるものを**同時確率質量関数**（同時 PMF）と呼び、その分布を**同時分布**と呼びます。1つの変数の確率質量関数を値の組に広げたもので、4マスの合計は1です。

---

### 2. 1つだけに注目する：周辺分布

雨の朝に限った確率を出すには、まず雨の朝の割合が要ります。雨の朝は「雨で遅れなし」と「雨で遅れあり」の2通りなので、表の行を横に足します。

$$\\begin{aligned} P(X=1) &= P(X=1, Y=0) + P(X=1, Y=1) \\\\ &= 0.18 + 0.12 = 0.3 \\end{aligned}$$

この足し算を**周辺化**と呼び、[全確率の定理](/stats-pre1/1.3-total-prob/)と同じ計算です。晴れも遅れありも同様に求まり、表の右と下に書き込めます。

| | 遅れなし | 遅れあり | 合計 |
|---|---|---|---|
| 晴れ | 0.62 | 0.08 | 0.7 |
| 雨 | 0.18 | 0.12 | 0.3 |
| 合計 | 0.8 | 0.2 | 1 |

このように、もう一方の変数について足し合わせて得られる1つの変数の分布を**周辺分布**と呼びます。表の端（周辺）に合計として現れるので、この名前があります。

---

### 3. 一方が分かったとき：条件付き分布

「雨の朝に限ると、遅れる確率はどれくらいか」を考えます。雨の朝は全体の0.3、雨で遅れありの朝は全体の0.12です。雨の朝だけを全体とみて割り直します。

$$P(Y=1 \\mid X=1) = \\frac{P(X=1, Y=1)}{P(X=1)} = \\frac{0.12}{0.3} = 0.4$$

[条件付き確率](/stats-pre1/1.2-conditional/)の $P(B \\mid A) = P(A \\cap B)/P(A)$ で、$A$ を「雨」、$B$ を「遅れあり」とおいたものです。晴れの朝に遅れる確率は、$0.08 / 0.7 \\approx 0.11$ です。

このように、一方の値を決めたときのもう一方の分布を**条件付き分布**と呼びます。雨の朝の条件付き分布は「遅れなし0.6、遅れあり0.4」で、足すと1になります。雨の朝だけで見ても、1つの分布になっているのです。

[[f-joint-mosaic]]

---

### 4. 一方を知っても変わらない：独立

雨の朝に遅れる確率0.4は、天気を問わない遅れの確率（周辺確率）0.2の2倍です。雨だと分かると、遅れる確率が変わります。

逆に、一方の値を知っても、もう一方の分布が変わらないとき、2つの確率変数は**独立**だと言います。式では、すべての $x, y$ で $P(Y=y \\mid X=x) = P(Y=y)$ です。両辺に $P(X=x)$ を掛けると、すべての $x, y$ について次の式になります。

$$P(X=x, Y=y) = P(X=x)\\,P(Y=y)$$

駅の例では、周辺確率の積が $0.3 \\times 0.2 = 0.06$ なのに、実際の同時確率は0.12です。1つのマスでも積と合わなければ独立ではないので、天気と遅れは独立ではありません。

[[think:天気と遅れが独立だったとしたら、表の4つのマスはそれぞれいくつになるでしょうか。]]周辺確率の積で、晴れ・遅れなし $0.7 \\times 0.8 = 0.56$、晴れ・遅れあり $0.7 \\times 0.2 = 0.14$、雨・遅れなし $0.3 \\times 0.8 = 0.24$、雨・遅れあり $0.3 \\times 0.2 = 0.06$ です。このとき、どちらの天気でも遅れる確率は0.2になります。[[/think]]

---

### 5. 連続型の場合：同時密度

測る量が雨量や遅れた時間のように連続のときは、同時 PMF の代わりに**同時密度** $f_{X,Y}(x, y)$（略して $f(x, y)$）を使います。1つの変数では、密度の下の面積が確率でした。2つの変数では、領域の上に密度がつくる体積（2重積分）が確率です。

ここでは計算しやすい例で確かめます。0から1の範囲の $x, y$ で $f(x, y) = x + y$ という同時密度を考えます。$X$ と $Y$ がどちらも $1/2$ 未満になる確率は、次のとおりです。

$$P\\left(X < \\tfrac12,\\ Y < \\tfrac12\\right) = \\int_0^{1/2}\\!\\!\\int_0^{1/2} (x + y)\\,dy\\,dx = \\frac{1}{8}$$

---

### 6. 連続型の周辺・条件付き・独立

離散型で「足す」ところを、連続型では「積分する」に替えます。連続型の周辺分布を**周辺密度**、条件付き分布を**条件付き密度**と呼びます。

$f(x, y) = x + y$ の周辺密度は、$y$ について積分して $f_X(x) = \\int_0^1 (x + y)\\,dy = x + \\tfrac12$ です。

条件付き密度は、確率の代わりに密度どうしで、同時密度を周辺密度で割ります。

$$f_{Y \\mid X}(y \\mid x) = \\frac{f(x, y)}{f_X(x)} = \\frac{x + y}{x + \\tfrac12}$$

たとえば $x = 0$ なら $2y$ で、$y$ について積分すると1になります。

独立なら、すべての点で $f(x, y) = f_X(x)\\,f_Y(y)$ です。$f(x, y) = x + y$ では、周辺密度の積 $(x + \\tfrac12)(y + \\tfrac12)$ が $x + y$ と一致しないので、独立ではありません。

周辺密度を計算しなくても分かる近道もあります。$f(x, y) = 4xy$ のように、$x$ だけの式と $y$ だけの式の積に分けられれば独立です（周辺密度は $2x$ と $2y$）。

ただし、この近道が使えるのは、$x$ のとりうる範囲が $y$ によらないとき（値の範囲が長方形のとき）だけです。たとえば $0 < x < y < 1$ の範囲の $f(x, y) = 8xy$ は、積の形に見えても独立ではありません。$x$ の値が分かると、$y$ のとりうる範囲が変わるからです。

---

### 7. 最初の問いへの答えと、このあとで使う形

最初の問いに戻ります。雨の朝に遅れる確率は0.4、晴れの朝は約0.11です。図の2つの列で、遅れありの部分の高さが違うことが、天気と遅れが独立でないことを表しています。2つの変数を同時分布で組にして見たから、この違いが分かったのです。

この道具は、このあと次のように使います。

- 条件付き分布の平均が条件付き期待値で、[相関・偏相関・条件付き期待値](/stats-pre1/1.5b-correlation/)で扱います
- 相関をもつ正規分布の周辺分布と条件付き分布は、[多変量正規分布](/stats-pre1/1.9-multivariate/)で扱います
- 同時密度を別の変数に変換する方法は、[変数変換](/stats-pre1/1.9b-transform/)で扱います
- 独立に同じ分布に従う観測 $x_1, \\ldots, x_n$ の同時密度は、それぞれの密度の積 $f(x_1; \\theta) \\cdots f(x_n; \\theta)$ です。$\\theta$ は分布を決める母数で、この積を $\\theta$ の関数とみたものが、[最尤法](/stats-pre1/1.14-estimation/)で使う尤度です。同時密度の形は、[十分統計量](/stats-pre1/1.13-sufficient-stats/)の判定にも使います`,keyFormulas:[{label:`周辺分布（離散）`,formula:`P(X=x) = \\sum_y P(X=x, Y=y)`},{label:`周辺密度（連続）`,formula:`f_X(x) = \\int f(x, y)\\,dy`},{label:`条件付き分布（離散）`,formula:`P(Y=y \\mid X=x) = \\dfrac{P(X=x, Y=y)}{P(X=x)}`},{label:`条件付き密度（連続）`,formula:`f_{Y \\mid X}(y \\mid x) = \\dfrac{f(x, y)}{f_X(x)}`},{label:`独立（離散）`,formula:`P(X=x, Y=y) = P(X=x)\\,P(Y=y)`},{label:`独立（連続）`,formula:`f(x, y) = f_X(x)\\,f_Y(y)`}],quiz:[{id:`jd1-1`,question:`駅の表（晴れ・遅れなし0.62、晴れ・遅れあり0.08、雨・遅れなし0.18、雨・遅れあり0.12）で、遅れる確率 $P(Y=1)$ はいくらですか。`,options:[`$0.12$`,`$0.2$`,`$0.4$`,`$0.08$`],correctAnswer:1,explanation:`遅れありの列を縦に足して $0.08 + 0.12 = 0.2$ です。0.12 は「雨で遅れあり」の同時確率、0.4 は雨の朝に限った条件付き確率です。`},{id:`jd1-2`,question:`同じ表で、雨の朝に遅れる確率 $P(Y=1 \\mid X=1)$ はいくらですか。`,options:[`$0.12$`,`$0.06$`,`$0.4$`,`$0.6$`],correctAnswer:2,explanation:`$P(X=1, Y=1)/P(X=1) = 0.12/0.3 = 0.4$ です。0.12 は割る前の同時確率、0.06 は周辺確率の積、0.6 は $0.12/0.2$ で、遅れた朝のうち雨だった割合（条件の向きが逆）です。雨の朝に遅れない確率も $0.18/0.3 = 0.6$ です。`},{id:`jd1-3`,question:`同じ表で、天気と遅れが独立かどうかの判断として正しいものはどれですか。`,options:[`独立ではありません。積0.06が同時確率0.12と違うから`,`独立です。4つのマスの同時確率を足すと、ちょうど1だから`,`独立です。遅れる確率0.2が遅れない確率0.8より小さいから`,`判断できません。独立の判断には連続型の密度が要るから`],correctAnswer:0,explanation:`独立なら、すべてのマスで同時確率が周辺確率の積になります。「雨で遅れ」のマスで $0.3 \\times 0.2 = 0.06 \\neq 0.12$ なので、独立ではありません。合計が1になるのは、どの同時分布でも成り立ちます。`},{id:`jd1-4`,question:`2つの確率変数 $X$, $Y$ が独立であることと同じ意味のものはどれですか。`,options:[`2つの期待値が等しい：$E[X] = E[Y]$`,`$X$ を知っても $Y$ の条件付き分布が変わらない`,`同じ分布：すべての $a$ で $P(X=a) = P(Y=a)$`,`同時確率をすべてのマスで足すと1になる`],correctAnswer:1,explanation:`独立とは、一方の値を知ってももう一方の分布が変わらないことで、$P(Y=y \\mid X=x) = P(Y=y)$ と書けます。これに $P(X=x)$ を掛けると、同時確率＝周辺確率の積になります。`},{id:`jd1-5`,question:`同時確率から周辺確率を求める操作として正しいものはどれですか。`,options:[`もう一方の変数の周辺確率で割る`,`2つの変数の周辺確率どうしを掛ける`,`表の行の中で同時確率の最大値をとる`,`もう一方の変数について足し合わせる`],correctAnswer:3,explanation:`雨の確率は「雨で遅れなし」と「雨で遅れあり」を足して求めました。もう一方の変数のすべての値について足すのが周辺化で、連続型では積分になります。割るのは条件付き分布、掛けるのは独立のときの同時確率です。`},{id:`jd1-6`,question:`0から1の範囲で同時密度 $f(x, y) = x + y$ のとき、$X$ の周辺密度 $f_X(x)$ はどれですか。`,options:[`$x$`,`$x + y$`,`$x + \\tfrac12$`,`$2x$`],correctAnswer:2,explanation:`$f_X(x) = \\int_0^1 (x + y)\\,dy = x + \\tfrac12$ です。$y$ について積分して消すのが周辺化です。$x + y$ のままでは $y$ が残っています。`},{id:`jd1-7`,question:`0から1の範囲で同時密度 $f(x, y) = x + y$ のとき、$X$ と $Y$ は独立ですか。`,options:[`独立です。$x$ も $y$ も0から1の同じ範囲をとるから`,`独立ではありません。周辺密度の積が $x + y$ と一致しないから`,`独立です。$x$ だけの項と $y$ だけの項の和だから`,`判断できません。連続型では密度から独立を判断できないから`],correctAnswer:1,explanation:`独立なら $f(x, y) = f_X(x) f_Y(y)$ がすべての点で成り立ちます。$(x + \\tfrac12)(y + \\tfrac12) = xy + \\tfrac{x+y}{2} + \\tfrac14$ は $x + y$ と一致しないので、独立ではありません。積の形に分けられる $4xy$ なら独立です。`},{id:`jd1-8`,question:`0から1の範囲で同時密度 $f(x, y) = x + y$ のとき、$P(X < \\tfrac12,\\ Y < \\tfrac12)$ はいくらですか。`,options:[`$\\tfrac14$`,`$\\tfrac12$`,`$\\tfrac18$`,`$\\tfrac1{16}$`],correctAnswer:2,explanation:`$\\int_0^{1/2}\\!\\int_0^{1/2} (x + y)\\,dy\\,dx$ を計算すると $\\tfrac18$ です。$\\tfrac14$ は正方形の面積の割合で、密度が一様なときの値です。`},{id:`jd1-9`,question:`0から1の範囲で同時密度 $f(x, y) = x + y$ のとき、$x = 0$ での条件付き密度 $f_{Y \\mid X}(y \\mid 0)$ はどれですか。`,options:[`$2y$`,`$y$`,`$y + \\tfrac12$`,`$1$`],correctAnswer:0,explanation:`$f(0, y)/f_X(0) = y/\\tfrac12 = 2y$ です。$y$ は割る前の同時密度、$y + \\tfrac12$ は $Y$ の周辺密度です。$2y$ を0から1まで積分すると1になり、1つの分布になっていることも確かめられます。`},{id:`jd1-10`,question:`独立に同じ分布に従う観測 $x_1, \\ldots, x_n$ の同時密度が $f(x_1; \\theta) \\cdots f(x_n; \\theta)$ と書けるのはなぜですか。`,options:[`独立なら周辺密度の積になり、どれも同じ $f$ だから`,`$n$ が大きいと、観測の分布が正規分布に近づくから`,`$n$ が大きいと、観測の平均が期待値に近づくから`,`同時密度を全範囲で積分すると1になるから`],correctAnswer:0,explanation:`$n$ 個が独立なら、2つのときと同じく積 $f_1(x_1) \\cdots f_n(x_n)$ になり、同じ分布に従うので各因子が同じ $f$ になります。この積を母数 $\\theta$ の関数とみたものが尤度で、最尤法の出発点です。`}]},{id:`1.5-dist-features`,updatedAt:`2026-05-29`,title:`分布の特性値：歪度・尖度・変動係数`,chapter:2,description:`歪度・尖度・変動係数で、分布の「形」を数値で読む3つの道具を習得します。`,content:`💡 **このモジュールで学ぶこと**

「同じ平均・分散でも、分布の形が全く違う場合があります。なぜ？」前のモジュールで期待値・分散という道具を学びました。このモジュールでは、分布の「歪み」「裾の重さ」「相対的なばらつき」を数値で読む3つの指標を習得します。3つとも統計検定準1級の出題範囲表に載っている用語です。

💡 **なぜ期待値・分散だけでは足りないのか**

「年収の平均500万円、標準偏差200万円」と言われても、それだけでは「高所得者が少数ながら分布を右へ引っ張っているのか、それとも左右対称なのか」がわかりません。2つの分布が同じ平均・分散を持ちながら形が全く違うことがあります。分布の「形」をもう一歩詳しく捉えるには、3次・4次のモーメントを使った指標を使います。

---

### 1. 歪度：分布の「左右の非対称さ」

期待値（平均）と分散（広がり）を学んだので、次は分布の「傾き（非対称さ）」を数値化します。

「年収分布」を想像してください。多くの人が集まる山の右側に、高い年収の値が少しずつ長く続きます。これが**右裾が長い（正の歪み）**分布です。逆に、簡単な試験の点数では高い点に山ができ、低い点の側へ裾が延びます。これが**左裾が長い（負の歪み）**です。

この「左右の非対称さ」を1つの数値で表したのが**歪度（わいど）**（Skewness）です。

3次のべき乗を使うのは、3乗がプラス・マイナスの符号を保つからです。平均より右に外れた値（$X - \\mu > 0$）は3乗してもプラス、左に外れた値（$X - \\mu < 0$）は3乗してもマイナス。右へ大きく外れた値が効けば合計がプラス、左へ大きく外れた値が効けばマイナスになります。これを $\\sigma^3$ で割って単位を消したものが歪度です：

$$\\text{Skewness} = \\frac{E[(X-\\mu)^3]}{\\sigma^3}$$

- **歪度 = 0**：左右対称（左右対称な釣鐘形の**正規分布**がその典型です。正規分布は[正規分布の性質](/stats-pre1/1.10-normal-dist/)で詳しく学びます）
- **歪度 > 0（右裾が長い）**：右に長い尾がある（年収分布・地震規模など）
- **歪度 < 0（左裾が長い）**：左に長い尾がある（簡単な試験の点数など）

裾の向きは、平均・中央値・最頻値（最も多く出る値＝山の頂点）の並びにも表れます。

[[f-skew-mean-median]]

---

### 2. 尖度：分布の「裾の重さ」

歪度で「左右の非対称さ」がわかりました。次は「分布の裾がどれだけ重いか（外れ値が出やすいか）」を表す指標を学びます。

「株価の日次変動」を想像してください。ほとんどの日は小さな変動ですが、まれに大暴落や急騰が起きます。正規分布で見積もると、そうした大きな変動はほとんど起きない計算になりますが、実際にはそれより多く起きます。このような「裾が重い」分布を正規分布と区別するための指標が**尖度（せんど）**（Kurtosis）です。

$$\\text{Kurtosis} = \\frac{E[(X-\\mu)^4]}{\\sigma^4}$$

4次のべき乗は常にプラスで、平均から遠い値（外れ値）ほど値が爆発的に大きくなります。つまり外れ値が多いほど尖度は大きくなります。後で学ぶ正規分布の尖度はちょうど **3** になります。「超過尖度（= 尖度 − 3）」として正規分布を基準（0）にした定義も広く使われます。

- **尖度 > 3（超過尖度 > 0）**：裾が重く外れ値が出やすい（株価変動、保険の大災害）
- **尖度 = 3（超過尖度 = 0）**：正規分布と同じ裾の重さ（比較の基準値）
- **尖度 < 3（超過尖度 < 0）**：裾が軽くなだらかな形（一様分布など）

🎯 **押さえどころ**：正規分布の歪度は 0、尖度は 3（超過尖度は 0）。この2値は、他の分布の形を測る基準になります。

[[interactive:skewkurt]]

---

### 3. 変動係数：「単位が違うデータ」を比べる

「身長のばらつき（標準偏差 6 cm）」と「体重のばらつき（標準偏差 10 kg）」単位が違うのでそのまま比べられません。また「100円のお菓子と8万円のパソコンの価格ばらつき」も絶対額では比べにくいです。

このような場合に使うのが**変動係数**（Coefficient of Variation, CV）です。標準偏差を平均で割ることで「平均を1としたときの相対的なばらつき」を求めます：

$$\\text{CV} = \\frac{\\sigma}{\\mu}$$

| | 平均 | $\\sigma$ | CV |
|---|---|---|---|
| お菓子 | 100円 | 30円 | 0.30 |
| パソコン | 8万円 | 1万円 | 0.125 |

標準偏差はパソコンの方がずっと大きくても、平均に対する割合ではお菓子の方がばらつきが大きいとわかります。なお、平均 $\\mu > 0$（正の値）のときに意味のある指標です。

📖 **モーメント母関数（MGF）について**

「全次数のモーメントをまとめて扱える強力な道具・モーメント母関数（MGF）」は、正規分布などの具体的な分布と一緒に学ぶと意味が実感できます。MGF は[正規分布の性質](/stats-pre1/1.10-normal-dist/)で、点数の合計の例とともに解説します。

`,keyFormulas:[{label:`歪度`,formula:`\\text{Skewness} = \\dfrac{E[(X-\\mu)^3]}{\\sigma^3}`},{label:`尖度（ピアソン）`,formula:`\\text{Kurtosis} = \\dfrac{E[(X-\\mu)^4]}{\\sigma^4}`},{label:`超過尖度`,formula:`\\text{超過尖度} = \\dfrac{E[(X-\\mu)^4]}{\\sigma^4} - 3`},{label:`変動係数`,formula:`\\text{CV} = \\sigma / \\mu`}],quiz:[{id:`d1-3`,question:`正規分布の歪度と尖度（3を引かない定義）の値として正しい組み合わせはどれか？`,options:[`歪度 = 3、尖度 = 0`,`歪度 = 1、尖度 = 3`,`歪度 = 0、尖度 = 0`,`歪度 = 0、尖度 = 3`],correctAnswer:3,explanation:`正規分布は完全に左右対称なので歪度 = 0 です。尖度はピアソンの定義で $E[(X-\\mu)^4]/\\sigma^4 = 3$ です（3を引いた「超過尖度」を使う定義では0）。この2値が他の分布の歪度・尖度を評価するときの基準となります。`},{id:`d1-28`,question:`歪度が正（プラス）の分布の形の特徴はどれか？`,options:[`右裾が長く、高い値側に外れ値が出やすい（多くの場合、平均 > 中央値）`,`左裾が長く、右側に大きな値が少ない`,`峰が鋭く裾が薄い`,`完全に左右対称`],correctAnswer:0,explanation:`歪度が正（右歪み）の分布は右側に裾が長く伸びています。年収分布がその典型で、高い年収の側に裾が長く延びます。このとき平均は中央値より大きくなることが多いです（裾の大きな値が平均を引き上げるため）。歪度が負（左歪み）の場合は左裾が長くなります。`},{id:`d1-29`,question:`尖度（3を引かない定義）が3より大きい分布の特徴はどれか？`,options:[`歪度が必ず正になる`,`期待値が必ず0になる`,`正規分布より山が低く平らで、外れ値も出にくい`,`正規分布より裾が重い（外れ値が出やすい）`],correctAnswer:3,explanation:`尖度 > 3（超過尖度 > 0）の分布は正規分布より裾が重い形です（山も尖って見えることが多い）。株価の日次変動がその例で、ほとんどの日は小変動ですが、たまに大暴落・急騰が起きます。`},{id:`d1-6`,question:`変動係数（CV）の定義として正しいものはどれか？`,options:[`$\\sigma / \\mu$`,`$\\sigma^2 / \\mu$`,`$\\sigma / \\mu^2$`,`$\\mu / \\sigma$`],correctAnswer:0,explanation:`変動係数は $\\text{CV} = \\sigma / \\mu$ です。平均の大きさに対する標準偏差の相対的な割合を表すため、単位の異なる複数のデータのばらつきを比較するときに使います。平均が大きいほど同じ標準偏差でも相対的なばらつきは小さくなります。`},{id:`d1-41`,question:`超過尖度（excess kurtosis）の定義と正規分布での値はどれか？`,options:[`$E[(X-\\mu)^4]/\\sigma^4$、正規分布で 3`,`尖度（ピアソン） $- 3$、正規分布で 0`,`歪度 $\\div$ 尖度、正規分布で 1`,`$E[(X-\\mu)^3]/\\sigma^3$、正規分布で 0`],correctAnswer:1,explanation:`超過尖度 $=$ 尖度 $- 3$ と定義され、正規分布を基準（0）とした相対的な裾の重さを表します。超過尖度 $> 0$（裾が重い）は外れ値が出やすい分布、$< 0$ は裾が軽い分布（一様分布など）に対応します。統計ソフトの尖度は、特に指定しないと超過尖度を返すことが多いので注意が必要です。`},{id:`d1-43`,question:`製品Aの寸法（平均 50mm、標準偏差 2mm）と製品Bの重量（平均 500g、標準偏差 15g）のばらつきを比較するとき、変動係数（CV）が大きいのはどちらか？`,options:[`AもBも同じ`,`製品A（CV $= 0.04$）`,`製品B（CV $= 0.03$）`,`標準偏差が大きい製品B`],correctAnswer:1,explanation:`CV $= \\sigma / \\mu$ なので製品A：$2/50 = 0.04$（4%）、製品B：$15/500 = 0.03$（3%）。製品Aの方が平均に対する相対的なばらつきが大きいです。単位の異なるデータ（mmとg）を直接比べるには絶対値（標準偏差）ではなく相対値（CV）を使います。`},{id:`d1-51`,question:`歪度が正（右歪み）の分布でよく見られる、平均・中央値・最頻値の大小関係はどれか？`,options:[`最頻値 > 中央値 > 平均`,`平均 = 中央値 = 最頻値`,`平均 > 中央値 > 最頻値`,`中央値 > 平均 > 最頻値`],correctAnswer:2,explanation:`右歪みの分布では、右の裾に引っ張られて平均が最も大きくなります。最頻値（山の頂点）＜ 中央値（50%点）＜ 平均（外れ値の影響大）という順になることが多いです。ただし必ず成り立つ規則ではなく、歪度が正でも平均が中央値より小さい分布もあります。`},{id:`d1-52`,question:`歪度の式で3次乗 $(X-\\mu)^3$ を使う理由はどれか？`,options:[`計算が最も簡単だから`,`2乗より値が大きくなるから`,`常に正の値になるから`,`正負の符号が保たれ、平均からどちらに外れているかを区別できるから`],correctAnswer:3,explanation:`3次乗は元の符号を保ちます（正の数の3乗はプラス、負の数の3乗はマイナス）。これにより「平均より右（プラス方向）に外れた値」と「左（マイナス方向）に外れた値」を区別して合計できます。右に外れた値の寄与が左より大きければ歪度はプラスになります。一方、4次乗（尖度に使用）は常にプラスのため方向は区別できません。`},{id:`d1-53`,question:`「全員が同じ点数を取った試験の得点データ」の変動係数（CV）はいくらか？`,options:[`1`,`無限大`,`0`,`計算不能`],correctAnswer:2,explanation:`全員が同じ値なら標準偏差 $\\sigma = 0$ なので、CV $= 0/\\mu = 0$ です。CV = 0 は「相対的なばらつきがゼロ」すなわち全データが同一値であることを意味します。逆に CV が大きいほど「平均値に対してデータの散らばりが大きい」ことを示します。`},{id:`d1-54`,question:`歪度が負（左歪み）の分布の例として最も適切なものはどれか？`,options:[`地震のマグニチュード分布`,`年収分布`,`難易度が低い試験の得点分布（ほとんどの人が高得点）`,`サイコロを1回振ったときの出目`],correctAnswer:2,explanation:`難易度が低い試験では、ほとんどの人が高得点（右側）に集まり、少数の低得点者が左に裾を引きます。左歪み（負の歪度）の典型例です。年収分布は右歪み（正の歪度）、地震のマグニチュードも右歪み（小さい地震が多く大きな地震が稀）、サイコロの出目は左右対称（歪度0）です。`}]},{id:`1.5b-correlation`,updatedAt:`2026-11-09`,title:`相関・偏相関・条件付き期待値`,chapter:2,description:`相関係数・偏相関係数・全期待値の法則で、多変数の関係を分析する道具を習得します。`,content:`💡 **このモジュールで学ぶこと**

前のモジュールで1変数の分布の特性値（歪度・尖度・変動係数）を学びました。ここでは視野を2変数以上に広げます。「2変数の間にどんな線形関係があるか」を測る相関係数、「第3の変数の影響を除いた純粋な関係」を測る偏相関係数、そして「ある情報を得たとき期待値がどう変わるか」を扱う条件付き期待値を学びます。これらは後の章で学ぶ回帰分析・多変量解析すべての基礎となる考え方です。

---

### 1. 相関係数：2変数の線形関係の強さ

散布図に平均の位置（$\\bar{x}$、$\\bar{y}$）の線を引くと、平面が4つの区画に分かれます。各点について $(x-\\bar{x})(y-\\bar{y})$ を作ると、これは「点」と「平均の交点」を対角とする長方形の、符号つきの面積です。右上と左下の点では正、左上と右下の点では負になります。この面積を全点で平均したものが**共分散**です。

[[cov-quadrants]]

データの平均 $\\bar{x}$、$\\bar{y}$ を期待値 $\\mu_X$、$\\mu_Y$ に、「全点で平均する」を「期待値をとる」に置き換えると、確率変数の共分散 $\\text{Cov}(X, Y) = E[(X-\\mu_X)(Y-\\mu_Y)]$ になります（[確率分布の基礎：期待値と分散](/stats-pre1/1.4b-mean-variance/)の和の分散の公式に出てきたものです）。共分散は関係の向きと大きさを表しますが、単位に依存するという弱点があります。身長を cm から m に直すだけで、値は 1/100 になります。これを標準化（単位を消す）したものが**ピアソン相関係数**（Pearson Correlation Coefficient）です：

$$r_{XY} = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y}$$

- 値域は $-1 \\leq r_{XY} \\leq 1$ です。標準化（$\\sigma_X \\sigma_Y$ で割る）によって、どんな強さの線形関係も必ず $\\pm 1$ の範囲に収まるよう設計されています（コーシー・シュワルツ不等式により $|\\text{Cov}(X,Y)| \\leq \\sigma_X \\sigma_Y$ が保証されます）。
- $r = 1$：完全な正の線形関係、$r = -1$：完全な負の線形関係、$r = 0$：線形関係なし

**重要な注意**：$r = 0$（無相関）は「独立」を意味しません。たとえば $X$ が0を中心に左右対称なら、$Y = X^2$ は $X$ で決まるのに $r = 0$ になります。

[[f-zero-corr]]

🎯 **つまずきやすい点**：独立 $\\Rightarrow$ 無相関（$r=0$）は、相関係数が定義できる（分散が有限な）とき成立しますが、逆（無相関 $\\Rightarrow$ 独立）は一般に成立しません。ただし多変量正規分布では「無相関 $\\Leftrightarrow$ 独立」が成立します（[多変量正規分布](/stats-pre1/1.9-multivariate/)で扱います）。

---

### 2. 偏相関係数：擬似相関を見破る

「アイスクリームの売上（$X$）と溺死者数（$Y$）には強い正の相関がある」しかしこれはアイスも溺死も「気温が高い夏に増える」だけで、直接の因果関係はありません。気温（$Z$）という共通の原因によって生じた**擬似相関**です。

気温（$Z$）の影響を取り除いたときの $X$ と $Y$ の純粋な関係を測るのが**偏相関係数**です。操作のイメージは「$Z$ を取り除いた残り同士の相関」です：

1. $X$ から $Z$ との線形関係を引き算した残差 $e_X$（$Z$ の影響を除いた $X$）を作る
2. $Y$ から $Z$ との線形関係を引き算した残差 $e_Y$（$Z$ の影響を除いた $Y$）を作る
3. $e_X$ と $e_Y$ の相関係数が偏相関係数

この3つの手順を、同じデータで順に描くと次のようになります。

[[resid-steps]]

この手順を3変数の相関係数 $r_{XY}, r_{XZ}, r_{YZ}$ だけで表すと：

$$r_{XY \\cdot Z} = \\frac{r_{XY} - r_{XZ} r_{YZ}}{\\sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)}}$$

図の3つの相関 $r_{XY}, r_{XZ}, r_{YZ}$ をこの式に入れると、④と同じ値になります。偏相関が 0 に近いことから言えるのは「気温で直線的に説明できる分を除くと関係が残らない」までで、因果の有無まではこの計算だけでは言えません。

---

### 3. 条件付き期待値と条件付き分散

「男女（$Y$）で分けたとき、それぞれの身長（$X$）の平均はどう変わるか？」[条件付き確率と統計的独立](/stats-pre1/1.2-conditional/)の発想を期待値・分散に適用したものです。

$Y = y$ という条件のもとでの $X$ の期待値を**条件付き期待値** $E[X \\mid Y = y]$ と呼びます。「$Y = y$ とわかったとき $X$ はどの確率分布に従うか」を表す関数が[条件付き密度](/stats-pre1/1.4c-joint-conditional/) $f_{X|Y}(x \\mid y)$（= $Y=y$ を固定したときの $X$ の PDF）で、これを使って期待値を計算します：

$$E[X \\mid Y = y] = \\int x \\, f_{X|Y}(x \\mid y)\\, dx$$

条件付き期待値は $y$ の値によって変わる関数です（$y = $ 男性なら男性の平均身長、$y = $ 女性なら女性の平均身長）。

**全期待値の法則（Law of Total Expectation）**：

$$E[X] = E[E[X \\mid Y]]$$

「グループ（$Y$）ごとの平均を、グループの大きさ（出現確率）で加重平均したものが全体の平均に等しい」という法則です。例：男性の平均身長 170cm（比率 60%）、女性 157cm（比率 40%）なら全体 $= 170 \\times 0.6 + 157 \\times 0.4 = 164.8$ cm。

**全分散の法則（Law of Total Variance）**：

全体の分散はどこから来るのでしょうか。先ほどの身長の例で考えます。全員の身長がばらつく理由は2つあります。

- **グループ内のばらつき**：男性同士でも身長は違う（個人差）
- **グループ間のばらつき**：男性の平均（170cm）と女性の平均（157cm）がそもそも違う

この2つを足し合わせると全体のばらつきになります：

$$\\text{Var}(X) = E[\\text{Var}(X \\mid Y)] + \\text{Var}(E[X \\mid Y])$$

ここで $\\text{Var}(X \\mid Y = y)$ はグループ $y$ の中での分散（条件付き分散）です。第1項はそれを比率で重み付けて平均したもの＝**群内変動**、第2項はグループ平均 $E[X \\mid Y=y]$ のばらつき＝**群間変動**です。男性の分散 36、女性 25 として図と表で確かめます（差＝グループ平均−全体平均）。

[[f-total-var]]

| | 男性 | 女性 | 重み付き平均 |
|---|---|---|---|
| 比率 | 0.6 | 0.4 | |
| 平均 | 170 | 157 | 164.8 |
| 分散 | 36 | 25 | 31.6＝第1項 |
| 差の2乗 | 27.04 | 60.84 | 40.56＝第2項 |

全体の分散は $31.6 + 40.56 = 72.16$（標準偏差 約 8.5cm）です。

後の章で学ぶ分散分析（ANOVA）は、この分解を利用して「グループ間の差が偶然では説明できないほど大きいか」を検定します（平方和 $SS$ で書くと $SS_{\\text{全体}} = SS_{\\text{群内}} + SS_{\\text{群間}}$）。`,keyFormulas:[{label:`ピアソン相関係数`,formula:`r_{XY} = \\dfrac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}`},{label:`偏相関係数`,formula:`r_{XY\\cdot Z} = \\dfrac{r_{XY} - r_{XZ}r_{YZ}}{\\sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)}}`},{label:`条件付き期待値`,formula:`E[X \\mid Y=y] = \\int x\\,f_{X|Y}(x|y)\\,dx`},{label:`全期待値の法則`,formula:`E[X] = E[E[X\\mid Y]]`},{label:`全分散の法則`,formula:`\\begin{aligned} &\\text{Var}(X) \\\\ &= E[\\text{Var}(X\\mid Y)] + \\text{Var}(E[X\\mid Y]) \\end{aligned}`}],quiz:[{id:`d1-8`,question:`偏相関係数 $r_{XY\\cdot Z}$ が何を表すかとして正しいものはどれか？`,options:[`$Z$ の影響を除いた $X$ と $Y$ の純粋な相関`,`$X$・$Y$・$Z$ の3変数の平均相関`,`$Z$ と $X$ の相関から $Z$ と $Y$ の相関を引いたもの`,`$X$ と $Y$ の相関係数を $Z$ で割ったもの`],correctAnswer:0,explanation:`偏相関係数は「第3の変数 $Z$ の効果を統計的にコントロール（除去）した後の $X$ と $Y$ の関係の強さ」を測ります。例：アイス売上と溺死者数の見かけ上の相関（擬似相関）は、気温という共通原因 $Z$ の影響を除くと消えることが偏相関係数で確認できます。`},{id:`d1-9`,question:`全分散の法則 $\\text{Var}(X) = E[\\text{Var}(X|Y)] + \\text{Var}(E[X|Y])$ の2つの成分はそれぞれ何を表すか？`,options:[`測定の誤差によるばらつきと、標本の大きさによるばらつき`,`グループ内のばらつきの最大値と、全体平均のばらつき`,`1次モーメントと2次モーメントの差`,`グループ内のばらつきの平均と、グループ平均のばらつき`],correctAnswer:3,explanation:`$E[\\text{Var}(X|Y)]$ は「各グループ内のばらつきを平均したもの（群内変動）」、$\\text{Var}(E[X|Y])$ は「グループ平均のばらつき（群間変動）」です。分散分析の平方和（SS）の分解（$SS_{\\text{全体}} = SS_{\\text{群内}} + SS_{\\text{群間}}$）はこの法則の応用です。`},{id:`d1-30`,question:`全期待値の法則 $E[X] = E[E[X \\mid Y]]$ の実用的な意味として最も適切なものはどれか？`,options:[`期待値を2回計算すれば精度が上がる`,`グループ（$Y$）ごとの平均を、グループの大きさで加重平均したものが全体の平均に等しい`,`条件付き期待値は常に全体の期待値と等しい`,`$X$ と $Y$ が独立のときのみ成立する`],correctAnswer:1,explanation:`全期待値の法則は「男性の平均身長 × 男性の比率 + 女性の平均身長 × 女性の比率 = 全体の平均身長」という直感に対応します。$E[E[X \\mid Y]] = \\sum_y E[X \\mid Y=y] P(Y=y)$ という計算が全体の期待値を与えます。独立かどうかに関わらず常に成立します。`},{id:`d1-44`,question:`確率変数 $X$, $Y$ のピアソン相関係数 $r_{XY}$ の定義として正しいものはどれか？`,options:[`$\\text{Cov}(X,Y) / (\\sigma_X \\sigma_Y)$`,`$\\text{Cov}(X,Y) / \\sigma_X$`,`$\\text{Cov}(X,Y)$`,`$E[XY]$`],correctAnswer:0,explanation:`ピアソン相関係数は $r_{XY} = \\text{Cov}(X,Y) / (\\sigma_X \\sigma_Y)$ です。共分散を両変数の標準偏差の積で割ることで単位が消え、$-1 \\leq r \\leq 1$ の単位のない指標になります（コーシー・シュワルツ不等式 $|\\text{Cov}(X,Y)| \\leq \\sigma_X \\sigma_Y$ による）。`},{id:`d1-45`,question:`相関係数 $r_{XY} = 0$（無相関）が意味することとして正しいものはどれか？`,options:[`$X$ と $Y$ は独立である`,`$X$ と $Y$ の間に一切の関係がない`,`$E[XY] = 0$ である`,`$X$ と $Y$ の間に線形の関係がない`],correctAnswer:3,explanation:`無相関（$r=0$）は「線形関係がない」ことを意味するにすぎません。例えば $Y = X^2$（$X$ が平均0の対称分布）では $r_{XY} = 0$ でも $X$ と $Y$ の間には強い非線形関係があります。独立 $\\Rightarrow$ 無相関は成立しますが、逆は一般には成立しません（多変量正規分布では成立します）。`},{id:`d1-46`,question:`$r_{XY} = 0.7$、$r_{XZ} = 0.5$、$r_{YZ} = 0.5$ のとき、偏相関係数 $r_{XY \\cdot Z}$ はいくらか？`,options:[`$0.25$`,`$0.45$`,`$0.60$`,`$0.70$`],correctAnswer:2,explanation:`$r_{XY \\cdot Z} = (r_{XY} - r_{XZ}r_{YZ}) / \\sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)} = (0.7 - 0.5 \\times 0.5) / \\sqrt{(1-0.25)(1-0.25)} = 0.45 / \\sqrt{0.75^2} = 0.45 / 0.75 = 0.60$。$Z$ の影響を除くと元の相関 0.7 から 0.60 に下がります。`},{id:`d1-47`,question:`条件付き期待値 $E[X \\mid Y = y]$ の説明として正しいものはどれか？`,options:[`$X$ と $Y$ の積の期待値`,`$Y = y$ と観測されたときの $X$ の平均（条件付き確率分布に基づく）`,`$Y$ の期待値を $X$ で割ったもの`,`すべての $y$ で同じ値をとる定数`],correctAnswer:1,explanation:`$E[X \\mid Y = y]$ は「$Y = y$ という情報を得たときの $X$ の条件付き確率分布 $f_{X|Y}(x|y)$ に基づく期待値」です。例えば $Y = $ 性別のとき $E[身長 \\mid Y = 男性]$ は「男性の平均身長」を意味します。$y$ の値によって異なる値をとる $y$ の関数です。`},{id:`d1-48`,question:`男性（比率60%・平均身長170cm）と女性（比率40%・平均身長157cm）のとき、全期待値の法則で全体の平均身長はいくらか？`,options:[`$163.5$cm`,`$163.8$cm`,`$164.8$cm`,`$165.2$cm`],correctAnswer:2,explanation:`$E[\\text{身長}] = E[E[\\text{身長} \\mid \\text{性別}]] = 170 \\times 0.6 + 157 \\times 0.4 = 102 + 62.8 = 164.8$cm。男性比率60%・女性比率40%での加重平均です。全期待値の法則は「グループ分けして計算した後にグループの確率で加重平均する」操作です。`},{id:`d1-49`,question:`独立な確率変数 $X$, $Y$ の共分散 $\\text{Cov}(X,Y)$ と相関係数 $r_{XY}$ はそれぞれいくらか？`,options:[`$\\text{Cov}=1,\\ r=1$`,`$\\text{Cov}=0,\\ r=0$`,`$\\text{Cov}=0,\\ r=1$`,`$\\text{Cov}=1,\\ r=0$`],correctAnswer:1,explanation:`独立な確率変数については $\\text{Cov}(X,Y) = E[XY] - E[X]E[Y] = E[X]E[Y] - E[X]E[Y] = 0$（独立なら $E[XY]=E[X]E[Y]$）。相関係数はその定義より $r_{XY} = 0/(\\sigma_X \\sigma_Y) = 0$ です。独立 $\\Rightarrow$ 無相関（$r=0$）は、相関係数が定義できる（分散が有限な）とき成立します。`},{id:`d1-50`,question:`全分散の法則 $\\text{Var}(X) = E[\\text{Var}(X \\mid Y)] + \\text{Var}(E[X \\mid Y])$ で、「群間変動」に対応する項はどれか？`,options:[`$\\text{Var}(X)$ 全体`,`$E[\\text{Var}(X \\mid Y)]$（各グループ内のばらつきの平均）`,`$\\text{Var}(E[X \\mid Y])$（グループ平均のばらつき）`,`両項の積`],correctAnswer:2,explanation:`$\\text{Var}(E[X \\mid Y])$ は「グループごとの平均 $E[X \\mid Y=y]$ がどれだけばらついているか」すなわち群間変動です。一方 $E[\\text{Var}(X \\mid Y)]$ は「各グループ内のばらつきを平均したもの」（群内変動）です。分散分析で全体の変動を群間と群内に分けるのは、この法則に対応します。`}]},{id:`1.6-binomial`,updatedAt:`2026-12-04`,title:`離散分布の基礎：一様・ベルヌーイ・二項・超幾何分布`,chapter:3,description:`部品の検査を例に、1個を調べるベルヌーイ分布、独立にくり返す二項分布、箱から戻さずに取り出す超幾何分布を学びます。最初に、いちばん単純な離散一様分布も見ます。`,content:`💡 **このモジュールで学ぶこと**

工場で作った部品を10個調べると、不良品は何個混じっているでしょうか。0個のこともあれば、3個のこともあります。

不良品が何個になりやすいかは、どう調べるかで変わります。大量に作られる部品の中から調べるのか、部品が決まった数だけ入った箱から取り出すのかで、使う分布が違うのです。

読み終えると、次のことができるようになります。

- どの値も同じ確率で出る分布（離散一様分布）の期待値と分散を求められる
- 結果が2通りの試行をベルヌーイ分布で表し、期待値と分散を求められる
- 独立な試行をくり返したときの成功回数の確率を、二項分布で計算できる
- 箱から戻さずに取り出すときの確率・期待値・分散を、超幾何分布で求められる
- 全体の大きさを見て、二項分布と超幾何分布を使い分けられる

---

### 1. どの値も同じ確率で出る：離散一様分布

部品の話に入る前に、いちばん単純な分布で確率、期待値、分散を確かめておきます。サイコロを1回振ると、1から6のどの目も同じ確率 $1/6$ で出ます。

このように、とりうる値がどれも同じ確率で出る分布を**離散一様分布**と呼びます。値が1から $n$ までなら、確率、期待値、分散は次のとおりです。

$$\\begin{aligned} P(X = k) &= \\frac{1}{n} \\quad (k = 1, 2, \\ldots, n) \\\\ E[X] &= \\frac{n+1}{2}, \\qquad \\text{Var}(X) = \\frac{n^2-1}{12} \\end{aligned}$$

サイコロなら、期待値は $(1+2+\\cdots+6)/6 = 3.5$、分散は $35/12 \\approx 2.92$ で、標準偏差は約1.71です。

[[f-uniform]]

部品の検査では、不良品が0個、1個、2個となる確率は同じではありません。ここからは、そのように値ごとに確率が違う場合を、部品1個から順に見ていきます。

---

### 2. 1個を調べる：ベルヌーイ分布

部品を1個調べて、不良品かどうかを見ます。結果は「不良」と「良品」の2通りです。

このように結果が2通りしかない試行を**ベルヌーイ試行**と呼びます。数えたい方の結果（ここでは不良）を、望ましい結果かどうかに関係なく「成功」と呼びます。

不良なら1、良品なら0をとる変数を $X$ とします。不良の確率を $p$ とすると、$X$ がとる値の確率は次のとおりで、この分布を**ベルヌーイ分布**と呼びます。

$$P(X = 1) = p, \\qquad P(X = 0) = 1-p$$

期待値は $1 \\times p + 0 \\times (1-p) = p$ です。また、$X$ は0か1なので $X^2 = X$ で、$E[X^2] = E[X] = p$ となります。したがって、分散は次のようになります。

$$\\text{Var}(X) = E[X^2] - (E[X])^2 = p - p^2 = p(1-p)$$

不良の確率が $p = 0.2$ なら、期待値は0.2、分散は $0.2 \\times 0.8 = 0.16$ です。

[[f-bernoulli]]

---

### 3. 10個を調べる：二項分布

次に、大量に作られる部品の中から10個を調べます。部品全体の不良品の割合は0.2です。10個は全体に比べてごく少ないので、1個抜いても残りの不良の割合はほぼ0.2のままです。そのため、前の部品が不良かどうかで次の部品が不良になる確率は変わらず、各部品の結果は独立とみなせます（第5節で確かめます）。

10個のうちの不良品の数を $X$ として、$X$ がちょうど $k$ になる確率を求めます。まず $k = 2$ の場合を考えます。

はじめに、どの部品が不良かを1つに決めた場合を考えます。たとえば「1個目と2個目だけが不良」になる確率は、独立なので1個ずつの確率を掛けて $0.2^2 \\times 0.8^8$ です。

どの2個が不良でも、確率は同じ $0.2^2 \\times 0.8^8$ です。10個からどの2個が不良かを選ぶ方法は $\\,{}_{10}\\mathrm{C}_{2} = 45$ 通りあるので、不良品がちょうど2個の確率は次のとおりです。

$$\\begin{aligned} P(X = 2) &= {}_{10}\\mathrm{C}_{2} \\times 0.2^2 \\times 0.8^8 \\\\ &\\approx 45 \\times 0.04 \\times 0.168 \\approx 0.30 \\end{aligned}$$

一般に、成功（ここでは不良）の確率が $p$ の試行を $n$ 回、独立にくり返したときの成功回数の分布を**二項分布** $B(n, p)$ と呼びます。

$$\\begin{aligned} P(X = k) &= {}_{n}\\mathrm{C}_{k}\\, p^k (1-p)^{n-k} \\\\ E[X] &= np, \\qquad \\text{Var}(X) = np(1-p) \\end{aligned}$$

$X$ は、部品1個ごとの結果（不良なら1、良品なら0）を $n$ 個足したものです。期待値は $p$ の $n$ 個分です。1個ごとの結果は独立なので、分散も $p(1-p)$ の $n$ 個分になります。部品の例では、期待値は $10 \\times 0.2 = 2$ 個、分散は $10 \\times 0.2 \\times 0.8 = 1.6$ で、標準偏差は $\\sqrt{1.6} \\approx 1.26$ 個です。

[[f-binomial]]

なお、$B(m, p)$ と $B(n, p)$ に従う独立な2つの値を足すと、0か1の値を $m+n$ 個足したことになるので、和は $B(m+n, p)$ に従います。これを二項分布の**再生性**と呼びます。また、$np$ と $n(1-p)$ がどちらも大きければ[正規分布で近似](/stats-pre1/1.7c-poisson-normal/)できます。$n$ が大きく $p$ がとても小さければ、次のモジュールの[ポアソン分布](/stats-pre1/1.7-poisson/)で近似できます（少数法則）。

---

### 4. 箱から取り出す：超幾何分布

今度は、50個入りの箱に不良品が10個混じっているとします。この箱から10個を取り出して調べ、取り出した部品は箱に戻しません。箱の中の50個のように、調べたい対象の全体を**母集団**と呼びます。

二項分布との違いは、1個取り出すたびに箱の中身が変わることです。最初の1個が不良なら、残り49個のうち不良は9個になり、次に不良を引く確率が下がります。第3節の大量に作られる部品では、1個抜いても残りの不良の割合はほぼ0.2のままでした。

取り出した部品を毎回戻す取り出し方を**復元抽出**、戻さない取り出し方を**非復元抽出**と呼びます。非復元抽出では、前に何が出たかで次に不良を引く確率が変わるので、確率の掛け算がそのままでは使えません。そこで、取り出し方が何通りあるかを数えて確率を求めます。

取り出した10個のうちの不良品の数を $X$ とします。50個から10個を選ぶ方法は $\\,{}_{50}\\mathrm{C}_{10}$ 通りです。そのうち、不良10個から $k$ 個、良品40個から $10-k$ 個を選ぶ方法は $\\,{}_{10}\\mathrm{C}_{k} \\times {}_{40}\\mathrm{C}_{10-k}$ 通りです。

$$P(X = k) = \\frac{{}_{10}\\mathrm{C}_{k} \\times {}_{40}\\mathrm{C}_{10-k}}{{}_{50}\\mathrm{C}_{10}}$$

たとえば不良品がちょうど2個の確率は約0.34で、第3節の二項分布の0.30より少し高くなります。

箱から戻さずに取り出すときのこの分布を、**超幾何分布**と呼びます。一般には、$N$ 個のうち $K$ 個が不良で、$n$ 個を戻さずに取り出すとき、次のようになります。

$$P(X = k) = \\frac{{}_{K}\\mathrm{C}_{k} \\times {}_{N-K}\\mathrm{C}_{n-k}}{{}_{N}\\mathrm{C}_{n}}, \\qquad E[X] = n\\,\\frac{K}{N}$$

前に何が出たかを知らないまま、2回目や10回目に取り出す1個だけを見ると、それが50個のうちどの部品である確率も $1/50$ で同じです。そのため、各回で不良を引く確率はどれも $K/N = 0.2$ で、期待値は二項分布と同じ $10 \\times 0.2 = 2$ 個です。

違いが出るのは分散です。超幾何分布の分散は、二項分布の分散に $(N-n)/(N-1)$ を掛けた形になります。この比を**有限母集団修正**と呼びます。箱の例では $N - n = 40$、$N - 1 = 49$ で $40/49 \\approx 0.82$ なので、分散は $1.6 \\times 0.82 \\approx 1.31$ です。

$$\\text{Var}(X) = n\\,\\frac{K}{N}\\left(1-\\frac{K}{N}\\right)\\frac{N-n}{N-1}$$

戻さないと、不良を引けば残りの不良が減り、良品を引けば残りの良品が減ります。そのため、不良ばかり、良品ばかりという偏った結果が出にくく、分散が小さくなるのです。

[[f-hypergeo]]

---

### 5. どちらを使うか

使い分けの基準は1つで、前に何が出たかによって、次に不良を引く確率が変わるかどうかです。変わらない（各回が独立とみなせる）なら二項分布、変わるなら超幾何分布を使います。

変わらないとみなせるのは、毎回戻すときと、母集団が取り出す数に比べて十分大きいときです。たとえば1000個中200個が不良なら、10個取り出して仮に全部が不良でも、残りの不良の割合は $190/990 \\approx 0.192$ で、ほとんど変わりません。

目安は、取り出す数が母集団の5%未満であることです。5%（1000個から50個）でも有限母集団修正は $950/999 \\approx 0.95$ で、分散は二項分布と5%ほどしか違いません。

第3節の、大量に作られる部品から10個を調べる場合がこれに当たり、二項分布で近似できます。箱の例は10個が50個の20%にあたるので、超幾何分布を使います。

最初の問いに戻ると、10個中の不良品の数は、大量に作られる部品から調べるならほぼ $B(10, 0.2)$、50個入りの箱から取り出すなら超幾何分布に従います。どちらも期待値は2個ですが、分散は1.6と1.31で、箱から取り出す方がばらつきは小さくなります。`,keyFormulas:[{label:`離散一様分布（値は1から n まで）`,formula:`E[X] = \\dfrac{n+1}{2},\\quad \\text{Var}(X) = \\dfrac{n^2-1}{12}`},{label:`ベルヌーイ分布の期待値・分散`,formula:`E[X] = p,\\quad \\text{Var}(X) = p(1-p)`},{label:`二項分布 B(n, p)`,formula:`\\begin{aligned} P(X=k) &= {}_{n}\\mathrm{C}_{k}\\, p^k (1-p)^{n-k} \\\\ E[X] &= np,\\quad \\text{Var}(X) = np(1-p) \\end{aligned}`},{label:`超幾何分布の確率`,formula:`P(X=k) = \\dfrac{{}_{K}\\mathrm{C}_{k} \\times {}_{N-K}\\mathrm{C}_{n-k}}{{}_{N}\\mathrm{C}_{n}}`},{label:`超幾何分布の期待値・分散`,formula:`\\begin{aligned} E[X] &= n\\dfrac{K}{N} \\\\ \\text{Var}(X) &= n\\dfrac{K}{N}\\Bigl(1-\\dfrac{K}{N}\\Bigr)\\dfrac{N-n}{N-1} \\end{aligned}`},{label:`使い分け：毎回戻すなら二項分布。戻さなくても、取り出す数が母集団の5%未満なら`,formula:`\\text{超幾何分布} \\approx B\\!\\left(n,\\ \\tfrac{K}{N}\\right)`}],quiz:[{id:`dis1-9`,question:`サイコロの目（1から6の離散一様分布）の期待値と分散として正しいものはどれですか。`,options:[`期待値 3、分散 1`,`期待値 3.5、分散 1`,`期待値 3.5、分散 1.71`,`期待値 3.5、分散 35/12`],correctAnswer:3,explanation:`1から $n$ までの離散一様分布の期待値は $(n+1)/2$、分散は $(n^2-1)/12$ です。$n=6$ では期待値 $7/2 = 3.5$、分散 $35/12 \\approx 2.92$ です。1.71 は標準偏差 $\\sqrt{35/12}$ です。`},{id:`dis1-31`,question:`成功の確率が $p$ のベルヌーイ分布の期待値と分散として正しいものはどれですか。`,options:[`期待値 $p$、分散 $p(1-p)$`,`期待値 $1/p$、分散 $(1-p)/p^2$`,`期待値 $p$、分散 $p^2$`,`期待値 $p^2$、分散 $p(1-p)$`],correctAnswer:0,explanation:`期待値は $1 \\times p + 0 \\times (1-p) = p$ です。$X^2 = X$ なので $E[X^2] = p$ となり、分散は $p - p^2 = p(1-p)$ です。$p^2$ は $(E[X])^2$ で、分散ではありません。`},{id:`dis1-1`,question:`二項分布 $B(n, p)$ の分散として正しいものはどれですか。`,options:[`$np^2$`,`$n^2p$`,`$np$`,`$np(1-p)$`],correctAnswer:3,explanation:`二項分布に従う値は、独立なベルヌーイ分布の値を $n$ 個足したものなので、分散はベルヌーイ分布の分散 $p(1-p)$ の $n$ 個分で $np(1-p)$ です。$np$ は期待値です。`},{id:`dis1-32`,question:`二項分布の式で、各回の結果が独立であることが必要な理由はどれですか。`,options:[`試行の回数を自由に決められるようにするため`,`1つの並び方の確率を、各回の確率の掛け算で求められるようにするため`,`回数 $n$ が大きいときに、二項分布を正規分布で近似できるようにするため`,`成功の確率を0.5に近づけるため`],correctAnswer:1,explanation:`独立なら、たとえば「不良・不良・良品」の確率は $p \\cdot p \\cdot (1-p)$ と掛け算で求まり、並び方の数 $\\,{}_{n}\\mathrm{C}_{k}$ を掛けると二項分布の式になります。箱から戻さずに取り出すときは、前に何が出たかで次の確率が変わる（独立でない）ので、超幾何分布を使います。`},{id:`dis1-35`,question:`コインを5回投げて、表が3回以上出る確率はいくらですか（表の確率は0.5）。`,options:[`$0.5$`,`$0.3125$`,`$0.1875$`,`$0.8125$`],correctAnswer:0,explanation:`「3回以上」は3回、4回、5回のどれかなので、$P(X=3) + P(X=4) + P(X=5)$ を足します。二項分布で計算すると $(10+5+1)/32 = 0.5$ です。0.3125 は3回ちょうどの確率だけ、0.1875 は4回以上、0.8125 は2回以上の確率です。`},{id:`dis1-5`,question:`袋に赤玉6個と白玉4個、計10個が入っています。戻さずに3個取り出すとき、赤玉がちょうど2個である確率はどれですか。`,options:[`$\\,{}_{3}\\mathrm{C}_{2} \\cdot (0.6)^2 \\cdot (0.4)^1$`,`$(0.6)^2 \\cdot 0.4$`,`$\\,{}_{6}\\mathrm{C}_{2} \\times {}_{4}\\mathrm{C}_{1}/{}_{10}\\mathrm{C}_{2}$`,`$\\,{}_{6}\\mathrm{C}_{2} \\times {}_{4}\\mathrm{C}_{1}/{}_{10}\\mathrm{C}_{3}$`],correctAnswer:3,explanation:`戻さずに取り出す（非復元抽出）ので、超幾何分布を使います。$P(X=2) = {}_{6}\\mathrm{C}_{2} \\times {}_{4}\\mathrm{C}_{1}/{}_{10}\\mathrm{C}_{3} = 15 \\times 4 / 120 = 0.5$ です。分母は10個から3個を選ぶ方法の数 $\\,{}_{10}\\mathrm{C}_{3}$ で、$\\,{}_{10}\\mathrm{C}_{2}$ ではありません。毎回戻す（復元抽出）なら、二項分布 $B(3, 0.6)$ を使います。`},{id:`dis1-34`,question:`超幾何分布の期待値 $nK/N$ が、二項分布の期待値 $np$ と同じ形になる理由はどれですか。`,options:[`偶然の一致だから`,`超幾何分布は、二項分布で回数を決まった数に限った特別な場合だから`,`2つは同じ分布だから`,`$K/N$ が、1個を取り出したときに不良を引く確率にあたるから`],correctAnswer:3,explanation:`$K/N$ は箱の中の不良品の割合です。何回目に取り出す1個でも、前の結果を知らなければ、不良を引く確率は $K/N$ です。期待値 $n \\times K/N$ は「取り出す数 $\\times$ 不良を引く確率」の形で、二項分布の $np$ と同じです。分散には有限母集団修正 $(N-n)/(N-1)$ が掛かるので、2つは同じ分布ではありません。`},{id:`dis1-61`,question:`20個中4個が不良の箱から5個を戻さずに取り出すとき、不良品の数の分散は、毎回戻す場合の二項分布 $B(5, 0.2)$ の分散0.8と比べてどうなりますか。`,options:[`0.8より大きい（約1.01）`,`0.8と同じ`,`0.8より小さい（約0.63）`,`期待値が1より小さくなるので、分散も小さくなる`],correctAnswer:2,explanation:`戻さずに取り出すと、分散に有限母集団修正 $(N-n)/(N-1) = 15/19 \\approx 0.79$ が掛かり、$0.8 \\times 0.79 \\approx 0.63$ になります。期待値は $5 \\times 0.2 = 1$ で、二項分布と変わりません。`},{id:`dis1-8`,question:`二項分布と超幾何分布を使い分ける決め手はどれですか。`,options:[`確率を求めたい値がいくつあるか`,`取り出す回数が10回以上か（10回以上なら超幾何分布、10回未満なら二項分布）`,`前に何が出たかで、次に不良を引く確率が変わるか`,`成功の確率が大きいか小さいか`],correctAnswer:2,explanation:`毎回戻すときや、母集団が取り出す数に比べて十分大きいときは、前に何が出ても次に不良を引く確率がほとんど変わらないので、二項分布を使います。決まった数から戻さずに取り出し、前の結果で次の確率が変わるときは、超幾何分布を使います。`},{id:`dis1-36`,question:`取り出す数が母集団の個数の5%未満のとき、超幾何分布の代わりに近似として使える分布はどれですか。`,options:[`正規分布`,`二項分布`,`幾何分布`,`ポアソン分布`],correctAnswer:1,explanation:`戻さずに取り出しても、残りの中の不良品の割合はほとんど変わりません。そのため各回を独立とみなせ、$B(n, K/N)$ で近似できます。たとえば、10万個作った部品から100個を調べるときです。`}]},{id:`1.7-poisson`,updatedAt:`2026-11-23`,title:`ポアソン分布：少数法則と期待値・分散`,chapter:3,description:`1時間の事故の件数のように、平均件数だけが分かっている稀な出来事の件数を表すポアソン分布を、二項分布から作り、期待値と分散がどちらも平均件数に等しくなることまで学びます。`,content:`💡 **このモジュールで学ぶこと**

前のモジュール[離散分布の基礎](/stats-pre1/1.6-binomial/)の二項分布は、「$n$ 回試して何回成功するか」を数えました。では「1時間に起きる事故の件数」のように、何回試したかを数えられない件数はどう表すのでしょうか。二項分布から作るポアソン分布で表せます。読み終えると、次の3つができるようになります。

1. 時間を細かく区切り、ポアソン分布の式を二項分布から導ける
2. 平均件数 $\\lambda$ から、件数ごとの確率を順に計算できる
3. 期待値と分散がどちらも $\\lambda$ であることを使い、データに当てはめてよいかを見分けられる

ポアソン分布の和と正規分布による近似は、[ポアソン分布の再生性と正規近似：確率母関数と連続修正](/stats-pre1/1.7c-poisson-normal/)で扱います。

---

### どんな件数を表す分布か

「ある交差点で1時間に起きる交通事故の件数」「本1ページあたりの誤植の数」「1日に届く迷惑メールの数」。こうした件数には、共通する特徴が3つあります。

- 起きるチャンスは数えきれないほどあるのに、その1回1回ではめったに起きない
- 1件起きたかどうかが、次に起きるかどうかに影響しない
- 分かっているのは「平均して何件くらい」だけ

交差点の事故には、二項分布の「$n$ 回の試行」にあたる回数がありません。1時間のどの瞬間にも、事故は起こりうるからです。

このように、平均件数だけが分かっている稀な出来事の件数を表すのが**ポアソン分布**（Poisson Distribution）です。

- 平均件数を $\\lambda$（ラムダ）と書きます。1時間に平均2件なら $\\lambda = 2$ です
- 「$X$ は平均 $\\lambda$ のポアソン分布に従う」を $X \\sim \\text{Po}(\\lambda)$ と書きます

---

### 二項分布から式を作る

「$n$ 回の試行」が無いなら、作ってしまいます。1時間を $n$ 個の短い区間に区切り、区間ごとに「事故が起きる／起きない」の2択とみなします。

[[f-poisson-slice]]

区間を十分短くすれば、1つの区間に2件入ることはほぼ無くなります。すると件数は、次のように二項分布で表せます。

1. 件数＝「事故が起きた区間の数」
2. 1時間に平均 $\\lambda$ 件なので、1つの区間で起きる確率は $p = \\lambda / n$
3. よって件数は二項分布 $B(n, \\lambda/n)$ に従う

区間をどこまでも細かくする（$n \\to \\infty$）と、この二項分布の確率は次の式に近づきます。これがポアソン分布の確率関数です。

$$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\quad k = 0, 1, 2, \\ldots$$

$e$ は自然対数の底（$e \\approx 2.718$）です。$k = 0$ を入れると、1件も起きない確率は $P(X = 0) = e^{-\\lambda}$ になります。

🔍 **式の導き方（二項分布の極限を計算する）**

先へ進むのに必要なのは、上の式と「二項分布 $B(n, \\lambda/n)$ で $n$ を大きくした極限」という成り立ちまでです。ここでは、計算の筋道を確かめたい人向けに、二項分布の確率 $\\,{}_{n}\\mathrm{C}_{k}\\, p^k (1-p)^{n-k}$ に $p = \\lambda/n$ を入れ、前半と後半に分けて $n$ を大きくします。

**前半** $\\,{}_{n}\\mathrm{C}_{k}\\, p^k$：組み合わせの数を分数で書いて並べ替えると、次のようになります。

$$\\begin{aligned} {}_{n}\\mathrm{C}_{k} \\left(\\frac{\\lambda}{n}\\right)^k &= \\frac{n(n-1)\\cdots(n-k+1)}{k!} \\cdot \\frac{\\lambda^k}{n^k} \\\\ &= \\frac{\\lambda^k}{k!} \\times \\frac{n}{n} \\times \\frac{n-1}{n} \\times \\cdots \\times \\frac{n-k+1}{n} \\end{aligned}$$

$\\dfrac{n-1}{n}$ のような分数は、$n$ が大きいとどれも1に近づきます。なので前半は $\\dfrac{\\lambda^k}{k!}$ に近づきます。

**後半** $(1-p)^{n-k}$：$e$ には「$n$ を大きくすると $(1 + a/n)^n$ が $e^{a}$ に近づく」という性質があります。$a = -\\lambda$ とおくと $(1 - \\lambda/n)^n$ は $e^{-\\lambda}$ に近づきます。指数から引いた $k$ の分 $(1 - \\lambda/n)^{-k}$ は1に近づくので、結果には影響しません。

**合わせると**：前半と後半を掛けた $\\dfrac{\\lambda^k}{k!} \\times e^{-\\lambda}$ が、ポアソン分布の式です。

🔍/

実際に区間の数 $n$ を増やすと、二項分布がポアソン分布に近づいていく様子を図で確かめます。

[[f-poisson-binom]]

この作り方を逆から見ると、「$n$ が大きく $p$ が小さい二項分布は、ポアソン分布で近似できる」ことになります。これを**少数法則**と呼びます（前のモジュール[離散分布の基礎](/stats-pre1/1.6-binomial/)の第3節の終わりで触れたものです）。

例えば不良品の数のように、本当に $n$ 回の試行がある場合でも使えます。$n$ が大きく $p$ が小さければ、$\\lambda = np$ のポアソン分布で計算できます。

---

### 計算してみる

1時間に平均2件（$\\lambda = 2$）の交差点で、1時間に起きる件数の確率は次のとおりです。

| 1時間の件数 $k$ | 確率 $P(X = k)$ |
| --- | --- |
| 0 | 0.135 |
| 1 | 0.271 |
| 2 | 0.271 |
| 3 | 0.180 |
| 4 | 0.090 |
| 5以上 | 0.053 |

1件も起きない確率は $e^{-2} \\approx 0.135$（約14%）です。3件以上起きる確率は、0〜2件の確率を1から引いて $1 - (0.135 + 0.271 + 0.271) = 0.323$ になります。

手で計算するときは、$P(X = k) = P(X = k-1) \\times \\dfrac{\\lambda}{k}$ という関係を使うと速く求まります。0件の確率から順に、$0.135 \\times \\dfrac{2}{1} = 0.271$、$0.271 \\times \\dfrac{2}{2} = 0.271$、$0.271 \\times \\dfrac{2}{3} = 0.180$ のように掛けていくだけです。

---

### $\\lambda$ によって形がどう変わるか

[[f-poisson]]

---

### 期待値と分散がどちらも $\\lambda$

ポアソン分布の期待値と分散は、どちらも $\\lambda$ に等しくなります。

$$E[X] = \\lambda, \\quad \\text{Var}(X) = \\lambda$$

これも二項分布からの作り方で確かめられます。$B(n, \\lambda/n)$ の期待値は $np = \\lambda$、分散は $np(1-p) = \\lambda(1 - \\lambda/n)$ で、$n \\to \\infty$ とすると $\\lambda$ になります。

つまり、平均が大きいほど、ばらつきも同じだけ大きくなります。上の図で $\\lambda$ が大きい山ほど横に広がっていたのは、このためです。

この性質は、実際のデータにポアソン分布を当てはめてよいかの目安になります。

- 件数データの平均と分散がほぼ等しい → ポアソン分布を当てはめてよさそう
- 分散が平均よりずっと大きい → 「1件ずつが互いに無関係に起きる」という前提が崩れている疑いがある（雨の日に事故がまとめて起きる、など）`,keyFormulas:[{label:`ポアソン分布 PMF`,formula:`P(X=k) = \\dfrac{\\lambda^k e^{-\\lambda}}{k!}`},{label:`ポアソン分布の期待値・分散`,formula:`E[X] = \\text{Var}(X) = \\lambda`}],quiz:[{id:`dis1-2`,question:`ポアソン分布の「期待値と分散」の関係として正しいものはどれか？`,options:[`期待値 < 分散`,`期待値 = $\\lambda$、分散 = $\\lambda^2$`,`期待値 > 分散`,`期待値 = 分散 = $\\lambda$`],correctAnswer:3,explanation:`ポアソン分布の最大の特徴は期待値と分散がともに $\\lambda$ で等しいことです。実データで「平均 ≈ 分散」であればポアソン分布が適合しやすいと判断する手がかりになります。`},{id:`dis1-4`,question:`1日あたり平均3件の注文があるオンラインショップ。1日に5件以上注文が入る確率を求めるに最も適した分布はどれか？`,options:[`正規分布`,`二項分布`,`ポアソン分布`,`超幾何分布`],correctAnswer:2,explanation:`「単位時間あたり平均 $\\lambda$ 件の稀な事象の発生件数」はポアソン分布が適します。$\\lambda = 3$ として $P(X \\geq 5) = 1 - P(X \\leq 4)$ で計算します。二項分布は「何回試行して何回成功か」という状況に使います。`},{id:`dis1-6`,question:`二項分布 $B(100, 0.02)$ をポアソン近似する場合、パラメータ $\\lambda$ はいくらか？`,options:[`$0.02$`,`$50$`,`$100$`,`$2$`],correctAnswer:3,explanation:`少数法則によるポアソン近似の条件は「$n$ が大きく $p$ が小さく $\\lambda = np$ が一定」です。$\\lambda = np = 100 \\times 0.02 = 2$ となります。$n$ が大きく $p$ が小さいほど近似精度が高くなります。`},{id:`dis1-37`,question:`ポアソン分布が二項分布の極限として導かれる「少数法則」の条件はどれか？`,options:[`$\\lambda > 10$`,`$n$ が小さく $p$ が大きい`,`$n \\to \\infty$、$p \\to 0$、$np \\to \\lambda$（一定）`,`$n$ と $p$ の両方が固定`],correctAnswer:2,explanation:`少数法則：二項分布 $B(n,p)$ で $n \\to \\infty$、$p \\to 0$ としながら $\\lambda = np$ を一定に保つ極限がポアソン分布 $\\text{Po}(\\lambda)$ です。「試行数が多く、各試行での成功確率が小さい」という条件で二項分布をポアソンで近似できます。`},{id:`dis1-41`,question:`1時間に平均2件の事故が起きる交差点（ポアソン分布 $\\lambda = 2$）で、ある1時間に事故が1件も起きない確率に最も近いものはどれか？`,options:[`$0.135$`,`$0.271$`,`$0.5$`,`$0.865$`],correctAnswer:0,explanation:`$P(X = 0) = \\dfrac{\\lambda^0 e^{-\\lambda}}{0!} = e^{-2} \\approx 0.135$ です。$0.271$ は1件（または2件）の確率、$0.865$ は「1件以上起きる」確率 $1 - e^{-2}$ です。`},{id:`dis1-42`,question:`ポアソン分布で、$P(X = k)$ を1つ前の $P(X = k-1)$ から求めるときに掛ける数はどれか？`,options:[`$\\lambda / k$`,`$k / \\lambda$`,`$\\lambda$`,`$e^{-\\lambda}$`],correctAnswer:0,explanation:`$\\dfrac{P(X=k)}{P(X=k-1)} = \\dfrac{\\lambda^k / k!}{\\lambda^{k-1} / (k-1)!} = \\dfrac{\\lambda}{k}$ です（$e^{-\\lambda}$ は約分で消えます）。$\\lambda = 2$ なら $P(X=0) = 0.135$ から $0.135 \\times 2 = 0.271$、$0.271 \\times 2/2 = 0.271$、$0.271 \\times 2/3 = 0.180$ と順に求まります。`},{id:`dis1-44`,question:`ある窓口の1日の苦情件数を100日分集めたところ、平均は4.1件、分散は12.3だった。ポアソン分布を当てはめる前に最も疑うべきことはどれか？`,options:[`データが少なすぎる`,`苦情が互いに無関係に起きているという前提が崩れている（まとめて起きる日がある）`,`平均が小さすぎる`,`件数が整数でない`],correctAnswer:1,explanation:`ポアソン分布なら分散は平均とほぼ等しくなるはずです。分散が平均の約3倍もあるのは、1件ずつが互いに無関係に起きるという前提が崩れている疑いを示します（障害が起きた日に苦情が集中する、など）。このように分散が平均より大きい状態を過分散と呼びます。`},{id:`pn1-1`,question:`1ページあたりの誤植の数が、平均 $0.5$ 個のポアソン分布に従うとします。あるページに誤植が1つも無い確率に最も近いものはどれか？`,options:[`$0.393$`,`$0.607$`,`$0.303$`,`$0.500$`],correctAnswer:1,explanation:`$P(X = 0) = e^{-\\lambda} = e^{-0.5} \\approx 0.607$ です。$0.393$ は「1つ以上ある」確率 $1 - e^{-0.5}$、$0.303$ は1つだけある確率 $0.5 \\times e^{-0.5}$ です。`},{id:`pn1-2`,question:`二項分布 $B(200, 0.01)$ の分散と、これを近似するポアソン分布の分散の組として正しいものはどれか？`,options:[`$2$ と $2$`,`$1.98$ と $2$`,`$1.98$ と $1.98$`,`$2$ と $\\sqrt{2}$`],correctAnswer:1,explanation:`二項分布の分散は $np(1-p) = 200 \\times 0.01 \\times 0.99 = 1.98$ です。近似に使うポアソン分布は $\\lambda = np = 2$ で、分散も $\\lambda = 2$ です。$p$ が小さいので $1 - p$ が1に近く、2つの分散はほぼ等しくなります。`},{id:`pn1-3`,question:`1日に届く迷惑メールの数が、平均9通のポアソン分布に従うとします。1日の通数の標準偏差はいくらか？`,options:[`$9$`,`$81$`,`$4.5$`,`$3$`],correctAnswer:3,explanation:`ポアソン分布では分散も $\\lambda = 9$ なので、標準偏差は $\\sqrt{9} = 3$ です。$9$ は分散そのもの、$81$ は分散を $\\lambda^2$ と取り違えた値です。`}]},{id:`1.7c-poisson-normal`,updatedAt:`2026-12-04`,title:`ポアソン分布の再生性と正規近似：確率母関数と連続修正`,chapter:3,description:`2つの交差点の事故を合わせた件数がまたポアソン分布になる再生性を確率母関数で確かめ、平均が大きいときに連続修正を入れて正規分布で近似する方法を学びます。`,content:`💡 **このモジュールで学ぶこと**

[ポアソン分布：少数法則と期待値・分散](/stats-pre1/1.7-poisson/)では、1つの交差点の1時間の事故の件数を、$\\lambda = 2$ のような小さい平均で計算しました。では、2つの交差点を合わせた件数や、3時間分の件数は、どんな分布に従うでしょうか。また $\\lambda = 16$ のように平均が大きいと、$P(X \\leq 20)$ を出すのに21個の確率を足すことになり、手計算では大変です。読み終えると、次の3つができるようになります。

1. 独立なポアソン分布の和が、平均を足したポアソン分布になること（再生性）を使える
2. 確率母関数の積で、再生性を確かめられる
3. 連続修正を入れて、ポアソン分布や二項分布の確率を正規分布で近似できる

---

### 足し合わせてもポアソン分布

交差点Aでは1時間に平均2件、交差点Bでは平均3件の事故が、互いに無関係に起きるとします。2つの交差点を合わせた件数は、平均 $2 + 3 = 5$ 件のポアソン分布に従います。

$$\\begin{aligned} &X \\sim \\text{Po}(\\lambda_1),\\ Y \\sim \\text{Po}(\\lambda_2) \\text{ が独立なら} \\\\ &X + Y \\sim \\text{Po}(\\lambda_1 + \\lambda_2) \\end{aligned}$$

[ポアソン分布：少数法則と期待値・分散](/stats-pre1/1.7-poisson/)で式を作ったときのように細かい区間で考えると、これは自然です。AとBを合わせても「稀な出来事が互いに無関係に起きる」状況は変わらず、平均件数が足し算になるだけだからです。

同じ理由で、1時間に平均2件の交差点の、3時間の件数は $\\text{Po}(6)$ に従います。

このように、同じ種類の分布どうしを足すと同じ種類の分布になる性質を、**再生性**と呼びます。

📖 **確率母関数（PGF）で再生性を確かめる**

上の説明は直感です。式で確かめるには、0, 1, 2, … の整数をとる分布の確率 $P(X = k)$ を $s^k$ の係数として1本の式に並べた**確率母関数**（Probability Generating Function）を使います。

$$G_X(s) = E[s^X] = \\sum_{k} s^k P(X = k)$$

ポアソン分布 $\\text{Po}(\\lambda)$ では $\\sum_k s^k e^{-\\lambda}\\lambda^k/k! = e^{-\\lambda}e^{\\lambda s}$ なので、$G_X(s) = \\exp\\!\\big(\\lambda(s-1)\\big)$ です。微分して $s = 1$ を入れると $G_X'(1) = E[X] = \\lambda$ になり、期待値が取り出せます。

$X$ と $Y$ が独立なら、和の確率母関数はそれぞれの積になります（$E[s^{X+Y}] = E[s^X]\\,E[s^Y]$）。交差点の例では

$$\\begin{aligned} G_{X+Y}(s) &= e^{2(s-1)} \\times e^{3(s-1)} \\\\ &= e^{5(s-1)} \\end{aligned}$$

で、これは $\\text{Po}(5)$ の確率母関数そのものです。確率母関数が同じなら分布も同じなので、合計が $\\text{Po}(5)$ に従うことが確かめられます。

二項分布でも同じ手順が使えます。0か1をとるベルヌーイ分布の確率母関数は $G(s) = (1-p) + ps$ です。[離散分布の基礎](/stats-pre1/1.6-binomial/)で見たとおり $B(n, p)$ は独立な $n$ 個の和なので、確率母関数は積をとって次の形になります。

$$G_X(s) = (1 - p + ps)^n$$

微分すると $G_X'(s) = np\\,(1 - p + ps)^{n-1}$ で、$s = 1$ を入れると $G_X'(1) = np$ になり、期待値が取り出せます。同じ $p$ の独立な $B(m, p)$ と $B(n, p)$ の和は、確率母関数の積が次のようになるので $B(m+n, p)$ に従います（[離散分布の基礎](/stats-pre1/1.6-binomial/)で見た性質を、確率母関数で確かめたことになります）。

$$(1-p+ps)^m\\,(1-p+ps)^n = (1-p+ps)^{m+n}$$連続な分布でも同じことをする道具がモーメント母関数で、[正規分布の性質](/stats-pre1/1.10-normal-dist/)で学びます。

---

### $\\lambda$ が大きいときは正規分布で近似する

冒頭の $P(X \\leq 20)$ を、21個の確率を足さずに求めたいとします。

一方、[ポアソン分布：少数法則と期待値・分散](/stats-pre1/1.7-poisson/)の形の図で見たように、$\\lambda$ が大きいとポアソン分布は左右対称の釣鐘形に近づきます。そこで目安として $\\lambda \\geq 10$ なら、**正規分布**（左右対称の釣鐘形の分布。[正規分布の性質](/stats-pre1/1.10-normal-dist/)で詳しく学びます）で近似します。これを**正規近似**と呼びます。

使う正規分布は、ポアソン分布と同じ平均と分散を持つものです。

- 平均 $\\lambda$、分散 $\\lambda$（標準偏差 $\\sqrt{\\lambda}$）
- 正規分布を $N(\\text{平均}, \\text{分散})$ と書く記法では、$\\text{Po}(\\lambda) \\approx N(\\lambda, \\lambda)$

ポアソン分布は0, 1, 2, … の整数しかとりませんが、正規分布はあらゆる実数をとる連続な分布です。そこで**連続修正**（Continuity Correction）という補正を入れます。整数 $k$ の確率（棒1本）を、正規分布では「$k - 0.5$ から $k + 0.5$ までの面積」に対応させます。

[[f-continuity]]

例として、1時間に平均16件（$\\lambda = 16$）のとき、20件以下になる確率を近似します。

1. 標準偏差は $\\sqrt{16} = 4$
2. 20件の棒は 20.5 までの幅を持つので、20.5 までの面積を求める
3. 平均を引いて標準偏差で割り、20.5 が平均から標準偏差いくつ分かを出す：$z = (20.5 - 16)/4 = 1.125$（平均0・標準偏差1の正規分布に従う量 $Z$ がとる値）
4. $Z \\le 1.125$ となる確率を正規分布の表の 1.12 と 1.13 の間で読むと 0.870（表の読み方は[正規分布の性質](/stats-pre1/1.10-normal-dist/)で学びます）

正確な値は 0.868 なので、ほぼ一致します。連続修正をせずに 20 までで計算すると、$z = 1$ で 0.841 になり、ずれが大きくなります。

二項分布を正規分布で近似するとき（$n$ が大きく、$np$ と $n(1-p)$ がどちらも十分大きいとき。[離散分布の基礎](/stats-pre1/1.6-binomial/)の第3節の終わり）も、同じ補正を使います。例えば $B(100, 0.5)$（平均50、標準偏差5）で $P(X \\leq 50)$ を求めるなら、50 ではなく 50.5 までの面積を求めます。

🎯 **押さえどころ**：連続修正では、求めたい整数の棒が丸ごと入るように境界を 0.5 ずらします。$P(X \\leq k)$ なら $k + 0.5$ まで、$P(X \\geq k)$ なら $k - 0.5$ から、$P(X = k)$ なら $k - 0.5$ から $k + 0.5$ までの面積です。

---

次のモジュール[幾何・負の二項・多項分布](/stats-pre1/1.7b-geometric-multinomial/)では、二項分布を別の方向に広げて、「成功するまでに何回かかるか」（幾何分布・負の二項分布）と「結果が3種類以上あるとき、それぞれ何回出たか」（多項分布）を学びます。`,keyFormulas:[{label:`ポアソン分布の再生性`,formula:`X \\sim \\text{Po}(\\lambda_1),\\ Y \\sim \\text{Po}(\\lambda_2) \\text{ が独立なら } X + Y \\sim \\text{Po}(\\lambda_1 + \\lambda_2)`},{label:`正規近似（連続修正つき）`,formula:`P(X \\leq k) \\approx P\\left(Z \\leq \\dfrac{k + 0.5 - \\lambda}{\\sqrt{\\lambda}}\\right)`}],quiz:[{id:`dis1-10`,question:`二項分布 $B(100, 0.5)$ で $P(X \\leq 50)$ を正規近似するとき、連続修正ありの計算式はどれか？`,options:[`$P(Z \\leq 0)$（連続修正なし）`,`$P\\left(Z \\leq \\frac{50.5 - 50}{5}\\right) = P(Z \\leq 0.1)$`,`$P\\left(Z \\leq \\frac{49.5 - 50}{5}\\right) = P(Z \\leq -0.1)$`,`$P\\left(Z \\leq \\frac{51 - 50}{5}\\right) = P(Z \\leq 0.2)$`],correctAnswer:1,explanation:`連続修正では整数値 $k$ の「$\\leq k$」を連続変数の「$\\leq k + 0.5$」に置き換えます（整数 $50$ が区間 $[49.5, 50.5)$ を代表するため）。$\\mu = np = 50$、$\\sigma = \\sqrt{np(1-p)} = 5$ として、平均を引いて標準偏差で割った $Z$ で $P(Z \\leq 0.5/5) = P(Z \\leq 0.1)$。連続修正なしより近似の精度が高くなります。`},{id:`dis1-39`,question:`ポアソン分布で独立な $X \\sim \\text{Po}(\\lambda_1)$ と $Y \\sim \\text{Po}(\\lambda_2)$ の和 $X+Y$ の分布はどれか？`,options:[`$\\text{Po}(\\lambda_1 + \\lambda_2)$`,`二項分布 $B(2, \\lambda_1)$`,`二項分布 $B(\\lambda_1 + \\lambda_2, 0.5)$`,`$\\text{Po}(\\lambda_1 \\cdot \\lambda_2)$`],correctAnswer:0,explanation:`ポアソン分布の再生性：独立な $X \\sim \\text{Po}(\\lambda_1)$ と $Y \\sim \\text{Po}(\\lambda_2)$ の和は $\\text{Po}(\\lambda_1 + \\lambda_2)$ に従います。例：東口から1時間に平均3人、西口から平均5人が来るとき、両口合計は平均8人のポアソン分布になります。`},{id:`dis1-43`,question:`二項分布 $B(n, p)$ の確率母関数 $G_X(s) = E[s^X]$ はどれですか。`,options:[`$(1-p) + ps^n$`,`$(1 - p + ps)^n$`,`$\\exp\\!\\big(np(s-1)\\big)$`,`$n\\big((1-p) + ps\\big)$`],correctAnswer:1,explanation:`0か1をとる1回分の確率母関数は $(1-p)s^0 + ps^1 = 1 - p + ps$ です。$B(n, p)$ は独立な $n$ 回の和なので、確率母関数は $n$ 個の積 $(1 - p + ps)^n$ になります。和の確率母関数を「足す」と考えると $n\\big((1-p)+ps\\big)$ になりますが、独立な和では積です。$\\exp(np(s-1))$ は平均 $np$ のポアソン分布の確率母関数、$(1-p) + ps^n$ は $n$ 乗を $s$ だけに掛けた形で、0か $n$ の値しかとらない分布になります。`},{id:`pn1-4`,question:`交差点Aでは1時間に平均2件、交差点Bでは平均3件の事故が、互いに無関係に起きる（どちらもポアソン分布）。ある1時間に、2つの交差点を合わせて事故が1件も起きない確率はどれか？`,options:[`$e^{-6}$`,`$e^{-1}$`,`$e^{-5}$`,`$e^{-2} + e^{-3}$`],correctAnswer:2,explanation:`再生性より、合計の件数は $\\text{Po}(2 + 3) = \\text{Po}(5)$ に従うので、$P(X + Y = 0) = e^{-5} \\approx 0.0067$ です。$e^{-6}$ は平均を掛けてしまった値です。両方とも0件の確率なので、足すのではなく $e^{-2} \\times e^{-3}$ と掛けても同じ $e^{-5}$ になります。`},{id:`pn1-5`,question:`ポアソン分布 $\\text{Po}(\\lambda)$ の確率母関数 $G_X(s) = \\exp\\!\\big(\\lambda(s-1)\\big)$ について、$G_X'(1)$ が表すものはどれか？`,options:[`$P(X = 1)$`,`$\\text{Var}(X)$`,`$P(X = 0)$`,`$E[X]$`],correctAnswer:3,explanation:`$G_X'(s) = \\lambda \\exp\\!\\big(\\lambda(s-1)\\big)$ に $s = 1$ を入れると $\\lambda$ で、これは期待値 $E[X]$ です。$P(X = 0) = e^{-\\lambda}$ は、微分せずに $s = 0$ を入れた $G_X(0)$ にあたります。`},{id:`pn1-6`,question:`独立な $X \\sim \\text{Po}(1)$ と $Y \\sim \\text{Po}(4)$ について、和 $X + Y$ の確率母関数 $G_{X+Y}(s)$ はどれか？`,options:[`$e^{5(s-1)}$`,`$e^{4(s-1)^2}$`,`$e^{4(s-1)}$`,`$5e^{s-1}$`],correctAnswer:0,explanation:`独立な変数の和の確率母関数は積なので、$e^{1(s-1)} \\times e^{4(s-1)} = e^{5(s-1)}$ で、$\\text{Po}(5)$ の確率母関数です。$e^{4(s-1)^2}$ は指数どうしを掛けてしまった形で、指数は足し算になります。`},{id:`pn1-7`,question:`1時間に平均25件の問い合わせがある（$\\text{Po}(25)$）。1時間に30件以下になる確率を、連続修正を入れた正規近似で求めるとき、正規分布の表で読む $z$ の値はどれか？`,options:[`$z = 1.0$`,`$z = 1.2$`,`$z = 1.1$`,`$z = 0.22$`],correctAnswer:2,explanation:`標準偏差は $\\sqrt{25} = 5$ で、30件の棒が丸ごと入るよう 30.5 までの面積を求めるので $z = (30.5 - 25)/5 = 1.1$ です（約0.864、正確な値は約0.863）。$z = 1.0$ は連続修正をしていない値、$z = 0.22$ は標準偏差ではなく分散25で割った値です。`},{id:`pn1-8`,question:`$X \\sim \\text{Po}(36)$ で $P(X \\geq 40)$ を、連続修正を入れた正規近似で求める。正規分布で面積を求める範囲はどれか？`,options:[`$40.5$ 以上`,`$40$ 以上`,`$41.5$ 以上`,`$39.5$ 以上`],correctAnswer:3,explanation:`$P(X \\geq k)$ では、$k$ の棒が丸ごと入るよう $k - 0.5$ から数えるので、$39.5$ 以上の面積です（$z = (39.5 - 36)/6 \\approx 0.58$）。$40.5$ 以上にすると40件の棒が半分抜け落ちます。`},{id:`pn1-9`,question:`$X \\sim \\text{Po}(16)$ で $P(X = 16)$ を、連続修正を入れた正規近似で求める。正規分布で面積を求める範囲はどれか？`,options:[`$16.5$ から $17.5$`,`$15.5$ から $16.5$`,`$14.5$ から $15.5$`,`$15.0$ から $17.0$`],correctAnswer:1,explanation:`整数16の確率（棒1本）は、正規分布では $16 - 0.5$ から $16 + 0.5$ までの面積に対応させます。面積は約0.099で、正確な値 $e^{-16}16^{16}/16! \\approx 0.099$ とほぼ一致します。$15.0$ から $17.0$ では、幅が棒2本分になってしまいます。`},{id:`pn1-10`,question:`1時間に平均4件の問い合わせが、互いに無関係に来る（ポアソン分布）。4時間の件数を正規分布で近似するとき、使う正規分布はどれか？（$N(\\text{平均}, \\text{分散})$ と書く）`,options:[`$N(16, 16)$`,`$N(16, 4)$`,`$N(4, 16)$`,`$N(16, 256)$`],correctAnswer:0,explanation:`再生性より4時間の件数は $\\text{Po}(4 \\times 4) = \\text{Po}(16)$ で、平均も分散も16の $N(16, 16)$ で近似します。$N(16, 4)$ は標準偏差の4を分散の位置に書いたもの、$N(16, 256)$ は分散を $\\lambda^2$ としたものです。`}]},{id:`1.7b-geometric-multinomial`,updatedAt:`2026-11-10`,title:`幾何・負の二項・多項分布：待ち回数と多択の分布`,chapter:3,description:`成功するまでに何回かかるか、結果が3種類以上あるときそれぞれ何回出たかを、二項分布を広げて学びます。`,content:`💡 **このモジュールで学ぶこと**

[ポアソン分布：少数法則と期待値・分散](/stats-pre1/1.7-poisson/)では、「一定の時間に何件起きるか」を数えました。このモジュールでは、二項分布を別の2つの方向に広げます。

- **成功するまでに何回かかるか**：1回目の成功までなら幾何分布、$r$ 回目の成功までなら負の二項分布
- **結果が3種類以上あるとき、それぞれ何回出たか**：多項分布

どちらも、1回ごとの確率が決まっていて、各回が互いに影響しない試行を繰り返す場面です。

---

### 1. 幾何分布・負の二項分布

サイコロを振り続けて、初めて6が出るのは何回目でしょうか。1回目で出ることもあれば、10回振っても出ないこともあります。

この「**初めて成功するまでの回数**」を表すのが**幾何分布**（Geometric Distribution）です。前提は、1回ごとの成功確率が $p$ で、各回が互いに影響しない試行（[離散分布の基礎](/stats-pre1/1.6-binomial/)で学んだベルヌーイ試行）を繰り返すことです。

「$k$ 回目に初めて成功する」とは、最初の $k-1$ 回がすべて失敗し（各回の確率 $1-p$）、$k$ 回目に成功する（確率 $p$）ことです。各回は互いに影響しないので、確率を掛け合わせます。

$$P(X = k) = (1-p)^{k-1} p, \\quad k = 1, 2, 3, \\ldots$$

サイコロ（$p = 1/6$）なら、1回目で6が出る確率は $1/6 \\approx 0.167$、2回目で初めて出る確率は $(5/6) \\times (1/6) \\approx 0.139$、3回目は $(5/6)^2 \\times (1/6) \\approx 0.116$ です。初めて出る回が1つ遅れるごとに、その確率は $5/6$ 倍ずつ小さくなります。

[[f-geometric]]

期待値と分散は次のとおりです。

$$E[X] = \\frac{1}{p}, \\quad \\text{Var}(X) = \\frac{1-p}{p^2}$$

サイコロなら、初めて6が出るのは平均して $1/(1/6) = 6$ 回目です。

$1/p$ になる理由は、たくさん振ったときを考えるとつかめます。600回振ると、6はおよそ100回出ます。6が1回出るごとに、平均6回振っていることになります。

ただし、平均6回でも、6回で必ず出るわけではありません。6回振って一度も出ない確率は $(5/6)^6 \\approx 0.33$ あります。

成功しにくい（$p$ が小さい）ほど、待つ回数の平均もばらつきも大きくなります。

⚠️ 教科書によっては、「初めて成功するまでに何回失敗したか」（成功の回は数えない）を $X$ とすることがあります。その場合 $X$ は0から始まり、$P(X = k) = (1-p)^k p$、期待値は $(1-p)/p$ と1だけ小さくなります。問題文がどちらで数えているかを確かめてください。

#### 無記憶性：これまでの失敗は、この先に影響しない

「$n$ 回振っても6が出ない」確率は、$n$ 回続けて失敗する確率なので $P(X > n) = (1-p)^n$ です。これを使うと、すでに $m$ 回失敗したという条件のもとで、さらに $n$ 回失敗する確率は

$$\\begin{aligned} P(X > m+n \\mid X > m) &= \\frac{(1-p)^{m+n}}{(1-p)^{m}} \\\\ &= (1-p)^n = P(X > n) \\end{aligned}$$

となり、最初から $n$ 回失敗する確率と同じです。この性質を**無記憶性**（Memoryless Property）と呼びます。

例えば、5回振ってまだ6が出ていないとします。そこから3回以内に6が出る確率は $1 - (5/6)^3 \\approx 0.42$ で、振り始めたときの「3回以内に出る確率」と変わりません。「これだけ外れたのだから、そろそろ出るはず」とはならないのです。

[[f-memoryless-geo]]

連続型の分布では、次のモジュール[指数分布とガンマ分布](/stats-pre1/1.8-continuous/)で学ぶ指数分布（待ち時間を表す連続型の分布）が、同じ性質を持ちます。

#### 負の二項分布：$r$ 回成功するまでの回数

幾何分布は「1回成功するまで」でした。これを「$r$ 回成功するまで」に広げたのが**負の二項分布**（Negative Binomial Distribution）です。$r = 1$ のときが幾何分布です。

「$k$ 回目にちょうど $r$ 回目の成功が来る」とは、最後の $k$ 回目が成功で、それより前の $k-1$ 回の中に成功がちょうど $r-1$ 回あることです。前の $k-1$ 回のどこで成功するかの選び方が $\\,{}_{k-1}\\mathrm{C}_{r-1}$ 通りあるので、

$$P(X = k) = {}_{k-1}\\mathrm{C}_{r-1}\\, p^r (1-p)^{k-r}$$

（$k$ は $r, r+1, r+2, \\ldots$ のどれか）

例えばコインで表が3回出るまで投げるとき（$r = 3$、$p = 1/2$）、ちょうど5回目で終わる確率は $\\,{}_{4}\\mathrm{C}_{2} \\times (1/2)^5 = 6/32 \\approx 0.19$ です。

[[f-negbin-strip]]

図の橙の区切りのように、$r$ 回成功するまでの回数は、互いに独立で幾何分布に従う待ち回数を $r$ 個足したものです。そのため期待値と分散は幾何分布のちょうど $r$ 倍になります。

$$E[X] = \\frac{r}{p}, \\quad \\text{Var}(X) = \\frac{r(1-p)}{p^2}$$

幾何分布と同じく、成功までの失敗の回数で数える教科書もあり、その場合の期待値は $r(1-p)/p$ です。

---

### 2. 多項分布

二項分布は、1回の結果が「成功か失敗か」の2種類でした。結果が3種類以上ある場合に広げたのが**多項分布**（Multinomial Distribution）です。

工場の製品が、確率 0.7 で良品、0.2 で不良A、0.1 で不良Bになるとします。5個作ったとき、良品3個・不良A1個・不良B1個になる確率を考えます。

- 「良品・良品・良品・不良A・不良B」という特定の順番で出る確率は $0.7^3 \\times 0.2 \\times 0.1 = 0.00686$
- 5個の中で、どれが良品・不良A・不良Bになるかの並べ方は $\\dfrac{5!}{3!\\,1!\\,1!} = 20$ 通り

なので、求める確率は $20 \\times 0.00686 \\approx 0.137$ です。

一般に、$k$ 種類の結果が確率 $p_1, p_2, \\ldots, p_k$（合計1）で起きる試行を $n$ 回繰り返したとき、各結果が $x_1, x_2, \\ldots, x_k$ 回（合計 $n$）出る確率は次の式です。

$$\\begin{aligned} &P(X_1=x_1, \\ldots, X_k=x_k) \\\\ &= \\frac{n!}{x_1!\\,x_2!\\cdots x_k!}\\, p_1^{x_1} p_2^{x_2} \\cdots p_k^{x_k} \\end{aligned}$$

前の分数が並べ方の数、後ろが1つの並べ方の確率です。結果が2種類（$k = 2$）なら、並べ方の数 $\\dfrac{n!}{x_1!\\,x_2!}$ は $\\,{}_{n}\\mathrm{C}_{x_1}$ と同じになり、二項分布の式に戻ります。

1つの結果だけに注目すると、二項分布になります。例えば不良Aの個数だけを見れば、1個ごとに「不良Aか、それ以外か」の2択なので、$B(5, 0.2)$ に従います。

このように、いくつかの変数をまとめて扱う分布（同時分布）から、1つの変数だけを取り出して見た分布を**周辺分布**と呼びます。多項分布の $X_i$ の周辺分布は二項分布 $B(n, p_i)$ で、期待値は $np_i$、分散は $np_i(1-p_i)$ です。

別々の結果の個数どうしは、負の相関を持ちます。合計が $n$ 個に決まっているので、良品が多ければそのぶん不良は少なくなるからです。共分散（[相関・偏相関・条件付き期待値](/stats-pre1/1.5b-correlation/)で学びました）は $\\text{Cov}(X_i, X_j) = -np_ip_j$（$i \\neq j$）です。

多項分布は、品質管理での良品・不良の種類別の個数や、アンケートの選択肢ごとの回答数、選挙の候補者ごとの得票数などに使われます。`,keyFormulas:[{label:`幾何分布 PMF`,formula:`P(X=k) = (1-p)^{k-1}p`},{label:`幾何分布の期待値・分散`,formula:`E[X] = 1/p,\\quad \\text{Var}(X) = (1-p)/p^2`},{label:`負の二項分布の期待値・分散`,formula:`E[X] = r/p,\\quad \\text{Var}(X) = r(1-p)/p^2`},{label:`多項分布`,formula:`\\begin{aligned} &P(X_1=x_1, \\ldots, X_k=x_k) \\\\ &= \\dfrac{n!}{x_1! \\cdots x_k!}\\, p_1^{x_1} \\cdots p_k^{x_k} \\end{aligned}`}],quiz:[{id:`dis1-3`,question:`幾何分布の「無記憶性」とはどういう性質か？`,options:[`すでに何回失敗していても、そこから初めて成功するまでの残り回数の分布は、最初と同じ`,`累積分布関数が一定になる`,`期待値がパラメータ $p$ に依存しない`,`分散が0になる`],correctAnswer:0,explanation:`無記憶性とは「すでに $m$ 回失敗していても、そこから成功するまでの残り試行回数の分布は最初と同じ」という性質です。式では $P(X > m+n \\mid X > m) = P(X > n)$ です。「これだけ外れたのだから、そろそろ当たるはず」とはなりません。離散分布でこの性質を持つのは幾何分布だけです。`},{id:`dis1-7`,question:`コインを投げ続けて3回表が出るまでの試行回数の分布は何か？`,options:[`負の二項分布`,`幾何分布`,`ポアソン分布`,`二項分布`],correctAnswer:0,explanation:`「$r$ 回成功するまでの試行回数」は負の二項分布（Negative Binomial Distribution）です。幾何分布は $r=1$ の特殊ケース（最初の成功まで）です。$r=3$、$p=0.5$ の負の二項分布を使います。`},{id:`dis1-38`,question:`多項分布の各周辺分布はどの分布になるか？`,options:[`一様分布`,`ポアソン分布`,`幾何分布`,`二項分布`],correctAnswer:3,explanation:`多項分布 $(n; p_1, \\ldots, p_k)$ で $X_i$（$i$ 番目の結果の回数）の周辺分布は $B(n, p_i)$ です。$n$ 回試行して確率 $p_i$ の結果が何回出るかを単独で見ると二項分布になります。`},{id:`dis1-40`,question:`初めて成功するまでの試行回数（幾何分布）の期待値が $1/p$ になる理由の説明として、最も適切なものはどれか？`,options:[`$1/p$ 回試行すれば必ず1回は成功するので、初めての成功はそれより後にはならない`,`失敗が続くほど次の回の成功確率が上がっていき、$1/p$ 回目でちょうど確率1になる`,`初めて成功するまでの回数は、最大でも $1/p$ 回である`,`試行を長く続けると、1回あたり平均 $p$ 回の成功が起きるので、成功1回ぶんには平均 $1/p$ 回の試行が要る`],correctAnswer:3,explanation:`サイコロで6を待つなら（$p = 1/6$）、600回振ると6はおよそ100回出ます。100回の成功に600回かかるので、1回の成功までは平均6回、つまり $1/p$ 回です。「$1/p$ 回振れば必ず出る」「最大でも $1/p$ 回」は誤りで、6回振っても一度も出ない確率は $(5/6)^6 \\approx 0.33$ あります。「失敗が続くと成功しやすくなる」も誤りで、各回の成功確率はずっと $p$ のままです（無記憶性）。`},{id:`dis1-45`,question:`サイコロを振り続けるとき、3回目に初めて6が出る確率はどれか？`,options:[`$1/6$`,`$5/36$`,`$25/216$`,`$1/216$`],correctAnswer:2,explanation:`1回目と2回目が6以外（各 $5/6$）、3回目が6（$1/6$）なので $(5/6)^2 \\times (1/6) = 25/216 \\approx 0.116$ です。$5/36$ は2回目に初めて出る確率、$1/216$ は3回続けて6が出る確率です。`},{id:`dis1-46`,question:`サイコロを10回振って、一度も6が出ない確率はどれか？`,options:[`$(1/6)^{10}$`,`$1 - (5/6)^{10}$`,`$(5/6)^{10}$`,`$10/6$`],correctAnswer:2,explanation:`10回続けて6以外が出る確率なので $(5/6)^{10} \\approx 0.16$ です。幾何分布で言えば $P(X > 10) = (1-p)^{10}$ です。$1 - (5/6)^{10}$ は「10回以内に少なくとも1回6が出る」確率です。`},{id:`dis1-47`,question:`成功確率 $p$ の試行を繰り返し、「初めて成功するまでに何回失敗したか」（成功した回は数えない）を $Y$ とします。$Y$ の期待値はどれか？`,options:[`$1/p$`,`$(1-p)/p$`,`$p/(1-p)$`,`$(1-p)/p^2$`],correctAnswer:1,explanation:`成功した回まで数える幾何分布 $X$ の期待値は $1/p$ です。$Y = X - 1$ なので $E[Y] = 1/p - 1 = (1-p)/p$ です。問題文がどちらで数えているかで答えが変わるので注意します。$(1-p)/p^2$ は分散です。`},{id:`dis1-48`,question:`コインを表が3回出るまで投げ続ける。ちょうど5回目で終わる確率はどれか？`,options:[`$\\,{}_{5}\\mathrm{C}_{3} (1/2)^5$`,`$\\,{}_{4}\\mathrm{C}_{2} (1/2)^5$`,`$(1/2)^3$`,`$\\,{}_{4}\\mathrm{C}_{3} (1/2)^5$`],correctAnswer:1,explanation:`5回目が3回目の表で、それより前の4回の中に表がちょうど2回あればよいので、並び方は $\\,{}_{4}\\mathrm{C}_{2} = 6$ 通りです。確率は $6 \\times (1/2)^5 = 6/32 \\approx 0.19$ です。$\\,{}_{5}\\mathrm{C}_{3}$ では、5回目が裏の並びまで数えてしまいます。`},{id:`dis1-49`,question:`成功確率 $0.2$ の試行で、4回成功するまでの試行回数の期待値はいくらか？`,options:[`$4$`,`$5$`,`$20$`,`$80$`],correctAnswer:2,explanation:`負の二項分布の期待値は $r/p = 4 / 0.2 = 20$ です。1回成功するまでに平均 $1/0.2 = 5$ 回かかり、それを4回繰り返すと考えても $5 \\times 4 = 20$ 回になります。`},{id:`dis1-50`,question:`製品が確率0.7で良品、0.2で不良A、0.1で不良Bになる。5個作って、良品3個・不良A1個・不良B1個になる確率に最も近いものはどれか？`,options:[`$0.007$`,`$0.137$`,`$0.343$`,`$0.200$`],correctAnswer:1,explanation:`多項分布で $\\dfrac{5!}{3!\\,1!\\,1!} \\times 0.7^3 \\times 0.2 \\times 0.1 = 20 \\times 0.00686 \\approx 0.137$ です。$0.007$ は特定の1つの並び方の確率だけで、並べ方の数20を掛け忘れています。`}]},{id:`1.8-continuous`,updatedAt:`2026-10-13`,title:`指数分布とガンマ分布：待ち時間の分布`,chapter:3,description:`次の出来事までの待ち時間を表す指数分布と、α件目までの待ち時間を表すガンマ分布を、ポアソン分布とのつながりから学びます。`,content:`💡 **このモジュールで学ぶこと**

前のモジュールまでは、回数のように 0, 1, 2, … と飛び飛びの値をとる分布（離散型の分布）を学びました。ここからは、待ち時間や割合のように、連続した値をとる量の分布（連続型の分布）を学びます。このモジュールでは、待ち時間を表す2つの分布を扱います。

- **指数分布**：次の出来事までの待ち時間
- **ガンマ分布**：$\\alpha$ 件目の出来事までの待ち時間

[ポアソン分布](/stats-pre1/1.7-poisson/)は、ランダムに起きる出来事の件数を数えました。同じ場面で、件数ではなく待ち時間を測ると、この2つの分布になります。

割合や所得など、待ち時間以外の量の分布は、次の[ベータ・対数正規・コーシー分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/)で学びます。

---

### 1. 指数分布：次の出来事までの待ち時間

1時間に平均3件の電話が来る窓口で、次の電話は何分後に来るでしょうか。件数がポアソン分布に従うとき、この待ち時間 $X$ は**指数分布**（Exponential Distribution）に従います。

式は、ポアソン分布から次のように作れます。

1. 待ち時間が $t$ より長いのは、長さ $t$ の時間に電話が1件も来ないときです
2. 単位時間あたりの平均件数を $\\lambda$ とし、どこから測っても、長さ $t$ の時間の件数は平均 $\\lambda t$ のポアソン分布に従うとします
3. 平均 $m$ のポアソン分布で0件の確率は $e^{-m}$ なので、$P(X > t) = e^{-\\lambda t}$ です

1からこれを引いた $F(t) = 1 - e^{-\\lambda t}$ が累積分布関数で、それを $t$ で微分すると確率密度関数になります。

$$f(t) = \\lambda e^{-\\lambda t}, \\quad t \\geq 0$$

[[f-exponential]]

窓口の例では、1分あたり $\\lambda = 3/60 = 0.05$ 件です。20分より長く待つ確率は $e^{-0.05 \\times 20} = e^{-1} \\approx 0.37$ です。

期待値と分散は次のとおりです。

$$E[X] = \\frac{1}{\\lambda}, \\quad \\text{Var}(X) = \\frac{1}{\\lambda^2}$$

1分に0.05件なら、平均の待ち時間は $1/0.05 = 20$ 分です。1時間に3件なら20分に1件の割合なので、直感とも合います。

分散が $1/\\lambda^2$ になるのは、時間の単位を変えると分かります。

1. 20分を1単位として測ると、平均1単位の指数分布（$\\lambda = 1$）になります。その分散は1です（下の参考で計算します）
2. 分に戻すには値を20倍するので、分散は $20^2 = 400$ 倍になります（[確率分布の基礎：期待値と分散](/stats-pre1/1.4b-mean-variance/)で学んだ $\\text{Var}(aX) = a^2\\,\\text{Var}(X)$ です）
3. $20 = 1/\\lambda$ なので、分散は $1/\\lambda^2$ です

標準偏差は $1/\\lambda$ で、平均と同じ大きさです。平均20分の待ち時間は、標準偏差も20分あり、ばらつきがとても大きい分布です。

🔍 **期待値と分散を積分で求める**

部分積分を使います。$t \\to \\infty$ で $t e^{-\\lambda t}$ も $t^2 e^{-\\lambda t}$ も0に近づくので、角かっこの項は0になります。

$$\\begin{aligned} E[X] &= \\int_0^\\infty t\\,\\lambda e^{-\\lambda t}\\,dt \\\\ &= \\Big[-t e^{-\\lambda t}\\Big]_0^\\infty + \\int_0^\\infty e^{-\\lambda t}\\,dt \\\\ &= \\frac{1}{\\lambda} \\end{aligned}$$

$$\\begin{aligned} E[X^2] &= \\int_0^\\infty t^2\\,\\lambda e^{-\\lambda t}\\,dt \\\\ &= \\Big[-t^2 e^{-\\lambda t}\\Big]_0^\\infty + \\int_0^\\infty 2t\\, e^{-\\lambda t}\\,dt \\\\ &= \\frac{2}{\\lambda}\\,E[X] = \\frac{2}{\\lambda^2} \\end{aligned}$$

$$\\begin{aligned} \\text{Var}(X) &= E[X^2] - (E[X])^2 \\\\ &= \\frac{2}{\\lambda^2} - \\frac{1}{\\lambda^2} = \\frac{1}{\\lambda^2} \\end{aligned}$$

🔍/

#### 無記憶性

指数分布は、[幾何分布](/stats-pre1/1.7b-geometric-multinomial/)と同じ**無記憶性**を持ちます。すでに $s$ 分待ったとき、さらに $t$ 分以上待つ確率は、最初から $t$ 分以上待つ確率と変わりません。

$$\\begin{aligned} P(X > s+t \\mid X > s) &= \\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} \\\\ &= e^{-\\lambda t} = P(X > t) \\end{aligned}$$

窓口で30分待って電話が来なくても、そこからさらに20分以上待つ確率は、やはり0.37です。「長く待ったから、そろそろ来るはず」とはなりません。連続型の分布で無記憶性を持つのは、指数分布だけです。

[[f-memoryless-cont]]

---

### 2. ガンマ分布：α 件目までの待ち時間

同じ窓口で、3件目の電話が来るまでの時間を考えます。1件ごとの待ち時間はどれも指数分布に従い、互いに影響しません。3件目までの時間は、その3つを足したものです。

このように、指数分布に従う独立な待ち時間を $\\alpha$ 個足した量の分布が**ガンマ分布** $\\text{Ga}(\\alpha, \\lambda)$ です。待ち時間として読めるのは $\\alpha$ が正の整数のときですが、下の式は $\\alpha = 0.5$ のような整数でない値でも使えます。

[[f-wait-total]]

確率密度関数は次の式です。$\\alpha = 1$ を入れると、指数分布の式に戻ります。

$$f(x) = \\frac{\\lambda^\\alpha}{\\Gamma(\\alpha)}\\, x^{\\alpha-1} e^{-\\lambda x}, \\quad x > 0$$

$\\Gamma(\\alpha)$ は**ガンマ関数**で、全体の面積を1にするための数です。定義は $\\Gamma(\\alpha) = \\int_0^\\infty t^{\\alpha-1} e^{-t}\\,dt$ で、次の性質を使います。

- $\\Gamma(\\alpha+1) = \\alpha\\,\\Gamma(\\alpha)$、$\\Gamma(1) = 1$
- 正の整数 $n$ では $\\Gamma(n) = (n-1)!$（例：$\\Gamma(3) = 2! = 2$）
- $\\Gamma(1/2) = \\sqrt{\\pi}$

期待値と分散は、指数分布のちょうど $\\alpha$ 倍です。$\\alpha$ が整数なら、独立な待ち時間を $\\alpha$ 個足しているので、期待値も分散も足し算になるからです。$\\alpha$ が整数でないときも、同じ式が成り立ちます。

$$E[X] = \\frac{\\alpha}{\\lambda}, \\quad \\text{Var}(X) = \\frac{\\alpha}{\\lambda^2}$$

窓口の例で3件目までなら、平均は $3/0.05 = 60$ 分です。

同じ理由で、$\\lambda$ が等しい独立なガンマ分布どうしを足すと、$\\alpha$ を足したガンマ分布になります（再生性）。2件目までの時間に、そこから3件来るまでの時間を足せば、5件目までの時間になるということです。

$$\\begin{aligned} &\\text{Ga}(\\alpha_1, \\lambda) + \\text{Ga}(\\alpha_2, \\lambda) \\\\ &= \\text{Ga}(\\alpha_1+\\alpha_2, \\lambda) \\end{aligned}$$

⚠️ 本によっては、2つ目の母数に $\\lambda$ ではなく、その逆数 $\\beta = 1/\\lambda$ を使って $\\text{Ga}(\\alpha, \\beta)$ と書きます。その場合、期待値は $\\alpha\\beta$、分散は $\\alpha\\beta^2$ です。問題文がどちらの書き方かを確かめてください。

ガンマ分布は、後で学ぶ**カイ二乗分布** $\\chi^2(k)$ とも同じ仲間で、$\\text{Ga}(k/2,\\, 1/2)$ と同じ分布です。$k$ が奇数なら $\\alpha = k/2$ は整数でなく、待ち時間としては読めないガンマ分布の例です。カイ二乗分布は、標準正規分布（平均0、分散1の正規分布）に従う独立な $k$ 個の変数の二乗和の分布で、[標本分布](/stats-pre1/1.12-sampling/)で学びます。正規分布は、平均を中心に左右対称な釣鐘形の分布で、[正規分布の性質](/stats-pre1/1.10-normal-dist/)で学びます。`,keyFormulas:[{label:`指数分布 PDF・P(X > t)`,formula:`f(t) = \\lambda e^{-\\lambda t},\\quad P(X > t) = e^{-\\lambda t}`},{label:`指数分布の期待値・分散`,formula:`E[X] = \\dfrac{1}{\\lambda},\\quad \\text{Var}(X) = \\dfrac{1}{\\lambda^2}`},{label:`無記憶性`,formula:`P(X > s+t \\mid X > s) = P(X > t)`},{label:`ガンマ分布 PDF`,formula:`f(x) = \\dfrac{\\lambda^\\alpha}{\\Gamma(\\alpha)} x^{\\alpha-1} e^{-\\lambda x}`},{label:`ガンマ分布の期待値・分散`,formula:`E[X] = \\dfrac{\\alpha}{\\lambda},\\quad \\text{Var}(X) = \\dfrac{\\alpha}{\\lambda^2}`},{label:`ガンマ関数`,formula:`\\Gamma(n) = (n-1)!,\\quad \\Gamma(1/2) = \\sqrt{\\pi}`}],quiz:[{id:`con1-1`,question:`指数分布の「無記憶性」の正しい説明はどれか？`,options:[`長く待つほど、そろそろ来るので残り時間は短くなる`,`期待値と分散が等しい`,`長く待つほど、残り時間も長くなる`,`すでにどれだけ待ったかに関わらず、残り時間の分布は最初と同じ`],correctAnswer:3,explanation:`無記憶性 $P(X>s+t \\mid X>s)=P(X>t)$ は「機械がすでに $s$ 時間動いていても、次の故障まであと $t$ 時間以上かかる確率は最初と変わらない」ことを意味します。「長く待ったから、そろそろ来るはず」は誤りです。連続型でこの性質を持つのは指数分布だけです。`},{id:`con1-2`,question:`指数分布とポアソン分布の関係として最も正しいものはどれか？`,options:[`件数がポアソン分布のとき、出来事の間隔が指数分布`,`ポアソン分布の平均 $\\lambda$ が、指数分布に従って変わる`,`指数分布に従う量を n 個足すとポアソン分布になる`,`同じ場面には現れない、無関係な分布`],correctAnswer:0,explanation:`本文の第1節のとおり、単位時間あたり平均 $\\lambda$ 件の出来事の件数がポアソン分布に従うとき、次の出来事までの待ち時間は指数分布 $\\text{Exp}(\\lambda)$ に従います。待ち時間が $t$ より長いのは長さ $t$ の間に0件のときなので、$P(X > t) = e^{-\\lambda t}$ です。同じ場面を、件数で数えるとポアソン分布、間隔で測ると指数分布になります。指数分布を足すとガンマ分布（第2節）で、ポアソン分布にはなりません。`},{id:`con1-3`,question:`ガンマ分布 $\\text{Ga}(\\alpha, \\lambda)$ で $\\alpha = 1$ のとき、何の分布と一致するか？`,options:[`一様分布`,`指数分布 $\\text{Exp}(\\lambda)$`,`ベータ分布`,`正規分布`],correctAnswer:1,explanation:`$\\alpha=1$ のとき $\\Gamma(1)=1$、$f(x) = \\lambda e^{-\\lambda x}$ となり指数分布と一致します。$\\alpha$ が整数のとき、ガンマ分布は「$\\alpha$ 件目の出来事までの待ち時間」を表し、$\\alpha=1$ は最初の1件までの待ち時間（＝指数分布）です。`},{id:`con1-13`,question:`1時間に平均6件の問い合わせが、互いに無関係にランダムに来る。次の問い合わせまでの平均の待ち時間と、15分以上待つ確率の組み合わせとして正しいものはどれか？`,options:[`平均6分、約0.37`,`平均10分、約0.78`,`平均10分、約0.22`,`平均15分、約0.37`],correctAnswer:2,explanation:`待ち時間は指数分布に従い、1分あたり $\\lambda = 6/60 = 0.1$ 件です。平均は $1/\\lambda = 10$ 分、15分以上待つ確率は $P(X > 15) = e^{-0.1 \\times 15} = e^{-1.5} \\approx 0.22$ です。0.78 は「15分以内に来る確率」$1 - e^{-1.5}$ です。`},{id:`con1-11`,question:`ガンマ分布 $\\text{Ga}(\\alpha_1, \\lambda)$ と $\\text{Ga}(\\alpha_2, \\lambda)$ が独立のとき、その和はどの分布に従うか？`,options:[`$\\text{Ga}(\\alpha_1 \\cdot \\alpha_2, \\lambda)$`,`$\\text{Ga}(\\alpha_1 + \\alpha_2, 2\\lambda)$`,`$\\text{Ga}(\\alpha_1 + \\alpha_2, \\lambda)$`,`ポアソン分布`],correctAnswer:2,explanation:`同じ $\\lambda$（単位時間あたりの平均件数）を持つ独立なガンマ変数の和は $\\text{Ga}(\\alpha_1+\\alpha_2, \\lambda)$ になります。$\\alpha$ が整数なら、「$\\alpha_1$ 件目までの時間」に「そこから $\\alpha_2$ 件来るまでの時間」を足すと「$\\alpha_1+\\alpha_2$ 件目までの時間」になる、と読めます。整数でないときも同じ結果が成り立ちます。`},{id:`con1-14`,question:`自由度 $k$ のカイ二乗分布は、期待値が $k$、分散が $2k$ のガンマ分布です。このガンマ分布を $\\text{Ga}(\\alpha, \\lambda)$（$\\lambda$ は単位時間あたりの件数で、期待値は $\\alpha/\\lambda$）の形で表したものはどれか？`,options:[`$\\text{Ga}(k,\\, 1)$`,`$\\text{Ga}(k/2,\\, 1/2)$`,`$\\text{Ga}(2k,\\, 2)$`,`$\\text{Ga}(k/2,\\, 2)$`],correctAnswer:1,explanation:`期待値 $\\alpha/\\lambda = k$ と分散 $\\alpha/\\lambda^2 = 2k$ の2つの式から $\\alpha$ と $\\lambda$ を求めます。分散の式を期待値の式で割ると、左辺は $(\\alpha/\\lambda^2) \\div (\\alpha/\\lambda) = 1/\\lambda$、右辺は $2k \\div k = 2$ です。よって $\\lambda = 1/2$ で、期待値の式に戻すと $\\alpha = k\\lambda = k/2$ となり、答えは $\\text{Ga}(k/2,\\, 1/2)$ です。ほかの選択肢も同じ式で確かめられます。$\\text{Ga}(k,\\, 1)$ は期待値 $k$・分散 $k$、$\\text{Ga}(2k,\\, 2)$ は期待値 $k$・分散 $k/2$ で、どちらも期待値は合っていますが分散が $2k$ になりません。$\\text{Ga}(k/2,\\, 2)$ は期待値が $(k/2) \\div 2 = k/4$ になります。ただし、2つ目の数に平均の待ち時間 $\\beta = 1/\\lambda$ を書く本もあり、その書き方では同じ分布が $\\text{Ga}(k/2,\\, 2)$ と表されます。どちらの書き方かは、期待値が $\\alpha/\\lambda$ か $\\alpha\\beta$ かで見分けます。`},{id:`con1-21`,question:`平均の待ち時間が5分の指数分布について、待ち時間の分散はいくらか？`,options:[`5`,`$1/5$`,`25`,`$1/25$`],correctAnswer:2,explanation:`平均が $1/\\lambda = 5$ なので $\\lambda = 1/5$ です。分散は $1/\\lambda^2 = 25$ です。指数分布では、標準偏差が平均と同じ5分になります。`},{id:`con1-22`,question:`次のバスまでの待ち時間が、平均10分の指数分布に従う。すでに10分待ったとき、そこからさらに10分以上待つ確率はいくらか？`,options:[`$e^{-2} \\approx 0.14$`,`$e^{-1} \\approx 0.37$`,`$1 - e^{-1} \\approx 0.63$`,`0`],correctAnswer:1,explanation:`無記憶性により、すでに待った10分は関係なく、最初から10分以上待つ確率と同じです。$\\lambda = 1/10$ なので $P(X > 10) = e^{-1} \\approx 0.37$ です。$e^{-2}$ は「最初から20分以上待つ確率」です。`},{id:`con1-23`,question:`ガンマ関数の値 $\\Gamma(5)$ はいくらか？`,options:[`5`,`4`,`120`,`24`],correctAnswer:3,explanation:`正の整数 $n$ では $\\Gamma(n) = (n-1)!$ なので、$\\Gamma(5) = 4! = 24$ です。$5! = 120$ と取り違えないように注意します。`},{id:`con1-24`,question:`1時間に平均3件の電話が、互いに無関係にランダムに来る。3件目の電話が来るまでの時間（分）の期待値と分散の組み合わせとして正しいものはどれか？`,options:[`期待値60分、分散1200`,`期待値60分、分散400`,`期待値20分、分散400`,`期待値60分、分散3600`],correctAnswer:0,explanation:`1件ごとの待ち時間は $\\lambda = 3/60 = 0.05$ の指数分布で、3件目までの時間は $\\text{Ga}(3,\\, 0.05)$ に従います。期待値は $3/0.05 = 60$ 分、分散は $3/0.05^2 = 1200$ です。分散400は1件分（$1/0.05^2$）だけの値です。`}]},{id:`1.8b-ratio-lognormal-cauchy`,updatedAt:`2026-10-13`,title:`ベータ・対数正規・コーシー分布：割合・掛け算・極端な値の分布`,chapter:3,description:`割合を表すベータ分布、掛け算で増える量を表す対数正規分布、期待値を持たないコーシー分布を学びます。`,content:`💡 **このモジュールで学ぶこと**

[指数分布とガンマ分布](/stats-pre1/1.8-continuous/)では、待ち時間の分布を学びました。このモジュールでは、待ち時間とは別の場面で使う連続型の分布を3つ学びます。

- **ベータ分布**：割合や確率（0から1の値）
- **対数正規分布**：所得や株価のように掛け算で増える量（0より大きい値）
- **コーシー分布**：極端な値がよく出る量（すべての実数）

---

### 1. ベータ分布：割合の分布

広告のクリック率や選手の打率のように、0から1の間の値をとる量があります。こうした割合がどのあたりにありそうかを表すのが**ベータ分布** $\\text{Beta}(\\alpha, \\beta)$ です。

[[f-ratio-dist]]

$$f(x) = \\frac{x^{\\alpha-1}(1-x)^{\\beta-1}}{B(\\alpha, \\beta)}, \\quad 0 < x < 1$$

分子の $x^{\\alpha-1}(1-x)^{\\beta-1}$ は、成功確率が $x$ のとき「成功 $\\alpha-1$ 回、失敗 $\\beta-1$ 回」が起きる確率と同じ形です。$\\alpha$ が大きいほど $x$ の大きい側が持ち上がり、山が右へ寄ります。

$B(\\alpha, \\beta)$ は**ベータ関数**で、全体の面積を1にするための数です。[前のモジュール](/stats-pre1/1.8-continuous/)で学んだガンマ関数を使うと $B(\\alpha, \\beta) = \\Gamma(\\alpha)\\Gamma(\\beta)/\\Gamma(\\alpha+\\beta)$ と書けます。

期待値と分散は次のとおりです。

$$\\begin{aligned} E[X] &= \\frac{\\alpha}{\\alpha+\\beta} \\\\ \\text{Var}(X) &= \\frac{\\alpha\\beta}{(\\alpha+\\beta)^2(\\alpha+\\beta+1)} \\end{aligned}$$

例えば $\\text{Beta}(2, 5)$ の期待値は $2/7 \\approx 0.29$ です。$\\alpha = \\beta = 1$ では $f(x) = 1$ となり、0から1のどこも同じ高さの一様分布になります。

ベータ分布は、[ベイズ推定](/stats-pre1/3.1-bayes/)で「成功確率がどのくらいの値でありそうか」を表す分布（事前分布）としてもよく使われます。

---

### 2. 対数正規分布：掛け算で増える量

所得や株価のように、0より大きく、一部がとても大きな値になる量があります。こうした量は、対数 $\\ln X$（$e$ を底とする自然対数。$\\ln X = a$ は $X = e^a$ と同じ）をとると正規分布に近い形になることがよくあります。正規分布は、平均を中心に左右対称な釣鐘形の分布で、[正規分布の性質](/stats-pre1/1.10-normal-dist/)で詳しく学びます。平均 $\\mu$、分散 $\\sigma^2$ の正規分布を $N(\\mu, \\sigma^2)$ と書きます。$\\ln X$ が $N(\\mu, \\sigma^2)$ に従うときの $X$ の分布が**対数正規分布** $\\text{LogN}(\\mu, \\sigma^2)$ です。$\\mu$ と $\\sigma^2$ は、$X$ ではなく $\\ln X$ の平均と分散です。

対数をとると正規分布になる理由は、掛け算にあります。株価が毎日「前の日の何倍か」で動き、その倍率が日ごとに独立だとすると、$n$ 日後の株価 $X_n$ は、最初の株価 $X_0$ に毎日の倍率 $r_1, r_2, \\ldots$ を掛けたものです。対数をとると、掛け算は足し算に変わります。

$$\\ln X_n = \\ln X_0 + \\ln r_1 + \\cdots + \\ln r_n$$

独立な量をたくさん足したものは正規分布に近づきます（中心極限定理。[大数の法則と中心極限定理](/stats-pre1/1.11-lln-clt/)で学びます）。そのため $\\ln X_n$ は正規分布に近く、$X_n$ は対数正規分布に近くなります。

[[f-lognormal]]

期待値と分散は次のとおりです。

$$\\begin{aligned} E[X] &= e^{\\mu + \\sigma^2/2} \\\\ \\text{Var}(X) &= (e^{\\sigma^2}-1)\\,e^{2\\mu+\\sigma^2} \\end{aligned}$$

$\\mu = 0$、$\\sigma = 1$ で比べます。$\\ln X$ の真ん中の値は0なので、$X$ の真ん中の値（中央値）は $e^0 = 1$ です。一方、期待値は $e^{0.5} \\approx 1.65$ です。右に長い裾が平均を引っ張るので、平均は中央値より大きくなります。所得の平均が、真ん中の人の所得より高く出るのも同じ理由です。

---

### 3. コーシー分布：期待値を持たない分布

**コーシー分布**は、正規分布に似た左右対称の山の形をしていますが、裾がずっと重い分布です。標準的なコーシー分布の確率密度関数は次の式です。

$$f(x) = \\frac{1}{\\pi(1 + x^2)}, \\quad -\\infty < x < \\infty$$

[[f-cauchy]]

$x$ が大きくなっても、密度は $1/x^2$ くらいの速さでしか小さくなりません。正規分布の $e^{-x^2/2}$ よりずっと遅いので、極端な値がよく出ます。

この裾の重さのために、コーシー分布には**期待値も分散もありません**。期待値を計算する積分 $\\int |x|\\, f(x)\\,dx$ が無限大になるからです。

🔍 **積分が無限大になる理由**

$x$ が大きいところでは、$|x|\\, f(x) = \\dfrac{|x|}{\\pi(1+x^2)}$ はほぼ $\\dfrac{1}{\\pi |x|}$ です。$1/x$ を積分すると $\\ln x$ になり、$x$ を大きくするといくらでも大きくなるので、積分は収束しません。

🔍/

期待値が無いので、大数の法則（データを増やすほど標本平均が母平均に近づく）も成り立ちません。コーシー分布に従う独立な $n$ 個の値の平均は、$n$ をいくら増やしても、元と同じコーシー分布に従います。1万個の平均をとっても、その平均の散らばり方は1個の値の散らばり方と変わりません。

そのため、コーシー分布の真ん中を推定するときは、平均ではなく中央値を使います。

コーシー分布は、自由度1の $t$ 分布（[標本分布](/stats-pre1/1.12-sampling/)で学びます）と同じ分布です。また、標準正規分布に従う独立な2つの変数の比 $Z_1 / Z_2$ も、コーシー分布に従います。`,keyFormulas:[{label:`ベータ分布 PDF`,formula:`f(x) = \\dfrac{x^{\\alpha-1}(1-x)^{\\beta-1}}{B(\\alpha,\\beta)}, \\quad 0<x<1`},{label:`ベータ分布の期待値`,formula:`E[X] = \\dfrac{\\alpha}{\\alpha+\\beta}`},{label:`対数正規分布の期待値`,formula:`E[X] = e^{\\mu + \\sigma^2/2}`},{label:`コーシー分布 PDF`,formula:`f(x) = \\dfrac{1}{\\pi(1+x^2)}`}],quiz:[{id:`con1-25`,question:`$\\text{Beta}(3, 7)$ に従う確率変数の期待値はいくらか？`,options:[`0.3`,`0.43`,`0.5`,`0.7`],correctAnswer:0,explanation:`ベータ分布の期待値は $\\alpha/(\\alpha+\\beta)$ なので、$3/(3+7) = 0.3$ です。$3/7 \\approx 0.43$ は分母を $\\beta$ だけにした誤りです。`},{id:`con1-26`,question:`ベータ関数 $B(2, 3)$ の値はいくらか？`,options:[`$1/6$`,`6`,`$1/12$`,`$1/24$`],correctAnswer:2,explanation:`$B(\\alpha, \\beta) = \\Gamma(\\alpha)\\Gamma(\\beta)/\\Gamma(\\alpha+\\beta)$ を使います。$\\Gamma(2) = 1$、$\\Gamma(3) = 2$、$\\Gamma(5) = 24$ なので、$B(2, 3) = 1 \\times 2/24 = 1/12$ です。`},{id:`con1-27`,question:`ベータ分布 $\\text{Beta}(\\alpha, \\beta)$ で、$\\beta$ を変えずに $\\alpha$ を大きくすると、分布の山はどうなるか？`,options:[`0に近い側へ寄る`,`1に近い側へ寄る`,`位置は変わらず、幅だけが広がる`,`0から1の全体で平らになる`],correctAnswer:1,explanation:`密度の分子 $x^{\\alpha-1}(1-x)^{\\beta-1}$ で、$\\alpha$ が大きいほど $x$ の大きい側が持ち上がります。期待値 $\\alpha/(\\alpha+\\beta)$ も大きくなり、山は1に近い側へ寄ります。`},{id:`con1-12`,question:`ベータ分布 $\\text{Beta}(1, 1)$（$\\alpha=\\beta=1$）はどの分布と一致するか？`,options:[`コーシー分布`,`指数分布`,`標準正規分布`,`一様分布`],correctAnswer:3,explanation:`$\\alpha=\\beta=1$ のとき $f(x) = 1/(B(1,1)) = 1$（$0<x<1$）となり、$[0,1]$ 上の一様分布になります。ベータ分布は一様分布を含む広い仲間で、比率・割合データを表すのに使われます。`},{id:`con1-4`,question:`対数正規分布に従う確率変数 $X$ の特徴として正しいものはどれか？`,options:[`左右対称な分布をする`,`負の値をとることがある`,`$\\ln X$ が正規分布に従う`,`期待値と分散が等しい`],correctAnswer:2,explanation:`対数正規分布の定義は「$\\ln X \\sim N(\\mu, \\sigma^2)$」です。$X$ 自体は必ず正の値をとり、右裾が重い（正の歪度）形になります。株価・所得・企業規模など「掛け算で成長する量」のモデルによく使われます。`},{id:`con1-28`,question:`$\\ln X$ が $N(0, 1)$（平均0、分散1の正規分布）に従うとき、$X$ の中央値と期待値の組み合わせとして正しいものはどれか？`,options:[`中央値1、期待値約1.65`,`中央値約1.65、期待値1`,`中央値も期待値も1`,`中央値0、期待値1`],correctAnswer:0,explanation:`$\\ln X$ の中央値は0なので、$X$ の中央値は $e^0 = 1$ です。期待値は $e^{\\mu + \\sigma^2/2} = e^{0.5} \\approx 1.65$ です。右に長い裾が平均を引っ張るので、期待値は中央値より大きくなります。`},{id:`con1-29`,question:`株価のように「前の日の何倍か」で動く量が、対数正規分布に近くなる理由として最も適切なものはどれか？`,options:[`値が必ず0から1の間に入るから`,`対数をとると倍率の掛け算が足し算になり、中心極限定理で正規分布に近づくから`,`毎日の倍率がすべて等しいから`,`値の期待値が存在しないから`],correctAnswer:1,explanation:`$n$ 日後の値は、最初の値に毎日の倍率を掛けたものです。対数をとると $\\ln X_n = \\ln X_0 + \\ln r_1 + \\cdots + \\ln r_n$ と足し算になり、中心極限定理により $\\ln X_n$ は正規分布に近づきます。そのため $X_n$ は対数正規分布に近くなります。`},{id:`con1-15`,question:`対数正規分布 $X \\sim \\text{LogN}(\\mu, \\sigma^2)$ の期待値はいくらか？`,options:[`$\\mu$`,`$e^\\mu$`,`$e^{\\mu + \\sigma^2/2}$`,`$e^{\\mu - \\sigma^2/2}$`],correctAnswer:2,explanation:`本文の式のとおり $E[X] = e^{\\mu + \\sigma^2/2}$ です。$\\mu = 0$、$\\sigma = 1$ なら $e^{0.5} \\approx 1.65$ でした。$e^{\\mu}$ は中央値（$\\ln X$ の真ん中 $\\mu$ を戻した値）で、右に長い裾が平均を引っ張るぶん、期待値はそれより $e^{\\sigma^2/2}$ 倍大きくなります。$\\mu$ は $X$ ではなく $\\ln X$ の平均です。`},{id:`con1-8`,question:`コーシー分布の特徴として正しいものはどれか？`,options:[`期待値が0で分散が1`,`正規分布より裾が軽い`,`期待値・分散が定義されない（発散する）`,`$t$ 分布の自由度無限大の極限`],correctAnswer:2,explanation:`本文のとおり、密度が $1/x^2$ くらいの速さでしか小さくならず、期待値を計算する積分が無限大になるので、期待値も分散もありません。裾は正規分布よりずっと重く、極端な値がよく出ます。本文の最後にあるとおり、コーシー分布は自由度1の $t$ 分布と同じです。`},{id:`con1-30`,question:`標準コーシー分布に従う独立な $n$ 個の値の標本平均は、どの分布に従うか？`,options:[`$n$ が大きいと $N(0, 1/n)$ に近づく`,`$n$ が大きいと0に収束する`,`自由度 $n$ の $t$ 分布`,`$n$ に関係なく、元と同じ標準コーシー分布`],correctAnswer:3,explanation:`コーシー分布には期待値が無いので、大数の法則も中心極限定理も成り立ちません。$n$ 個の平均は、$n$ をいくら増やしても元と同じコーシー分布に従います。真ん中を推定するときは、平均ではなく中央値を使います。`}]},{id:`1.10-normal-dist`,updatedAt:`2026-11-12`,title:`正規分布の性質`,chapter:4,description:`平均と標準偏差で決まる形、標準化と確率の求め方、和と1次変換をしても正規分布のままである性質、それを示すモーメント母関数（MGF）を学びます。`,content:`💡 **このモジュールで学ぶこと**

身長や測定の誤差のように、平均のあたりに値が多く集まり、平均から離れるほど少なくなる「鐘の形」の分布は、統計学のあらゆる場面で登場します。なぜ多くのデータが正規分布に近い形になるのか、そして正規分布をどう数式で扱うのかを学びます。

### 1. 正規分布：自然界の「鐘の形」

まず、具体的な場面を想像してください。

ある集団の身長を1万人分測り、ヒストグラムを描いたとします。平均は **170cm**、標準偏差は **6cm** だったとします（説明のための数字です）。グラフを描くと、真ん中（170cm付近）が最も多く、そこから遠ざかるほど人数が少なくなる、左右対称の山形になります。

この「鐘の形」が **正規分布**（Normal Distribution）です。身長に限らず、模試の点数・精密機械の製造誤差・気温のばらつきなど、自然界や社会の多くのデータが、この形に近くなります。

**正規分布の確率密度関数（PDF）：**

確率密度関数とは「グラフの面積が確率になる関数」です。$f(x)$ の値そのものは確率ではありません。「164cm〜176cm の確率は？」と聞かれたら、その区間の面積（グラフの下の領域）を計算します。

$$f(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} \\exp \\left( -\\frac{(x-\\mu)^2}{2\\sigma^2} \\right)$$

$\\mu$（ミュー）は**平均**（分布の中心）、$\\sigma^2$（シグマ二乗）は**分散**（データの広がり具合）を表します。この2つだけで形が完全に決まるのが正規分布の大きな特徴です。平均 $\\mu$、分散 $\\sigma^2$ の正規分布を $N(\\mu, \\sigma^2)$ と書きます。

次の図のように、$\\mu$ を変えると山は形を変えずに左右へ動き、$\\sigma$ を大きくすると山は低く横に広がります。

[[f-normal-params]]

多くのデータがこの形に近くなる理由は、**中心極限定理**（[大数の法則と中心極限定理](/stats-pre1/1.11-lln-clt/)で学びます）で説明できます。独立な小さい要因がたくさん足し合わさってできる量は、正規分布に近い形になるからです。

$X$ から $Z = (X-\\mu)/\\sigma$ という変換をすると、$Z$ は平均0・分散1の**標準正規分布** $N(0,1)$ に従います（**標準化**）。確率を求めるときはこの変換で標準正規分布表に帰着させるのが基本操作です。

例えば、身長が180cm以上の人の割合を求めます。$Z = (180 - 170)/6 \\approx 1.67$ なので、標準正規分布表から $P(Z \\ge 1.67) \\approx 0.048$、つまり約4.8%です。

[[f-standardize]]

💡 **68-95-99.7のルール：身長の例で覚えよう**

正規分布では、平均からどれくらい離れた範囲に何パーセントのデータが入るかが決まっています。先ほどの身長（$\\mu=170$cm, $\\sigma=6$cm）で確認しましょう：

- $\\mu \\pm 1\\sigma$（164〜176cm）：全体の約 **68.3%**
- $\\mu \\pm 2\\sigma$（158〜182cm）：全体の約 **95.4%**。158cm未満と182cm超を合わせて約4.6%
- $\\mu \\pm 3\\sigma$（152〜188cm）：全体の約 **99.7%**。152cm未満と188cm超を合わせて約0.3%

[[f-normal-areas]]

🎯 **押さえどころ**：「$\\mu \\pm 1.96\\sigma$ の範囲に **95%** のデータが入る」という値は、後の章で学ぶ95%信頼区間の公式に、$1.96$ という係数としてそのまま現れます。

📖 **1次変換や足し算をしても正規分布のまま**

点数を換算したり、2科目を合計したりしたとき、平均と分散がどう変わるかは[確率分布の基礎：期待値と分散](/stats-pre1/1.4b-mean-variance/)で学んだ式のとおりです（$\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$、独立なら $\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y)$）。正規分布で新しく言えるのは、**変換した後も正規分布のまま**だということです。だから変換した後の確率も、標準化して同じ表で求められます。

**① 何倍かして、何点か足す（1次変換）**

点数 $X$ が $N(50, 100)$（平均50点・標準偏差10点）に従うとき、全員を2倍して10点足すと、平均は $50 \\times 2 + 10 = 110$ 点、標準偏差は $10 \\times 2 = 20$ 点で、$N(110, 400)$ に従います。一般には次の形です。

$$aX + b \\sim N(a\\mu + b,\\; a^2\\sigma^2)$$

[[f-normal-affine]]

上の標準化 $Z = (X - \\mu)/\\sigma$ も、この1次変換の1つです。

**② 2つを足す（再生性）**

数学の点数が $N(60, 100)$（標準偏差10点）、英語の点数が $N(55, 64)$（標準偏差8点）で、2つが独立だとします。合計点の平均は $60 + 55 = 115$ 点、分散は $100 + 64 = 164$ で、標準偏差は $\\sqrt{164} \\approx 12.8$ 点です。

標準偏差どうしを足した18点にはなりません。18点になるのは、英語の平均からのずれが数学の平均からのずれに必ず同じ向きで比例する（相関係数が1の）場合だけです。独立なら、ずれの一部が打ち消し合うので合計点の標準偏差は18点より小さくなります。

$$X + Y \\sim N(\\mu_1 + \\mu_2,\\; \\sigma_1^2 + \\sigma_2^2)$$

同じ種類の分布に従う独立なものを足しても同じ種類の分布になる性質を**再生性**と呼びます。合計点も正規分布なので、例えば合計140.6点以上（平均より標準偏差2つ分上）の割合は約2.3%と、標準正規分布の表から求められます。

**③ 差をとる**

点差（数学 − 英語）は、平均 $60 - 55 = 5$ 点、分散は引かずに $100 + 64 = 164$ の正規分布です。英語のずれは、引き算でも打ち消されずに点差のばらつきとして残るからです（①で $a = -1$ とすると、分散は $(-1)^2 = 1$ 倍で変わりません）。

$$X - Y \\sim N(\\mu_1 - \\mu_2,\\; \\sigma_1^2 + \\sigma_2^2)$$

②と③の山を並べると、合計と点差は同じ幅で、標準偏差を足した18点の山より細くなります。

[[f-normal-plus]]

正規分布の歪度は0、尖度は3です。[分布の特性値](/stats-pre1/1.5-dist-features/)で学んだように、ほかの分布の歪みや裾の重さは、この正規分布を基準にして測ります。

📖 **（発展）モーメント母関数（MGF）**

上で見た「独立な正規分布の和も正規分布になる」ことは、**なぜそう言えるのか**。それを証明する道具が **モーメント母関数（MGF）** です。

$$M_X(t) = E\\left[e^{tX}\\right]$$

$t$ の関数で、[ポアソン分布の再生性と正規近似：確率母関数と連続修正](/stats-pre1/1.7c-poisson-normal/)で学んだ確率母関数 $E[s^X]$ の $s$ を $e^t$ に置き換えたものにあたります。次の3つの性質を使います。

- 微分して $t = 0$ を入れると期待値が出る：$M_X'(0) = E[X]$（2回微分すると $E[X^2]$）。期待値などのモーメントを生み出すので、この名前です
- 独立な変数の和では積になる：$M_{X+Y}(t) = E[e^{tX}]\\,E[e^{tY}] = M_X(t)\\,M_Y(t)$
- MGF が同じなら、分布も同じ

正規分布 $N(\\mu, \\sigma^2)$ の MGF は次の形です（積分で求まりますが、計算は省きます）。微分して $t = 0$ を入れると $\\mu$ になり、1つ目の性質と合います。

$$M_X(t) = \\exp\\!\\left(\\mu t + \\frac{\\sigma^2 t^2}{2}\\right)$$

上の点数の例で、合計点 $Z = X + Y$（$X \\sim N(60, 100)$、$Y \\sim N(55, 64)$、独立）が $N(115, 164)$ になることを確かめます。

上の2つ目の性質（独立な和のMGFは積）を使います。

$$\\begin{aligned} M_Z(t) &= \\exp\\!\\left(60t + \\frac{100t^2}{2}\\right) \\\\ &\\quad \\times \\exp\\!\\left(55t + \\frac{64t^2}{2}\\right) \\\\ &= \\exp\\!\\left(115t + \\frac{164t^2}{2}\\right) \\end{aligned}$$

この形は $N(115, 164)$ のMGFと完全一致 → **合計点は $N(115, 164)$ に従う**と証明できます。

🎯 **押さえどころ**：正規分布のMGFの形 $\\exp\\!\\left(\\mu t + \\frac{\\sigma^2 t^2}{2}\\right)$ は、正規分布を見分ける目印になります。「このMGFはどの分布か」という識別は、MGFが同じなら分布も同じという性質の典型的な使い方です。

`,keyFormulas:[{label:`正規分布 PDF`,formula:`f(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} \\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)`},{label:`平均から 1.96 標準偏差の範囲に入る確率`,formula:`\\begin{aligned} &P(\\mu-1.96\\sigma \\le X \\le \\mu+1.96\\sigma) \\\\ &= 0.95 \\end{aligned}`},{label:`MGF（正規分布）`,formula:`M_X(t) = \\exp\\!\\left(\\mu t + \\frac{\\sigma^2 t^2}{2}\\right)`}],quiz:[{id:`q1a-1`,question:`身長が $N(170, 6^2)$ に従うとき、180cm以上の人の割合に最も近いものはどれか？（標準正規分布表より $P(Z \\ge 1.67) = 0.0475$）`,options:[`約1%`,`約5%`,`約16%`,`約32%`],correctAnswer:1,explanation:`$Z = (180 - 170)/6 \\approx 1.67$ と標準化すると、$P(X \\ge 180) = P(Z \\ge 1.67) \\approx 0.048$ で約5%です。約16%は $Z \\ge 1$（176cm以上）の割合、約32%は $\\pm 1\\sigma$ の外側（164cm未満と176cm超）を合わせた割合です。`},{id:`q1a-2`,question:`数学の点数 $X \\sim N(60, 100)$ と英語の点数 $Y \\sim N(55, 64)$ が独立のとき、点差 $X - Y$ が従う分布はどれか？`,options:[`$N(5, 36)$`,`$N(5, 164)$`,`$N(115, 164)$`,`$N(5, 4)$`],correctAnswer:1,explanation:`平均は引き算で $60 - 55 = 5$、分散は引かずに足して $100 + 64 = 164$ です。$-Y$ の分散は $(-1)^2 \\times 64 = 64$ なので、引き算でもばらつきは増えます。$N(5, 36)$ は分散を引いた誤り、$N(5, 4)$ は標準偏差を引いた誤り、$N(115, 164)$ は合計点の分布です。`},{id:`q1a-3`,question:`モーメント母関数が $\\exp(\\mu t + \\frac{1}{2}\\sigma^2 t^2)$ で表される分布は？`,options:[`二項分布`,`ポアソン分布`,`指数分布`,`正規分布`],correctAnswer:3,explanation:`正規分布 $N(\\mu, \\sigma^2)$ のMGFは $M_X(t) = \\exp(\\mu t + \\sigma^2 t^2/2)$ です。MGFが同じなら分布も同じなので、この式を見たら正規分布と識別できます。`},{id:`q1a-4`,question:`$X \\sim N(50, 100)$ のとき、$Y = 2X + 10$ が従う分布はどれか？`,options:[`$N(110, 400)$`,`$N(110, 200)$`,`$N(100, 400)$`,`$N(110, 210)$`],correctAnswer:0,explanation:`平均は $2 \\times 50 + 10 = 110$、分散は $2^2 \\times 100 = 400$ です。足した10は分布を動かすだけで、ばらつきは変えません。$N(110, 200)$ は分散に2をそのまま掛けた誤り、$N(100, 400)$ は平均に10を足し忘れた誤り、$N(110, 210)$ は分散にも10を足した誤りです。`},{id:`q1a-5`,question:`標準正規分布 $N(0,1)$ において $P(-1.96 \\leq Z \\leq 1.96) \\approx$ いくらか？`,options:[`約 $0.683$`,`約 $0.950$`,`約 $0.997$`,`約 $0.500$`],correctAnswer:1,explanation:`$P(-1.96 \\leq Z \\leq 1.96) \\approx 0.950$ です。1.96 は上側の確率が2.5%になる点（上側2.5%点）で、$-1.96$ 未満と $1.96$ 超を合わせると5%になります。0.954 は $\\pm 2$ の範囲の確率です。$\\pm 1$ は68.3%、$\\pm 2.58$ は99%に対応します。`},{id:`q1a-6`,question:`$X \\sim N(50, 100)$（平均50、分散100）のとき、$P(30 \\leq X \\leq 70)$ はおよそいくらか？`,options:[`約50%`,`約68%`,`約95%`,`約99.7%`],correctAnswer:2,explanation:`$\\sigma=\\sqrt{100}=10$ なので $\\pm 2\\sigma$ の範囲は $50 \\pm 20 = [30, 70]$ です。68-95-99.7ルールより $\\pm 2\\sigma$ には約95.4%が含まれます。`},{id:`q1a-7`,question:`正規分布の再生性として正しいものはどれか？`,options:[`$n$ 乗した変数も正規分布に従う`,`標本平均は必ず正規分布に従う`,`平均と分散を変えても形が変わらない`,`独立な正規分布に従う変数の和も正規分布に従う`],correctAnswer:3,explanation:`$X \\sim N(\\mu_1, \\sigma_1^2)$、$Y \\sim N(\\mu_2, \\sigma_2^2)$ が独立ならば $X+Y \\sim N(\\mu_1+\\mu_2, \\sigma_1^2+\\sigma_2^2)$ となります（再生性）。MGFを使って $M_{X+Y}(t)=M_X(t)M_Y(t)$ で証明できます。`},{id:`q1a-8`,question:`独立な $X \\sim N(60, 100)$ と $Y \\sim N(55, 64)$ の合計 $X + Y$ の標準偏差はおよそいくらか？`,options:[`18`,`164`,`約 12.8`,`約 6.0`],correctAnswer:2,explanation:`独立なら分散が足されて $100 + 64 = 164$、標準偏差は $\\sqrt{164} \\approx 12.8$ です。18 は標準偏差 10 と 8 をそのまま足した誤りで、2つが完全に連動するときにしか成り立ちません。164 は分散のままです。`},{id:`q1a-9`,question:`正規分布 $N(\\mu, \\sigma^2)$ を標準化した $Z = (X-\\mu)/\\sigma$ はどの分布に従うか？`,options:[`$N(0, \\sigma^2)$`,`$N(0, 1)$（標準正規分布）`,`$t$ 分布`,`$N(\\mu, \\sigma^2)$`],correctAnswer:1,explanation:`$Z = (X-\\mu)/\\sigma$ は平均0・分散1の標準正規分布 $N(0,1)$ に従います。この変換を「標準化」と呼び、正規分布表を使うための基本操作です。`},{id:`q1a-10`,question:`確率変数 $X$ のモーメント母関数が $M_X(t) = \\exp(3t + 2t^2)$ のとき、$X$ が従う分布はどれか？`,options:[`$N(3, 2)$`,`$N(2, 3)$`,`$N(3, 4)$`,`$N(3, 16)$`],correctAnswer:2,explanation:`正規分布のMGFは $\\exp\\!\\left(\\mu t + \\frac{\\sigma^2 t^2}{2}\\right)$ です。$\\mu = 3$、$\\frac{\\sigma^2}{2} = 2$ より $\\sigma^2 = 4$ なので $N(3, 4)$ です。$t^2$ の係数をそのまま分散と読むと $N(3, 2)$ と誤ります。`}]},{id:`1.9-multivariate`,updatedAt:`2026-11-11`,title:`多変量正規分布：相関をもつ正規分布と条件付き分布`,chapter:4,description:`相関をもつ2つ以上の量をまとめて扱う多変量正規分布を学びます。一方が分かったときのもう一方の分布、合計や差のばらつき、無相関と独立の関係、マハラノビス距離を、図と計算例で。`,content:`💡 **このモジュールで学ぶこと**

身長と体重のように、相関をもつ2つ以上の量をまとめて扱う**多変量正規分布**を学びます。読み終えると、次のことができるようになります。

- 身長が分かったときの、体重の予想とばらつきを計算する
- 2科目の合計点や差のばらつきを、相関から計算する
- 「無相関なら独立」が言えるのはどんなときかを説明する
- どの点が珍しいかを、相関を考えた距離で測る

---

### 1. 2つの量をまとめて表す

#### 散らばりは楕円になる

身長が高い人ほど体重も重い傾向があります。こうした量の組を表す代表的な分布が**多変量正規分布**（2つなら2変量正規分布）で、点は楕円の形に散らばります。

[[f-bivariate]]

#### 形を決める5つの数

| 決める数 | 図で決まるもの |
|---|---|
| 平均 $\\mu_X, \\mu_Y$ | 楕円の中心 |
| 分散 $\\sigma_X^2, \\sigma_Y^2$ | 横と縦の広がり |
| 相関係数 $\\rho$ | 楕円の傾きと細さ |

散らばりを決める3つの数（$X$ の分散、$Y$ の分散、2つの共分散 $\\rho\\sigma_X\\sigma_Y$）は、決まった位置に並べて1つの表にまとめます。行と列にそれぞれ $X, Y$ を割り当て、交わるマスにその組み合わせの値を書きます。この表を**分散共分散行列** $\\Sigma$ と呼びます。

[[f-cov-matrix]]

$$\\Sigma = \\begin{pmatrix} \\sigma_X^2 & \\rho\\sigma_X\\sigma_Y \\\\ \\rho\\sigma_X\\sigma_Y & \\sigma_Y^2 \\end{pmatrix}$$

右上と左下は「$X$ と $Y$」「$Y$ と $X$」で組み合わせの順が違うだけなので、必ず同じ値です。

平均を並べた $\\boldsymbol{\\mu}$（平均ベクトル）と合わせて $N_2(\\boldsymbol{\\mu}, \\Sigma)$ と書きます。変数が $p$ 個なら $\\Sigma$ は $p$ 行 $p$ 列になり、並べ方は同じです（$N_p(\\boldsymbol{\\mu}, \\Sigma)$）。

#### 1つずつ見ると普通の正規分布

$X$ だけ、$Y$ だけを見ると、相関がいくつでも普通の正規分布です（[周辺分布](/stats-pre1/1.4c-joint-conditional/)）。相関は、2つの値の組み合わせ方にだけ表れます。

[[f-marginal]]

---

### 2. 一方が分かったら、もう一方はどうなる？

#### 身長で切ると、体重の分布が見える

身長（平均170cm、標準偏差6cm）と体重（平均65kg、標準偏差8kg）の相関が0.5だとします。身長を1つの値に決めて縦に切ると、その身長の人たちの体重の分布（[条件付き分布](/stats-pre1/1.4c-joint-conditional/)）が見えます。

[[f-conditional]]

図から次の3つが読み取れます。

1. 切った所の体重も正規分布（山の形）
2. 山の中心は、身長が高いほど黒の直線に沿って上がる
3. 山の幅は全体（灰の点線、8kg）より狭く、どの身長で切っても同じ

#### 式で書くと

$$\\begin{aligned} E[Y \\mid X = x] &= \\mu_Y + \\rho\\,\\frac{\\sigma_Y}{\\sigma_X}\\,(x - \\mu_X) \\\\ \\text{Var}(Y \\mid X = x) &= \\sigma_Y^2\\,(1 - \\rho^2) \\end{aligned}$$

- **平均**（黒の直線）：$x$ が平均より標準偏差いくつぶん高いかを求め、その $\\rho$ 倍だけ、$Y$ の平均を $Y$ の標準偏差の単位で上げる
- **分散**（山の幅）：$x$ を含まないので、どこで切っても同じ。体重全体の分散のうち $\\rho^2$ の割合が身長で説明され、残り $1 - \\rho^2$ が残る

#### 身長176cmの人で計算する

| 手順 | 計算 | 結果 |
|---|---|---|
| 平均より標準偏差いくつぶん高いか | $(176 - 170)/6$ | 1 |
| 体重の平均の上がり幅 | $0.5 \\times 1 \\times 8$ | 4kg |
| 体重の平均 | $65 + 4$ | 69kg |
| 体重の分散 | $64 \\times (1 - 0.5^2)$ | 48（標準偏差 約6.9kg） |

身長が分かると、体重の予想は65kgから69kgに動き、ばらつきは8kgから約6.9kgに小さくなります。黒の直線は、後で学ぶ[重回帰分析](/stats-pre1/2.1-regression/)の回帰直線と同じ式です。

---

### 3. 合計や差はどう散らばる？

#### 点を移しても楕円のまま

2科目の合計点 $X + Y$ や差 $X - Y$ のように、何倍かして足し合わせることを**線形変換**と呼びます。相関0.7の $(X, Y)$ を、点ごとに $U = X + Y$、$V = X - Y$ に移します。

[[f-linear-uv]]

1. 移した後も楕円で、多変量正規分布のまま
2. 合計 $U$ は大きく散らばり、差 $V$ は小さく散らばる
3. $U$ と $V$ の相関は0になる（$X$ と $Y$ の分散が等しいため）

#### 合計と差の分散

$$\\begin{aligned} \\text{Var}(X + Y) &= \\sigma_X^2 + \\sigma_Y^2 + 2\\rho\\sigma_X\\sigma_Y \\\\ \\text{Var}(X - Y) &= \\sigma_X^2 + \\sigma_Y^2 - 2\\rho\\sigma_X\\sigma_Y \\end{aligned}$$

正の相関があると、大きい値どうし・小さい値どうしが組になりやすいので、合計は大きく散らばり、差は小さく散らばります。図の例（分散1ずつ、相関0.7）では、合計の分散が $1 + 1 + 1.4 = 3.4$、差の分散が $1 + 1 - 1.4 = 0.6$ です。

**例**：数学（標準偏差10点）と英語（標準偏差15点）の相関が0.6のとき、合計点の分散は $100 + 225 + 2 \\times 0.6 \\times 10 \\times 15 = 505$ で、標準偏差は約22.5点です。相関0なら $\\sqrt{325} \\approx 18.0$ 点です。

#### まとめて書くと

変換を行列 $A$ で書くと、平均と分散共分散行列はまとめて次の式で求まります（$\\mathbf{b}$ は全体をずらす定数）。図の例は $A = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ で、計算すると $A\\Sigma A^\\top = \\begin{pmatrix} 3.4 & 0 \\\\ 0 & 0.6 \\end{pmatrix}$ となり、対角が上の2つの分散、右上と左下の0が「相関0」です。

$$A\\mathbf{X} + \\mathbf{b} \\sim N(A\\boldsymbol{\\mu} + \\mathbf{b},\\ A\\Sigma A^\\top)$$

---

### 4. 相関0なら独立と言えるか

#### 多変量正規分布なら言える

独立とは「一方を知っても、もう一方の分布が変わらない」ことです。第2節の図を、相関0と0.5で並べます。

[[f-independent-slices]]

第2節の式で $\\rho = 0$ とおくと、平均は $\\mu_Y$、分散は $\\sigma_Y^2$ で、どちらも $x$ によらず全体と同じです。だから多変量正規分布では、無相関なら独立です。

#### それぞれが正規分布なだけでは言えない

$X$ と $Y$ がそれぞれ正規分布に従うだけでは足りず、2つが**まとめて**多変量正規分布に従うことが条件です。

**例**：$X$ が $N(0, 1)$ に従い、$S$ は $X$ と独立に $+1$ か $-1$ を確率1/2ずつとるとします。$Y = SX$ とおくと、$Y$ も $N(0, 1)$ に従い、相関は0です。

[[f-uncorr-dependent]]

$X = 1.5$ と分かれば $Y$ は $1.5$ か $-1.5$ に絞られるので、独立ではありません。点が楕円に散らばっていないので、2変量正規分布でもありません。

---

### 5. どの点が珍しいか：マハラノビス距離

#### ふつうの距離では測れない

外れ値を見つけるときや、新しいデータがどのグループに近いかを決めるとき（[判別分析](/stats-pre1/2.3-discriminant/)）は、その点が分布の中でどれだけ出にくい（珍しい）かを測ります。相関があると、中心からの距離が同じでも、方向によって珍しさが違います。

[[f-mahalanobis]]

#### 相関で補正した距離

散らばりに沿った楕円で測る距離が**マハラノビス距離**です。2変数で、$z_X = (x - \\mu_X)/\\sigma_X$、$z_Y = (y - \\mu_Y)/\\sigma_Y$ とすると、次の式です。

$$d^2 = \\frac{z_X^2 - 2\\rho\\, z_X z_Y + z_Y^2}{1 - \\rho^2}$$

| 点 | $z_X$ | $z_Y$ | ふつうの距離 | マハラノビス距離 $d$ |
|---|---|---|---|---|
| P | 1.2 | 1.2 | 1.70 | 1.30 |
| Q | 1.2 | $-1.2$ | 1.70 | 3.10 |

散らばりの向きに沿う P は、$-2\\rho z_X z_Y$ の分だけマハラノビス距離が小さくなり、横切る Q は大きくなります。$\\rho = 0$ なら $d^2 = z_X^2 + z_Y^2$ で、ふつうの距離（の2乗）と同じです。

🔍 **多変量正規分布の密度の式**

1変数の正規分布の密度は $\\exp(-\\frac{1}{2}z^2)$ に比例し、中心からの距離 $z$ で高さが決まりました。多変量正規分布も同じで、$z^2$ をマハラノビス距離 $d^2$ に置き換えた形です。$d^2$ を分散共分散行列で書くと $(\\mathbf{x}-\\boldsymbol{\\mu})^\\top \\Sigma^{-1}(\\mathbf{x}-\\boldsymbol{\\mu})$ になります。

$$\\begin{aligned} f(\\mathbf{x}) &= \\frac{1}{(2\\pi)^{p/2}|\\Sigma|^{1/2}} \\\\ &\\times \\exp\\!\\left(-\\tfrac{1}{2}(\\mathbf{x}-\\boldsymbol{\\mu})^\\top \\Sigma^{-1}(\\mathbf{x}-\\boldsymbol{\\mu})\\right) \\end{aligned}$$

前の分数は、全体の確率を1にするための定数です。等高線（密度が同じ点）は $d^2$ が同じ点なので、楕円になります。

🔍/`,keyFormulas:[{label:`2変量正規分布の条件付き分布`,formula:`\\begin{aligned} E[Y \\mid X = x] &= \\mu_Y + \\rho\\,\\tfrac{\\sigma_Y}{\\sigma_X}(x - \\mu_X) \\\\ \\text{Var}(Y \\mid X = x) &= \\sigma_Y^2(1 - \\rho^2) \\end{aligned}`},{label:`和と差の分散`,formula:`\\text{Var}(X \\pm Y) = \\sigma_X^2 + \\sigma_Y^2 \\pm 2\\rho\\sigma_X\\sigma_Y`},{label:`線形変換`,formula:`A\\mathbf{X} + \\mathbf{b} \\sim N(A\\boldsymbol{\\mu} + \\mathbf{b},\\ A\\Sigma A^\\top)`},{label:`マハラノビス距離（2変数）`,formula:`d^2 = \\dfrac{z_X^2 - 2\\rho\\, z_X z_Y + z_Y^2}{1 - \\rho^2}`},{label:`多変量正規分布 PDF`,formula:`\\begin{aligned} &f(\\mathbf{x}) = \\frac{1}{(2\\pi)^{p/2}|\\Sigma|^{1/2}} \\\\ &\\times \\exp\\!\\left(-\\tfrac{1}{2}(\\mathbf{x}-\\boldsymbol{\\mu})^\\top \\Sigma^{-1}(\\mathbf{x}-\\boldsymbol{\\mu})\\right) \\end{aligned}`}],quiz:[{id:`con1-5`,question:`多変量正規分布において「相関係数が0」が意味することは何か？`,options:[`分散が等しい`,`周辺分布が等しい`,`統計的独立（一般の分布でも成立）`,`統計的独立（多変量正規分布では成立）`],correctAnswer:3,explanation:`相関が0なら、$X = x$ と決めたときの $Y$ の分布は平均 $\\mu_Y$、分散 $\\sigma_Y^2$ で、$x$ がいくつでも全体の分布と同じです（本文4節の図で、相関0の切り口がどれも同じ形だったこと）。$X$ を知っても $Y$ の分布が変わらないので独立です。ただし、これは $X$ と $Y$ がまとめて多変量正規分布に従うときだけです。それぞれが正規分布なだけなら、$Y = SX$ の例のように相関0でも独立でないことがあり、一般の分布でも無相関だから独立とは言えません。`},{id:`con1-31`,question:`身長 $X$（平均170cm、標準偏差6cm）と体重 $Y$（平均65kg、標準偏差8kg）が、相関係数0.5の2変量正規分布に従います。身長176cmの人の体重の条件付き期待値はいくらか？`,options:[`65 kg`,`69 kg`,`73 kg`,`68 kg`],correctAnswer:1,explanation:`$E[Y \\mid X = x] = \\mu_Y + \\rho\\,(\\sigma_Y/\\sigma_X)(x - \\mu_X) = 65 + 0.5 \\times (8/6) \\times 6 = 69$ kg です。73 kg は $\\rho$ を掛け忘れた値、68 kg は $\\sigma_Y/\\sigma_X$ を掛け忘れた値、65 kg は身長の情報を使っていない値です。`},{id:`con1-19`,question:`多変量正規分布 $\\mathbf{X} \\sim N_p(\\boldsymbol{\\mu}, \\Sigma)$ に対し、線形変換 $\\mathbf{Y} = A\\mathbf{X} + \\mathbf{b}$（$A$ は定数行列）の分布はどれか？`,options:[`$t$ 分布`,`カイ二乗分布`,`多変量正規分布`,`分布は特定できない`],correctAnswer:2,explanation:`本文3節の和と差がこの例です。$A = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ なら $A\\mathbf{X}$ は $(X + Y,\\, X - Y)$ の組で、これも多変量正規分布に従います。平均は $A\\boldsymbol{\\mu} + \\mathbf{b}$、分散共分散行列は $A\\Sigma A^\\top$ です。1変数で $aX + b$ が正規分布のままなのと同じで、足したり定数倍したりしても正規分布の形は崩れません。`},{id:`mvn-1`,question:`2変量正規分布で、$X$ と $Y$ の分散がどちらも1、相関係数が $\\rho = 0.7$ のとき、等高線（同じ確率密度の点を結んだ線）はどんな形か？`,options:[`円`,`右上がりの楕円`,`右下がりの楕円`,`縦長の楕円`],correctAnswer:1,explanation:`正の相関があると、$X$ が大きいほど $Y$ も大きくなりやすいので、等高線は右上がりに傾いた楕円になります。$\\rho = 0$ なら円、負の相関なら右下がりの楕円です。$\\rho$ の絶対値が1に近いほど、楕円は細くなります。`},{id:`mvn-2`,question:`$X$ と $Y$ が2変量正規分布に従い、分散はどちらも1、相関係数は0.5です。$X - Y$ の分散はいくらか？`,options:[`1`,`2`,`3`,`0.5`],correctAnswer:0,explanation:`$\\text{Var}(X - Y) = \\sigma_X^2 + \\sigma_Y^2 - 2\\rho\\sigma_X\\sigma_Y = 1 + 1 - 2 \\times 0.5 = 1$ です。差では共分散の符号が負になります。3 は和 $X + Y$ の分散と取り違えた値、2 は相関を無視した値です。`},{id:`mvn-3`,question:`体重 $Y$ の標準偏差が8kg、身長 $X$ との相関係数が0.5の2変量正規分布で、身長を1つの値に決めたときの体重の条件付き分散はいくらか？`,options:[`48`,`64`,`32`,`16`],correctAnswer:0,explanation:`$\\text{Var}(Y \\mid X = x) = \\sigma_Y^2(1 - \\rho^2) = 64 \\times (1 - 0.25) = 48$ です。身長が分かると、体重のばらつきは64から48に小さくなります。32 は $1 - \\rho$ を掛けた値、16 は $\\rho^2$ を掛けた値です。`},{id:`mvn-4`,question:`2変量正規分布の条件付き分布 $Y \\mid X = x$ について、正しいものはどれか？`,options:[`平均も分散も $x$ によらない`,`平均は $x$ の1次式で、分散は $x$ によらない`,`平均は $x$ によらず、分散は $x$ とともに増える`,`平均も分散も $x$ の1次式`],correctAnswer:1,explanation:`条件付き期待値 $\\mu_Y + \\rho(\\sigma_Y/\\sigma_X)(x - \\mu_X)$ は $x$ の1次式で、条件付き分散 $\\sigma_Y^2(1 - \\rho^2)$ は $x$ を含みません。図でいえば、縦に切った山の中心は直線に沿って動き、幅は変わりません。`},{id:`mvn-5`,question:`平均 $(0, 0)$、分散がどちらも1、相関係数0.7の2変量正規分布で、マハラノビス距離が大きい（より珍しい）のはどちらの点か？`,options:[`$(1, 1)$`,`$(1, -1)$`,`どちらも同じ`,`原点 $(0, 0)$`],correctAnswer:1,explanation:`マハラノビス距離の2乗は $(x^2 - 2\\rho xy + y^2)/(1 - \\rho^2)$ です。$(1, 1)$ は $(2 - 1.4)/0.51 \\approx 1.18$、$(1, -1)$ は $(2 + 1.4)/0.51 \\approx 6.67$ です。原点からのふつうの距離は同じでも、点が右上がりに散らばるので、それを横切る $(1, -1)$ のほうがずっと珍しい点です。`},{id:`mvn-6`,question:`$(X, Y)$ が2変量正規分布 $N_2(\\boldsymbol{\\mu}, \\Sigma)$ に従い、$X$ の平均は $\\mu_X$、分散は $\\sigma_X^2$、相関係数は $\\rho$ です。$X$ だけの分布（周辺分布）はどれか？`,options:[`$N(\\mu_X, \\sigma_X^2)$`,`$N(\\mu_X, \\sigma_X^2(1 - \\rho^2))$`,`$N(\\rho\\mu_X, \\sigma_X^2)$`,`正規分布とは限らない`],correctAnswer:0,explanation:`多変量正規分布の周辺分布は正規分布で、$X$ だけを見れば $\\rho$ によらず $N(\\mu_X, \\sigma_X^2)$ です。$\\sigma_X^2(1 - \\rho^2)$ は、$Y$ の値を決めたときの $X$ の条件付き分散です。`},{id:`mvn-7`,question:`$X$ が $N(0, 1)$ に従い、$S$ は $X$ と独立に $+1$ か $-1$ を確率1/2ずつとります。$Y = SX$ について正しいものはどれか？`,options:[`$X$ と $Y$ は独立である`,`$(X, Y)$ は2変量正規分布に従う`,`$X$ と $Y$ はそれぞれ正規分布に従い無相関だが、独立ではない`,`$\\text{Cov}(X, Y) = 1$ である`],correctAnswer:2,explanation:`$Y$ も $N(0, 1)$ に従い、$\\text{Cov}(X, Y) = E[S]E[X^2] = 0$ です。しかし $|Y| = |X|$ なので、$X$ が分かれば $Y$ は2通りに絞られ、独立ではありません。点は直線 $y = x$ と $y = -x$ の上にしかないので、2変量正規分布でもありません。「無相関なら独立」は、まとめて多変量正規分布に従うときだけ成り立ちます。`}]},{id:`1.9b-transform`,updatedAt:`2026-10-17`,title:`変数変換：変換した量や和の分布を求める（ヤコビアン）`,chapter:4,description:`量を変換したときの分布の求め方を学びます。山の高さの補正（ヤコビアン）、標準正規分布の2乗がカイ二乗分布になる理由、一様乱数から指数分布の乱数を作る方法、2つの待ち時間の合計の分布。`,content:`💡 **このモジュールで学ぶこと**

ある量 $X$ の分布が分かっているとき、それを変換した量 $Y = g(X)$（2倍する、2乗する、対数をとるなど）の分布を求める方法を学びます。読み終えると、次のことが分かります。

- 量を変換すると、分布の山の高さがどう変わるか
- 標準正規分布の2乗が、なぜ自由度1のカイ二乗分布になるか
- 一様乱数から指数分布の乱数を作れる理由
- 2つの待ち時間の合計がどんな分布になるか

---

### 1. 量を変換すると、分布はどう変わる？

#### 確率（面積）は移しても変わらない

$X$ を「0から1のどの値も同じ出やすさで出る数」（0から1の一様分布）とします。たとえば一辺が $X$ メートルの正方形をでたらめな大きさで作ると、面積は $Y = X^2$ です。一辺の長さの出やすさが分かっているとき、面積はどの値が出やすいでしょうか。

$X$ のとりうる値を4つの範囲（0〜0.25、0.25〜0.5、0.5〜0.75、0.75〜1）に分け、それぞれの範囲の値を2乗すると $Y$ のどこへ移るかを見ます。$X$ が0〜0.25 なら $Y$ は0〜0.0625 の狭い範囲に、$X$ が0.75〜1 なら $Y$ は約0.56〜1 の広い範囲に移ります。下の図の4色の帯が、この4つの範囲です。

[[f-transform-strips]]

図から次の3つが読み取れます。

1. どの帯も面積（確率）は0.25のまま
2. 幅が縮んだ帯（0の近く）は、面積を保つために高くなる
3. 幅が広がった帯（1の近く）は低くなる

変換した量の密度は「元の密度を、幅が何倍になったかで割る」と求まります。

---

### 2. 高さの補正を式にする

#### いちばん簡単な例：2倍する

$Y = 2X$ なら、どの帯も幅が2倍になるので、高さは半分です。$X$ が0から1の一様分布 $U(0, 1)$ なら、$Y$ は0から2の範囲で高さ $1/2$ の一様分布です。

#### 一般の式

幅の倍率は場所によって違うので、$y$ を少し動かしたときに $x$ がどれだけ動くか（$dx/dy$）で測ります。$g$ が単調（増え続けるか減り続ける）なら、次の式です。

$$f_Y(y) = f_X(x)\\,\\left|\\frac{dx}{dy}\\right|, \\quad x = g^{-1}(y)$$

- $f_X(x)$：$y$ に移ってくる元の $x$ での高さ
- $\\left|\\dfrac{dx}{dy}\\right|$：幅の倍率の逆数（幅が2倍なら $1/2$）。$dx/dy$ を**ヤコビアン**と呼ぶ

$Y = 2X$ では $x = y/2$、$dx/dy = 1/2$ で、高さが半分になることと一致します。

$dx/dy$ は $g$ の傾き $dy/dx = g'(x)$ の逆数です。$g$ の傾きが急な所ほど、$x$ の狭い幅が $y$ の広い幅に引き伸ばされるので、高さは低くなります。

#### 2乗の場合：最初の図の曲線を求める

最初の図の $Y = X^2$ に、3つの手順で当てはめます。

1. **$y$ に移ってくる $x$ を求める**：$y = x^2$ を $x$ について解くと $x = \\sqrt{y}$（$X$ は0〜1なので正の方だけ）
2. **幅の倍率の逆数を求める**：$x = \\sqrt{y} = y^{1/2}$ を $y$ で微分すると $\\dfrac{dx}{dy} = \\dfrac{1}{2}y^{-1/2} = \\dfrac{1}{2\\sqrt{y}}$
3. **元の高さに掛ける**：一様分布の高さは $f_X(x) = 1$ なので、$f_Y(y) = 1 \\times \\dfrac{1}{2\\sqrt{y}} = \\dfrac{1}{2\\sqrt{y}}$

図の帯で確かめます。いちばん左の帯は、幅0.25が幅0.0625に縮み、面積0.25を保つので平均の高さは $0.25 / 0.0625 = 4$ です。右端の帯は幅0.4375に広がり、平均の高さは約0.57です。

$y$ が0に近いほど高さ $1/(2\\sqrt{y})$ が大きいのは、0の近くでは2乗すると値がぎゅっと縮まるからです（0.1 は 0.01 に、0.2 は 0.04 に）。

#### よく使う変換

| 変換 | $x$ | $\\lvert dx/dy \\rvert$ | $Y$ の密度 |
|---|---|---|---|
| $U(0,1)$ で $Y = X^2$ | $\\sqrt{y}$ | $1/(2\\sqrt{y})$ | $1/(2\\sqrt{y})$ |
| $U(0,1)$ で $Y = -\\ln X$ | $e^{-y}$ | $e^{-y}$ | $e^{-y}$ |
| $N(0,1)$ で $Y = e^X$ | $\\ln y$ | $1/y$ | 下の式 |

1行目は上の図の曲線です。2行目の密度 $e^{-y}$ は $\\lambda = 1$ の指数分布 $\\text{Exp}(1)$ です。コンピュータが出す0〜1の一様乱数 $X$ から $-\\ln X$ を計算すれば、指数分布に従う乱数が得られます。3行目は次の式で、[対数正規分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/) $\\text{LogN}(0, 1)$ の密度です。

$$f_Y(y) = \\frac{1}{\\sqrt{2\\pi}}\\, e^{-(\\ln y)^2/2} \\cdot \\frac{1}{y}, \\quad y > 0$$

---

### 3. 標準正規分布を2乗すると？

#### 左右の2か所が同じ所に重なる

$X$ が $N(0, 1)$ に従うとき、$Y = X^2$ の分布は、後で学ぶカイ二乗分布の出発点です。2乗は単調ではないので、$x = \\sqrt{y}$ と $x = -\\sqrt{y}$ の2か所が同じ $y$ に移ります。

[[f-fold-square]]

左右から来る2つの寄与を足します。それぞれは第2節の式と同じ計算です。

$$\\begin{aligned} f_Y(y) &= \\left\\{ f_X(\\sqrt{y}) + f_X(-\\sqrt{y}) \\right\\} \\frac{1}{2\\sqrt{y}} \\\\ &= \\frac{1}{\\sqrt{2\\pi y}}\\, e^{-y/2}, \\quad y > 0 \\end{aligned}$$

標準正規分布に従う量を2乗した分布を、**自由度1のカイ二乗分布** $\\chi^2(1)$ と呼びます。いま求めた式が、その密度です。標準正規分布に従う独立な量を $k$ 個2乗して足した分布が自由度 $k$ のカイ二乗分布で、ばらつき（分散）の推定に使います（[標本分布](/stats-pre1/1.12-sampling/)で学びます）。

---

### 4. 2つの待ち時間の合計は？

#### 合計が u になる組の数を数える

客が来るまでの待ち時間 $X$ と、その次の客までの待ち時間 $Y$ が、独立にどちらも指数分布 $\\text{Exp}(\\lambda)$ に従うとします。2人目が来るまでの時間 $U = X + Y$ はどんな分布でしょうか。

[[f-wait-pair]]

合計が $u$ になる組 $(x, u - x)$ は線分の上に並び、その長さは $u$ に比例します。線分の上の1点あたりの密度は $\\lambda e^{-\\lambda x} \\cdot \\lambda e^{-\\lambda(u - x)} = \\lambda^2 e^{-\\lambda u}$ で、どこでも同じです。長さと密度を掛けて、次の結果になります。

$$f_U(u) = \\lambda^2\\, u\\, e^{-\\lambda u}, \\quad u > 0$$

これは $\\text{Ga}(2, \\lambda)$ の密度で、[指数分布とガンマ分布](/stats-pre1/1.8-continuous/)で学んだ「2件目が起きるまでの待ち時間」と一致します。

#### 一般の手順：面積の倍率を掛ける

2つの変数を変換するときも、考え方は第2節と同じで、密度に「面積の倍率」の補正を掛けます。上の例で $V = X$ も一緒に置き、$(u, v)$ の小さな正方形が $(x, y)$ でどんな形になるかを見ます。

[[f-shear-area]]

面積の倍率は、偏微分を並べた行列式 $J$（これも**ヤコビアン**）の絶対値で計算できます。

$$f_{U,V}(u, v) = f_{X,Y}(x, y)\\,|J|$$

$$J = \\det\\begin{pmatrix} \\partial x/\\partial u & \\partial x/\\partial v \\\\ \\partial y/\\partial u & \\partial y/\\partial v \\end{pmatrix}$$

| 手順 | 例：$U = X + Y$、$V = X$ |
|---|---|
| 1. $x, y$ を $u, v$ で書く | $x = v$、$y = u - v$ |
| 2. $J$ を計算する | $\\det\\begin{pmatrix} 0 & 1 \\\\ 1 & -1 \\end{pmatrix} = 0 \\times (-1) - 1 \\times 1 = -1$、$\\lvert J \\rvert = 1$（図の倍率1） |
| 3. 同時密度を書く | $\\lambda^2 e^{-\\lambda u}$（$0 < v < u$） |
| 4. $v$ について積分する | $\\int_0^u \\lambda^2 e^{-\\lambda u}\\,dv = \\lambda^2 u\\, e^{-\\lambda u}$ |

手順4の積分の幅 $u$ が、上の図の線分の長さにあたります。

#### もう1つの例：和と差

$U = X + Y$、$V = X - Y$ なら、手順1で2つの式を $x, y$ について解きます。足すと $u + v = 2x$、引くと $u - v = 2y$ なので、$x = (u + v)/2$、$y = (u - v)/2$ です。

手順2の行列式は、2行2列なら「左上×右下 − 右上×左下」です。

$$\\begin{aligned} J &= \\det\\begin{pmatrix} 1/2 & 1/2 \\\\ 1/2 & -1/2 \\end{pmatrix} \\\\ &= \\frac{1}{2} \\times \\left(-\\frac{1}{2}\\right) - \\frac{1}{2} \\times \\frac{1}{2} = -\\frac{1}{2} \\end{aligned}$$

$|J| = 1/2$ で、$(u, v)$ の小さな正方形は $(x, y)$ では面積が半分になります。

[[f-shear-half]]

⚠️ 向きを逆にして $u, v$ を $x, y$ で微分すると、行列式は $-2$ になります。公式で使うのは、$x, y$ を $u, v$ で微分した方です。

---

### 5. このモジュールの変換のまとめ

| 元の分布 | 変換 | 結果 |
|---|---|---|
| 一様 $U(0, 1)$ | $Y = 2X$ | 一様 $U(0, 2)$ |
| 一様 $U(0, 1)$ | $Y = X^2$ | 密度 $1/(2\\sqrt{y})$ |
| 一様 $U(0, 1)$ | $Y = -\\ln X$ | 指数 $\\text{Exp}(1)$ |
| 標準正規 | $Y = e^X$ | 対数正規 $\\text{LogN}(0, 1)$ |
| 標準正規 | $Y = X^2$ | カイ二乗 $\\chi^2(1)$ |
| 独立な指数 2つ | $U = X + Y$ | ガンマ $\\text{Ga}(2, \\lambda)$ |`,keyFormulas:[{label:`変数変換（ヤコビアン）`,formula:`f_Y(y) = f_X(x)\\,\\left|\\dfrac{dx}{dy}\\right|, \\quad x = g^{-1}(y)`},{label:`2変数の変数変換`,formula:`f_{U,V}(u, v) = f_{X,Y}(x, y)\\,|J|`},{label:`標準正規分布の2乗`,formula:`X \\sim N(0,1) \\Rightarrow X^2 \\sim \\chi^2(1)`}],quiz:[{id:`con1-9`,question:`密度の式 $f_Y(y) = f_X(x)\\,\\left|\\dfrac{dx}{dy}\\right|$（$x = g^{-1}(y)$）で、$\\left|\\dfrac{dx}{dy}\\right|$ は何を表すか？`,options:[`$x$ の幅が、$y$ では何倍の幅に広がるか`,`$y$ に移ってくる元の $x$ での、$X$ の密度の高さ`,`$x$ の幅が何倍になったかの逆数（2倍なら $1/2$）`,`$X$ が $x$ 以下になる確率`],correctAnswer:2,explanation:`本文の「一般の式」のとおり、$dx/dy$ は $y$ を少し動かしたときに $x$ がどれだけ動くかで、幅の倍率の逆数です（これをヤコビアンと呼ぶ）。$Y = 2X$ なら幅が2倍に広がるので $dx/dy = 1/2$ で、高さが半分になり面積（確率）が保たれます。幅の倍率そのもの（2）を掛けると、広がった所で高さまで上がり、面積が保たれません。$y$ に移ってくる $x$ での高さは、式の前半の $f_X(x)$ です。`},{id:`con1-17`,question:`変数変換で $X \\sim N(0,1)$、$Y = e^X$ のとき $Y$ は何の分布に従うか？`,options:[`指数分布`,`対数正規分布`,`$N(0,1)$`,`コーシー分布`],correctAnswer:1,explanation:`$Y = e^X$（つまり $X = \\ln Y$）とヤコビアンの絶対値 $|dX/dY| = 1/Y$ を用いると、$f_Y(y) = \\frac{1}{\\sqrt{2\\pi}} e^{-(\\ln y)^2/2} \\cdot (1/y)$（$y>0$）となり、これは対数正規分布 $\\text{LogN}(0,1)$ の PDF です。`},{id:`con1-33`,question:`$X$ と $Y$ が独立で、どちらも指数分布 $\\text{Exp}(\\lambda)$ に従うとき、$U = X + Y$ の分布はどれか？`,options:[`$\\text{Exp}(2\\lambda)$`,`$\\text{Exp}(\\lambda/2)$`,`$\\text{Ga}(2, \\lambda)$`,`$[0, 2/\\lambda]$ 上の一様分布`],correctAnswer:2,explanation:`第4節の図のとおり、合計が $u$ になる組 $(x, u - x)$ は長さが $u$ に比例する線分に並び、その上の密度はどこでも $\\lambda^2 e^{-\\lambda u}$ です。長さと密度を掛けて $f_U(u) = \\lambda^2 u\\, e^{-\\lambda u}$ で、これは $\\text{Ga}(2, \\lambda)$（2人目が来るまでの待ち時間）です。平均でも確かめられます。1人分の平均の待ち時間は $1/\\lambda$ なので、合計の平均は $2/\\lambda$ です。$\\text{Exp}(2\\lambda)$ の平均は $1/(2\\lambda)$ で1人分より短いので、合計ではありえません。$\\text{Exp}(\\lambda/2)$ は平均 $2/\\lambda$ で合いますが、0の近くが最も出やすい形です。2人分の合計は、線分が短い0の近くでは出にくいので、形が合いません。`},{id:`trf-1`,question:`$X$ が0から1の一様分布 $U(0, 1)$ に従うとき、$Y = X^2$ の確率密度関数（$0 < y < 1$）はどれか？`,options:[`$\\sqrt{y}$`,`$2y$`,`$\\dfrac{1}{2\\sqrt{y}}$`,`$1$`],correctAnswer:2,explanation:`$x = \\sqrt{y}$、$dx/dy = 1/(2\\sqrt{y})$、$f_X = 1$ なので $f_Y(y) = 1/(2\\sqrt{y})$ です。0の近くの帯は2乗すると縮むので、面積を保つために密度が高くなります。$1$ は変換しても密度が変わらないと考えた誤りです。`},{id:`trf-2`,question:`$X$ が $U(0, 1)$ に従うとき、$Y = 2X$ の確率密度関数はどれか？`,options:[`$0 < y < 2$ で $1$`,`$0 < y < 2$ で $2$`,`$0 < y < 1$ で $2$`,`$0 < y < 2$ で $1/2$`],correctAnswer:3,explanation:`$x = y/2$、$|dx/dy| = 1/2$ なので $f_Y(y) = 1 \\times 1/2 = 1/2$（$0 < y < 2$）です。幅が2倍に広がるので、面積1を保つために高さは半分になります。`},{id:`trf-3`,question:`$X$ が標準正規分布 $N(0, 1)$ に従い $Y = X^2$ のとき、$Y \\le 1$ となる確率はおよそいくらか？`,options:[`約0.34`,`約0.68`,`約0.84`,`約0.95`],correctAnswer:1,explanation:`$Y \\le 1$ になるのは $X^2 \\le 1$、つまり $-1 \\le X \\le 1$ のときです。第3節の図のように左右の2か所を合わせて数えるので、正規分布の「平均 $\\pm 1$ 標準偏差に約68%」から約0.68です。0.34 は右側（0〜1）だけを数えた値、0.84 は $X \\le 1$ の確率、0.95 は $\\pm 2$ の範囲（$Y \\le 4$）の確率です。`},{id:`trf-4`,question:`$X$ が指数分布 $\\text{Exp}(\\lambda)$ に従うとき、$Y = cX$（$c > 0$）が従う分布はどれか？`,options:[`$\\text{Exp}(c\\lambda)$`,`$\\text{Exp}(\\lambda/c)$`,`$\\text{Ga}(c, \\lambda)$`,`$\\text{Exp}(\\lambda)$`],correctAnswer:1,explanation:`第2節の式で、$x = y/c$、$|dx/dy| = 1/c$ なので、$f_Y(y) = \\lambda e^{-\\lambda y/c} \\cdot \\dfrac{1}{c} = \\dfrac{\\lambda}{c}\\, e^{-(\\lambda/c)\\,y}$ で、$\\text{Exp}(\\lambda/c)$ の密度です。値を $c$ 倍すると平均 $1/\\lambda$ も $c$ 倍の $c/\\lambda$ になるので、$\\lambda$ は $1/c$ 倍です。`},{id:`trf-5`,question:`$X$ が $N(0, 1)$ に従い $Y = X^2$ のとき、密度の公式で $f_X(\\sqrt{y})$ と $f_X(-\\sqrt{y})$ を足す理由はどれか？`,options:[`2つの $x$ が同じ $y$ に移るから`,`正規分布が左右対称だから`,`ヤコビアンが負になるから`,`$y$ が負の値もとるから`],correctAnswer:0,explanation:`$Y = X^2$ は単調ではなく、$x = \\sqrt{y}$ と $x = -\\sqrt{y}$ の両方が同じ $y$ に移ります。$Y$ が $y$ の近くに来る確率は、両方から来る確率の和なので、寄与を足します。左右対称は2つの寄与が等しくなる理由で、足す理由ではありません。`},{id:`trf-6`,question:`$(X, Y)$ を $U = X + Y$、$V = X - Y$ に変換するとき、$f_{U,V}(u, v) = f_{X,Y}(x, y)\\,|J|$ の $|J|$ はいくらか？`,options:[`$1/2$`,`$2$`,`$1$`,`$1/4$`],correctAnswer:0,explanation:`第4節「和と差」の手順どおりです。足し引きして解くと $x = (u + v)/2$、$y = (u - v)/2$ です。行列式は「左上×右下 − 右上×左下」で $\\frac{1}{2} \\times (-\\frac{1}{2}) - \\frac{1}{2} \\times \\frac{1}{2} = -\\frac{1}{2}$、よって $|J| = 1/2$ です。$2$ は向きを逆にして $u, v$ を $x, y$ で微分した値です。$1/4$ は行列式の2つの項を引かずに片方だけとった値です。`},{id:`trf-7`,question:`$X$ が $U(0, 1)$ に従うとき、$Y = -\\ln X$ が従う分布はどれか？`,options:[`指数分布 $\\text{Exp}(1)$`,`$U(0, 1)$`,`$N(0, 1)$`,`対数正規分布 $\\text{LogN}(0, 1)$`],correctAnswer:0,explanation:`$x = e^{-y}$、$|dx/dy| = e^{-y}$、$f_X = 1$ なので $f_Y(y) = e^{-y}$（$y > 0$）で、$\\text{Exp}(1)$ です。一様乱数から指数分布の乱数を作るときに使います。`}]},{id:`1.9c-extreme-value`,updatedAt:`2026-11-13`,title:`極値分布：最大値・最小値の分布とガンベル分布`,chapter:4,description:`たくさんの値の最大値・最小値の分布を学びます。最大値が x 以下になる確率、部品が1つも壊れない確率、最大値の期待値、年最大値にガンベル分布を当てはめて100年に1度の水位を見積もる考え方、極値分布の3つの型。`,content:`💡 **このモジュールで学ぶこと**

たくさんの値の中の最大値や最小値の分布を学びます。読み終えると、次のことができるようになります。

- 「5個のうち最大値が0.8以下」「10個の部品が1つも壊れない」確率を計算する
- 最大値の期待値を求める
- 年ごとの最大水位のデータから「100年に1度の水位」を見積もる考え方を説明する

---

### 1. 最大値・最小値はどう分布する？

#### 全部が x 以下になる確率

0から1の一様分布から5個とったとき、最大値が0.8以下になるのは、5個全部が0.8以下のときです。1個が0.8以下の確率は0.8なので、5個全部なら $0.8^5 \\approx 0.33$ です。個数を変えると次のようになります。

[[f-max-cdf]]

一般に、$X_1, \\ldots, X_n$ が独立で、どれも分布関数 $F(x) = P(X \\le x)$ に従うなら、最大値 $M$ と最小値 $m$ について次の式です。最小値は「全部が $x$ を超える」と考えます。

$$\\begin{aligned} P(M \\le x) &= F(x)^n \\\\ P(m > x) &= \\{1 - F(x)\\}^n \\end{aligned}$$

#### 最小値の例：部品が1つも壊れない確率

平均寿命1000時間の指数分布（$\\lambda = 1/1000$）に従う部品10個が独立に動くとき、$t$ 時間たっても1つも壊れていない確率は次の式です。

$$P(m > t) = (e^{-\\lambda t})^{10} = e^{-10\\lambda t}$$

[[f-min-parts]]

最初の故障までの時間は $\\text{Exp}(10\\lambda)$ に従い、平均は100時間です。部品が多いほど、最初の故障は早く来ます。

#### 最大値の密度と期待値

期待値を求めるには密度が要ります。分布関数を微分すると次の式です。

$$\\begin{aligned} f_M(x) &= n\\,F(x)^{n-1} f(x) \\\\ f_m(x) &= n\\,\\{1 - F(x)\\}^{n-1} f(x) \\end{aligned}$$

**例**：0から1の一様分布なら $F(x) = x$、$f(x) = 1$ なので、$f_M(x) = n x^{n-1}$ です。期待値は $\\int_0^1 x \\cdot n x^{n-1}\\,dx = \\dfrac{n}{n+1}$ で、5個なら約0.83、20個なら約0.95です。

---

### 2. 100年に1度の水位はどう見積もる？

#### 元の分布が分からなくても、最大値の形は決まる

ある川の水位は毎日変わり、その分布を正確に知るのは困難です。それでも、毎年の最大水位（365日の最大値）の分布には、決まった形が現れます。ここでは例として平均1の指数分布で、$n$ 個の最大値の分布を見ます。

[[f-max-shift]]

最大値から $\\ln n$ を引いてずらすと、次の極限になります（$(1 + a/n)^n \\to e^a$ を使います）。

$$\\begin{aligned} P(M - \\ln n \\le x) &= \\left(1 - \\frac{e^{-x}}{n}\\right)^n \\\\ &\\to \\exp\\!\\left(-e^{-x}\\right) \\quad (n \\to \\infty) \\end{aligned}$$

この $\\exp(-e^{-x})$ が**ガンベル分布**の分布関数です。中心をずらす $\\mu$ と幅を決める $\\sigma$ を付けると $\\exp\\!\\left(-e^{-(x-\\mu)/\\sigma}\\right)$ です。

#### 年最大値にガンベル分布を当てはめる

毎年の最大水位のデータにガンベル分布を当てはめれば、「毎年1%の確率でしか超えない水位」が計算できます。これを**100年に1度の水位**と呼びます。

[[f-return-level]]

毎年 $1/T$ の確率でしか超えない値は $\\mu - \\sigma \\ln\\{-\\ln(1 - 1/T)\\}$ で、$T = 100$ なら $\\mu + 4.60\\sigma$、$T = 10$ なら $\\mu + 2.25\\sigma$ です。

---

### 3. 元の分布で、最大値の形はどう違う？

#### 3つの型しかない

ずらして幅をそろえた最大値が極限の分布をもつなら、それは元の分布によらず3つの型のどれかです（Fisher-Tippett-Gnedenko の定理）。3つは、形を決める数 $\\xi$ をもつ**一般極値分布**（GEV）にまとめられます。

[[f-gev-types]]

#### どの型になるかは元の分布の裾で決まる

元の分布で $x$ を超える確率が $x$ のべき乗（$x^{-a}$）より速く減ればガンベル型、べき乗でゆっくり減ればフレシェ型、上限があればワイブル型になります。

| 型 | $\\xi$ | 元の分布の例 | 使う場面 |
|---|---|---|---|
| ガンベル | 0 | 正規、指数 | 洪水、気温 |
| フレシェ | 正 | コーシー | 金融の大損失、地震 |
| ワイブル | 負 | 一様 | 上限のある量 |

裾の長い量（金融の損失など）にガンベル分布を当てはめると、とびぬけた値が出る確率を小さく見積もってしまいます。

#### 最小値とワイブル分布

最小値は、符号を反転すれば最大値として扱えます。極値のワイブル型は、通常のワイブル分布を左右反転した形です。通常のワイブル分布のほうは、最小値の極限として現れます。部品の寿命（一番弱い所で壊れる）に使うのはこちらです。`,keyFormulas:[{label:`最大値・最小値の分布`,formula:`\\begin{aligned} P(M \\le x) &= F(x)^n \\\\ P(m > x) &= \\{1 - F(x)\\}^n \\end{aligned}`},{label:`最大値の密度`,formula:`f_M(x) = n\\,F(x)^{n-1} f(x)`},{label:`ガンベル分布 CDF`,formula:`F(x) = \\exp\\!\\left(-e^{-(x-\\mu)/\\sigma}\\right)`}],quiz:[{id:`con1-32`,question:`平均寿命1000時間の指数分布に従う部品10個が、独立に動いています。最初の1個が壊れるまでの時間の期待値はいくらか？`,options:[`約 2929 時間`,`1000 時間`,`100 時間`,`10000 時間`],correctAnswer:2,explanation:`平均1000時間なので、1個が壊れる速さは $\\lambda = 1/1000$ です。最初の1個が壊れるまでの時間 $m$ は10個の最小値で、「$m > t$」は「時刻 $t$ で10個すべてがまだ動いている」ことです。独立なので、1個が動いている確率 $e^{-\\lambda t}$ を10回掛けて $P(m > t) = e^{-10\\lambda t}$ になります。これは壊れる速さが10倍の指数分布 $\\text{Exp}(10\\lambda)$ と同じ形なので、期待値は $1/(10\\lambda) = 1000/10 = 100$ 時間です（10個あれば、全体で1000時間に10回のペースで壊れる）。約2929時間は最後の1個が壊れるまで（最大値）の期待値です。無記憶性から、残りが10個、9個、…、1個のときの待ち時間 $1000/10,\\ 1000/9,\\ \\ldots,\\ 1000/1$ を足して $1000 \\times (1/10 + 1/9 + \\cdots + 1) \\approx 2929$ 時間です。`},{id:`con1-10`,question:`極値分布（Fisher-Tippett-Gnedenko の定理）に関して、正規分布の最大値が収束する分布はどれか？`,options:[`フレシェ分布（Fréchet）`,`ガンベル分布（Gumbel）`,`ワイブル型（Weibull）`,`一様分布`],correctAnswer:1,explanation:`正規分布は右の裾がべき乗より速く減るため、ガンベル分布に収束します。フレシェ分布はコーシーなどの重い裾（べき乗則）の分布の最大値、ワイブル型は一様分布など上限がある分布の最大値に対応します。これら3つの型は一般極値分布（GEV）にまとめられます。`},{id:`con1-18`,question:`一般極値分布（GEV）で形状パラメータ $\\xi > 0$ のとき、どの極値分布に対応するか？`,options:[`ガンベル分布（Type I）`,`フレシェ分布（Type II）`,`ワイブル型（Type III）`,`正規分布`],correctAnswer:1,explanation:`GEV の形状パラメータで $\\xi=0$ がガンベル、$\\xi>0$ がフレシェ、$\\xi<0$ がワイブルに対応します。フレシェ分布はべき乗則の重い裾（コーシーなど）の最大値が収束する分布で、金融リスク分析に使われます。`},{id:`con1-20`,question:`極値分布のうち、ワイブル型（Type III）はどのような分布の最大値が収束する分布か？`,options:[`コーシー分布などべき乗則の重い裾を持つ分布`,`ポアソン分布など離散分布`,`正規分布など指数型の裾を持つ分布`,`一様分布など上限がある分布`],correctAnswer:3,explanation:`ワイブル型は「上限がある分布」の最大値が収束する極値分布です（$\\xi<0$）。例えば $[0,1]$ の一様分布の最大値はこの型に収束します。正確には通常のワイブル分布を左右反転した形で、部品の寿命に使う通常のワイブル分布は、最小値の極限として現れます。`},{id:`ext-1`,question:`0から1の一様分布から独立に5個とったとき、最大値が0.8以下になる確率に最も近いものはどれか？`,options:[`0.67`,`0.80`,`0.33`,`0.20`],correctAnswer:2,explanation:`最大値が0.8以下になるのは5個全部が0.8以下のときなので $0.8^5 \\approx 0.33$ です。0.67 は最大値が0.8を超える確率、0.80 は1個のときの確率です。`},{id:`ext-2`,question:`0から1の一様分布から独立に3個とったとき、最小値が0.5を超える確率はいくらか？`,options:[`0.25`,`0.5`,`0.875`,`0.125`],correctAnswer:3,explanation:`最小値が0.5を超えるのは3個全部が0.5を超えるときなので $(1 - 0.5)^3 = 0.125$ です。0.875 は最小値が0.5以下になる確率です。`},{id:`ext-3`,question:`独立に同じ分布（分布関数 $F$、密度 $f$）に従う $n$ 個の最大値 $M$ の密度はどれか？`,options:[`$F(x)^n$`,`$n\\,F(x)^{n-1} f(x)$`,`$f(x)^n$`,`$n\\,f(x)$`],correctAnswer:1,explanation:`$P(M \\le x) = F(x)^n$ を $x$ で微分すると $n F(x)^{n-1} f(x)$ です。1個が $x$ のあたりにあり、残り $n-1$ 個が $x$ 以下で、どの1個が最大かの $n$ 通りを掛けた形と読めます。$F(x)^n$ は密度ではなく分布関数です。`},{id:`ext-4`,question:`平均1の指数分布から独立に100個とったとき、最大値の分布の山（最頻値）はおよそどこにあるか？`,options:[`約4.6`,`約100`,`約1`,`約10`],correctAnswer:0,explanation:`平均1の指数分布の $n$ 個の最大値は、山が $\\ln n$ にあり、$n$ を10倍にするごとに右へ約2.3ずれます。$\\ln 100 \\approx 4.6$ です。個数に比例して大きくなるわけではありません。`},{id:`ext-5`,question:`ガンベル分布の分布関数（位置0・尺度1）はどれか？`,options:[`$\\exp(-e^{-x})$`,`$1 - e^{-x}$`,`$e^{-x^2/2}$`,`$1/(1 + e^{-x})$`],correctAnswer:0,explanation:`平均1の指数分布の最大値から $\\ln n$ を引くと、$(1 - e^{-x}/n)^n \\to \\exp(-e^{-x})$ となります。$e$ が2重になった形がガンベル分布です。$1 - e^{-x}$ は指数分布、$1/(1 + e^{-x})$ はロジスティック分布の分布関数です。`},{id:`ext-6`,question:`部品の寿命の分析に通常のワイブル分布がよく使われる理由として、適切なものはどれか？`,options:[`一番弱い所で壊れると考えると、寿命は最小値の分布になり、その極限として現れるから`,`寿命は最大値の分布になり、ガンベル型に収束するから`,`寿命は必ず正規分布に従うから`,`ワイブル分布は上限のない分布の最大値の極限だから`],correctAnswer:0,explanation:`多くの箇所のうち一番弱い所で壊れるなら、寿命は各箇所の寿命の最小値です。通常のワイブル分布は最小値の極限として現れるので、寿命の分析に使われます。極値分布のワイブル型（最大値の極限）は、これを左右反転した形です。`}]},{id:`1.11-lln-clt`,updatedAt:`2026-10-14`,title:`大数の法則と中心極限定理`,chapter:5,description:`サイコロの平均が3.5に近づく理由（大数の法則）と、コイン100回の表の枚数が釣鐘形になる理由（中心極限定理）を、数値と図で学びます。確率収束と分布収束の違いも図で見分けます。`,content:`💡 **このモジュールで学ぶこと**

標本の平均は、標本を増やすと真の平均に近づき（大数の法則）、そのばらつき方は正規分布の形になります（中心極限定理）。この2つが、手元の標本から母集団の平均を推測できる根拠です。

---

### 1. 大数の法則：回数を増やすと平均は真の値に近づく

#### 平均のばらつきは $\\sqrt{n}$ 分の1に縮む

サイコロを何回振れば、目の平均を期待値の3.5と見てよいでしょうか。手がかりは平均のばらつきの大きさです。1〜6の目が等確率で出るサイコロの期待値は $\\mu = 3.5$、1回の目の分散は $\\sigma^2 = 35/12 \\approx 2.92$（標準偏差は約1.71）です。$n$ 回振った目の平均 $\\bar{X}_n$ の分散は、次の3段で求まります。

1. 合計 $X_1 + \\cdots + X_n$ の分散は、各回が独立なので足し算になり $n\\sigma^2$
2. 平均は合計の $1/n$ 倍なので、分散は $1/n^2$ 倍（$\\text{Var}(aX) = a^2\\,\\text{Var}(X)$）
3. 合わせて $n\\sigma^2 \\times \\dfrac{1}{n^2} = \\dfrac{\\sigma^2}{n}$

$$\\text{Var}(\\bar{X}_n) = \\frac{\\sigma^2}{n}$$

標準偏差でいえば $\\sigma/\\sqrt{n}$ で、回数を100倍にすると、平均のばらつきの幅は1/10になります。1000回振れば、平均はおよそ95%の確率で3.39〜3.61に入ります（95%の出どころは次の節）。図は3人が1000回ずつ振った平均の動きです。

[[f-lln]]

#### 式で書くと

平均が $\\mu$ から離れる確率は、回数とともに0に近づきます。これが**大数の法則**（Law of Large Numbers）です。

$$\\bar{X}_n \\xrightarrow{p} \\mu \\quad (n \\to \\infty)$$

$\\xrightarrow{p}$ は**確率収束**の記号です。どんなに小さな幅 $\\varepsilon > 0$ をとっても、$P(|\\bar{X}_n - \\mu| > \\varepsilon)$ が0に近づく、という意味です。前提は、各回が独立に同じ分布に従い、期待値をもつことです。

🎯 **押さえどころ**：平均がちょうど3.5になるとは言っていません。言えるのは、3.5から離れる確率が回数とともに小さくなることです。図の3本の線も、3.5に近づきながらも揺れ、ときに帯の外へも出ます。

🔍 **なぜ0に近づくのか（チェビシェフの不等式）**

どんな分布でも、平均から $\\varepsilon$ 以上離れる確率は「分散 ÷ $\\varepsilon^2$」以下です（チェビシェフの不等式）。$\\bar{X}_n$ の分散は $\\sigma^2/n$ なので、

$$P(|\\bar{X}_n - \\mu| \\geq \\varepsilon) \\leq \\frac{\\sigma^2}{n\\varepsilon^2}$$

右辺は $n$ を大きくすると0に向かうので、左辺の確率も0に向かいます。分散が有限のときの、大数の法則の証明です。

🔍/

#### 弱法則と強法則

では1本1本の線は、最後に $\\mu$ へ落ち着くのでしょうか。上の形は**大数の弱法則**で、これに答えるのが**大数の強法則**です。

| | 言っていること |
|---|---|
| 弱法則 | どんなに小さな幅 $\\varepsilon$ をとっても、$\\mu$ から離れる確率が $n$ とともに0に近づく |
| 強法則 | 1本1本の線（図の各人の平均）が、確率1で最後は $\\mu$ に行き着く（概収束） |

強法則を式で書くと次のとおりです。

$$P\\left(\\lim_{n\\to\\infty}\\bar{X}_n = \\mu\\right) = 1$$

---

### 2. 中心極限定理：平均のばらつき方は正規分布になる

大数の法則は、平均が $\\mu$ に近づくことは言いますが、「100回振った平均が3.5から0.1以上外れる確率は何%か」までは言いません。それを計算するには、平均のばらつき方の形が要ります。

#### コイン投げで見る

1回のコイン投げは、裏＝0・表＝1 が半分ずつの、棒が2本だけの分布です。100回投げた表の枚数は二項分布 $B(100, 0.5)$ に従い、期待値50、標準偏差5です。枚数を100で割れば表の割合（平均）で、形は同じです。確率を棒グラフにすると、釣鐘形になります。

[[f-clt-coin]]

棒2本の分布から出発しても、たくさん足すと正規分布の形になります。これが**中心極限定理**（Central Limit Theorem）です。二項分布の正規近似 $B(n, p) \\approx N(np,\\; np(1-p))$ は、この定理の特別な場合です。

#### 式で書くと

$X_1, \\ldots, X_n$ が独立に同じ分布に従い、期待値 $\\mu$ と有限の分散 $\\sigma^2$ をもつとき、

$$\\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0, 1) \\quad (n \\to \\infty)$$

$\\xrightarrow{d}$ は**分布収束**の記号で、分布の形が近づくことを表します。強さの順は 概収束 ⇒ 確率収束 ⇒ 分布収束 で、逆は成り立つとは限りません。計算では次の形で使います。

$$\\bar{X}_n \\approx N\\!\\left(\\mu,\\; \\frac{\\sigma^2}{n}\\right) \\quad (n \\text{ が大きいとき})$$

サイコロ100回なら $\\bar{X} \\approx N(3.5,\\; 0.171^2)$ なので、0.1以上外れる確率は $P(|Z| \\geq 0.59) \\approx 56\\%$ です。大数の法則の図の帯（標準偏差2つ分）に平均が約95%の確率で入るのも、この近似から出ます。

#### 2つの定理を1枚の図で見分ける

右に強く歪んだ指数分布（期待値1）から $n$ 個とった平均の分布です。

[[f-mean-narrow]]

| | 図で見ると | 分かること |
|---|---|---|
| 大数の法則（確率収束） | 山の幅が縮み、期待値 $\\mu$（この図では1）に集まる | 平均は $\\mu$ に近づく |
| 中心極限定理（分布収束） | 山の形が釣鐘形に変わる | 平均の誤差の確率が計算できる |

#### スライダーで形の変化を見る

「$n \\geq 30$ なら正規近似」という目安は、どの分布でも使えるのでしょうか。上の図と同じ指数分布から $n$ 個とった平均を、標準化（期待値1を引いて $\\sqrt{n}$ 倍します。この分布は $\\sigma = 1$）して形だけを比べます。青が標準化した平均の分布、灰色の点線が $N(0,1)$ です。

[[interactive:normal]]

$n = 30$ でもわずかに右へ歪みが残ります。これは元の指数分布が右に歪んでいる（歪度2）からで、この例に限った話です。標準化した平均の歪度は「元の分布の歪度 ÷ $\\sqrt{n}$」になります。

| 元の分布 | 標準化した平均の歪度 |
|---|---|
| 右に歪む（指数分布、年収など） | プラスのまま0に近づく。指数分布なら $2/\\sqrt{n}$ で、$n = 30$ でも0.37 |
| 左右対称（サイコロの目など） | 最初から0。$n$ とともに変わるのは極端な値の出やすさ（裾の厚さ・尖度） |

目安の $n \\geq 30$ は、元の分布の歪みが大きいほど、正規近似に要る $n$ としては足りなくなります。

🎯 **なぜ重要なのか**：前提は「独立に同じ分布から取り出すこと」と「分散が有限なこと」だけで、元の分布の形は問いません。だから母集団の分布の形が分からなくても、$\\bar{X}$ は約95%の確率で $\\mu \\pm 2\\sigma/\\sqrt{n}$ に入る、と計算できます。`,keyFormulas:[{label:`大数の法則`,formula:`\\bar{X}_n \\xrightarrow{p} \\mu \\quad (n \\to \\infty)`},{label:`中心極限定理（CLT）`,formula:`(\\bar{X}-\\mu)/(\\sigma/\\sqrt{n}) \\xrightarrow{d} N(0,1)`},{label:`標本平均の近似分布`,formula:`\\bar{X}_n \\approx N(\\mu,\\; \\sigma^2/n)`},{label:`標本平均の分散`,formula:`\\text{Var}(\\bar{X}) = \\sigma^2 / n`}],interactiveType:`normal`,quiz:[{id:`q1b-1`,question:`「元の分布の形によらず、サンプルサイズ $n$ を大きくすると標本平均の分布は正規分布に近づく」という定理は？`,options:[`少数の法則`,`大数の法則`,`中心極限定理`,`チェビシェフの不等式`],correctAnswer:2,explanation:`中心極限定理（CLT）です。独立に同じ分布から取り出し、分散が有限なら、元の分布の形によらず、標準化した標本平均 $\\sqrt{n}(\\bar{X}_n-\\mu)/\\sigma$ が $N(0,1)$ に分布収束します。$n$ が大きいとき、標本平均はおよそ $N(\\mu, \\sigma^2/n)$ に従います。大数の法則は、標本平均が $\\mu$ に近づくことだけを言い、分布の形には触れません。`},{id:`q1b-2`,question:`大数の法則 $\\bar{X}_n \\xrightarrow{p} \\mu$ の「$\\xrightarrow{p}$」の意味として正しいものはどれか？`,options:[`分布の形が正規分布に近づく`,`標本の最大値が $\\mu$ に近づく`,`標本平均が必ず $\\mu$ になる`,`$n \\to \\infty$ のとき $P(|\\bar{X}_n - \\mu| > \\varepsilon) \\to 0$（確率収束）`],correctAnswer:3,explanation:`確率収束（$\\xrightarrow{p}$）とは「$n$ を大きくすると $\\bar{X}_n$ が $\\mu$ から $\\varepsilon$ 以上離れる確率が0に近づく」ことです。値が1点に近づく収束で、分布の形が近づく分布収束（$\\xrightarrow{d}$）とは別です。`},{id:`q1b-3`,question:`公平なコインを100回投げたとき、表が60枚以上出る確率に最も近いものはどれですか。中心極限定理による正規近似で考えます。`,options:[`約0.1%`,`約2.3%`,`約16%`,`約40%`],correctAnswer:1,explanation:`表の枚数は期待値 $100 \\times 0.5 = 50$、標準偏差 $\\sqrt{100 \\times 0.5 \\times 0.5} = 5$ で、およそ $N(50, 25)$ に従います。60枚は平均より標準偏差2つ分上なので $P(Z \\geq 2) \\approx 0.023$ です。約16%は標準偏差1つ分（55枚以上）、約0.1%は3つ分（65枚以上）の値です。二項分布で正確に計算すると約2.8%で、近似とのずれは連続修正（60 の代わりに 59.5 から数える。[ポアソン分布の再生性と正規近似：確率母関数と連続修正](/stats-pre1/1.7c-poisson-normal/)で学んだ補正）で小さくできます。`},{id:`q1b-4`,question:`二項分布 $B(n, p)$ において $n$ が十分に大きいとき、どの分布で近似できるか？`,options:[`指数分布`,`$N(np,\\; np(1-p))$`,`一様分布`,`コーシー分布`],correctAnswer:1,explanation:`二項分布 $B(n,p)$ は $n$ が十分大きければ $N(np, np(1-p))$ で近似できます（ド・モアブル=ラプラスの定理）。これはCLTの二項分布への適用です。`},{id:`q1b-5`,question:`大数の弱法則（WLLN）と強法則（SLLN）の収束の種類の違いとして正しいものはどれか？`,options:[`WLLNは概収束、SLLNは確率収束`,`WLLNとSLLNはどちらも概収束`,`WLLNは確率収束、SLLNは概収束`,`WLLNとSLLNはどちらも分布収束`],correctAnswer:2,explanation:`WLLNは確率収束（$P(|\\bar{X}_n - \\mu| > \\varepsilon) \\to 0$）、SLLNは概収束（$P(\\lim_{n\\to\\infty}\\bar{X}_n = \\mu) = 1$）。概収束のほうが強い収束概念。`},{id:`q1b-6`,question:`標本平均 $\\bar{X}$ の分散は、母分散 $\\sigma^2$ とサンプルサイズ $n$ を用いてどう表されるか？`,options:[`$\\sigma^2 / \\sqrt{n}$`,`$n\\sigma^2$`,`$\\sigma^2$`,`$\\sigma^2 / n$`],correctAnswer:3,explanation:`本文の3段のとおり、合計の分散は $n\\sigma^2$、平均は合計の $1/n$ 倍なので分散は $1/n^2$ 倍で、$\\text{Var}(\\bar{X}) = \\sigma^2/n$ です。$n$ が増えると標本平均のばらつきが小さくなり、$\\mu$ のまわりに集まります。これは大数の法則の理由です（中心極限定理は、そのばらつき方の形が正規分布になるという別の話です）。$\\sigma^2/\\sqrt{n}$ は標準偏差 $\\sigma/\\sqrt{n}$ と取り違えた形です。`},{id:`q1b-7`,question:`標本は独立に同じ分布から取り出すものとします。中心極限定理が成り立つために、元の分布に最低限必要な条件は？`,options:[`平均と分散が有限に存在すること`,`連続分布であること`,`正規分布に近いこと`,`左右対称であること`],correctAnswer:0,explanation:`独立に同じ分布から取り出すという前提のもとで、CLTは「平均 $\\mu$ と分散 $\\sigma^2$ が有限であること」さえ満たせば、元の分布の形を問わず成り立ちます。離散分布（コイン投げの0と1）にも、歪んだ連続分布（指数分布）にも使えます。期待値も分散も存在しないコーシー分布では成り立ちません。`},{id:`q1b-8`,question:`「$\\xrightarrow{d}$（分布収束）」と「$\\xrightarrow{p}$（確率収束）」の違いとして正しいものはどれか？`,options:[`分布収束は「値が1点に近づく」、確率収束は「分布の形全体が目標の分布に近づく」`,`確率収束は「値が1点に近づく」、分布収束は「分布の形全体が目標の分布に近づく」`,`分布収束が成り立てば、確率収束も成り立つ`,`どちらも同じ収束の意味`],correctAnswer:1,explanation:`確率収束（$\\xrightarrow{p}$）は「値が目標の定数に近づく」という意味でLLNがこれにあたります。分布収束（$\\xrightarrow{d}$）は「分布の形が目標の分布に近づく」という意味でCLTがこれです。確率収束が成り立てば分布収束も成り立ちます（逆は一般に成り立ちません）。`},{id:`q1b-9`,question:`サイコロの目の分散は $\\sigma^2 = 35/12 \\approx 2.92$ です。サイコロを100回振ったときの目の平均 $\\bar{X}$ の標準偏差はおよそいくらか？`,options:[`約 0.017`,`約 0.17`,`約 1.71`,`約 0.029`],correctAnswer:1,explanation:`$\\text{Var}(\\bar{X}) = \\sigma^2/n = 2.92/100 = 0.0292$ なので、標準偏差は $\\sqrt{0.0292} \\approx 0.17$ です（$\\sigma/\\sqrt{n} = 1.71/10$ と同じ）。0.029 は分散のまま、1.71 は1回分の標準偏差、0.017 は1万回振ったときの値です。`},{id:`q1b-10`,question:`標本平均のばらつき（標準偏差 $\\sigma/\\sqrt{n}$）を半分にしたいとき、サンプルサイズ $n$ を何倍にすればよいですか。`,options:[`2倍`,`$\\sqrt{2}$ 倍`,`4倍`,`8倍`],correctAnswer:2,explanation:`標準偏差は $\\sqrt{n}$ に反比例するので、半分にするには $\\sqrt{n}$ を2倍、つまり $n$ を4倍にします。2倍にしても標準偏差は $1/\\sqrt{2} \\approx 0.71$ 倍にしかなりません。`}]},{id:`1.12-sampling`,updatedAt:`2026-12-04`,title:`標本分布：カイ二乗分布と t 分布`,chapter:5,description:`母分散が分からないときにばらつきや平均の確率を計算するカイ二乗分布と t 分布を、ボルトの直径と新薬の例で学びます。標準正規分布からの組み立てと、自由度による形の変化も確かめます。`,content:`💡 **このモジュールで学ぶこと**

母集団の標準偏差 $\\sigma$ が分からないとき、ばらつきや平均の確率はどう計算すればよいのでしょうか。$\\sigma$ を標本の $s$ で置き換えると、標準正規分布はそのままでは使えません。そこで使う2つの分布（$\\chi^2$・$t$）を学びます。読み終えると、次の3つができるようになります。

1. 自由度 $n-1$ の意味を、平均からの差の合計が0になることから説明できる
2. 工程のばらつきが大きくなったかを、10本の測定から判断できる（$\\chi^2$ 分布）
3. 10人の結果から、薬に効果があるかを判断できる（$t$ 分布）

2つのクラスのばらつきを比べる $F$ 分布と、本当に差があるときに使う非心分布は、[標本分布：F 分布と非心分布](/stats-pre1/1.12b-f-noncentral/)で扱います。

---

### 1. なぜ正規分布だけでは足りないのか

母集団が正規分布 $N(\\mu, \\sigma^2)$ のとき、標本平均を標準化した値は標準正規分布に従います（[正規分布の性質](/stats-pre1/1.10-normal-dist/)）。

$$Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$$

「$\\sim$」は「この分布に従う」という意味です。この計算には母集団の標準偏差 $\\sigma$ が要りますが、実際の調査で $\\sigma$ が分かっていることはまずありません。そこで、データから計算した値で置き換えます。

#### 標本分散 $S^2$

$$S^2 = \\frac{1}{n-1}\\sum_{i=1}^{n} (X_i - \\bar{X})^2$$

その平方根 $S$ を標本標準偏差と呼びます。標本ごとに揺れる量は大文字の $S$、手元のデータで計算した値は小文字の $s$ と書き分けます（$\\bar{X}$ と $\\bar{x}$ と同じです）。$n$ でなく $n-1$ で割ると、$\\sigma^2$ を偏りなく推定できます（[推定量の性質](/stats-pre1/1.15-estimator-props/)で確かめます）。平均からの差 $X_i - \\bar{X}$ の合計は必ず0になるので、自由に動ける差は $n-1$ 個です（下の図）。この $n-1$ を**自由度**と呼びます。

[[f-df-three]]

$S$ も標本ごとにばらつくので、$\\sigma$ を $S$ に置き換えた値は $N(0,1)$ より外れやすくなります。どれだけ外れやすいかを知るには、先に $S^2$ がどうばらつくかを知る必要があります。そこで、まず $S^2$ のばらつき方を表すカイ二乗分布を学び（2節）、それを使って平均を判断する $t$ 分布（3節）へ進みます。2つの $S^2$ を比べる $F$ 分布は、[標本分布：F 分布と非心分布](/stats-pre1/1.12b-f-noncentral/)で扱います。

---

### 2. ばらつきが大きくなったか？（カイ二乗分布）

#### ボルトの直径のばらつき

直径の標準偏差が $\\sigma = 0.05$ mm に保たれているはずの工程で、ボルトを10本測ると $s = 0.07$ mm でした。偶然この程度に大きく出ることはよくあるのでしょうか。母集団が正規分布なら、次の量が自由度 $n - 1 = 9$ の**カイ二乗分布**に従います。

$$\\frac{(n-1)s^2}{\\sigma^2} = \\frac{9 \\times 0.07^2}{0.05^2} = 17.64$$

[[f-chi2-tail]]

工程が変わらず $\\sigma = 0.05$ のままでも、どの10本を測るかで $S$ は毎回少しずつ違います。その揺れで 17.64 以上になる確率は約4.0%、25回に1回ほどです。たまたまそれが起きたと考えるより、$\\sigma$ が 0.05 より大きくなったと考える方が自然です。17.64以上になる確率がどれだけ小さければ「変わった」と判断するか（よく使う基準は5%）は、[仮説検定の手順とP値の解釈](/stats-pre1/1.18-inference/)で扱います。

#### カイ二乗分布とは

ボルトの量が従う分布は、もとは次のように定義されます。独立な標準正規変数 $Z_1, \\ldots, Z_k$ の2乗の和が従う分布を、**自由度 $k$ のカイ二乗分布** $\\chi^2(k)$ と呼びます。

$$\\chi^2 = Z_1^2 + Z_2^2 + \\cdots + Z_k^2$$

$k = 1$ のときの密度は、[変数変換](/stats-pre1/1.9b-transform/)で $Z^2$ の分布として求めました。

期待値と分散は、$Z^2$ 1つ分から求めます。

$$\\begin{aligned} E[Z^2] &= V[Z] + (E[Z])^2 = 1 + 0 = 1 \\\\ V[Z^2] &= E[Z^4] - (E[Z^2])^2 = 3 - 1 = 2 \\end{aligned}$$

1行目は分散の式 $V[Z] = E[Z^2] - (E[Z])^2$ を移項したもの、2行目は正規分布の尖度が3であること（$E[Z^4] = 3$）を使っています。独立な $k$ 個を足すと期待値も分散も足し算になるので、$\\chi^2(k)$ の期待値は $k$、分散は $2k$ です。

#### $(n-1)S^2/\\sigma^2$ がカイ二乗分布に従う理由

ボルトの例で使った量は、$S^2$ の定義を代入すると次のように書き直せます。

$$\\frac{(n-1)S^2}{\\sigma^2} = \\sum_{i=1}^{n} \\left(\\frac{X_i - \\bar{X}}{\\sigma}\\right)^2$$

かっこの中は、平均からの差を $\\sigma$ で割って標準化した値です。もし $\\bar{X}$ の代わりに本当の平均 $\\mu$ を使えば、$(X_i - \\mu)/\\sigma$ は $n$ 個の独立な標準正規変数なので、2乗の和は $\\chi^2(n)$ です。$\\bar{X}$ を使うと、差の合計が必ず0になるという縛りが1つ入ります。1節で見たとおり自由に動ける差は $n-1$ 個になり、分布は $\\chi^2(n-1)$ になります。

#### 形と自由度

自由度を動かして形を見ます。

[[interactive:chi2]]

自由度を増やすと、山は右へ動いて広がり、左右対称に近づきます。$k$ が大きいときは中心極限定理から $N(k,\\, 2k)$ で近似できます。カイ二乗分布はガンマ分布 $\\text{Ga}(k/2,\\, 1/2)$ と同じ分布です（[指数分布とガンマ分布](/stats-pre1/1.8-continuous/)）。

---

### 3. 薬に効果はあるか？（t 分布）

#### $\\sigma$ が分からないまま平均を判断する

新薬を10人に使うと、血圧が平均 $\\bar{x} = 5$ mmHg 下がり、標本標準偏差は $s = 6$ mmHg でした。薬の効果が無い（$\\mu = 0$）としたら、この下がり方は珍しいでしょうか。1節の $Z$ の $\\sigma$ を $s$ に置き換えた量 $T$ を計算します。

$$T = \\frac{\\bar{x} - \\mu}{s / \\sqrt{n}} = \\frac{5 - 0}{6/\\sqrt{10}} \\approx 2.64$$

母集団が正規分布なら、$T$ は自由度 $n - 1 = 9$ の **$t$ 分布**に従います。

[[f-t-tail]]

$t(9)$ で上下どちらかに $\\lvert T \\rvert$ が2.64以上になる確率は約2.7%（$T \\geq 2.64$ の1.35%と $T \\leq -2.64$ の1.35%の和）です。効果が無くても偶然 $T$ がこれほど0から離れるのは37回に1回ほどなので、効果があると考える方が自然です。$s$ を $\\sigma$ のつもりで $N(0,1)$ を使うと約0.8%になり、確率を3分の1以下に小さく見積もってしまいます。

#### $T$ の分布が $\\sigma$ によらない理由

$T$ の式に $\\sigma$ はありません。では、散らばりの大きい母集団から取ったら $T$ の出方は変わるでしょうか。散らばりが5倍なら、データは全体が5倍に伸びるだけです。

[[f-t-scale]]

平均のずれも $S$ も5倍になるので、$T$ は同じ値です。だから $T$ の分布は $\\sigma$ の大きさによらず1つに決まり、それが $t(n-1)$ です。分子と分母を $\\sigma/\\sqrt{n}$ で割ると、分子は1節の $Z$、分母は $S/\\sigma = \\sqrt{\\chi^2(n-1)/(n-1)}$ です。

$$T = \\frac{Z}{\\sqrt{\\chi^2(n-1)/(n-1)}}$$

正規母集団では $\\bar{X}$ と $S^2$ が独立なので、分子と分母も独立です。この独立があるから、$T$ は $t(n-1)$ に従います。

#### 形と自由度

[[interactive:t]]

$t$ 分布は0を中心に左右対称で、$N(0,1)$ より0から遠い値が出やすい（裾が厚い）形です。分母の $s$ が小さめに出た標本では $T$ が大きくなるからです。自由度を増やすと $S$ が $\\sigma$ に近づき、$N(0,1)$ に近づきます。

| | 自由度9 | $N(0,1)$ |
|---|---|---|
| $\\lvert T \\rvert$ が2を超える確率 | 約7.7% | 約4.6% |
| $\\lvert T \\rvert$ がこれを超える確率が5%の点 | 2.262 | 1.96 |
| 分散 | $9/7 \\approx 1.29$ | 1 |

分散は自由度 $k > 2$ のとき $k/(k - 2)$ です。自由度1の $t$ 分布は[コーシー分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/)と同じで、期待値を持ちません。`,keyFormulas:[{label:`標本分散`,formula:`S^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(X_i - \\bar{X})^2`},{label:`カイ二乗分布（Z は独立）`,formula:`\\chi^2 = Z_1^2 + Z_2^2 + \\cdots + Z_k^2 \\sim \\chi^2(k)`},{label:`標本分散とカイ二乗（正規母集団）`,formula:`\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2(n-1)`},{label:`t 分布の組み立て（分子と分母は独立）`,formula:`T = \\frac{Z}{\\sqrt{\\chi^2(k)/k}} \\sim t(k)`},{label:`t 統計量（正規母集団）`,formula:`T = \\frac{\\bar{X}-\\mu}{S/\\sqrt{n}} \\sim t(n-1)`},{label:`カイ二乗分布の期待値と分散`,formula:`E[\\chi^2(k)] = k,\\quad V[\\chi^2(k)] = 2k`}],interactiveType:`t`,quiz:[{id:`s1-1`,question:`$t$ 分布において、自由度を無限大に大きくしたときに近づく分布は？`,options:[`$F$ 分布`,`$\\chi^2$ 分布`,`標準正規分布`,`二項分布`],correctAnswer:2,explanation:`$t = Z / \\sqrt{\\chi^2(k)/k}$ の分母の $\\chi^2(k)/k$ は、期待値1・分散 $2/k$ なので、$k$ を増やすと1にほぼ決まります。分母が1なら $t$ は $Z$ そのもので、標準正規分布です。本文の操作図で自由度を上げると、裾が正規分布に重なっていくのが見えます。`},{id:`s1-2`,question:`独立な $n$ 個の標準正規変数を二乗して足し合わせたものが従う分布は？`,options:[`標準正規分布`,`自由度 n の t 分布`,`F分布`,`自由度 n のカイ二乗分布`],correctAnswer:3,explanation:`本文2節の定義のとおり、独立な標準正規変数 $Z_1, \\ldots, Z_n$ の2乗の和 $Z_1^2 + \\cdots + Z_n^2$ が自由度 $n$ のカイ二乗分布です。自由度は足した個数です。`},{id:`s1-4`,question:`自由度 $k$ のカイ二乗分布の期待値はいくらか？`,options:[`$\\sqrt{k}$`,`$k$`,`$2k$`,`$k/2$`],correctAnswer:1,explanation:`分散の式 $V[Z] = E[Z^2] - (E[Z])^2$ で $E[Z] = 0$ なので、$Z^2$ 1つの期待値は $E[Z^2] = V[Z] = 1$ です。$k$ 個足すと期待値は $k$ です。分散は $Z^2$ 1つが2なので $2k$ です。$2k$ は分散と取り違えた値です。`},{id:`s1-5`,question:`正規母集団から10個の標本をとると、標本分散は $s^2 = 6$ だった。母分散を $\\sigma^2 = 4$ とすると、$(n-1)s^2/\\sigma^2$ の値と、それが従う分布の組み合わせはどれか？`,options:[`13.5、$\\chi^2(9)$`,`15、$\\chi^2(10)$`,`13.5、$\\chi^2(10)$`,`1.5、$F(9, 9)$`],correctAnswer:0,explanation:`値は $9 \\times 6 / 4 = 13.5$ です。平均からの差の合計が0になるので自由に動ける差は $n-1 = 9$ 個で、自由度9のカイ二乗分布 $\\chi^2(9)$ に従います。15 は $n = 10$ を掛けた誤り、1.5 は $s^2/\\sigma^2$ だけの値です。`},{id:`s1-6`,question:`自由度 1 の $t$ 分布は、どの特殊な分布と一致するか？`,options:[`指数分布`,`標準正規分布`,`カイ二乗分布`,`コーシー分布`],correctAnswer:3,explanation:`自由度1なら $t = Z / \\sqrt{Z_2^2} = Z / |Z_2|$ で、標準正規変数どうしの比です。[ベータ・対数正規・コーシー分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/)で見たとおり、この比はコーシー分布に従い、期待値を持ちません。`},{id:`s1-7`,question:`自由度 $n$（$n > 2$）の $t$ 分布の分散について、正しい記述は？`,options:[`常に1より大きい`,`常に1より小さい`,`$n$ に依存しない`,`常に1である`],correctAnswer:0,explanation:`分散は $n/(n-2)$ で、分子が分母より2大きいので常に1より大きくなります（例：$n = 4$ で2、$n = 12$ で1.2）。分母の $s$ もばらつく分だけ、標準正規分布より裾が厚くなるためです。$n$ を増やすと1に近づくので、$n$ に依存しないは誤りです。`},{id:`s1-9`,question:`カイ二乗分布において自由度を大きくすると、どの分布に近似できるか？`,options:[`F分布`,`ポアソン分布`,`正規分布`,`t分布`],correctAnswer:2,explanation:`$\\chi^2(k)$ は独立な $Z_i^2$ を $k$ 個足したものなので、[中心極限定理](/stats-pre1/1.11-lln-clt/)から、$k$ が大きいと期待値 $k$・分散 $2k$ の正規分布 $N(k, 2k)$ で近似できます。本文の操作図で自由度を上げると、山が左右対称に近づきます。`},{id:`sf1-1`,question:`正規母集団から16人の標本をとると、標本平均は $\\bar{x} = 3$、標本標準偏差は $s = 4$ だった。$\\mu = 0$ として $T = (\\bar{x} - \\mu)/(s/\\sqrt{n})$ を計算するとき、その値と従う分布の組み合わせはどれか？`,options:[`0.75、$t(15)$`,`3.0、$t(15)$`,`3.0、$t(16)$`,`12.0、$t(15)$`],correctAnswer:1,explanation:`$s/\\sqrt{n} = 4/4 = 1$ なので $T = 3/1 = 3.0$ です。自由度は $n - 1 = 15$ で、$t(15)$ に従います。0.75 は $\\sqrt{n}$ を掛け忘れた値、12.0 は $s/n$ で割った値です。`},{id:`sf1-2`,question:`新薬の例（10人、$T \\approx 2.64$）で、$s$ を $\\sigma$ のつもりにして $N(0,1)$ で $\\lvert T \\rvert \\geq 2.64$ の確率を求めた。正しい $t(9)$ で求めた確率と比べてどうなるか？`,options:[`大きく見積もる（$t$ 分布の裾が薄い）`,`同じになる（$T$ の式に $\\sigma$ が無い）`,`自由度9なら差はほとんど出ない`,`小さく見積もる（$t$ 分布の裾が厚い）`],correctAnswer:3,explanation:`$t(9)$ では約2.7%、$N(0,1)$ では約0.8%で、3分の1以下に小さく見積もります。分母の $s$ もばらつくので、$t$ 分布は $N(0,1)$ より0から遠い値が出やすいからです。$T$ の式に $\\sigma$ が無いことは、分布が $\\sigma$ によらない理由で、$N(0,1)$ と同じになる理由ではありません。`},{id:`sf1-3`,question:`正規母集団から10人の標本をとって $T = (\\bar{X} - \\mu)/(S/\\sqrt{n})$ を計算します。散らばりが5倍の母集団（平均は同じ）から、データ全体を5倍に伸ばした標本が得られたとすると、$T$ はどうなるか？`,options:[`5倍になる（平均のずれだけが5倍）`,`同じ値のまま（ずれも $S$ も5倍）`,`5分の1になる（$S$ だけが5倍になる）`,`25倍になる（分散が25倍になる）`],correctAnswer:1,explanation:`平均のずれ $\\bar{X} - \\mu$ も $S$ も5倍になるので、比の $T$ は同じ値です。このため $T$ の分布は $\\sigma$ の大きさによらず、$t(n-1)$ の1つに決まります。分子だけ、分母だけが変わると考えるのは、もう一方も同じ倍率で伸びることを見落としています。`}]},{id:`1.12b-f-noncentral`,updatedAt:`2026-12-04`,title:`標本分布：F 分布と非心分布`,chapter:5,description:`2つの標本分散の比が従う F 分布を2つのクラスの点数の例で学び、カイ二乗分布・t 分布とのつながりを整理します。本当に差があるときの非心 t 分布と検出力も、新薬の例で扱います。`,content:`💡 **このモジュールで学ぶこと**

[標本分布：カイ二乗分布と t 分布](/stats-pre1/1.12-sampling/)では、ボルトのばらつきや薬の効果を、1つの標本から判断しました。では、2つのクラスの点数のばらつきは、どちらが大きいと言えるでしょうか。また、薬に本当に効果があるとき、10人の試験でそれを見つけられる確率はどれくらいでしょうか。$\\chi^2$ 分布と $t$ 分布だけでは、この2つに答えられません。読み終えると、次の3つができるようになります。

1. 2つの標本分散の比から、ばらつきの違いを $F$ 分布で判断できる
2. $\\chi^2$・$t$・$F$ が標準正規分布からどう組み立てられるかを説明し、$t$ の2乗と $F$ の関係を使える
3. 非心 $t$ 分布と非心度から、検出力の意味を説明できる

---

### 1. 片方のばらつきは大きいか？（F 分布）

#### 2つのクラスの点数

クラスA（11人）の点数の標本分散が120、クラスB（16人）が60でした。比は $120/60 = 2.0$ です。母分散が等しくても、この程度の比は偶然出るでしょうか。2つのクラスが独立で、正規母集団の母分散が等しいとき、標本分散の比は **$F$ 分布**に従います。

$$\\frac{S_1^2}{S_2^2} \\sim F(n_1 - 1,\\; n_2 - 1) = F(10,\\, 15)$$

[[f-f-tail]]

比が2.0以上になる確率は約11%で、5%よりずっと大きく、この程度の差は偶然でも珍しくありません。

#### F 分布とは

なぜ標本分散の比の分布が決まるのでしょうか。[標本分布：カイ二乗分布と t 分布](/stats-pre1/1.12-sampling/)で見たとおり、$S^2/\\sigma^2$ は $\\chi^2(n-1)/(n-1)$ に従います。独立な2つの標本で $S_1^2/\\sigma_1^2$ と $S_2^2/\\sigma_2^2$ の比をとると、母分散が等しければ約分されて、標本分散の比が残ります。このように、独立な2つのカイ二乗変数をそれぞれ自由度で割ってから比をとった量の分布を **$F$ 分布** と呼びます（$k_1$・$k_2$ は分子・分母の自由度）。

$$F = \\frac{\\chi^2(k_1)/k_1}{\\chi^2(k_2)/k_2}$$

[[interactive:f]]

分子と分母が同じ量を推定しているので、比は1のまわりに散らばります。母分散が等しいなら1から大きく外れた比はめったに出ないので、そういう比が出たときは、2つの母分散が違うと考える方が自然です。

---

### 2. 3つの分布のつながり

[標本分布：カイ二乗分布と t 分布](/stats-pre1/1.12-sampling/)のカイ二乗分布・$t$ 分布と、1節の $F$ 分布は、どれも標準正規分布に従う $Z$ から組み立てられています。この組み立てを使うと、$F$ の表に無い点を $t$ の表や逆数から求められます。

[[f-dist-family]]

| 分布 | 作り方 | 使った例 |
|---|---|---|
| $\\chi^2(k)$ | $Z_1^2 + \\cdots + Z_k^2$ | ボルトのばらつき |
| $t(k)$ | $Z \\,/\\, \\sqrt{\\chi^2(k)/k}$ | 薬の効果 |
| $F(k_1, k_2)$ | $\\dfrac{\\chi^2(k_1)/k_1}{\\chi^2(k_2)/k_2}$ | 2クラスのばらつき |

自由度は、カイ二乗分布では足した個数、$t$ 分布では分母のカイ二乗変数の自由度、$F$ 分布では分子と分母の2つです。この組み立てから、次の2つの関係が出ます。

**$t$ 分布の2乗は $F(1,\\, k)$**：$t$ 統計量 $T = (\\bar{X} - \\mu)/(S/\\sqrt{n})$ を2乗すると、次の形になります。

$$T^2 = \\frac{n(\\bar{X} - \\mu)^2}{S^2}$$

分母はデータの散らばりから、分子は平均のずれ1つから見積もった $\\sigma^2$ です（$\\bar{X}$ の分散は $\\sigma^2/n$ なので、$n$ 倍すると $\\sigma^2$ の見積もりになる）。$T^2$ も1節と同じ「分散の見積もり2つの比」で、自由度は1と $k = n - 1$ です。

[[f-t-fold]]

**$1/F(k_1,\\, k_2) = F(k_2,\\, k_1)$**：比の上下を入れ替えると、自由度も入れ替わります。比が1より小さすぎないかを見る下側の点は表に無いので、これで求めます。例えば $F(10, 15)$ の下側5%点は、$F(15, 10)$ の上側5%点 2.85 の逆数 0.351 です。

---

### 3. 本当に差があるとき、どれくらい見つけられるか？（非心分布）

#### 中心がずれた t 分布

[標本分布：カイ二乗分布と t 分布](/stats-pre1/1.12-sampling/)の薬の例で、本当に5 mmHg 下げる効果があるなら、10人の試験で $T$ が 2.262（自由度9の $t$ 分布で $\\lvert T \\rvert$ がこれを超える確率が5%の点）を超えて「効果あり」となる確率はどれくらいでしょうか。薬の例の $T$ は、式に入れた $\\mu$ が本当の母平均のときに $t$ 分布に従います。本当の母平均が別の値 $\\mu_1$ なら、$T$ の分子に $\\delta = (\\mu_1 - \\mu)\\sqrt{n}/\\sigma$ が加わり、山が右へずれます。

[[f-noncentral-t]]

$$T = \\frac{Z + \\delta}{\\sqrt{\\chi^2(n-1)/(n-1)}}$$

この $T$ が従う分布を**非心 $t$ 分布**、$\\delta$ を**非心度**と呼びます。$\\delta = 0$ のときが普通の $t$ 分布です。$\\delta$ が大きいほど（本当の差が大きいほど、$n$ が多いほど）山は右へずれ、境目 2.262 を超えやすくなります。山のうち 2.262 より右の面積が、本当に差があるときにそれを見つけられる確率（**検出力**）です。薬の例で $\\sigma$ が $s$ と同じ6だとすると $\\delta = 5\\sqrt{10}/6 \\approx 2.64$ で、約65%です。検出力は[検定の誤りと検出力](/stats-pre1/1.18b-power/)で詳しく学びます。

カイ二乗分布と $F$ 分布にも同じ考え方の非心版があり、3つ以上の群の平均を比べる検定などで、検出力の計算に使います。

- **非心 $\\chi^2$ 分布**：$Z_i$ を平均 $\\mu_i$・分散1の正規変数に替えた2乗の和。非心度は $\\lambda = \\sum \\mu_i^2$
- **非心 $F$ 分布**：分子を非心 $\\chi^2$ に替えた $F$。後の章で学ぶ分散分析で、検出力の計算に使う`,keyFormulas:[{label:`F 分布（分子と分母は独立）`,formula:`F = \\frac{\\chi^2(k_1)/k_1}{\\chi^2(k_2)/k_2}`},{label:`標本分散の比（正規母集団・母分散が等しい）`,formula:`\\frac{S_1^2}{S_2^2} \\sim F(n_1 - 1,\\, n_2 - 1)`},{label:`非心 t 分布（非心度 δ）`,formula:`T = \\frac{Z + \\delta}{\\sqrt{\\chi^2(n-1)/(n-1)}},\\quad \\delta = \\frac{(\\mu_1 - \\mu)\\sqrt{n}}{\\sigma}`}],quiz:[{id:`s1-3`,question:`F分布 $F(k_1, k_2)$ の逆数が従う分布は？`,options:[`$F(k_2, k_1)$`,`$\\chi^2(k_1)$`,`$t(k_2)$`,`$F(k_1, k_2)$`],correctAnswer:0,explanation:`$F = \\dfrac{\\chi^2(k_1)/k_1}{\\chi^2(k_2)/k_2}$ の逆数は、分子と分母を入れ替えた $\\dfrac{\\chi^2(k_2)/k_2}{\\chi^2(k_1)/k_1}$ です。これは分子の自由度が $k_2$、分母が $k_1$ の $F$ 分布なので、$F(k_2, k_1)$ に従います。`},{id:`s1-8`,question:`自由度 $n$ の $t$ 分布に従う変数を二乗すると、どの分布になるか？`,options:[`標準正規分布`,`自由度 (1, n) の F 分布`,`カイ二乗分布`,`コーシー分布`],correctAnswer:1,explanation:`$t = Z/\\sqrt{\\chi^2(n)/n}$ を2乗すると $t^2 = \\dfrac{Z^2/1}{\\chi^2(n)/n}$ で、$Z^2$ は自由度1のカイ二乗変数です。カイ二乗を自由度で割ったものの比なので $F(1, n)$ です。本文2節の図のとおり、$t$ の左右の裾が2乗で重なって $F$ の右の裾になります。`},{id:`s1-10`,question:`自由度9の $t$ 統計量で、本当の母平均が式に入れた値からずれると非心 $t$ 分布に従う。非心度 $\\delta = (\\mu_1 - \\mu)\\sqrt{n}/\\sigma$ が大きくなると、何が起きるか？`,options:[`自由度が増える`,`$T$ の山が左へずれ、大きな値が出にくくなる`,`$T$ の山が右へずれ、2.262 のような大きな値を超える確率（検出力）が上がる`,`$T$ は必ず0に近い値になる`],correctAnswer:2,explanation:`非心度は分子に足される $\\delta$ で、本当の差 $\\mu_1 - \\mu$ が大きいほど、$n$ が多いほど大きくなります。$\\delta$ が大きいほど $T$ の山は右へずれ、2.262 を超える確率は $\\delta = 0$ の2.5% から、$\\delta = 2$ で約43%、$\\delta = 3$ で約76% に上がります。自由度は $n - 1$ のままです。`},{id:`sf1-4`,question:`クラスA（9人）の点数の標本標準偏差が6、クラスB（13人）が3だった。2つの母分散が等しいとき、$s_A^2/s_B^2$ の値と、それが従う分布の組み合わせはどれか？`,options:[`2.0、$F(8, 12)$`,`4.0、$F(9, 13)$`,`2.0、$F(9, 13)$`,`4.0、$F(8, 12)$`],correctAnswer:3,explanation:`標本分散は $36$ と $9$ なので、比は $36/9 = 4.0$ です。自由度はそれぞれ $n - 1$ で、$F(8, 12)$ に従います。2.0 は標準偏差の比のままで、2乗し忘れた値です。`},{id:`sf1-5`,question:`$F(8, 12)$ の上側5%点は 2.85、$F(12, 8)$ の上側5%点は 3.28 です。$F(8, 12)$ の下側5%点はいくつか？`,options:[`2.85`,`3.28`,`0.305`,`0.351`],correctAnswer:2,explanation:`$1/F(8, 12)$ は $F(12, 8)$ に従うので、$F(8, 12)$ の下側5%点は $F(12, 8)$ の上側5%点の逆数 $1/3.28 \\approx 0.305$ です。0.351 は自由度を入れ替えずに $1/2.85$ とした値です。`},{id:`sf1-6`,question:`自由度9の $t$ 分布で、$\\lvert T \\rvert$ がこれを超える確率が5%の点は 2.262 です。$F(1, 9)$ の上側5%点はいくつか？`,options:[`5.12`,`2.262`,`1.50`,`4.52`],correctAnswer:0,explanation:`$T^2$ は $F(1, 9)$ に従い、$\\lvert T \\rvert > 2.262$ と $T^2 > 2.262^2$ は同じことなので、上側5%点は $2.262^2 \\approx 5.12$ です。1.50 は2乗でなく平方根をとった値、4.52 は2倍した値です。`},{id:`sf1-7`,question:`2つの正規母集団の母分散が等しいとき、独立な標本の標本分散の比 $s_1^2/s_2^2$ は、どのあたりに散らばるか？`,options:[`0のまわり（差を見ているから）`,`1のまわり（同じ量を推定しているから）`,`$n_1/n_2$ のまわり（人数の比だから）`,`自由度の差のまわり（$k_1 - k_2$）`],correctAnswer:1,explanation:`分子と分母はどちらも同じ母分散を推定しているので、比は1のまわりに散らばります。比は差ではないので、0のまわりにはなりません。1から大きく外れた比が出たときは、母分散が違うと考える方が自然です。`},{id:`sf1-8`,question:`独立な正規変数 $X_1, X_2, X_3$ の分散はどれも1で、平均は順に $1, 2, 0$ です。$X_1^2 + X_2^2 + X_3^2$ が従う非心 $\\chi^2$ 分布の非心度 $\\lambda$ はいくつか？`,options:[`3`,`5`,`$\\sqrt{5}$`,`9`],correctAnswer:1,explanation:`非心度は平均の2乗の和 $\\lambda = \\sum \\mu_i^2 = 1 + 4 + 0 = 5$ です。3は平均をそのまま足した値、9は平均の和を2乗した値です。自由度は足した個数の3です。`},{id:`sf1-9`,question:`母平均が $\\mu = 0$ かを $n = 16$ 人の $t$ 統計量で調べる。本当の母平均が $\\mu_1 = 4$、母標準偏差が $\\sigma = 8$ のとき、非心度 $\\delta = (\\mu_1 - \\mu)\\sqrt{n}/\\sigma$ はいくつか？`,options:[`0.5`,`8.0`,`0.25`,`2.0`],correctAnswer:3,explanation:`$\\delta = 4 \\times \\sqrt{16}/8 = 4 \\times 4/8 = 2.0$ です。0.5 は $\\sqrt{n}$ を掛け忘れた値、8.0 は $\\sqrt{n}$ でなく $n$ を掛けた値です。`},{id:`sf1-10`,question:`非心 $t$ 分布の山のうち、「効果あり」とする境目（例えば 2.262）より右の面積は何を表すか？`,options:[`本当に差があるとき、それを見つけられる確率`,`差が無いのに、差があると判断してしまう確率`,`本当の差 $\\mu_1 - \\mu$ がちょうど0になる確率`,`自由度が $n - 1$ から1つ増える確率`],correctAnswer:0,explanation:`非心 $t$ 分布は、本当に差があるときの $T$ の分布なので、境目より右の面積はその差を見つけられる確率（検出力）です。差が無いときの確率は、$\\delta = 0$ の普通の $t$ 分布で求める別の量です。`}]},{id:`1.13-sufficient-stats`,updatedAt:`2026-11-14`,title:`十分統計量と順序統計量`,chapter:5,description:`データを1つの値にまとめても母数の情報を失わない十分統計量（ネイマンの分解定理）と、小さい順に並べた k 番目の値の分布（順序統計量）を学びます。`,content:`💡 **このモジュールで学ぶこと**

読み終えると、次のことができるようになります。

- コインを10回投げた結果から表の確率 $p$ を推測するとき、表の回数だけ残して並び順を捨ててよい理由を言える（**十分統計量**）。ほかの分布でも、どの値を残せばよいかを**ネイマンの分解定理**で見つけられる
- 5個のデータを小さい順に並べたとき、3番目（中央値）がどの範囲に出やすいかを計算できる（**順序統計量**）
- 中央値のばらつきが、元の分布の中央値の位置での密度で決まることを説明できる

---

### 1. 十分統計量：情報を失わずにまとめる

データを合計や平均にまとめると、細かい部分は捨てることになります。捨てた部分に母数の手がかりは残っていないでしょうか。

#### コインの並び順は要るか

表の出る確率が $p$ のコインを10回投げ、次の順に出たとします。

表 表 表 裏 表 表 裏 表 表 裏

表が7回と分かったうえで、この並び順だった確率が $p$ によって変わるかを見ます。この並び順の確率は $p^7(1-p)^3$、表が7回になる確率は並び方 $\\,{}_{10}\\mathrm{C}_{7} = 120$ 通りを掛けた $120\\,p^7(1-p)^3$ です。

| | $p = 0.5$ | $p = 0.7$ |
|---|---|---|
| (a) この並び順になる確率 | 0.000977 | 0.002224 |
| (b) 表が7回になる確率 | 0.1172 | 0.2668 |
| 表が7回のとき、この並び順になる確率 (a)÷(b) | 1/120 | 1/120 |

120通りの並びはどれも同じ確率なので、割ると $p^7(1-p)^3$ が約分されて $1/120$ が残ります。並び順を見ても $p$ について何も分からないので、表の回数 $T = \\sum X_i$（表を1、裏を0とした和）だけを残せば足ります。

このように、**$T$ を知ったうえでのデータの条件付き分布が母数によらない**とき、$T$ を**十分統計量**（Sufficient Statistic）と呼びます。

#### 尤度関数と、母数を含まない部分

約分が起きるかは、確率の式の形で決まります。データ $\\mathbf{x}$ の確率（連続なら密度）を母数 $\\theta$ の関数として見たものを**尤度関数** $L(\\theta;\\, \\mathbf{x})$ と呼びます。コインなら $L(p;\\, \\mathbf{x})$ は上の表の (a) と同じ $p^{T}(1-p)^{10-T}$ で、データは $T$ の形でしか入らないので、上の約分が起きます。

ポアソン分布の尤度には、$\\lambda$ を含まず合計の内訳（各時間に何人か）で値が変わる部分も掛かります。それでも合計だけ残せば足りるでしょうか。1時間に来る客の数が[ポアソン分布](/stats-pre1/1.7-poisson/) $\\text{Po}(\\lambda)$ に従い、1時間目に1人・2時間目に2人（合計3人）だったとします。各時間の客数は互いに独立に同じ分布に従う（**i.i.d.**）とします。

$$\\begin{aligned} L(\\lambda;\\, \\mathbf{x}) &= \\frac{e^{-\\lambda}\\lambda^{1}}{1!} \\cdot \\frac{e^{-\\lambda}\\lambda^{2}}{2!} \\\\ &= e^{-2\\lambda}\\lambda^{3} \\cdot \\frac{1}{1!\\,2!} \\end{aligned}$$

前の $e^{-2\\lambda}\\lambda^{3}$ は $\\lambda$ と合計3だけで決まり、後ろの $1/(1!\\,2!)$ は $\\lambda$ を含みません。内訳の確率を、合計が3人になる確率 $e^{-2\\lambda}(2\\lambda)^3/3!$ で割ると、前の部分が約分されて $\\lambda$ が消えます。

[[f-suff-poisson]]

#### ネイマンの分解定理

分布ごとに割り算をせずに、残す値を見つける一般の方法が**ネイマンの分解定理**です。尤度関数が次の形に分けられれば、$T$ は $\\theta$ の十分統計量です。

$$L(\\theta;\\, \\mathbf{x}) = g(T(\\mathbf{x}),\\, \\theta) \\cdot h(\\mathbf{x})$$

- $g$：$\\theta$ を含む部分。データは $T$ の形でしか入らない（条件付き確率では約分されて消える）
- $h$：$\\theta$ を含まない部分。データが何の形で入っていてもよい

コインは $g = p^T(1-p)^{10-T}$、$h = 1$、ポアソン分布は $n$ 個なら $g = e^{-n\\lambda}\\lambda^{\\sum x_i}$、$h = 1/\\prod x_i!$ です。

#### ほかの分布の十分統計量

正規分布や一様分布でも、尤度の形から残す値が分かります（$X_1, \\ldots, X_n$ は i.i.d.）。

| 分布 | 母数 | 十分統計量 |
|---|---|---|
| ベルヌーイ（コイン） | $p$ | 表の回数 $\\sum X_i$ |
| ポアソン $\\text{Po}(\\lambda)$ | $\\lambda$ | 合計 $\\sum X_i$ |
| 正規（$\\sigma^2$ 既知） | $\\mu$ | 合計 $\\sum X_i$（または $\\bar{X}$） |
| 正規（両方未知） | $\\mu, \\sigma^2$ | 組 $(\\sum X_i,\\, \\sum X_i^2)$ |
| 一様 $U(0, \\theta)$ | $\\theta$ | 最大値 $X_{(n)}$ |

- 正規分布の尤度の指数の中は $(\\sum x_i^2 - 2\\mu\\sum x_i + n\\mu^2)/\\sigma^2$ に比例します。$\\mu$ と掛かるデータは $\\sum x_i$ だけで、$\\sigma^2$ も未知なら $\\sum x_i^2$ も要ります
- 一様分布の尤度は、全部の $x_i$ が $\\theta$ 以下なら $\\theta^{-n}$、そうでなければ0です。「全部が $\\theta$ 以下」は「最大値が $\\theta$ 以下」と同じなので、データは最大値の形でしか入りません
- 合計と平均、$(\\sum X_i, \\sum X_i^2)$ と $(\\bar{X}, S^2)$ のように1対1で行き来できる値は、どちらも十分統計量です

---

### 2. 順序統計量：小さい順に並べた k 番目の値

#### 中央値はどこに出やすいか

一様分布で十分統計量だった最大値は、小さい順に並べた最後の値です。では、5個のうち3番目（中央値）はどこに出やすいでしょうか。データを取り直せば、中央値も変わります。中央値がどの範囲に出やすいかを知るには、「小さい順に並べて $k$ 番目の値」の分布が要ります。

同じ連続分布から独立にとった $n$ 個を小さい順に並べた $X_{(1)} \\leq X_{(2)} \\leq \\cdots \\leq X_{(n)}$ を**順序統計量**と呼びます。$X_{(1)}$ が最小値、$X_{(n)}$ が最大値で、中央値や四分位数も順序統計量です。

最大値と最小値の分布 $P(X_{(n)} \\leq x) = F(x)^n$、$P(X_{(1)} > x) = \\{1 - F(x)\\}^n$ は、[極値分布](/stats-pre1/1.9c-extreme-value/)で学びました。ここでは途中の $k$ 番目に広げます。

#### k 番目の値の密度

$X_{(k)}$ がちょうど $x$ のあたりに来るのは、$n$ 個が3つの組に分かれるときです。5個の3番目なら、図のように2個・1個・2個に分かれます。

[[f-order-split]]

1. $k-1$ 個が $x$ より小さい：確率 $F(x)^{k-1}$
2. 1個が $x$ のあたりにある：密度 $f(x)$
3. 残りの $n-k$ 個が $x$ より大きい：確率 $\\{1 - F(x)\\}^{n-k}$

3つを掛け、$n$ 個をこの3組に分ける分け方の数を掛けると、密度になります。

$$\\begin{aligned} f_{X_{(k)}}(x) &= \\frac{n!}{(k-1)!\\,(n-k)!} \\\\ &\\quad \\times F(x)^{k-1}\\, \\{1 - F(x)\\}^{n-k}\\, f(x) \\end{aligned}$$

先頭の分数が、$n$ 個を3組に分ける分け方の数です（5個の3番目なら30通り）。$k = n$ とすると最大値の密度 $nF(x)^{n-1}f(x)$ になり、上の $F(x)^n$ を微分したものと一致します。

#### 一様分布で中央値の出やすい所を見る

0から1の一様分布 $U(0, 1)$ では $F(x) = x$、$f(x) = 1$ なので、$X_{(k)}$ の密度は $x^{k-1}(1-x)^{n-k}$ に比例します。これは[ベータ分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/) $\\text{Be}(k,\\, n-k+1)$ で、期待値は $k/(n+1)$ です。

[[f-order-stats]]

**数値例**：5個とったとき、中央値 $X_{(3)}$ が0.3以下になるのは、5個のうち3個以上が0.3以下のときです。0.3以下の個数は[二項分布](/stats-pre1/1.6-binomial/) $B(5,\\, F(0.3)) = B(5,\\, 0.3)$ に従います。

$$\\begin{aligned} P(X_{(3)} \\leq 0.3) &= {}_{5}\\mathrm{C}_{3}\\,0.3^3\\,0.7^2 + {}_{5}\\mathrm{C}_{4}\\,0.3^4\\,0.7 + 0.3^5 \\\\ &= 0.1323 + 0.0284 + 0.0024 = 0.1631 \\end{aligned}$$

#### 中央値のばらつき

外れ値に引っ張られにくい中央値は、平均よりぶれるのでしょうか。$n$ が大きいとき、標本中央値 $M$ は真の中央値 $m$（$F(m) = 0.5$）のまわりで正規分布に近づきます。

$$M \\approx N\\!\\left(m,\\; \\frac{1}{4n\\, f(m)^2}\\right)$$

$m$ 以下に来るデータの割合は、表の確率0.5のコインの表の割合と同じく、中心極限定理で正規分布に近づき、標準偏差 $1/(2\\sqrt{n})$ でぶれます。割合が0.5からずれると、中央値はそのずれを累積分布関数の傾き $f(m)$ で割った分だけ動くので、中央値のぶれは $1/(2\\sqrt{n}\\, f(m))$ になります。

[[f-median-cdf]]

[[f-median-spread]]

**数値例**：正規分布 $N(\\mu, \\sigma^2)$ なら $m = \\mu$、$f(m) = 1/(\\sigma\\sqrt{2\\pi})$ なので、中央値の分散は $\\pi\\sigma^2/(2n) \\approx 1.57\\,\\sigma^2/n$ です。平均の $\\sigma^2/n$ の約1.57倍で、正規分布では平均のほうがぶれが小さくなります。$f(m)$ が $1/(2\\sigma)$ より高い分布では、逆に中央値のほうがぶれが小さくなります。`,keyFormulas:[{label:`ネイマンの分解定理`,formula:`L(\\theta;\\mathbf{x}) = g(T(\\mathbf{x}),\\theta)\\cdot h(\\mathbf{x})`},{label:`順序統計量の PDF`,formula:`\\begin{aligned} &f_{X_{(k)}}(x) = \\dfrac{n!}{(k-1)!(n-k)!} \\\\ &\\quad \\times F(x)^{k-1}\\{1-F(x)\\}^{n-k}f(x) \\end{aligned}`},{label:`一様分布の k 番目の値`,formula:`\\begin{aligned} &X_{(k)} \\sim \\text{Be}(k,\\, n-k+1) \\\\ &E[X_{(k)}] = \\dfrac{k}{n+1} \\end{aligned}`},{label:`標本中央値の近似分布`,formula:`M \\approx N\\!\\left(m,\\; \\dfrac{1}{4n\\,f(m)^2}\\right)`}],quiz:[{id:`ss1-1`,question:`十分統計量 $T$ を計算したあと、元のデータを捨ててよいのはなぜか？`,options:[`$T$ から求めた母数の推測値が、必ず真の値に一致するから`,`$T$ が分かれば、残りの細かい部分は母数によらない確率で決まるから`,`$T$ を使うと、推定の計算が必ず簡単になるから`,`$T$ を使うと、必要なデータの数が半分で済むから`],correctAnswer:1,explanation:`十分統計量 $T$ は、$T$ を知ったうえでのデータの条件付き分布が母数によらない統計量です。コインなら、表の回数が分かれば並び順は $p$ について何も教えてくれません。そのため $T$ だけを残しても、母数の推測で失う情報がありません。`},{id:`ss1-2`,question:`ポアソン分布 $\\text{Po}(\\lambda)$ のi.i.d.標本 $X_1,\\ldots,X_n$ における $\\lambda$ の十分統計量はどれか？`,options:[`$X_1$（1個目の値）`,`$\\sum X_i^2$（2乗の合計）`,`$\\sum X_i$（合計）`,`$\\max(X_i)$`],correctAnswer:2,explanation:`本文の分解の例のとおり、尤度は $g = e^{-n\\lambda}\\lambda^{\\sum x_i}$ と $h = 1/\\prod x_i!$ に分かれ、$\\lambda$ を含む $g$ にデータは合計 $\\sum x_i$ の形でしか入りません。よって合計が十分統計量です。合計と1対1で行き来できる標本平均でもかまいません。$g$ に入るデータは合計の形なので、2乗の合計や最大値だけでは $g$ を計算できません。`},{id:`ss1-3`,question:`順序統計量 $X_{(1)},\\ldots,X_{(n)}$ のうち、最小値 $X_{(1)}$ の分布の特徴はどれか？`,options:[`$n$ に依存しない分布`,`$P(X_{(1)} \\le x) = F(x)^n$`,`元の分布より大きい値に出やすい`,`$P(X_{(1)} > x) = \\{1-F(x)\\}^n$（全観測値が $x$ を超える確率）`],correctAnswer:3,explanation:`最小値が $x$ を超えるのは、$n$ 個全部が $x$ を超えるときだけなので $P(X_{(1)}>x) = \\{1-F(x)\\}^n$ です。$F(x)^n$ は全部が $x$ 以下になる確率で、最大値の式です。$n$ が増えると、最小値は元の分布の左端に近づきます。`},{id:`ss1-4`,question:`$n$ が大きいとき、標本中央値の分布は何に近づくか？`,options:[`正規分布`,`$t$ 分布`,`ポアソン分布`,`一様分布`],correctAnswer:0,explanation:`本文の中央値のばらつきの式のとおり、$n$ が大きいと標本中央値は真の中央値 $m$（$F(m)=0.5$）を中心とする正規分布に近づき、分散は $1/(4n f(m)^2)$ です（$f$ は元の分布の密度）。中央値 $m$ での密度 $f(m)$ が高いほど標本中央値の分布は細くなります。`},{id:`ss1-5`,question:`正規分布 $N(\\mu, \\sigma^2)$（$\\sigma^2$ 既知）の i.i.d. 標本における $\\mu$ の十分統計量はどれか？`,options:[`$\\sum X_i^2$`,`$\\bar{X}$（標本平均）`,`$\\max(X_i)$`,`$X_{(1)}$（最小値）`],correctAnswer:1,explanation:`尤度の指数の中の $\\sum(x_i-\\mu)^2$ を展開すると $\\sum x_i^2 - 2\\mu\\sum x_i + n\\mu^2$ です。$\\mu$ を含む項にデータは $\\sum x_i$ の形でしか入らず、$\\sum x_i^2$ の項は $\\mu$ を含まない部分 $h$ に入ります。よって $\\sum X_i$、または1対1で行き来できる $\\bar{X}$ が十分統計量です。`},{id:`ss1-6`,question:`0から1の一様分布 $U(0,1)$ から独立に5個とったとき、小さい方から2番目の値 $X_{(2)}$ の期待値はいくらか？`,options:[`$1/3$`,`$2/5$`,`$1/6$`,`$1/2$`],correctAnswer:0,explanation:`一様分布の $k$ 番目の値はベータ分布 $\\text{Be}(k,\\, n-k+1)$ に従い、期待値は $k/(n+1)$ です。$k = 2$、$n = 5$ なので $2/6 = 1/3$ です。5個の値は0から1をおよそ6等分する位置に並ぶ、と覚えられます。$2/5$ は $k/n$ と取り違えた値です。`},{id:`ss1-7`,question:`ネイマンの分解定理の因数分解 $L(\\theta;\\mathbf{x}) = g(T(\\mathbf{x}),\\theta) \\cdot h(\\mathbf{x})$ において $h(\\mathbf{x})$ の条件は何か？`,options:[`$\\theta$ を含み、$T$ には依存しない`,`データ $\\mathbf{x}$ を含んではならない`,`$\\theta$ と $T$ の両方に依存する`,`$\\theta$ に依存しない`],correctAnswer:3,explanation:`$h(\\mathbf{x})$ はデータだけで決まり、母数 $\\theta$ を含まないことが条件です。$\\theta$ を含む部分 $g$ にデータが $T$ の形でしか入っていなければ、$T$ 以外の情報は $\\theta$ の推測に関係しません。$h$ は $T$ 以外のデータを含んでいてもかまいません（ポアソン分布の $1/\\prod x_i!$ など）。`},{id:`ss1-8`,question:`一様分布 $U(0, \\theta)$ の i.i.d. 標本 $X_1,\\ldots,X_n$ における $\\theta$ の十分統計量はどれか？`,options:[`$X_{(n)}$（最大値）`,`$X_{(1)}$（最小値）`,`$\\bar{X}$`,`$\\sum X_i$`],correctAnswer:0,explanation:`$U(0,\\theta)$ の密度は0から $\\theta$ の間で $1/\\theta$ なので、尤度は全部の $x_i$ が $\\theta$ 以下なら $\\theta^{-n}$、1つでも超えれば0です。「全部が $\\theta$ 以下」は「最大値が $\\theta$ 以下」と同じなので、データは最大値の形でしか入りません。よって最大値 $X_{(n)}$ が十分統計量です。`},{id:`ss1-9`,question:`正規分布 $N(\\mu, \\sigma^2)$（$\\mu, \\sigma^2$ 両方未知）のi.i.d.標本における十分統計量はどれか？`,options:[`$S^2$（標本分散）のみ`,`$(\\bar{X}, S^2)$ の組`,`$X_{(1)}$ と $X_{(n)}$`,`$\\bar{X}$ のみ`],correctAnswer:1,explanation:`$\\sigma^2$ も未知だと、$\\sigma^2$ が既知のときは $h$ に回せた $\\sum x_i^2$ の項も母数 $\\sigma^2$ を含みます。そのため2つの値の組 $(\\sum X_i, \\sum X_i^2)$ が十分統計量です。この組から $\\bar{X}$ と $S^2$ が計算でき、逆に $(\\bar{X}, S^2)$ からこの組も戻せるので、$(\\bar{X}, S^2)$ の組も十分統計量です。片方だけでは足りません。`},{id:`ss1-10`,question:`表の出る確率が $p$ のコインを $n$ 回投げ、表を1・裏を0として $X_1, \\ldots, X_n$ と書く。$p$ の十分統計量はどれか？`,options:[`$\\max(X_i)$`,`$X_1$（1回目の結果）`,`$X_1 + X_2$（最初の2回の合計）`,`$\\sum X_i$（表の合計回数）`],correctAnswer:3,explanation:`本文のコインの例と同じで、尤度 $p^{\\sum x_i}(1-p)^{n-\\sum x_i}$ にデータは表の合計回数の形でしか入りません（$h = 1$）。最初の1回や2回だけでは残りの試行の表の数が失われ、$p$ の推測に使える情報が減ります。`}]},{id:`1.14-estimation`,updatedAt:`2026-10-19`,title:`推定法：最尤推定法とモーメント法`,chapter:6,description:`データから母数の値を求める2つの方法、最尤推定法（尤度を最大にする）とモーメント法（平均をデータの平均と等しいとおく）を、図と例で学びます。`,content:`💡 **このモジュールでできるようになること**

- 10回中7回表のデータから、表の確率 $p$ の値を最尤推定法で計算できる
- 尤度の山の頂上を、対数をとってから微分して求める理由を言える
- 最尤推定とモーメント法の答えが違う一様分布で、どちらが良いかを図で言える

求めた値がどれだけ良いか（偏り・ばらつき）は、次の[推定量の性質](/stats-pre1/1.15-estimator-props/)で学びます。

---

### 1. データから母数の値を決める

#### データを入れると数が出てくる関数

コインの表の確率 $p$ は、無限に投げない限り分かりません。10回投げた結果から $p$ の値を1つ決めるには、データから数を作る決まりが要ります。

一般に、母数 $\\theta$ は未知です。データ $X_1, \\ldots, X_n$ から $\\theta$ を推測する関数を**推定量** $\\hat{\\theta}$（シータハット）と呼び、実際のデータを入れて出てきた数を**推定値**と呼びます。

[[f-estimator-flow]]

---

### 2. 最尤推定法

#### 尤度：母数ごとの「データの起こりやすさ」

表の割合 0.7 は自然な答えですが、一様分布の上限のように割合では決まらない母数もあります。どの母数にも使える決まりを、10回中7回表で作ります。表の確率が $p$ なら、この結果が出る確率は $p^7(1-p)^3$ に比例します。これを $p$ の関数として見たものが**尤度関数** $L(p)$ で、この値が最も大きくなる $p$ を答えに選びます。

[[f-likelihood]]

一般には、母数が $\\theta$ のときに今のデータが得られる確率（連続なら密度）を $\\theta$ の関数として見たものが尤度 $L(\\theta)$ で、これを最大にする $\\hat{\\theta}$ が**最尤推定量**（MLE）です。

#### 対数をとっても頂上は同じ

独立なデータの尤度は積 $L(\\theta) = \\prod f(x_i; \\theta)$ です。対数をとると和になって微分しやすく、$\\log$ は増える関数なので頂上の位置も変わりません。

[[f-likelihood-peak]]

#### 4つの手順で求める

10回中7回表の例で、$p$ の最尤推定値を求めます。

1. **尤度を書く**：$L(p) = p^7 (1-p)^3$
2. **対数をとる**：$\\ell(p) = 7\\log p + 3\\log(1-p)$
3. **微分して0とおく**（スコア方程式）：$\\dfrac{7}{p} - \\dfrac{3}{1-p} = 0$ より $\\hat{p} = 0.7$
4. **頂上か確かめる**：2階微分 $-\\dfrac{7}{p^2} - \\dfrac{3}{(1-p)^2}$ が負なので最大

一般に $n$ 回中 $k$ 回なら $\\hat{p} = k/n$ で、表の割合そのものです。

#### 正規分布の最尤推定量

身長や部品の重さのように正規分布 $N(\\mu, \\sigma^2)$ に従うデータ $n$ 個から、平均 $\\mu$ とばらつき $\\sigma^2$ を同じ手順で求めます。対数尤度は次の形です。

$$\\begin{aligned}\\ell(\\mu, \\sigma^2) = &-\\frac{n}{2}\\log(2\\pi\\sigma^2) \\\\ &- \\frac{1}{2\\sigma^2}\\sum_{i=1}^{n}(X_i - \\mu)^2\\end{aligned}$$

- $\\mu$ で微分して0とおくと $\\sum(X_i - \\mu) = 0$ なので、$\\hat{\\mu}$ はデータの平均
- $\\sigma^2$ で微分して0とおき、$\\mu$ に $\\bar{X}$ を入れると、平均からのずれの二乗を平均したものが $\\hat{\\sigma}^2$

$$\\hat{\\mu} = \\bar{X}, \\qquad \\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i=1}^{n}(X_i - \\bar{X})^2$$

$\\hat{\\sigma}^2$ は真の $\\mu$ でなく、ずれの二乗和を最小にする $\\bar{X}$ からのずれを使うので、平均すると真の $\\sigma^2$ より少し小さくなります（$E[\\hat{\\sigma}^2] = \\frac{n-1}{n}\\sigma^2$）。

| $n$ | 2 | 5 | 10 | 30 |
|---|---|---|---|---|
| $E[\\hat{\\sigma}^2] / \\sigma^2$ | 0.50 | 0.80 | 0.90 | 0.97 |

$n$ が大きければ偏りはほぼ消えます。最尤推定量は、いつも偏りがないとは限りません。$\\hat{\\mu}$ は $\\sum(X_i-\\mu)^2$ を最小にする値でもあり、最小二乗法の答えです。誤差が正規分布に従う回帰でも、最尤推定と最小二乗法は同じ係数を与えます（[重回帰分析](/stats-pre1/2.1-regression/)）。

---

### 3. モーメント法

#### 尤度を書かずに、平均から逆算する

尤度の式が複雑で微分が大変なときでも、分布の平均を母数で書けさえすれば使えるのがモーメント法です。分布の平均 $E[X]$ を母数で書き、それをデータの平均 $\\bar{X}$ と等しいとおいて解きます。母数が2つなら、$E[X^2]$ と $\\frac{1}{n}\\sum X_i^2$ も等しいとおきます。

まず簡単な例で手順を確かめます。指数分布 $\\text{Exp}(\\lambda)$ は $E[X] = 1/\\lambda$ なので、$1/\\hat{\\lambda} = \\bar{X}$ より $\\hat{\\lambda} = 1/\\bar{X}$ です。ガンマ分布 $\\text{Ga}(\\alpha, \\lambda)$ は尤度を微分しても $\\alpha$ を式で解けませんが、$E[X]=\\alpha/\\lambda$、$V[X]=\\alpha/\\lambda^2$ から $\\hat{\\alpha}=\\bar{X}^2/\\hat{\\sigma}^2$ と求まります。

#### 2つの方法の答えを並べる

| 分布 | 最尤推定 | モーメント法 |
|---|---|---|
| ベルヌーイ $p$ | $\\bar{X}$ | $\\bar{X}$ |
| ポアソン $\\lambda$ | $\\bar{X}$ | $\\bar{X}$ |
| 指数 $\\lambda$ | $1/\\bar{X}$ | $1/\\bar{X}$ |
| 正規 $\\mu$ | $\\bar{X}$ | $\\bar{X}$ |
| 正規 $\\sigma^2$ | $\\hat{\\sigma}^2$（上の式） | 同じ（$E[X^2]=\\mu^2+\\sigma^2$ から） |
| 一様 $U(0, \\theta)$ | 最大値 $X_{(n)}$ | $2\\bar{X}$ |

多くの分布で2つは一致しますが、一様分布では違います。尤度は $\\theta$ が観測値の最大値以上のとき $\\theta^{-n}$（それ未満は0）で、$\\theta$ が小さいほど大きいので、最尤推定は最大値です。

たとえば $U(0, \\theta)$ から5個とって 1.2、4.9、0.6、2.8、0.5 だったとします。平均は 2.0 なので、モーメント法では $\\hat{\\theta} = 4.0$ です。ところが 4.9 という値が出ているので $\\theta$ は 4.9 以上のはずで、4.0 はありえない値です。最尤推定の最大値 4.9 なら、こうはなりません。

真の $\\theta = 1$、$n = 10$ として何度も推定し、散らばりで比べます。

[[f-mm-vs-mle]]

最大値は $\\theta$ の[十分統計量](/stats-pre1/1.13-sufficient-stats/)で、$2\\bar{X}$ はその情報を捨てています。尤度がなめらかなら、$n$ が大きいとき最尤推定のばらつきはモーメント法と同じかそれより小さくなります（[漸近理論](/stats-pre1/1.22-asymptotic/)）。

---

### 4. 微分で求まらないとき

#### 尤度が跳ぶ・山が2つある

「微分して0」は、尤度がなめらかで頂上が1つのときの方法です。次の2つは注意が要ります。

[[f-likelihood-trouble]]

- **一様分布** $U(0, \\theta)$：尤度は最大値 $X_{(n)}$ の所で跳び、傾きが0になる点がありません
- **山が2つある尤度**：傾きが0の点が2つ以上でき、小さい山の頂上も方程式の解になります。解をすべて比べ、尤度が最大のものを選びます`,keyFormulas:[{label:`対数尤度`,formula:`\\ell(\\theta) = \\log L(\\theta) = \\sum_{i=1}^n \\log f(x_i; \\theta)`},{label:`スコア方程式`,formula:`\\dfrac{\\partial \\ell}{\\partial \\theta} = 0`},{label:`正規分布のMLE（平均）`,formula:`\\hat{\\mu}_{\\text{MLE}} = \\bar{X}`},{label:`正規分布のMLE（分散）`,formula:`\\hat{\\sigma}^2_{\\text{MLE}} = \\dfrac{1}{n}\\sum(X_i-\\bar{X})^2`}],quiz:[{id:`est1-11`,question:`尤度関数 $L(\\theta)$ の直感的な意味として正しいものはどれか？`,options:[`$\\theta$ ごとに決まる、推定値と真の値のずれの大きさ`,`データを見たあとで、$\\theta$ が真の値である確率`,`今のデータが得られる確率を、$\\theta$ の関数として見たもの`,`$\\theta$ を1つ決めたときに、データの平均がとる値`],correctAnswer:2,explanation:`尤度は、母数を $\\theta$ と仮定したときに今のデータが得られる確率（連続なら密度）です。10回中7回表なら $L(p) = p^7(1-p)^3$ で、$p$ を動かして山の頂上を探すのが最尤推定です。$\\theta$ が真の値である確率ではありません（$p^7(1-p)^3$ を $p$ について0から1まで積分しても1になりません）。`},{id:`est1-3`,question:`最尤推定量を求める際に「対数尤度」を使う主な理由はどれか？`,options:[`対数をとると、頂上の位置が見つけやすい所へずれるから`,`積の形が和に変わり、微分しやすくなるから`,`対数をとると、尤度が正規分布の形に近づくから`,`尤度が負の値になっても計算できるようになるから`],correctAnswer:1,explanation:`独立なデータの尤度は $L = \\prod f(x_i;\\theta)$（積の形）です。$\\log L = \\sum \\log f(x_i;\\theta)$（和の形）にすると、項ごとに微分できます。本文の図のとおり、対数をとっても山の頂上の位置は変わりません（$\\log$ は増える関数なので、大小の順が保たれる）。`},{id:`est1-6`,question:`正規分布 $N(\\mu, \\sigma^2)$ の $\\mu$ の最尤推定量（MLE）はどれか？`,options:[`標本平均 $\\bar{X}$`,`$\\frac{1}{n}\\sum X_i^2$`,`中央値`,`$\\frac{1}{n-1}\\sum X_i$`],correctAnswer:0,explanation:`対数尤度 $\\ell(\\mu) = -\\frac{n}{2}\\log(2\\pi\\sigma^2) - \\frac{1}{2\\sigma^2}\\sum(X_i-\\mu)^2$ を最大化すると $\\hat{\\mu} = \\bar{X}$ が得られます。平均すると真の $\\mu$ に一致し、偏りがありません。一方 $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum(X_i-\\bar{X})^2$ は、平均すると真の値より小さくなります。`},{id:`est1-7`,question:`平均を等しいとおくモーメント法でポアソン分布 $\\text{Po}(\\lambda)$ の $\\lambda$ を推定するとき、推定量はどれか？`,options:[`$\\sum X_i$（合計）`,`$\\bar{X}$（標本平均）`,`$S^2$（標本分散）`,`$\\max(X_i)$（最大値）`],correctAnswer:1,explanation:`ポアソン分布の平均は $E[X] = \\lambda$ です。これをデータの平均 $\\bar{X}$ と等しいとおくと $\\hat{\\lambda} = \\bar{X}$ です。最尤推定も $\\bar{X}$ で、本文の表のとおり2つは一致します。$S^2$ は分散に注目した値で、まず平均から等しいとおくモーメント法の答えではありません。`},{id:`est1-10`,question:`正規分布 $N(\\mu, \\sigma^2)$ の $\\sigma^2$ の MLE $\\hat{\\sigma}^2 = \\frac{1}{n}\\sum(X_i-\\bar{X})^2$ は、平均すると真の $\\sigma^2$ より小さくなる。その理由はどれか？`,options:[`$n$ で割るので、データが多いほど値が大きくなりすぎるから`,`真の $\\mu$ の代わりに、データに最も近い点 $\\bar{X}$ からのずれを使うから`,`平均 $\\mu$ が分かっていないと、計算できない式だから`,`最尤推定量は、どの分布でも必ず偏りを持つから`],correctAnswer:1,explanation:`$\\bar{X}$ はずれの二乗和が最小になる点なので、$\\bar{X}$ からのずれの二乗和は、真の $\\mu$ からのずれの二乗和より小さくなります。そのため平均すると $E[\\hat{\\sigma}^2] = \\frac{n-1}{n}\\sigma^2$ で、本文の表のとおり $n = 10$ なら真の値の0.90倍です。偏りを無くすには分母を $n-1$ にした $S^2$ を使います。$\\hat{\\mu} = \\bar{X}$ のように偏りの無い最尤推定量もあります。`},{id:`est1-12`,question:`一様分布 $U(0, \\theta)$ の $\\theta$ をモーメント法で推定するとき、推定量はどれか？`,options:[`$2\\bar{X}$`,`$\\bar{X}$`,`$\\max(X_i)$`,`$\\bar{X}/2$`],correctAnswer:0,explanation:`$U(0, \\theta)$ の平均は $\\theta/2$ です。これをデータの平均と等しいとおくと $\\hat{\\theta}/2 = \\bar{X}$ なので $\\hat{\\theta} = 2\\bar{X}$ です。最尤推定量は最大値 $\\max(X_i)$ で、一様分布では2つの方法の答えが違います。$\\bar{X}/2$ は等式の向きを取り違えた値です。`},{id:`est1-13`,question:`指数分布 $\\text{Exp}(\\lambda)$（$f(x) = \\lambda e^{-\\lambda x}$、$E[X] = 1/\\lambda$）の MLE はどれか？`,options:[`$1/\\bar{X}$`,`$\\sqrt{\\bar{X}}$`,`$n / \\sum X_i^2$`,`$\\bar{X}$`],correctAnswer:0,explanation:`対数尤度 $\\ell(\\lambda) = n\\log\\lambda - \\lambda \\sum X_i$ を微分すると $n/\\lambda - \\sum X_i = 0$、解くと $\\hat{\\lambda} = n/\\sum X_i = 1/\\bar{X}$ です。モーメント法（$E[X] = 1/\\lambda$ から $\\hat{\\lambda} = 1/\\bar{X}$）と一致します。`},{id:`est1-14`,question:`モーメント法と MLE を比較したとき、一般に正しいものはどれか？`,options:[`モーメント法は計算が簡単なうえ、どの分布でも精度も高い`,`$n$ が大きいとき、最尤推定のばらつきはモーメント法以下`,`どの分布でも、2つの方法は同じ推定量を与える`,`モーメント法は、正規分布のときにしか使えない`],correctAnswer:1,explanation:`最尤推定はデータの情報を尤度を通してすべて使うので、$n$ が大きいとき、ばらつきはモーメント法と同じかそれより小さくなります。一様分布 $U(0, 1)$ から10個とると、真の値からのずれ（二乗誤差の平方根）は最尤推定の最大値が約0.12、モーメント法の $2\\bar{X}$ が約0.18です。ポアソン分布のように両者が一致する場合もあります。`},{id:`est1-15`,question:`誤差が正規分布に従う回帰で、最小二乗法と最尤推定（MLE）の関係はどれか？`,options:[`最小二乗法は偏りが無いが、最尤推定は必ず偏りを持つ`,`どんな誤差でも、最小二乗法の方が最尤推定より精度が高い`,`誤差が正規分布なら、2つは同じ係数の推定値を与える`,`最尤推定は、直線でないモデルにしか使えない`],correctAnswer:2,explanation:`誤差が $N(0, \\sigma^2)$ に従うとき、対数尤度は「定数 $-$ 残差の二乗和 $/(2\\sigma^2)$」の形になります。尤度を最大にすることは残差の二乗和を最小にすることと同じなので、2つの方法は同じ係数を与えます。本文の正規分布の対数尤度で、$\\sum(X_i - \\mu)^2$ を小さくする $\\mu$ を選んだのと同じ形です。`},{id:`est1-16`,question:`連続一様分布 $\\text{Uniform}(0, \\theta)$ の MLE はどれか？`,options:[`$\\min(X_i)$（標本最小値）`,`$\\bar{X}$`,`$2\\bar{X}$`,`$\\max(X_i)$（標本最大値）`],correctAnswer:3,explanation:`尤度 $L(\\theta) = \\theta^{-n}$（$\\theta \\geq \\max(X_i)$ のとき）は $\\theta$ が小さいほど大きくなります。最小の $\\theta$ は $\\max(X_i)$（これより小さくすると最大値のデータが出る確率が0になる）なので MLE は $\\hat{\\theta} = \\max(X_i)$ です。スコア方程式が使えない例として重要です。`}]},{id:`1.15-estimator-props`,updatedAt:`2026-11-26`,title:`推定量の性質：不偏性と一致性`,chapter:6,description:`推定量の良さを測る物差しとして不偏性、平均二乗誤差、一致性を取り上げ、n で割る分散と n−1 で割る分散を図と数で比べます。`,content:`💡 **このモジュールで学ぶこと**

部品の重さを5個測ったら、11、12、13、14、15 g でした。平均13 g からのずれの2乗を足すと $4+1+0+1+4 = 10$ です。

ばらつき（分散）を推定するとき、これを個数の5で割ると2.0、$5-1 = 4$ で割ると2.5です。どちらを答えにすればよいでしょうか。

本当の分散は分からないので、この5個だけでは決められません。そこで、データをとり直して同じ計算をくり返し、答えが平均してどこに来るか、どれだけばらつくかで比べます。

読み終えると、次のことができるようになります。

- $n$ で割る分散と $n-1$ で割る分散を、偏りとばらつきで比べられる
- 偏りのある推定量の方が真の値に近い場合を、数で示せる
- 不偏性と一致性の違いを、例を挙げて説明できる

---

### 1. 推定量を比べる物差し

下の図では、的の中心を真の値 $\\theta$、矢1本を「1回分のデータから計算した推定値 $\\hat{\\theta}$」と見ます。

[[f-darts]]

- **偏り**：推定値の平均（期待値）$E[\\hat{\\theta}]$ が真の値からずれた分。偏りが0（$E[\\hat{\\theta}] = \\theta$）のとき**不偏**と言います。図の上の段です
- ばらつき：推定値の散らばり方。分散 $\\text{Var}(\\hat{\\theta})$ で測ります。図の左の列が小さい方です

不偏でばらつきが最小のもの（左上）を**有効**と言い、続きのページで扱います。

---

### 2. 不偏性と平均二乗誤差

#### n で割るか、n−1 で割るか

冒頭の2.0が $\\hat{\\sigma}^2$、2.5が $S^2$ です。

$$\\hat{\\sigma}^2 = \\frac{1}{n}\\sum_{i=1}^{n}(X_i - \\bar{X})^2$$

$$S^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(X_i - \\bar{X})^2$$

真の値が $\\sigma^2 = 1$ の正規分布から5個とるたびに計算すると、下の図のようにばらつきます。

[[f-variance-estimators]]

$S^2$ の平均はちょうど1で、偏りがありません。そこで $S^2$ を**不偏分散**と呼びます。$\\hat{\\sigma}^2$ の平均は0.80で、小さい方へ偏ります。

#### なぜ n で割ると小さくなるのか

ずれを、真の平均 $\\mu$ ではなく標本平均 $\\bar{X}$ から測るからです。$\\bar{X}$ から測ると、2乗和はどの点から測るより小さくなります。

[[f-nminus1]]

仮に真の平均が $\\mu = 10$ だったとすると、2乗和は $\\mu$ から55、$\\bar{X} = 13$ から10です。差の45は $5 \\times (13-10)^2$ で、一般に次の式が成り立ちます。

$$\\sum (X_i - \\mu)^2 = \\sum (X_i - \\bar{X})^2 + n(\\bar{X} - \\mu)^2$$

$X_i - \\mu = (X_i - \\bar{X}) + (\\bar{X} - \\mu)$ と分けて2乗すると、掛け合わせた項は $\\bar{X}$ からのずれの合計が0なので消えます。独立に同じ分布からとるとして、両辺の期待値をとります。

- 左辺の期待値は $n\\sigma^2$（$\\sigma^2$ が $n$ 個分）
- 右辺の第2項の期待値は $n \\times \\sigma^2/n = \\sigma^2$（$\\bar{X}$ の分散が $\\sigma^2/n$ のため）
- だから第1項 $\\sum (X_i - \\bar{X})^2$ の期待値は $(n-1)\\sigma^2$

$n-1$ で割るとちょうど $\\sigma^2$ になり、$n$ で割ると $\\frac{n-1}{n}\\sigma^2$ にとどまります。$n = 5$ なら図のとおり0.80倍です。

#### 偏りが無い方が、真の値に近いとは限らない

ただし、分布の図で $S^2$ は右へ広くばらついていました。外れ方を偏りとばらつきの両方で測るのが**平均二乗誤差**（MSE）です。

$$\\begin{aligned} \\text{MSE}(\\hat{\\theta}) &= E[(\\hat{\\theta} - \\theta)^2] \\\\ &= \\{E[\\hat{\\theta}] - \\theta\\}^2 + \\text{Var}(\\hat{\\theta}) \\end{aligned}$$

MSE の分散の項は、正規分布なら公式 $\\text{Var}(S^2) = 2\\sigma^4/(n-1)$ で求まります（理由は[標本分布](/stats-pre1/1.12-sampling/)）。

$\\sigma^2 = 1$、$n = 5$ のとき $\\text{Var}(S^2) = 2/4 = 0.50$ です。$\\hat{\\sigma}^2 = \\frac{4}{5}S^2$ なので、その分散は $0.8^2 \\times 0.50 = 0.32$ です。

| | 偏り | 分散 | MSE |
|---|---|---|---|
| $S^2$ | 0 | 0.50 | 0.50 |
| $\\hat{\\sigma}^2$ | $-0.20$ | 0.32 | 0.36 |

偏りのある $\\hat{\\sigma}^2$ の方が、MSE は小さくなりました。偏りの2乗で0.04増えても、分散が0.18減ったからです。

---

### 3. 一致性

#### データを増やせば、真の値に近づくか

データを増やせば、$\\hat{\\sigma}^2$ の偏りは消えるでしょうか。

[[think:データが100個なら、n で割った分散の期待値は真の値の何倍でしょうか。]]$\\frac{99}{100} = 0.99$ 倍で、偏りはほとんど消えます。[[/think]]

$n$ を増やしたとき、推定値が真の値に集まる性質を**一致性**と呼びます。記号では $\\hat{\\theta} \\xrightarrow{p} \\theta$ と書き、どんなに小さな幅を決めても、真の値からその幅以上離れる確率が0に近づくことを表します。

$\\hat{\\sigma}^2$ で確かめます（$\\sigma^2 = 1$）。偏りは $-1/n$、分散は $\\left(\\frac{n-1}{n}\\right)^2 \\cdot \\frac{2}{n-1} = \\frac{2(n-1)}{n^2}$ です。

| $n$ | 偏り | 分散 | MSE |
|---|---|---|---|
| 5 | $-0.20$ | 0.32 | 0.36 |
| 20 | $-0.05$ | 0.095 | 0.098 |
| 100 | $-0.01$ | 0.020 | 0.020 |

幅を $\\varepsilon$ とすると $P(|\\hat{\\theta}-\\theta| \\ge \\varepsilon) \\le \\text{MSE}/\\varepsilon^2$ なので、MSE が0に近づけば離れる確率も0に近づきます（[大数の法則](/stats-pre1/1.11-lln-clt/)と同じ導き方）。$\\hat{\\sigma}^2$ は不偏ではありませんが、一致します。

#### 不偏でも一致しない推定量

逆に、母平均 $\\mu$ を最初の1個 $X_1$ だけで推定すると、$E[X_1] = \\mu$ なので不偏です。けれども $n$ を増やしても1個しか使わないので、ばらつきは縮みません。

[[f-consistency]]

$\\bar{X}$ は $n$ を4倍にするたびに幅が半分になり、真の値に集まります。$X_1$ は広がったままで、一致しません。

#### 冒頭の問いへの答え

冒頭の5個では、偏りを無くしたいなら4で割った2.5、MSE を小さくしたいなら5で割った2.0です。どちらも一致するので、データが多ければ差はほとんど消えます。`,keyFormulas:[{label:`不偏性`,formula:`E[\\hat{\\theta}] = \\theta`},{label:`一致性`,formula:`\\hat{\\theta} \\xrightarrow{p} \\theta \\quad (n \\to \\infty)`},{label:`不偏分散`,formula:`S^2 = \\dfrac{1}{n-1}\\sum_{i=1}^n (X_i - \\bar{X})^2`},{label:`n で割る分散の期待値`,formula:`E[\\hat{\\sigma}^2] = \\dfrac{n-1}{n}\\sigma^2`},{label:`平均二乗誤差`,formula:`\\text{MSE}(\\hat{\\theta}) = \\{E[\\hat{\\theta}] - \\theta\\}^2 + \\text{Var}(\\hat{\\theta})`}],quiz:[{id:`est1-1`,question:`ある推定量を、データをとり直して1000回計算したところ、1000個の平均は真の値とほぼ同じで、値は大きく散らばっていた。この推定量について言えることはどれか？`,options:[`不偏で、しかも分散が最小の有効推定量である`,`偏りがあり、データを増やしても真の値に集まらない`,`不偏だが、ばらつきが大きく有効とは限らない`,`1回分のデータから出した値も、いつも真の値の近くに来る`],correctAnswer:2,explanation:`平均が真の値に一致するのは不偏性（ダーツの図の上の段）です。散らばりが大きいのは右上の「不偏だが有効とは限らない」の形で、もっと分散の小さい不偏推定量があるかもしれません。1回分の値が真の値に近いかは、散らばりが大きい以上、保証されません。`},{id:`est1-2`,question:`母平均 $\\mu$ を、$n$ 個のデータのうち最初の1個 $X_1$ だけで推定するとき、正しいものはどれか？`,options:[`不偏だが、$n$ を増やしても一致しない`,`偏りがあるが、$n$ を増やすと一致する`,`不偏で、$n$ を増やすと一致する`,`偏りがあり、$n$ を増やしても一致しない`],correctAnswer:0,explanation:`$E[X_1] = \\mu$ なので不偏です。けれども $n$ を増やしても1個しか使わないので、ばらつきは $\\sigma^2$ のまま縮まず、一致しません。本文の図のとおり、$n$ 個すべてを使う $\\bar{X}$ なら、$n$ を4倍にするたびに幅が半分になり一致します。`},{id:`est1-17`,question:`不偏性と一致性の関係として正しいものはどれか？`,options:[`一方だけを満たす推定量が、どちらの向きにも存在する`,`2つは同じ性質で、不偏ならば一致し、逆も成り立つ`,`不偏なら必ず一致するが、一致でも不偏とは限らない`,`一致なら必ず不偏だが、不偏でも一致とは限らない`],correctAnswer:0,explanation:`本文の第3節のとおり、$X_1$（最初の1個だけを使う）は平均すると $\\mu$ なので不偏ですが、$n$ を増やしても1個しか使わないので広がったままで、一致しません。逆に、$n$ で割る $\\hat{\\sigma}^2$ は不偏ではありません。しかし偏り $-\\sigma^2/n$ と分散がどちらも0に近づくので MSE も0に近づき、本文のとおり一致します。どちらの向きにも反例があります。`},{id:`est1-23`,question:`分散 $\\sigma^2 = 4$ の正規分布から10個とり、標本平均 $\\bar{X}$ からのずれの2乗和を $n$ で割った $\\hat{\\sigma}^2$ で分散を推定します。$\\hat{\\sigma}^2$ の期待値はいくつか？`,options:[`$4.4$`,`$4.0$`,`$3.6$`,`$0.4$`],correctAnswer:2,explanation:`$n$ で割ると、期待値は $\\sigma^2$ の $\\frac{n-1}{n}$ 倍になります。$\\frac{9}{10}\\times 4 = 3.6$ で、偏りは $-\\sigma^2/n = -0.4$ です。`},{id:`est1-24`,question:`分散 $\\sigma^2 = 2$ の正規分布から11個とるとき、不偏分散 $S^2$ の平均二乗誤差（MSE）はいくつか？ ただし $\\text{Var}(S^2) = 2\\sigma^4/(n-1)$ を使ってよい。`,options:[`$0.40$`,`$0.80$`,`$0.36$`,`$1.60$`],correctAnswer:1,explanation:`$S^2$ は不偏なので偏りは0で、MSE は分散そのものです。$2\\times 2^2/(11-1) = 8/10 = 0.80$ になります。$0.40$ は $\\sigma^4$ の代わりに $\\sigma^2$ を使った値です。`},{id:`est1-25`,question:`同じ設定（$\\sigma^2 = 2$、$n = 11$）で、$n$ で割る $\\hat{\\sigma}^2 = \\frac{10}{11}S^2$ の平均二乗誤差に最も近いものはどれか？`,options:[`$0.80$`,`$0.73$`,`$0.66$`,`$0.69$`],correctAnswer:3,explanation:`偏りは $-\\sigma^2/n = -2/11 \\approx -0.18$、分散は $(10/11)^2 \\times 0.80 \\approx 0.66$ です。MSE は $0.033 + 0.661 \\approx 0.69$ で、不偏分散の $0.80$ より小さくなります。$0.66$ は偏りの2乗を足し忘れた値です。`},{id:`est1-26`,question:`分散 $\\sigma^2 = 3$ の分布から8個とるとき、標本平均からのずれの2乗和 $\\sum (X_i - \\bar{X})^2$ の期待値はいくつか？`,options:[`$24$`,`$18$`,`$21$`,`$3$`],correctAnswer:2,explanation:`$\\sum (X_i-\\mu)^2$ の平均は $n\\sigma^2 = 24$ で、そこから $n(\\bar{X}-\\mu)^2$ の平均 $\\sigma^2 = 3$ が引かれます。$24 - 3 = 21 = (n-1)\\sigma^2$ なので、$n-1 = 7$ で割るとちょうど $\\sigma^2 = 3$ になります。`},{id:`est1-27`,question:`ある推定量の偏りが $0.3$、分散が $0.16$ のとき、平均二乗誤差（MSE）はいくつか？`,options:[`$0.46$`,`$0.25$`,`$0.19$`,`$0.07$`],correctAnswer:1,explanation:`MSE は偏りの2乗と分散の和なので、$0.3^2 + 0.16 = 0.09 + 0.16 = 0.25$ です。$0.46$ は偏りを2乗せずに足した値です。`},{id:`est1-28`,question:`推定量 $\\hat{\\theta}$ の平均二乗誤差が、$n \\to \\infty$ で0に近づくことが分かった。このとき言えることはどれか？`,options:[`$\\hat{\\theta}$ は一致推定量である`,`$\\hat{\\theta}$ は不偏推定量である`,`$\\hat{\\theta}$ は有効推定量である`,`$\\hat{\\theta}$ の分散は $n$ によらない`],correctAnswer:0,explanation:`MSE が0に近づけば、チェビシェフの不等式から、$\\theta$ から一定以上離れる確率も0に近づくので一致します。$n$ で割る分散 $\\hat{\\sigma}^2$ のように、偏りがあっても MSE が0に近づく推定量はあるので、不偏とまでは言えません。`},{id:`est1-29`,question:`母平均 $\\mu$ が分かっている正規分布から $n$ 個とる。分散 $\\sigma^2$ を偏りなく推定する式はどれか？`,options:[`$\\frac{1}{n-1}\\sum (X_i-\\mu)^2$`,`$\\frac{1}{n+1}\\sum (X_i-\\mu)^2$`,`$\\frac{1}{n}\\sum (X_i-\\bar{X})^2$`,`$\\frac{1}{n}\\sum (X_i-\\mu)^2$`],correctAnswer:3,explanation:`本文の式の左辺 $\\sum (X_i-\\mu)^2$ は平均が $n\\sigma^2$ なので、$n$ で割るとちょうど $\\sigma^2$ です。$n-1$ で割るのは、$\\mu$ の代わりに $\\bar{X}$ から測ると、2乗和が平均して $\\sigma^2$ だけ小さくなるからです。$\\mu$ が分かっていれば、この直しは要りません。$\\frac{1}{n}\\sum (X_i-\\bar{X})^2$ は $\\hat{\\sigma}^2$ で、平均は $\\frac{n-1}{n}\\sigma^2$ です。`}]},{id:`1.15b-efficiency-cramer-rao`,updatedAt:`2026-11-26`,title:`推定量の性質：有効性とクラーメル・ラオの下限`,chapter:6,description:`不偏な推定量どうしを分散で比べる有効性と、フィッシャー情報量から分散の下限を与えるクラーメル・ラオの不等式を、正規分布の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

部品を25個測り、重さの母平均 $\\mu$ を推定します。重さは正規分布に従い、標準偏差 $\\sigma$ は1 g と分かっているとします。

標本平均も標本中央値も、期待値が $\\mu$ になり、データを増やせば $\\mu$ に集まります（[推定量の性質：不偏性と一致性](/stats-pre1/1.15-estimator-props/)）。どちらを使えばよいでしょうか。そして、もっと良い推定量は無いのでしょうか。

読み終えると、次のことができるようになります。

- 標本平均と標本中央値のどちらを使うべきかを、分散の比で説明できる
- フィッシャー情報量から不偏推定量の分散の下限（クラーメル・ラオの下限）を計算し、標本平均がそれに届くことを示せる
- 有効推定量、最小分散不偏推定量、ラオ・ブラックウェルの定理の関係を説明できる

---

### 1. 有効性：標本平均と標本中央値を分散で比べる

偏りを許すと、データを見ずにいつも同じ値を答える推定量が、分散0で一番になってしまいます。そこで、不偏な推定量だけを分散で比べます。

25個から求めた標本平均 $\\bar{X}$ の分散は $\\sigma^2/n = 1/25 = 0.04$ です。標本中央値の分散は、$n$ が大きいとき約 $\\pi\\sigma^2/(2n) \\approx 0.063$ です。

[[f-mean-vs-median]]

平均の分散 ÷ 中央値の分散を、中央値の**相対効率**と呼びます。正規分布では $2/\\pi \\approx 0.64$ で平均の方が効率的なので、中央値で同じ分散を得るには、25個ではなく約39個（25 ÷ 0.64）のデータが要ります。

ただし、標本平均がそもそも $\\mu$ に集まらないコーシー分布のように裾の重い分布では、中央値の方が有利です。

---

### 2. 分散の下限：クラーメル・ラオの不等式

#### 平均より分散の小さい不偏推定量はあるか

工夫すれば、0.04より分散の小さい不偏推定量が見つかるでしょうか。どの不偏推定量も下回れない分散の下限が分かれば、探さずに答えられます。

下限を決めるのは、[推定法](/stats-pre1/1.14-estimation/)で見た対数尤度の山の鋭さです。下の図は、同じ25個で、標準偏差が1 g のときと2 g のときの山です。

[[f-info-sharpness]]

山が鋭いほど、候補の値が少しずれただけで対数尤度が大きく下がるので、$\\mu$ を狭く絞り込めます。

#### 鋭さを数にする：フィッシャー情報量

まず1個のデータ $X$ で考えます。密度を $f(X; \\mu)$ とすると、正規分布では $\\log f$ を $\\mu$ で微分したもの、つまり山の傾きは次のとおりです。

$$\\frac{\\partial \\log f(X; \\mu)}{\\partial \\mu} = \\frac{X - \\mu}{\\sigma^2}$$

傾きを真の $\\mu$ の所で見ると、$X$ が $\\mu$ より大きければ正、小さければ負で、平均すると0です。

そこで2乗して平均します。この値が大きいほど、山は鋭いと言えます。

$$I(\\mu) = E\\!\\left[\\frac{(X - \\mu)^2}{\\sigma^4}\\right] = \\frac{\\sigma^2}{\\sigma^4} = \\frac{1}{\\sigma^2}$$

分子の $(X - \\mu)^2$ の期待値は、分散の定義なので $\\sigma^2$ です。

一般の母数 $\\theta$ でも、傾きの2乗の期待値を**フィッシャー情報量** $I(\\theta)$ と呼びます。独立なデータなら対数尤度は足し算なので、$n$ 個分の情報量は $nI(\\theta)$ です。

$$I(\\theta) = E\\!\\left[\\left(\\frac{\\partial \\log f(X; \\theta)}{\\partial \\theta}\\right)^2\\right]$$

#### 不等式と下限

尤度がなめらかで、データのとる範囲が $\\theta$ によらないとき（正規分布は満たします）、$n$ 個の独立なデータからの不偏推定量 $\\hat{\\theta}$ について次が成り立ちます。

$$\\text{Var}(\\hat{\\theta}) \\geq \\frac{1}{n\\,I(\\theta)}$$

これが**クラーメル・ラオの不等式**で、右辺を**クラーメル・ラオの下限**と呼びます。一様分布 $U(0, \\theta)$ はデータの範囲が $\\theta$ で決まるので、この不等式は使えません。

部品25個では、$\\sigma = 1$ なら $I = 1$ で、下限は $1/25 = 0.04$ です。$\\text{Var}(\\bar{X})$ とちょうど等しくなります。

---

### 3. いちばん良い不偏推定量

#### 下限に届けば、それより良いものは無い

$\\bar{X}$ は下限に届いたので、これより分散の小さい不偏推定量はありません。下限に届く不偏推定量を**有効推定量**と呼びます。

不偏推定量の中で分散が最小のものを**最小分散不偏推定量**（MVUE）と呼びます。有効推定量があればそれが MVUE ですが、下限に届く推定量が無い分布でも MVUE はありえます。

#### ラオ・ブラックウェルの定理で改良する

$\\bar{X}$ を思いつかなくても、粗い不偏推定量から改良していける手順が**ラオ・ブラックウェルの定理**です。

[十分統計量](/stats-pre1/1.13-sufficient-stats/)は、データの情報を漏れなくまとめた値で、正規分布の平均なら合計 $\\sum X_i$ です。定理は、十分統計量の値が分かっているとして不偏推定量の期待値をとり直す（条件付き期待値）と、不偏のまま分散が増えないと言います。

最初の1個だけを使う $X_1$ も不偏ですが、分散は $\\sigma^2 = 1$ です。合計が分かっているとき、どの $X_i$ も同じ立場なので、$X_1$ の条件付き期待値は合計を $n$ 等分した $\\bar{X}$ です。これだけで分散は1から0.04に下がり、下限に届く MVUE が得られます。

#### 冒頭の問いへの答え

| 問い | 答え |
|---|---|
| 平均と中央値のどちらか | 標本平均 |
| もっと良い不偏推定量は | 無い。$\\bar{X}$ は下限0.04に届く有効推定量で、MVUE |`,keyFormulas:[{label:`クラーメル・ラオの不等式（n 個の独立なデータ）`,formula:`\\text{Var}(\\hat{\\theta}) \\geq \\dfrac{1}{n\\,I(\\theta)}`},{label:`フィッシャー情報量`,formula:`I(\\theta) = E\\!\\left[\\left(\\dfrac{\\partial \\log f}{\\partial \\theta}\\right)^2\\right]`}],quiz:[{id:`est1-4`,question:`クラーメル・ラオの不等式においてフィッシャー情報量 $I(\\theta)$ が大きいほど推定の精度について正しいものはどれか？`,options:[`一致性が保証されなくなり、$n$ を増やしても集まらない`,`分散の下限が上がり、精密な推定がそれだけ難しくなる`,`分散の下限が下がり、より精密な推定ができうる`,`推定量の期待値が大きくなり、偏りが生じやすくなる`],correctAnswer:2,explanation:`下限は $1/(nI(\\theta))$ なので、$I(\\theta)$ が大きいほど下限は低くなります。本文のとおり、情報量が大きいのは尤度の山が鋭いときで、$\\theta$ を狭く絞り込めます。下限が低いことは「その近くまで分散を小さくできる余地がある」という意味で、期待値や一致性とは関係しません。`},{id:`est1-8`,question:`正規分布で $n$ が大きいとき、標本中央値の相対効率（平均の分散 ÷ 中央値の分散）として正しいものはどれか？`,options:[`$1$ で、平均と中央値の効率は同じ`,`$\\pi/2 \\approx 1.57$ で、中央値の方が効率的`,`$2/\\pi \\approx 0.64$ で、平均の方が効率的`,`$n$ によって変わり、一定の値に近づかない`],correctAnswer:2,explanation:`本文の図のとおり、正規分布では中央値の分散が $n$ が大きいとき約 $\\pi\\sigma^2/(2n)$、平均の分散が $\\sigma^2/n$ です。平均の分散 ÷ 中央値の分散は $2/\\pi \\approx 0.64$ で、1より小さいので平均の方が分散が小さく効率的です。$\\pi/2$ は比を逆向きに割った値です。裾の重い分布では中央値の方が有利になることもあります。`},{id:`est1-9`,question:`クラーメル・ラオ下限を達成する不偏推定量を何と呼ぶか？`,options:[`最尤推定量`,`一致推定量`,`十分統計量`,`有効推定量`],correctAnswer:3,explanation:`クラーメル・ラオの不等式が与える下限 $1/(nI(\\theta))$ をちょうど達成する不偏推定量を「有効推定量（efficient estimator）」と呼びます。正規分布の $\\mu$ に対する $\\bar{X}$ が代表例です。`},{id:`est1-18`,question:`最小分散不偏推定量（MVUE）とはどんな推定量か？`,options:[`すべての推定量の中で分散が最小`,`すべての不偏推定量の中で分散が最小`,`最も計算が簡単な不偏推定量`,`一致性も同時に満たす不偏推定量`],correctAnswer:1,explanation:`MVUE（Minimum Variance Unbiased Estimator）は「不偏性を満たすすべての推定量」の中で分散が最小のものです。クラーメル・ラオの下限に届く不偏推定量（有効推定量）があれば、それが MVUE です。本文のとおり、十分統計量を使って不偏推定量を改良できること（ラオ・ブラックウェルの定理）が、MVUE を探す手がかりになります。`},{id:`est1-21`,question:`$\\sigma^2$ が既知の正規分布 $N(\\mu, \\sigma^2)$ で、$\\mu$ についての1個のデータのフィッシャー情報量 $I(\\mu)$ はどれか？`,options:[`$\\sigma^2$`,`$1/\\sigma^2$`,`$n/\\sigma^2$`,`$\\sigma^2/n$`],correctAnswer:1,explanation:`本文のクラーメル・ラオの不等式の節のとおり、$\\partial \\log f/\\partial \\mu = (x-\\mu)/\\sigma^2$ の2乗の期待値は $\\sigma^2/\\sigma^4 = 1/\\sigma^2$ です。$n/\\sigma^2$ は $n$ 個分の情報量、$\\sigma^2/n$ はそこから出る分散の下限で、$\\text{Var}(\\bar{X})$ と一致します。`},{id:`est1-22`,question:`不偏推定量を改良して最小分散不偏推定量（MVUE）を探す手がかりになる定理はどれか？`,options:[`ネイマン・ピアソンの補題`,`ラオ・ブラックウェルの定理`,`中心極限定理`,`大数の法則`],correctAnswer:1,explanation:`本文の第3節のとおり、十分統計量を使うと不偏のまま分散が増えないこと（ラオ・ブラックウェルの定理）が、MVUE を探す手がかりになります。ネイマン・ピアソンの補題は検定、中心極限定理と大数の法則は標本平均のふるまいについての定理です。`},{id:`est1-20`,question:`$n$ 個の独立なデータのとき、クラーメル・ラオの下限はどうなるか？`,options:[`$1/(n \\cdot I(\\theta))$`,`$1/(\\sqrt{n} \\cdot I(\\theta))$`,`$1/I(\\theta)$（$n$ によらない）`,`$n \\cdot I(\\theta)$`],correctAnswer:0,explanation:`本文のとおり、独立なデータが $n$ 個あると情報も $n$ 倍の $nI(\\theta)$ になり、分散の下限は $1/(nI(\\theta))$ です。正規分布の平均なら $I = 1/\\sigma^2$ で、下限は $\\sigma^2/n$ になり $\\text{Var}(\\bar{X})$ と一致します。標準偏差の下限は $1/\\sqrt{nI(\\theta)}$ で、$1/(\\sqrt{n}\\,I(\\theta))$ はどちらでもありません。`},{id:`est1-30`,question:`$\\sigma^2 = 9$ が既知の正規分布 $N(\\mu, 9)$ から36個とるとき、$\\mu$ の不偏推定量の分散の下限（クラーメル・ラオの下限）はいくつか？`,options:[`$0.50$`,`$4.0$`,`$0.25$`,`$0.0031$`],correctAnswer:2,explanation:`1個の情報量は $I(\\mu) = 1/\\sigma^2 = 1/9$ で、36個なら $36/9 = 4$ です。下限はその逆数の $1/4 = 0.25$ で、$\\text{Var}(\\bar{X}) = 9/36$ と一致します。$0.50$ は標準偏差の下限 $\\sqrt{0.25}$、$4.0$ は逆数をとり忘れた値、$0.0031$ は情報量を $\\sigma^2$ と取り違えた $1/(36 \\times 9)$ です。`},{id:`est1-31`,question:`正規分布で $n$ が大きいとき、標本平均で100個のデータを使った推定と同じ分散を、標本中央値で得るにはおよそ何個のデータが必要か？`,options:[`約64個`,`約100個`,`約157個`,`約314個`],correctAnswer:2,explanation:`中央値の分散は約 $\\pi\\sigma^2/(2n)$ で、同じ $n$ の平均の分散 $\\sigma^2/n$ の約1.57倍です。$\\pi\\sigma^2/(2n) = \\sigma^2/100$ を解くと $n = 50\\pi \\approx 157$ 個になります。64個は比を逆向きに使った値です。`},{id:`est1-32`,question:`一様分布 $U(0, \\theta)$ の $\\theta$ の推定に、クラーメル・ラオの不等式をそのまま当てはめられない理由はどれか？`,options:[`データのとる範囲が $\\theta$ で決まるから`,`一様分布には平均が存在しないから`,`$\\theta$ の不偏推定量が1つも無いから`,`データどうしが独立にならないから`],correctAnswer:0,explanation:`本文のとおり、この不等式は、尤度がなめらかでデータのとる範囲が $\\theta$ によらないことを前提にしています。$U(0, \\theta)$ は範囲が $\\theta$ で決まるので外れます。平均は $\\theta/2$ で存在し、$2\\bar{X}$ のような不偏推定量もあります。`}]},{id:`1.16-ci`,updatedAt:`2026-12-04`,title:`信頼区間：考え方と母平均`,chapter:7,description:`信頼区間の作り方と「95%」の意味を、新薬の数値例とくり返しのシミュレーションで学びます。母標準偏差が分かるときは正規分布、分からないときは t 分布を使います。`,content:`💡 **このモジュールで学ぶこと**

新薬を10人に試したところ、血圧が平均5mmHg下がりました（[標本分布（t 分布）](/stats-pre1/1.12-sampling/)と同じ例です）。では、この薬の本当の効果はどれくらいでしょうか。

この薬を使う人全体で、血圧が下がった量の平均を母平均と呼び、$\\mu$ と書きます。ここで知りたい「本当の効果」は、この母平均のことです。

ただし、別の10人に試せば平均は4mmHgにも7mmHgにもなりうるので、5mmHgをそのまま答えにはできません。

本当の効果が4〜6mmHgの間にあると言えるなら、頼りになる薬です。−2〜12mmHgの間としか言えないなら、効果が無い可能性も、むしろ血圧を上げてしまう可能性も残ります。

そこで、本当の効果 $\\mu$ がありそうな範囲を示して答えます。この範囲を**信頼区間**と呼びます。

読み終えると、次のことができるようになります。

- 標本の平均から、母平均の95%信頼区間を計算できる
- 計算に使う1.96や $t$ の値がどこから来るかを、分布の面積で説明できる
- 「95%」が何の確率なのかを正しく言える
- 区間から何が言えるかを読み取り、区間を狭くするのに必要な人数を見積もれる

---

### 1. 母平均の信頼区間の作り方

まずは、血圧の下がった量のばらつき（母標準偏差）が $\\sigma = 6$ mmHg と分かっているとします。分からない場合は第3節で扱います。

**ステップ1：平均がどれくらい揺れるかを求める**

10人の平均 $\\bar{X}$ は、試す10人を選び直すたびに値が変わります。血圧の下がり方が正規分布に従うなら、$\\bar{X}$ も正規分布に従い、その中心は本当の効果 $\\mu$、標準偏差は $\\sigma/\\sqrt{n}$ です。

新薬の例では、平均の標準偏差は $6/\\sqrt{10} \\approx 1.90$ mmHg です。このように平均の揺れの大きさを表す値を**標準誤差**と呼びます。

正規分布に従わなくても、人数が多ければ[中心極限定理](/stats-pre1/1.11-lln-clt/)により $\\bar{X}$ はほぼ正規分布に従うので、同じ作り方で近似的に区間を作れます。

**ステップ2：選び直した平均のうち95%が入る幅を求める**

正規分布では、中心から標準偏差の1.96倍以内に、全体の95%が入ります。

したがって、10人を選び直して $\\bar{X}$ を何度も計算すると、そのうち95%は $\\mu$ から $1.96 \\times 1.90 \\approx 3.72$ mmHg 以内に入ります。

この1.96のように、標準誤差の何倍をとるかを表す数を、ここでは**倍率**と呼びます。倍率と標準誤差を掛けた3.72を、区間の「片側の幅」と呼ぶことにします。

[[f-ci-z]]

**ステップ3：本当の効果の範囲に直す**

「$\\bar{X}$ が $\\mu$ から3.72以内」と「$\\mu$ が $\\bar{X}$ から3.72以内」は同じことです。そこで、手元の平均5の左右に3.72ずつとった範囲を、本当の効果 $\\mu$ の95%信頼区間とします。

$$5 \\pm 3.72 = [1.28,\\ 8.72]$$

式で書くと次のとおりです。1行目は、10人を選び直したときに95%の回で成り立つ不等式です。これを $\\mu$ について解くと、2行目になります。

$$\\begin{aligned} -1.96 &\\le \\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}} \\le 1.96 \\\\ \\bar{X} - 1.96\\frac{\\sigma}{\\sqrt{n}} &\\le \\mu \\le \\bar{X} + 1.96\\frac{\\sigma}{\\sqrt{n}} \\end{aligned}$$

90%や99%の区間も、倍率を替えるだけで作れます。この方法で作った区間が本当の効果を外す割合を $\\alpha$ と書き、$1-\\alpha$ を**信頼係数**と呼びます（外す割合の意味は、第2節で確かめます）。

倍率は、標準正規分布で右側の面積が $\\alpha/2$ になる点です（上の図では左右に2.5%ずつ残る所）。この点を**上側 $\\alpha/2$ 点**と呼び、$z_{\\alpha/2}$ と書きます。95%なら $z_{0.025} = 1.96$、90%なら $z_{0.05} = 1.645$、99%なら $z_{0.005} = 2.576$ です。

---

### 2. 「95%」は何の確率か

手元の区間 $[1.28,\\ 8.72]$ について、「本当の効果がこの中にある確率は95%」と言いたくなりますが、これは誤りです。

本当の効果 $\\mu$ は、分からないだけで1つに決まった値です。手元の区間が $\\mu$ を含むかどうかは、もう決まっています。

では、95%は何の確率なのでしょうか。下のシミュレーションでは、本当の効果を仮に $\\mu = 4$ mmHg と決めて、10人に試して区間を作ることを20回くり返します。

[[interactive:coverage]]

区間は試すたびに動きますが、$\\mu$ は動きません。「別の10人で、もう20本作る」を何度も押すと、$\\mu$ を含む区間の割合は95%前後に落ち着きます。

つまり「95%信頼区間」の95%は、この作り方で区間を作り続けたときに $\\mu$ を含む割合です。

図のボタンで信頼係数を90%にすると横線が短く、99%にすると長くなります。人数を4倍の40人にすると、横線は半分になります。

もう1つ、「10人のうち95%の人の下がり方が区間に入る」もよくある勘違いです。区間は母平均 $\\mu$ がありそうな範囲で、一人ひとりの値の範囲ではありません。一人ひとりの下がり方は、本当の効果 $\\mu$ の上下12mmHg（$\\sigma$ の2倍）ほどまで散らばります。

---

### 3. $\\sigma$ が分からないとき：$t$ 分布を使う

実際には $\\mu$ と同じく $\\sigma$ も分かりません。そこで、10人のデータから計算した標本標準偏差 $s$ を代わりに使い、標準誤差を $s/\\sqrt{n}$ とします。

新薬の10人では $s = 6$ mmHg だったとします。第1節の $\\sigma$ と同じ値なので、区間の違いは倍率だけです。

では、倍率を1.96のままにすると、どうなるでしょうか。標本標準偏差も標本ごとに揺れるので、小さめに出た回は区間が狭くなりすぎ、本当の効果を外しやすくなります。

下の図は、$s$ を使って区間を作ることをくり返したものです。倍率が1.96のままだと、最初の20本で $\\mu$ を含むのは17本です。

[[interactive:coverage-s]]

そこで倍率を広げます。「2.262 に広げる」を押すと、同じ20本のうち19本が $\\mu$ を含むようになります。

「別の10人で、もう20本作る」を何度も押すと、1.96のままでは含む割合が約92%で95%に届かず、2.262なら95%前後に落ち着きます。

この2.262は、$t$ 分布から決まります。第1節の式の $\\sigma$ を標本標準偏差 $S$ に替えた量 $(\\bar{X}-\\mu)/(S/\\sqrt{n})$ は、母集団が正規分布なら自由度 $n-1$ の $t$ 分布に従います。$S$ は標本ごとに揺れる量で、この10人で得た値が $s$ です（[標本分布](/stats-pre1/1.12-sampling/)）。

$t$ 分布は正規分布より裾が厚いので、右側の面積が2.5%になる点は、1.96より外側になります。

[[interactive:t]]

10人なら自由度は $10-1 = 9$ で、図のとおり、右側の面積が2.5%になる点は2.262です。この点が倍率で、記号では $t_{0.025}(9)$、一般には $t_{\\alpha/2}(n-1)$ と書きます。

$$\\begin{aligned} 5 \\pm 2.262 \\times \\frac{6}{\\sqrt{10}} &\\approx 5 \\pm 4.29 \\\\ &= [0.71,\\ 9.29] \\end{aligned}$$

$\\sigma$ が分かっていたときの $[1.28,\\ 8.72]$ より、少し広くなりました。

人数が多いほど $S$ が $\\sigma$ から外れにくいので、図のスライダーで自由度を大きくすると倍率は1.96に近づきます。自由度4（5人）なら2.776、自由度24（25人）なら2.064、自由度49（50人）なら2.010です。

---

### 4. 新薬の効果はどれくらいか

最初の問いに戻ります。新薬の効果の95%信頼区間は $[0.71,\\ 9.29]$ mmHg でした。

区間は0を含まないので、「効果が無い」とは考えにくいです。冒頭の「−2〜12」のように、効果が無い可能性が残る場合とは違います。

一方で、冒頭の「4〜6」ほど狭くはなく、1mmHgほどの小さな効果も、9mmHgほどの大きな効果もありえます。

では、効果の大きさまで絞るには、次の試験を何人で行えばよいでしょうか。

[[think:10人ではなく40人に試したら、区間の幅はどうなるでしょうか。]]標準誤差は $6/\\sqrt{40} \\approx 0.95$ と半分になり、$t$ の倍率も2.262から2.023に下がるので、区間の幅は10人のときの約0.45倍です。ただ、片側の幅は約1.9で、まだ「4〜6」ほど狭くはありません。[[/think]]

人数を決めるときは、$s = 6$ を $\\sigma$ の見当にし、倍率は1.96で近似します（人数が多ければ $t$ の倍率もほぼ同じ）。

片側の幅を $w$ 以下にするには、$1.96\\sigma/\\sqrt{n} \\le w$ を解いた $n \\ge (1.96\\sigma/w)^2$ の人数が必要です。冒頭の「4〜6」のように片側の幅を1mmHg以下にするなら、$(1.96 \\times 6)^2 \\approx 138.3$ なので139人です。

比率や分散の信頼区間も、使う分布を替えて同じ考え方で作ります（続きの[信頼区間：母比率と母分散](/stats-pre1/1.16b-ci-proportion-variance/)）。`,keyFormulas:[{label:`母平均の区間（母標準偏差が分かる）`,formula:`\\bar{X} \\pm z_{\\alpha/2} \\cdot \\dfrac{\\sigma}{\\sqrt{n}}`},{label:`母平均の区間（母標準偏差が分からない）`,formula:`\\bar{X} \\pm t_{\\alpha/2}(n-1) \\cdot \\dfrac{S}{\\sqrt{n}}`}],quiz:[{id:`ci1-1`,question:`$n=25$、$\\bar{x}=50$、$\\sigma=10$ が分かっているとき、$z_{0.025}=1.96$ として、母平均の95%信頼区間はどれですか。`,options:[`$[48.04,\\, 51.96]$`,`$[40,\\, 60]$`,`$[49,\\, 51]$`,`$[46.08,\\, 53.92]$`],correctAnswer:3,explanation:`標準誤差は $\\sigma/\\sqrt{n} = 10/5 = 2$、片側の幅は $1.96 \\times 2 = 3.92$ です。よって $[50-3.92,\\, 50+3.92] = [46.08,\\, 53.92]$ です。$[48.04,\\, 51.96]$ は、標準誤差を掛け忘れて1.96だけを足し引きした区間です。`},{id:`ci1-2`,question:`$\\sigma$ が分からないとき、母平均の信頼区間で $t$ 分布を使う理由はどれですか。`,options:[`標本ごとに揺れる $S$ を $\\sigma$ の代わりに使うと、$(\\bar{X}-\\mu)/(S/\\sqrt{n})$ の分布の裾が厚くなるから`,`$n$ が小さいときは、母集団が正規分布でも標本平均が正規分布に従わないから`,`$t$ 分布を使うと区間が狭くなり、同じ $n$ でも推定の精度が上がるから`,`母集団が正規分布でなくても、どんな $n$ でも正確な95%の区間が作れるから`],correctAnswer:0,explanation:`$\\sigma$ の代わりに $S$ を使うと、$S$ 自体が標本ごとに揺れるので、標準化した量は正規分布より裾の厚い $t$ 分布に従います。そのため、右側の面積が2.5%になる点が1.96より大きくなり（10人なら2.262）、区間は広がります。母集団が正規分布なら、標本平均は $n$ によらず正規分布に従います。`},{id:`ci1-3`,question:`「95%信頼区間」の正しい解釈はどれですか。`,options:[`手元の1つの区間の中に、本当の効果（母平均 $\\mu$）が入っている確率が95%`,`同じ手順で区間を作り直すと、その95%が本当の効果 $\\mu$ を含む`,`標本のデータのうち95%が、この区間の中に収まる`,`標本を取り直すと、標本平均の95%がこの区間に入る`],correctAnswer:1,explanation:`本当の値 $\\mu$ は動かないので、手元の1つの区間は $\\mu$ を含むか含まないかのどちらかです。95%は、区間を作る手順をくり返したときに $\\mu$ を含む区間の割合です（シミュレーションを何度もくり返したときの青の割合）。データの95%が入る範囲は区間よりずっと広く、取り直した標本平均は手元の $\\bar{x}$ ではなく $\\mu$ を中心に散らばります。`},{id:`ci1-32`,question:`自由度9の $t$ 分布で、95%信頼区間の倍率 $t_{0.025}(9) = 2.262$ はどんな点ですか。`,options:[`$t$ 分布で右側の面積が5%になる点`,`$t$ 分布で右側の面積が2.5%になる点`,`標準正規分布で右側の面積が2.5%になる点`,`$t$ 分布で左側の面積が2.5%になる点`],correctAnswer:1,explanation:`外す割合5%を左右に2.5%ずつ振り分けるので、倍率は自由度9の $t$ 分布で右側の面積が2.5%になる点（上側2.5%点）です。$t$ 分布は裾が厚いので、標準正規分布の1.96より外側の2.262になります。右側5%の点は1.833で、90%の区間の倍率です。左側2.5%の点は $-2.262$ です。`},{id:`ci1-12`,question:`$\\sigma$ が分かっているとき、母平均の信頼区間の幅と $n$ の関係として正しいものはどれですか。`,options:[`$n$ に反比例して狭くなる（$n$ が4倍になると幅は4分の1）`,`$n$ に関係なく一定（幅は $\\sigma$ だけで決まる）`,`$n$ に比例して広くなる（データが増えると散らばる）`,`$\\sqrt{n}$ に反比例して狭くなる（$n$ が4倍で幅は半分）`],correctAnswer:3,explanation:`片側の幅は $z_{\\alpha/2}\\,\\sigma/\\sqrt{n}$ なので、幅は $1/\\sqrt{n}$ に比例します。$n$ を4倍にすると $\\sqrt{n}$ は2倍で、幅は半分です。幅を半分にするには、4倍のデータが要ります。`},{id:`ci1-31`,question:`90%信頼区間の倍率 $z_{0.05}$ は、標準正規分布のどんな点ですか。`,options:[`右側の面積が10%になる点`,`右側の面積が5%になる点`,`右側の面積が2.5%になる点`,`右側の面積が0.5%になる点`],correctAnswer:1,explanation:`区間が外す割合 $\\alpha = 0.10$ を左右に半分ずつ分けるので、右側の面積は $\\alpha/2 = 5\\%$ です。その点が1.645です。右側10%の1.282を使うと、両側で20%を外す80%の区間になります。1.96は95%、2.576は99%の倍率です。`},{id:`ci1-21`,question:`正規分布に従う母集団から25個とり、$\\bar{x}=20$、標本標準偏差 $s=5$ を得ました。母平均の95%信頼区間はどれですか（$t_{0.025}(24)=2.064$）。`,options:[`$[18.04,\\ 21.96]$`,`$[17.94,\\ 22.06]$`,`$[19.59,\\ 20.41]$`,`$[9.68,\\ 30.32]$`],correctAnswer:1,explanation:`標準誤差は $s/\\sqrt{n} = 5/5 = 1$、片側の幅は $2.064 \\times 1 = 2.064$ で、$[17.94,\\ 22.06]$ です。1.96 を使うと $[18.04,\\ 21.96]$ で狭すぎ、$s/n$ を使うと $[19.59,\\ 20.41]$、$\\sqrt{n}$ で割り忘れると $[9.68,\\ 30.32]$ になります。`},{id:`ci1-22`,question:`$\\sigma=10$ が分かっている母集団で、母平均の95%信頼区間の片側の幅を1以下にしたいとき、少なくとも何個のデータが要りますか（$z_{0.025}=1.96$）。`,options:[`196個`,`100個`,`385個`,`20個`],correctAnswer:2,explanation:`片側の幅は $1.96 \\times 10/\\sqrt{n}$ なので、$1.96 \\times 10/\\sqrt{n} \\le 1$ を解くと $\\sqrt{n} \\ge 19.6$、$n \\ge 384.16$ です。個数は整数なので385個です。196個では片側の幅が $19.6/14 = 1.4$ となり、1を超えます。`},{id:`ci1-23`,question:`新薬の例（$\\bar{x}=5$、$\\sigma=6$、$n=10$）で、母平均の99%信頼区間はどれですか（$z_{0.005}=2.576$）。`,options:[`$[1.28,\\ 8.72]$`,`$[3.45,\\ 6.55]$`,`$[-10.46,\\ 20.46]$`,`$[0.11,\\ 9.89]$`],correctAnswer:3,explanation:`標準誤差は $6/\\sqrt{10} \\approx 1.90$、片側の幅は $2.576 \\times 1.90 \\approx 4.89$ で、$[0.11,\\ 9.89]$ です。95%の区間 $[1.28,\\ 8.72]$ より広くなります。$\\sigma$ を $\\sqrt{n}$ で割らずに使うと $[-10.46,\\ 20.46]$ で、一人ひとりの下がり方の散らばりに近い幅です。$\\sqrt{n}$ でなく $n$ で割ると $[3.45,\\ 6.55]$ と狭くなりすぎます。`},{id:`ci1-24`,question:`新薬の例で、効果（下がり方の母平均 $\\mu$）の95%信頼区間 $[0.71,\\ 9.29]$ を得ました。この区間から言えることはどれですか。`,options:[`区間が0を含まないので、効果が無いとは考えにくい`,`区間が0を含まないので、効果は5 mmHg 前後だとはっきり分かる`,`区間が5を含むので、本当の効果がちょうど5 mmHg だと確かめられた`,`区間の幅が広いので、効果が有るとも無いとも言えない`],correctAnswer:0,explanation:`0を含まない区間なので、「効果が無い」は考えにくいと言えます。ただし区間は0.71から9.29まで広く、効果の大きさは絞れません。5を含むことは、5もありうる値の1つだというだけです。幅が広くても、0を含まないことからは「効果が無いとは考えにくい」と言えます。`}]},{id:`1.16b-ci-proportion-variance`,updatedAt:`2026-11-25`,title:`信頼区間：母比率と母分散`,chapter:7,description:`母比率と母分散の信頼区間を、出口調査とボルトの数値例と図で計算します。人数が少ないときの正確法と、必要な人数の見積もりも扱います。`,content:`💡 **このモジュールで学ぶこと**

[信頼区間：考え方と母平均](/stats-pre1/1.16-ci/)では、標準誤差に倍率を掛けて、母平均の区間を作れるようになりました。けれども、出口調査の得票率のように「何人中何人」と数えたデータや、工程のばらつきそのものを知りたいときは、同じ式をそのままは使えません。

比率では、標準誤差の式に知りたい母比率そのものが入り、人数が少ないと正規分布の近似も崩れます。分散では「推定値 $\\pm$ 幅」の形にならず、区間が左右対称になりません。

読み終えると、次のことができるようになります。

- 標本比率から母比率の95%信頼区間を計算し、必要な人数を見積もれる
- 人数が少ないときに、二項分布から正確法で区間を作れる
- カイ二乗分布の上側の点2つから、母分散の信頼区間を作れる

比率は母平均と同じく推定値 $\\pm$ 倍率 $\\times$ 標準誤差で、分散はカイ二乗分布に従う量を不等式で挟んで解きます。

---

### 1. 母比率の信頼区間

選挙の出口調査で1000人に聞いたところ、520人が候補者Aに投票していました（標本比率 $\\hat{p} = 0.52$）。Aの得票率 $p$ は過半数と言えるでしょうか。

Aに投票した人数は二項分布に従います。人数 $n = 1000$ は十分に大きいので、$\\hat{p}$ は平均 $p$、分散 $p(1-p)/n$ の正規分布で近似できます（[大数の法則と中心極限定理](/stats-pre1/1.11-lln-clt/)）。目安は $n\\hat{p}$ と $n(1-\\hat{p})$ がともに5以上です。

標準誤差の中の $p$ は分からないので、代わりに $\\hat{p}$ を入れます。

$$\\begin{aligned} \\hat{p} &\\pm z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\\\ &= 0.52 \\pm 1.96 \\sqrt{\\frac{0.52 \\times 0.48}{1000}} \\\\ &= 0.52 \\pm 1.96 \\times 0.0158 = [0.489,\\ 0.551] \\end{aligned}$$

区間は0.5をまたぐので、この調査だけでは過半数とは言い切れません。区間がまるごと0.5より上に収まれば、過半数と言えます。

[[think:同じ52%でも、4000人に聞いていたら過半数と言えるでしょうか。]]標準誤差は $\\sqrt{0.52 \\times 0.48/4000} = 0.0079$、区間は $[0.505,\\ 0.535]$ で、0.5より上なので過半数と言えます（下の図）。[[/think]]

[[f-ci-prop-n]]

#### 何人に聞けば足りるか

では、片側の幅を3%以内にするには、何人に聞けばよいでしょうか。調査の前は $\\hat{p}$ が分からないので、幅が最も広くなる場合で見積もります。

$p(1-p)$ は $p = 0.5$ のとき最大の0.25です。$1.96\\sqrt{0.25/n} \\le 0.03$ を解くと $n \\ge 1067.1$ で、切り上げて1068人です。

#### 人数が少ないとき：正確法

人数が少ないときや、$p$ が0や1に近いときは、正規分布の近似が合いません。新しい薬を20人に試して、副作用が出た人が0人だったとします。$\\hat{p} = 0$ で、上の式の幅は0になってしまいます。

このときは、二項分布から直接区間を作る**正確法**（クロッパー・ピアソン法）を使います。上側では「今の人数以下」、下側では「今の人数以上」になる確率が2.5%を切る $p$ を外します。上下で合わせて5%を外すので、残りが95%の区間です。

20人中0人になる確率は $(1-p)^{20}$ です。これがちょうど2.5%になる $p$ が上の端で、$(1-p)^{20} = 0.025$ を解くと $p \\approx 0.168$ です。

[[f-ci-exact]]

下側では、どの $p$ でも「0人以上」になる確率は1なので、外す $p$ がありません。下の端は0で、区間は $[0,\\ 0.168]$ です。

---

### 2. 母分散の信頼区間

[標本分布：カイ二乗分布と t 分布](/stats-pre1/1.12-sampling/)で扱ったボルトの例に戻ります。直径の標準偏差が0.05 mm に保たれているはずの工程で、10本を測ると $s = 0.07$ mm でした。

ばらつきは本当に増えたのでしょうか。母分散 $\\sigma^2$ の区間を作り、$0.05^2 = 0.0025$ が入るかどうかで考えます。

母集団が正規分布なら、$9S^2/\\sigma^2$ は自由度9のカイ二乗分布に従います（一般には $(n-1)S^2/\\sigma^2$ が自由度 $n-1$）。$S^2$ は測り直すたびに変わる不偏分散で、この10本で得た値が $s^2$ です。自由度9のカイ二乗分布の中央95%は2.70から19.02です。

[[f-ci-chi2]]

$$2.70 \\le \\frac{9s^2}{\\sigma^2} \\le 19.02$$

[[think:$\\sigma^2$ の区間の左の端になるのは、$9s^2$ を2.70 と19.02 のどちらで割った値でしょうか。]]19.02 で割った値です。$\\sigma^2$ は分母にあるので、大きい数で割った方が小さくなります。[[/think]]

上の不等式を $\\sigma^2$ について解きます。まず各辺の逆数をとります。正の数どうしでは、逆数をとると大小が入れ替わるので、左右も入れ替えて書きます。

$$\\frac{1}{19.02} \\le \\frac{\\sigma^2}{9s^2} \\le \\frac{1}{2.70}$$

各辺に $9s^2 = 9 \\times 0.07^2 = 0.0441$ を掛けます。

$$\\begin{aligned} \\frac{9s^2}{19.02} &\\le \\sigma^2 \\le \\frac{9s^2}{2.70} \\\\ 0.00232 &\\le \\sigma^2 \\le 0.0163 \\end{aligned}$$

[[f-ci-chi2-flip]]

右の端は $s^2$ の $9/2.70 = 3.3$ 倍、左の端は $9/19.02 = 0.47$ 倍で、区間は左右対称になりません。

最初の問いに戻ります。保たれているはずの $\\sigma^2 = 0.0025$ は区間に入るので、この両側95%の区間だけでは、ばらつきが増えたとは言い切れません。$\\sigma$ に直すと $[0.048,\\ 0.128]$ mm で、0.05 mm は左の端のすぐ内側です。増えたかどうかだけを問う片側の見方は、[分散の検定](/stats-pre1/1.18d-variance-tests/)で扱います。

一般の式は次のとおりです。

$$\\left[\\frac{(n-1)S^2}{\\chi^2_{\\alpha/2}(n-1)},\\ \\frac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}(n-1)}\\right]$$

大きい方の点 $\\chi^2_{\\alpha/2}(n-1)$（上側 $\\alpha/2$ 点、19.02）で割ると区間の左の端に、小さい方の点 $\\chi^2_{1-\\alpha/2}(n-1)$（上側 $1-\\alpha/2$ 点、2.70）で割ると右の端になります。`,keyFormulas:[{label:`母比率の区間`,formula:`\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}`},{label:`母分散の区間`,formula:`\\left[\\dfrac{(n-1)S^2}{\\chi^2_{\\alpha/2}(n-1)},\\; \\dfrac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}(n-1)}\\right]`}],quiz:[{id:`ci1-4`,question:`母比率 $p$ の信頼区間 $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\hat{p}(1-\\hat{p})/n}$ の理論的根拠はどれか？`,options:[`二項分布が、$p$ の値によらず左右対称な形をしていること`,`超幾何分布を使った、近似を使わない正確な計算`,`$n$ が大きいとき、標本比率が正規分布で近似できること`,`事前分布から求めた、$p$ の事後分布の幅`],correctAnswer:2,explanation:`成功の数は二項分布に従い、$n$ が大きいと中心極限定理から $\\hat{p}$ は平均 $p$、分散 $p(1-p)/n$ の正規分布に近づきます。この近似が式の根拠なので、$n$ が小さいときや $p$ が0・1に近いときは合わず、二項分布から直接作る正確法（クロッパー・ピアソン法）を使います。二項分布は $p = 0.5$ のとき以外は左右対称ではありません。`},{id:`ci1-5`,question:`母分散の信頼区間で、カイ二乗分布の両端の点を別々に求める理由はどれか？`,options:[`2つの標本の分散を比べるので、自由度が2つあるから`,`正規分布より裾が厚いので、端の点を大きくとる必要があるから`,`分散は負にならないので、左の端だけを0に近づけて補正するから`,`$(n-1)S^2/\\sigma^2$ が従う分布が、左に寄った非対称な形だから`],correctAnswer:3,explanation:`正規母集団では $(n-1)S^2/\\sigma^2$ が自由度 $n-1$ のカイ二乗分布に従います。この分布は0以上で山が左に寄り、右に裾を引くので、中央95%の両端（$n = 10$ なら2.70と19.02）は山から等しい距離になりません。そのため両端の点を別々に求めます。2つの分散を比べるときに使うのは F 分布です。`},{id:`ci1-13`,question:`母比率 $p$ の見当がつかないとき、信頼区間の幅が最大になる $\\hat{p}$ の値はどれか？`,options:[`$\\hat{p} = 0.5$`,`$\\hat{p} = 1$`,`$\\hat{p}$ の値によらず一定`,`$\\hat{p} = 0$`],correctAnswer:0,explanation:`標準誤差 $\\sqrt{\\hat{p}(1-\\hat{p})/n}$ は $\\hat{p}(1-\\hat{p})$ が最大のとき最大です。$f(p)=p(1-p)$ は $p=0.5$ で最大（$= 0.25$）になります。$p$ の見当がつかないまま何人に聞くかを決めるときは、幅が最も広くなる $p=0.5$ を入れておけば、実際の幅がそれより広くなることはありません。`},{id:`ci1-14`,question:`正規母集団から16個とり、不偏分散 $s^2 = 4$ を得た。母分散 $\\sigma^2$ の95%信頼区間はどれか（自由度15のカイ二乗分布の上側2.5%点は27.49、上側97.5%点は6.26）？`,options:[`$[2.33,\\ 10.22]$`,`$[2.18,\\ 9.58]$`,`$[0.15,\\ 0.64]$`,`$[2.18,\\ 5.82]$`],correctAnswer:1,explanation:`$(n-1)s^2 = 15 \\times 4 = 60$ を、大きい方の点27.49で割ると左の端 $2.18$、小さい方の点6.26で割ると右の端 $9.58$ です。$n s^2 = 64$ を使うと $[2.33,\\ 10.22]$、$(n-1)$ を掛け忘れると $[0.15,\\ 0.64]$ になります。区間は $s^2 = 4$ を中心に左右対称になりません。`},{id:`ci1-25`,question:`400人に聞いて80人が「はい」と答えた（$\\hat{p}=0.2$）。母比率の95%信頼区間はどれか？`,options:[`$[0.180,\\ 0.220]$`,`$[0.167,\\ 0.233]$`,`$[0.161,\\ 0.239]$`,`$[0.122,\\ 0.278]$`],correctAnswer:2,explanation:`標準誤差は $\\sqrt{0.2 \\times 0.8/400} = 0.02$、片側の幅は $1.96 \\times 0.02 = 0.039$ で、$[0.161,\\ 0.239]$ です。係数を1にすると $[0.180,\\ 0.220]$、1.645 にすると90%の区間 $[0.167,\\ 0.233]$、$n=100$ で計算すると $[0.122,\\ 0.278]$ になります。`},{id:`ci1-26`,question:`比率がいくつになるか見当がつかない調査で、95%信頼区間の片側の幅を2%以内にしたい。少なくとも何人に聞けばよいか？`,options:[`1068人`,`2401人`,`9604人`,`601人`],correctAnswer:1,explanation:`$\\hat{p}(1-\\hat{p})$ の最大値0.25を使い、$1.96\\sqrt{0.25/n} \\le 0.02$ を解くと $n \\ge (1.96/0.02)^2 \\times 0.25 = 2401$ です。1068人は3%、601人は4%、9604人は1%のときの人数です。幅を半分にするには、4倍の人数が要ります。`},{id:`ci1-27`,question:`30人に聞いて、「はい」と答えた人が0人だった。正確法で作る母比率の95%信頼区間はどれか（両側で2.5%ずつ）？`,options:[`$[0,\\ 0]$`,`$[0,\\ 0.025]$`,`$[0,\\ 0.033]$`,`$[0,\\ 0.116]$`],correctAnswer:3,explanation:`下の端は0です。上の端は「30人中0人」の確率 $(1-p)^{30}$ が0.025になる $p$ で、$p = 1 - 0.025^{1/30} \\approx 0.116$ です。正規近似の式では幅が0になり $[0,\\ 0]$ という意味のない区間になります。`},{id:`ci1-28`,question:`正規母集団から21個とり、不偏分散 $s^2 = 2$ を得た。母分散 $\\sigma^2$ の95%信頼区間はどれか（自由度20のカイ二乗分布の上側2.5%点は34.17、上側97.5%点は9.59）？`,options:[`$[1.17,\\ 4.17]$`,`$[1.23,\\ 4.38]$`,`$[0.06,\\ 0.21]$`,`$[1.08,\\ 2.04]$`],correctAnswer:0,explanation:`$(n-1)s^2 = 20 \\times 2 = 40$ を、大きい方の点34.17で割ると左の端 $1.17$、小さい方の点9.59で割ると右の端 $4.17$ です。$ns^2 = 42$ を使うと $[1.23,\\ 4.38]$、$(n-1)$ を掛け忘れると $[0.06,\\ 0.21]$ です。$[1.08,\\ 2.04]$ は正しい区間の平方根で、$\\sigma$ の区間にあたります。`},{id:`ci1-29`,question:`次のうち、正規近似の式 $\\hat{p} \\pm 1.96\\sqrt{\\hat{p}(1-\\hat{p})/n}$ を使ってよいのはどれか。目安は $n\\hat{p}$ と $n(1-\\hat{p})$ がともに5以上であることです。`,options:[`$n=20$、$\\hat{p}=0.1$`,`$n=200$、$\\hat{p}=0.1$`,`$n=50$、$\\hat{p}=0.04$`,`$n=1000$、$\\hat{p}=0.003$`],correctAnswer:1,explanation:`$n\\hat{p}$ を計算すると、順に2、20、2、3です。5以上なのは $n=200$、$\\hat{p}=0.1$ だけです。$n=1000$ のように人数が多くても、比率が0に近いと「はい」の人数が少ないので、正確法を使います。`},{id:`ci1-30`,question:`出口調査（1000人中520人、標準誤差0.0158）で、母比率の99%信頼区間はどれか（$z_{0.005}=2.576$）？`,options:[`$[0.489,\\ 0.551]$`,`$[0.494,\\ 0.546]$`,`$[0.504,\\ 0.536]$`,`$[0.479,\\ 0.561]$`],correctAnswer:3,explanation:`片側の幅は $2.576 \\times 0.0158 = 0.041$ で、区間は $[0.479,\\ 0.561]$ です。95%の区間 $[0.489,\\ 0.551]$ より広く、やはり0.5をまたぐので過半数とは言い切れません。$[0.494,\\ 0.546]$ は90%、$[0.504,\\ 0.536]$ は係数1の区間です。`}]},{id:`1.17-ci-advanced`,updatedAt:`2026-11-23`,title:`信頼区間：2つの平均の差・ウェルチの方法・対応のあるデータ`,chapter:7,description:`2つの平均の差の信頼区間をウェルチの方法とプール分散で計算し、同じ人を前後で測ったデータを差にして区間を作る方法を、パンの重さと血圧の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

[信頼区間：考え方と母平均](/stats-pre1/1.16-ci/)と[信頼区間：母比率と母分散](/stats-pre1/1.16b-ci-proportion-variance/)では、1つの集団の平均、比率、分散を幅で答えました。実際の調査では「AとBで平均に差はあるか、あるならどれくらいか」を知りたいことがよくあります。ここでは2つの平均を比べる区間を作ります。比率の差・分散の比・片側の限界は、[信頼区間：比率の差・分散の比・片側信頼限界・被覆確率](/stats-pre1/1.17b-ci-ratio-onesided/)で扱います。読み終えると、次の3つができるようになります。

1. 2つの平均の差の95%信頼区間を、ウェルチの方法で計算できる
2. 等分散を仮定してよいかで、プール分散とウェルチの方法を選べる
3. 同じ人を2回測ったデータを差にして、区間が狭くなる理由を言える

---

### 1. 2つの平均の差：どれくらい違うか

2つの工場で同じパンを作っています。それぞれ30個を量ると、工場Aは平均 $\\bar{x}_1 = 50.0$ g・標準偏差 $s_1 = 2.5$ g、工場Bは平均 $\\bar{x}_2 = 48.0$ g・標準偏差 $s_2 = 1.5$ g でした（説明のための数字）。重さの差 $\\mu_1 - \\mu_2$ はどの範囲と言えるでしょうか。

標本平均の差 $\\bar{x}_1 - \\bar{x}_2 = 2.0$ g が中心です。幅を決めるのは差の標準誤差で、2つの標本が独立なら、差の分散はそれぞれの分散の和になります。

$$\\begin{aligned} \\text{SE} &= \\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}} \\\\ &= \\sqrt{\\frac{6.25}{30} + \\frac{2.25}{30}} = \\sqrt{0.208 + 0.075} = 0.532 \\end{aligned}$$

[[f-ci-diff]]

1.96 の代わりに $t$ 分布の点を使いますが、SE に2つの $s$ が混ざるので $t$ 分布にぴったりは従いません。自由度は小さい方の $n-1$ と合計の $n_1+n_2-2$ の間に入り、次の式（ウェルチ・サタースウェイトの近似）で決めます。

$$\\nu \\approx \\frac{(s_1^2/n_1 + s_2^2/n_2)^2}{\\dfrac{(s_1^2/n_1)^2}{n_1-1} + \\dfrac{(s_2^2/n_2)^2}{n_2-1}}$$

数を入れると $\\nu = 0.0802 / (0.001496 + 0.000194) \\approx 47.5$ です。整数の表しかないときは、切り捨てた47を使います（自由度が小さいほど $t$ の点が大きくなり、区間が広くなり、真の差を外しにくい側に動くため）。$t_{0.025}(47) = 2.012$ なので、区間は次のとおりです。

$$\\begin{aligned} (\\bar{x}_1 - \\bar{x}_2) &\\pm t_{\\alpha/2}(\\nu)\\,\\text{SE} \\\\ &= 2.0 \\pm 2.012 \\times 0.532 = [0.93,\\ 3.07] \\end{aligned}$$

区間は0を含まないので、工場Aのパンは0.93〜3.07 g 重いと言えます。この区間の作り方を**ウェルチの方法**と呼びます。

---

### 2. 等分散を仮定してよいか

第1節は2つの分散を別々に使いました。母分散が等しい（$\\sigma_1^2 = \\sigma_2^2$）と分かっているなら、1つにまとめて使えます。自由度が増え、$t$ の点が小さくなります。まとめた分散を**プール分散**と呼び、自由度で重みをつけた平均です。

$$S_p^2 = \\frac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1+n_2-2}$$

$$\\begin{aligned} &(\\bar{X}_1 - \\bar{X}_2) \\\\ &\\pm t_{\\alpha/2}(n_1+n_2-2)\\, S_p \\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}} \\end{aligned}$$

自由度は、2つの平均を推定した分の2を引いた $n_1+n_2-2$ です。パンの例では $S_p^2 = 4.25$ で、2つの工場の個数が同じなので標準誤差はウェルチと同じ0.532、区間も $[0.93,\\ 3.07]$ でほとんど変わりません。

違いが出るのは、**個数も分散も違う**ときです。工場Aを10個（$s_1 = 4$）、工場Bを40個（$s_2 = 1$）量ったとします。

| | プール | ウェルチ |
|---|---|---|
| 標準誤差 | 0.69 | 1.27 |
| 自由度 | 48 | 9.3 |
| 被覆確率（真の差を含む割合） | 約70% | 約95% |

個数の多い工場Bの小さな分散がプール分散を引き下げ、標準誤差を半分近くに見積もってしまいます。最後の行は、この設定で区間を作ることをコンピュータで2万回くり返して数えた割合です。

- 等分散かどうか分からないときはウェルチを使う。等分散が正しいときも、ウェルチの区間はわずかに広いだけで済む
- 等分散かどうかを先に確かめてから方法を選ぶやり方は、勧められない（[分散の検定](/stats-pre1/1.18d-variance-tests/)）

---

### 3. 同じ人を2回測ったら：対応のあるデータ

6人に新しい薬を飲んでもらい、飲む前と後の血圧を測りました（説明のための数字）。

| 人 | 前 | 後 | 下がり幅 $d$ |
|---|---|---|---|
| 1 | 150 | 144 | 6 |
| 2 | 138 | 135 | 3 |
| 3 | 162 | 154 | 8 |
| 4 | 145 | 141 | 4 |
| 5 | 170 | 163 | 7 |
| 6 | 155 | 150 | 5 |

「前」と「後」は同じ人を測っているので、独立な2つの標本ではありません。このようなデータを**対応のあるデータ**と呼びます。人ごとに差 $d_i$ をとると、1標本の問題になります。

[[f-paired]]

下がり幅の平均は $\\bar{d} = 5.5$、標準偏差は $s_d = 1.87$ です。1標本の $t$ 区間を当てはめます。

$$\\begin{aligned} \\bar{d} &\\pm t_{\\alpha/2}(n-1)\\,\\frac{s_d}{\\sqrt{n}} \\\\ &= 5.5 \\pm 2.571 \\times \\frac{1.87}{\\sqrt{6}} = [3.54,\\ 7.46] \\end{aligned}$$

同じデータを独立な2標本としてプール分散で扱うと、「前」の標準偏差11.6と「後」の10.0が標準誤差に入り、区間は $5.5 \\pm 13.9$ で0をまたぎます。人による血圧の違い（138〜170）は差をとると消えますが、独立として扱うとそれがそのまま幅になるためです。

- 同じ人の前後、双子、条件をそろえて組にした2人などは、対応のあるデータとして差をとる
- 別々の人を2つのグループに分けたときは、第1節・第2節の方法を使う`,keyFormulas:[{label:`2標本CI（等分散）`,formula:`\\begin{aligned} &(\\bar{X}_1-\\bar{X}_2) \\\\ &\\pm t_{\\alpha/2}(n_1+n_2-2)\\cdot S_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}} \\end{aligned}`},{label:`プール分散`,formula:`S_p^2 = \\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}`},{label:`2つの平均の差の標準誤差（ウェルチ）`,formula:`\\text{SE} = \\sqrt{\\dfrac{S_1^2}{n_1} + \\dfrac{S_2^2}{n_2}}`},{label:`対応のあるデータ（差 d をとる）`,formula:`\\bar{d} \\pm t_{\\alpha/2}(n-1)\\,\\dfrac{s_d}{\\sqrt{n}}`},{label:`ウェルチ・サタースウェイトの自由度`,formula:`\\nu \\approx \\dfrac{(s_1^2/n_1 + s_2^2/n_2)^2}{\\dfrac{(s_1^2/n_1)^2}{n_1-1} + \\dfrac{(s_2^2/n_2)^2}{n_2-1}}`}],quiz:[{id:`ci1-6`,question:`2標本問題（等分散仮定あり）で2母平均の差の信頼区間に使うプール分散 $S_p^2$ の自由度はどれか？`,options:[`$n_1 + n_2 - 2$`,`$n_1 - 1$`,`$n_2 - 1$`,`$n_1 + n_2 - 1$`],correctAnswer:0,explanation:`プール分散は、2つの標本分散を自由度 $n_1 - 1$ と $n_2 - 1$ で重みをつけて平均したものです。それぞれのグループで平均を1つずつ推定するので、自由度は合計 $n_1 + n_2$ から2を引いた $n_1 + n_2 - 2$ になります。パンの例（30個ずつ）なら58です。`},{id:`ci1-7`,question:`5人の体重を食事の改善の前後で測り、人ごとの減少量 $d$ が 2, 4, 3, 5, 6（kg）だった。減少量の平均の95%信頼区間はどれか（$t_{0.025}(4) = 2.776$）？`,options:[`$[2.61,\\ 5.39]$`,`$[2.04,\\ 5.96]$`,`$[3.12,\\ 4.88]$`,`$[1.81,\\ 6.19]$`],correctAnswer:1,explanation:`対応のあるデータなので、差 $d$ を1つの標本として扱います。$\\bar{d} = 4$、$s_d = \\sqrt{10/4} = 1.58$ で、区間の半分の幅は $2.776 \\times 1.58/\\sqrt{5} = 1.96$、区間は $[2.04,\\ 5.96]$ です。1.96 を使うと $[2.61,\\ 5.39]$、$\\sqrt{n}$ でなく $n$ で割ると $[3.12,\\ 4.88]$、$\\sqrt{n-1}$ で割ると $[1.81,\\ 6.19]$ になります。`},{id:`ci1-16`,question:`ウェルチの方法（等分散を仮定しない2標本の $t$ 区間）を使うべきなのはどんなときか？`,options:[`片側の信頼限界を作りたいときに、自由度を増やすため`,`$n$ がとても大きく、$t$ 分布が正規分布とほぼ同じになるとき`,`2つのグループの個数が等しく、分散も等しいと分かっているとき`,`2つの母分散が等しいかどうか分からず、プール分散を使えないとき`],correctAnswer:3,explanation:`等分散でないのにプール分散を使うと、標準誤差を誤って見積もり、95%のつもりの区間が真の差を含む割合がずれます（本文の例では約70%）。ウェルチの方法は2つの分散を別々に使い、自由度をウェルチ・サタースウェイトの近似で求めます。等分散と分かっているときはプール分散を使えます。`},{id:`ci1-18`,question:`対応のある2標本（同一人物の前後比較など）で平均差の信頼区間を構成するとき、最も適切な方法はどれか？`,options:[`前と後を独立な2標本とみなして、プール分散で区間を作る`,`人ごとの差 $d_i$ を計算し、1標本の $t$ 区間を当てはめる`,`前と後の分散が違うかもしれないので、ウェルチの方法を使う`,`前と後の分散の比をとり、F 分布で区間を作る`],correctAnswer:1,explanation:`同じ人を2回測ったデータは独立ではありません。人ごとの差 $d_i$ をとると人による違いが消え、$\\bar{d} \\pm t_{\\alpha/2}(n-1)\\, s_d/\\sqrt{n}$ で区間を作れます。本文の血圧の例では、独立として扱うと区間が $5.5 \\pm 13.9$ で0をまたぎ、差をとると $[3.54,\\ 7.46]$ でした。ウェルチの方法も独立な2標本のための方法です。`},{id:`ci1-20`,question:`工場Aを10個（$s_1 = 4$）、工場Bを40個（$s_2 = 1$）量り、プール分散を使って平均の差の95%区間を作った。何が起きるか？`,options:[`標準誤差を小さく見積もり、区間が真の差を含む割合が95%を大きく下回る`,`標準誤差を大きく見積もり、区間が広くなりすぎて差を見逃しやすくなる`,`個数の多い工場Bに重みがかかるが、区間が真の差を含む割合は95%のまま`,`自由度が大きくなりすぎて、区間が真の差を含む割合が100%に近づく`],correctAnswer:0,explanation:`プール分散は自由度で重みをつけるので、個数の多い工場Bの小さな分散 $1$ に引っ張られ、$S_p^2 = 3.81$ になります。標準誤差はプールで0.69、ウェルチで1.27 と半分近くに見積もられ、本文の模擬では95%のつもりの区間が真の差を含むのは約70%でした。個数も分散も違うときはウェルチの方法を使います。`},{id:`cb1-1`,question:`工場Aを25個（$s_1 = 3$）、工場Bを50個（$s_2 = 4$）量った。平均の差 $\\bar{x}_1 - \\bar{x}_2$ の標準誤差（ウェルチ）はいくつか？`,options:[`$0.20$`,`$1.17$`,`$0.82$`,`$0.68$`],correctAnswer:2,explanation:`$\\text{SE} = \\sqrt{9/25 + 16/50} = \\sqrt{0.36 + 0.32} = 0.82$ です。足すのは分散で、標準誤差 $3/\\sqrt{25}$ と $4/\\sqrt{50}$ をそのまま足すと1.17、平方根をとり忘れると0.68になります。0.20 は2つの分散を引いた値です。`},{id:`cb1-2`,question:`工場Aの11個で $s_1^2 = 20$、工場Bの21個で $s_2^2 = 8$ だった。プール分散 $S_p^2$ はいくつか？`,options:[`$14.0$`,`$16.0$`,`$11.6$`,`$12.0$`],correctAnswer:3,explanation:`$S_p^2 = (10 \\times 20 + 20 \\times 8)/(11 + 21 - 2) = 360/30 = 12.0$ です。自由度で重みをつけるので、個数の多い工場Bの8に近づきます。14.0 は重みをつけない単純な平均、16.0 は重みを入れ違えた値、11.6 は $n_1 + n_2 - 1$ で割った値です。`},{id:`cb1-3`,question:`ウェルチ・サタースウェイトの近似で求める自由度 $\\nu$ について、正しいものはどれか？`,options:[`$\\nu$ は、どんなときも必ず $n_1 + n_2 - 2$ より大きくなる`,`$\\nu$ が整数でないときは、表を引く前に切り上げて使う`,`$\\nu$ は小さい方の $n-1$ と $n_1+n_2-2$ の間に入る`,`$\\nu$ は、個数の多い方の標本の $n-1$ にちょうど等しい`],correctAnswer:2,explanation:`$\\nu$ は小さい方の $n-1$ と合計の $n_1+n_2-2$ の間に入ります（パンの例では47.5）。整数の表しかないときは切り捨てて使います。切り上げると $t$ の点が小さくなり、区間が狭くなって真の差を外しやすい側に動きます。`},{id:`cb1-4`,question:`本文の血圧の例で、人ごとの差をとると、独立な2標本として扱うより区間がずっと狭くなった。その理由はどれか？`,options:[`差をとると人数が2倍になり、自由度が増えるから`,`人による血圧の違いが、差をとると消えるから`,`差をとると $t$ 分布の代わりに正規分布を使えるから`,`差をとると平均が大きくなり、0から離れるから`],correctAnswer:1,explanation:`「前」の138〜170のような人による違いは、同じ人の前後で差をとると消えます。独立として扱うとそれがそのまま標準誤差に入り、区間は $5.5 \\pm 13.9$ まで広がりました。差をとると標本は6個のままで、自由度は5に減ります。`},{id:`cb1-5`,question:`2つの工場で同じ個数ずつ量ったとき、プール分散で作った標準誤差と、ウェルチの標準誤差の関係はどれか？`,options:[`プールのほうが、いつも小さくなる`,`ウェルチのほうが、いつも小さくなる`,`分散の比しだいで、どちらが小さいか変わる`,`2つの標準誤差は、ちょうど同じになる`],correctAnswer:3,explanation:`$n_1 = n_2 = n$ なら $S_p^2 = (S_1^2 + S_2^2)/2$ なので、$S_p\\sqrt{2/n} = \\sqrt{(S_1^2+S_2^2)/n}$ となり、ウェルチの標準誤差と一致します（パンの例では両方0.532）。違いが出るのは、個数も分散も違うときです。`}]},{id:`1.17b-ci-ratio-onesided`,updatedAt:`2026-11-23`,title:`信頼区間：比率の差・分散の比・片側信頼限界・被覆確率`,chapter:7,description:`2つの比率の差・2つの分散の比の信頼区間と「最低でも」を言う片側信頼限界を、広告のクリック率・パンの重さ・電池の寿命の例で計算し、「95%」が守られない場面と対処を学びます。`,content:`💡 **このモジュールで学ぶこと**

[信頼区間：2つの平均の差・ウェルチの方法・対応のあるデータ](/stats-pre1/1.17-ci-advanced/)では、2つの工場のパンの重さの差を区間で答えました。ただ、比べたいのが平均ではなく広告のクリック率やばらつきのときは、その式は使えません。「最低でも何時間持つか」だけを言いたいときや、「95%」のつもりの区間が実際には95%も真の値を含まない場面もあります。読み終えると、次の3つができるようになります。

1. 2つの比率の差と、2つの分散の比の95%信頼区間を計算できる
2. 片側信頼限界を計算し、両側の区間との違いを言える
3. 被覆確率が95%を下回る場面を挙げ、対処を選べる

---

### 1. 2つの比率の差

ウェブ広告の案Aと案Bを、それぞれ1000人に見せました。クリックしたのは案Aが120人（$\\hat{p}_1 = 0.12$）、案Bが90人（$\\hat{p}_2 = 0.09$）です。クリック率の差はどの範囲と言えるでしょうか。

[2つの平均の差](/stats-pre1/1.17-ci-advanced/)と同じく、差の分散はそれぞれの分散の和です。各比率の分散は [信頼区間：母比率と母分散](/stats-pre1/1.16b-ci-proportion-variance/) と同じ $\\hat{p}(1-\\hat{p})/n$ で見積もります。

$$\\begin{aligned} (\\hat{p}_1 - \\hat{p}_2) &\\pm z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1} + \\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}} \\\\ &= 0.03 \\pm 1.96 \\times 0.0137 = [0.003,\\ 0.057] \\end{aligned}$$

区間は0をわずかに外れていて、案Aのクリック率は0.3〜5.7ポイント高いと言えます。下端が0に近いので、差がとても小さい可能性も残ります。

[[f-ci-ad]]

2つのクリック率の区間が重なるかどうかで差の有無を判断すると、このように差を見逃すことがあります。

- 「差が0か」を確かめる検定では、比率をまとめた別の式を使います（[検定の実践：比率とポアソン分布](/stats-pre1/1.20d-proportion-poisson/)で扱います）。差の大きさを見積もる区間では、上のようにまとめずに計算します

---

### 2. 2つの分散の比

#### 工場Aのばらつきは、工場Bの何倍か

[2つの平均の差](/stats-pre1/1.17-ci-advanced/)で比べたパン（工場ごとに30個）では、標準偏差が2.5 g と1.5 g でした。2つの工場のばらつきが何倍違うかを、区間で見積もります。差ではなく「何倍か」で比べると、母分散によらない分布が使えます。

2つの母集団がどちらも正規分布で、標本が互いに独立なら、次の量は母分散の値によらず $F(n_1-1,\\, n_2-1)$ 分布に従います（[標本分布：F 分布と非心分布](/stats-pre1/1.12b-f-noncentral/)）。

$$F = \\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}$$

この F が下側2.5%点と上側2.5%点の間に入る確率は95%です。その不等式を $\\sigma_1^2/\\sigma_2^2$ について解くと、区間の両端が出ます（$F_{\\alpha/2}$ は上側 $\\alpha/2$ 点）。

- 下端：$\\dfrac{S_1^2/S_2^2}{F_{\\alpha/2}(n_1-1,\\, n_2-1)}$
- 上端：$\\dfrac{S_1^2/S_2^2}{F_{1-\\alpha/2}(n_1-1,\\, n_2-1)}$

F 分布の表には上側の点しか載っていないことが多いので、下側の点は自由度を入れ替えた逆数で求めます：$F_{1-\\alpha/2}(m,\\, n) = 1/F_{\\alpha/2}(n,\\, m)$。

#### 数を入れる

1. 標本分散の比：$S_1^2/S_2^2 = 6.25/2.25 \\approx 2.78$
2. $F(29,\\, 29)$ の上側2.5%点は約 2.10、下側2.5%点は $1/2.10 \\approx 0.48$
3. 下端は $2.78/2.10 \\approx 1.32$、上端は $2.78 \\times 2.10 \\approx 5.84$（自由度が同じ (29, 29) なので、0.48 で割るのと同じ）

[[f-var-ratio-ci]]

工場Aの母分散は、工場Bの約1.3〜5.8倍と見積もれます。区間が1を含まないので、工場Aの方がばらつきは大きいと言えます。

区間が 2.78 の左右で対称でないのは、F 分布が右に裾の長い分布だからです。1標本の母分散の信頼区間で、$\\chi^2$ 分布の左右の点が違ったのと同じ理由です。

⚠️ この区間は、母集団が正規分布であることに強く頼ります。極端な値が出やすい（裾の長い）分布では、95% のつもりの区間が真の比を含む割合が、95% から大きくずれることがあります。

---

### 3. 片側の限界：「最低でも」を言う

電池の寿命を25個で調べ、平均 $\\bar{x} = 500$ 時間でした（標準偏差 $\\sigma = 40$ 時間は既知とします）。客に伝えたいのは「最低でも何時間持つか」で、上の端には関心がありません。

このようなときは、区間が $\\mu$ を外す5%を片方の裾にまとめた**片側信頼限界**を使います。

[[f-one-sided]]

$$\\begin{aligned} \\bar{x} - z_{\\alpha}\\,\\frac{\\sigma}{\\sqrt{n}} &= 500 - 1.645 \\times \\frac{40}{\\sqrt{25}} \\\\ &= 500 - 13.2 = 486.8 \\end{aligned}$$

「$\\mu$ は486.8時間以上」が95%の片側信頼限界（下側限界）です。両側の95%区間 $[484.3,\\ 515.7]$ の下端より内側で、同じデータからより強いことが言えます。そのかわり、上の端については何も言いません。

| 言いたいこと | 使う限界 | 例 |
|---|---|---|
| 最低でもこれ以上 | 下側限界 $\\bar{x} - z_\\alpha\\,\\sigma/\\sqrt{n}$ | 寿命、強度 |
| 多くてもこれ以下 | 上側限界 $\\bar{x} + z_\\alpha\\,\\sigma/\\sqrt{n}$ | 副作用の率、不純物の濃度 |

どちらの側を使うかは、データを見る前に決めます。データを見てから都合のよい側を選ぶと、限界が $\\mu$ を外す確率は5%ではなくなり、最大で10%になります。

---

### 4. 被覆確率：「95%」は本当に95%か

区間の作り方をくり返したときに、真の値を含む割合を**被覆確率**と呼びます。式を作るときに置いた前提（正規分布、正規近似、等分散、区間を1本だけ見ること）が崩れると、式の上での95%と実際の被覆確率がずれます。

[[f-wald-coverage]]

20人に聞いて [信頼区間：母比率と母分散](/stats-pre1/1.16b-ci-proportion-variance/)の式で区間を作るとき、真の比率が0.05なら、95%のつもりの区間が真の値を含むのは64%だけです。

| 場面 | 実際の被覆確率 | 対処 |
|---|---|---|
| 正規母集団で $t$ 区間 | 95% | そのままでよい |
| 比率で $n$ が小さい、$p$ が0や1に近い | 95%を大きく下回る（上の図） | 二項分布の確率から区間の端を逆算する（クロッパー・ピアソン法） |
| 個数も分散も違う2群をプール分散で | 約70%（[等分散を仮定してよいか](/stats-pre1/1.17-ci-advanced/)の例） | ウェルチの方法 |
| 10種類の商品で差の95%区間を作り、全部が真の差を含む | 約60%（独立なら $0.95^{10}$） | 1本ごとの信頼係数を上げる（ボンフェローニ） |

最後の行は、1本ずつは95%でも、何本も同時に見ると「どれかが外れる」確率が大きくなることを表します。10本全部が真の値を含む確率を95%以上にしたいなら、1本ごとに99.5%の区間を作ります（外す確率0.5%×10本でも合計5%以下）。`,keyFormulas:[{label:`2母比率の差のCI`,formula:`(\\hat{p}_1-\\hat{p}_2) \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1}+\\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}}`},{label:`母分散の比のCI`,formula:`\\left[\\dfrac{S_1^2/S_2^2}{F_{\\alpha/2}},\\; \\dfrac{S_1^2/S_2^2}{F_{1-\\alpha/2}}\\right]`},{label:`片側の下側限界`,formula:`\\bar{X} - z_{\\alpha}\\,\\dfrac{\\sigma}{\\sqrt{n}}`},{label:`F 分布の下側の点`,formula:`F_{1-\\alpha/2}(m,\\, n) = \\dfrac{1}{F_{\\alpha/2}(n,\\, m)}`},{label:`片側の上側限界`,formula:`\\bar{X} + z_{\\alpha}\\,\\dfrac{\\sigma}{\\sqrt{n}}`}],quiz:[{id:`ci1-8`,question:`被覆確率（Coverage Probability）が理論値 $1-\\alpha$ からずれやすい状況はどれか？`,options:[`母集団が正規分布で、母分散が未知のため $t$ 区間を使うとき`,`$n$ が十分に大きく、母比率 $p$ が0.5の近くにあるとき`,`$n$ が小さく、母比率 $p$ が0や1に近いときに正規近似の式を使うとき`,`母分散 $\\sigma^2$ が既知で、正規母集団から $z$ 区間を作るとき`],correctAnswer:2,explanation:`母比率の区間 $\\hat{p} \\pm 1.96\\sqrt{\\hat{p}(1-\\hat{p})/n}$ は正規近似が前提です。$n$ が小さく $p$ が0や1に近いと近似が合わず、本文の図のとおり20人・$p = 0.05$ では被覆確率が64%まで下がります。このときは正確法（クロッパー・ピアソン法）を使います。正規母集団の $t$ 区間・$z$ 区間は、前提が成り立つ限り正確に95%です。`},{id:`ci1-9`,question:`片側信頼限界（下側95%信頼限界）を作るとき、両側95%信頼区間と比べて何が変わるか？`,options:[`信頼係数が95%から90%に下がり、主張が弱くなる`,`$t$ 分布の代わりに、必ず正規分布を使うことになる`,`片側でも両側と同じ1.96を使い、限界の値は変わらない`,`$z_{0.025} = 1.96$ の代わりに $z_{0.05} = 1.645$ を使い、限界が内側に来る`],correctAnswer:3,explanation:`両側の95%区間は外れる5%を左右に2.5%ずつ分けますが、片側の限界は片方の裾に5%をまとめます（本文の図）。端の点が1.96から1.645に下がるので、電池の例では下側限界が486.8時間で、両側区間の下端484.3時間より内側です。信頼係数は95%のままです。`},{id:`ci1-10`,question:`2母比率の差 $p_1 - p_2$ の、$n$ が大きいときの信頼区間で使う標準誤差の近似式はどれか？`,options:[`$\\sqrt{\\hat{p}(1-\\hat{p})(1/n_1+1/n_2)}$（2つをまとめた比率 $\\hat{p}$ を使う）`,`$\\sqrt{\\hat{p}_1(1-\\hat{p}_1)/n_1 + \\hat{p}_2(1-\\hat{p}_2)/n_2}$`,`$\\sqrt{(\\hat{p}_1+\\hat{p}_2)/(n_1+n_2)}$`,`$S_p\\sqrt{1/n_1+1/n_2}$（プール分散を使う）`],correctAnswer:1,explanation:`2母比率の差の信頼区間では、各グループの比率の分散 $\\hat{p}_i(1-\\hat{p}_i)/n_i$ を独立に推定して足します。最初の選択肢は、$p_1 = p_2$ と仮定して「差が0か」だけを調べるときの形で、差の大きさを見積もる信頼区間には使いません。`},{id:`ci1-17`,question:`2母分散の比 $\\sigma_1^2/\\sigma_2^2$ の信頼区間を構成するとき使う分布はどれか？`,options:[`$F$ 分布`,`正規分布`,`$t$ 分布`,`$\\chi^2$ 分布`],correctAnswer:0,explanation:`$(S_1^2/\\sigma_1^2)/(S_2^2/\\sigma_2^2) \\sim F(n_1-1, n_2-1)$ を利用します。$F$ 分布は、独立な2つの $\\chi^2$ 変数をそれぞれ自由度で割った比の分布で、分散比の推論に使います。$\\chi^2$ 分布が1標本の分散推定に使われるのに対し、$F$ 分布は2標本の分散比に使われます。`},{id:`ci1-19`,question:`電池の寿命について「最低でも何時間持つか」を示したい。使う片側信頼限界と、その式の組み合わせとして正しいものはどれか？`,options:[`上側限界 $\\bar{X} + z_\\alpha \\cdot \\sigma/\\sqrt{n}$`,`下側限界 $\\bar{X} + z_\\alpha \\cdot \\sigma/\\sqrt{n}$`,`下側限界 $\\bar{X} - z_\\alpha \\cdot \\sigma/\\sqrt{n}$`,`両側区間の $\\bar{X} \\pm z_{\\alpha/2} \\cdot \\sigma/\\sqrt{n}$`],correctAnswer:2,explanation:`「最低でも」は「$\\mu$ はこの値以上」という主張なので、下側限界 $\\bar{X} - z_\\alpha \\cdot \\sigma/\\sqrt{n}$ を使います（本文の電池の例）。上側限界は「多くてもこの値以下」を言うときで、副作用の率や不純物の濃度に使います。両側区間は、片側だけを言いたい場面では $z_{\\alpha/2}$ を使う分だけ下端が外側に来ます。`},{id:`cb1-6`,question:`案Aを400人に見せて120人（$\\hat{p}_1 = 0.30$）、案Bを400人に見せて80人（$\\hat{p}_2 = 0.20$）がクリックしました。クリック率の差 $p_1 - p_2$ の95%信頼区間はどれか？`,options:[`$[0.040,\\ 0.160]$`,`$[0.050,\\ 0.150]$`,`$[0.016,\\ 0.184]$`,`$[0.058,\\ 0.142]$`],correctAnswer:0,explanation:`標準誤差は $\\sqrt{0.30 \\times 0.70/400 + 0.20 \\times 0.80/400} = 0.0304$ で、区間は $0.10 \\pm 1.96 \\times 0.0304 = [0.040,\\ 0.160]$ です。1.645 を使うと $[0.050,\\ 0.150]$、2つの標準誤差をそのまま足すと $[0.016,\\ 0.184]$、分散の和を $n_1 + n_2$ で割ると $[0.058,\\ 0.142]$ になります。`},{id:`cb1-7`,question:`正規母集団から11個ずつとり、$S_1^2 = 12$、$S_2^2 = 4$ だった。$\\sigma_1^2/\\sigma_2^2$ の95%信頼区間はどれか（$F_{0.025}(10, 10) = 3.717$、$F_{0.05}(10, 10) = 2.978$）？`,options:[`$[-0.72,\\ 6.72]$`,`$[0.81,\\ 11.15]$`,`$[1.01,\\ 8.93]$`,`$[0.81,\\ 3.72]$`],correctAnswer:1,explanation:`比は $12/4 = 3$ で、下端 $3/3.717 = 0.81$、上端 $3 \\times 3.717 = 11.15$ です。F 分布は右に裾が長いので、区間は3の左右で対称になりません。上側5%点を使うと $[1.01,\\ 8.93]$ で、95%区間より狭くなります。`},{id:`cb1-8`,question:`製品16個の不純物の濃度を測り、平均 $\\bar{x} = 2.0$（標準偏差 $\\sigma = 0.8$ は既知）だった。「多くてもこれ以下」を言う95%の片側信頼限界はどれか？`,options:[`$\\mu \\le 2.39$`,`$\\mu \\le 2.08$`,`$\\mu \\ge 1.67$`,`$\\mu \\le 2.33$`],correctAnswer:3,explanation:`上側限界は $\\bar{x} + z_{0.05}\\,\\sigma/\\sqrt{n} = 2.0 + 1.645 \\times 0.8/4 = 2.33$ です。1.96 を使うと両側区間の上端2.39になります。$\\mu \\ge 1.67$ は下側限界で、不純物の濃度のように多すぎることを心配する場面には合いません。`},{id:`cb1-9`,question:`5種類の商品で差の区間を作り、5本全部が真の差を含む確率を95%以上にしたい。ボンフェローニの考え方で、1本ごとの信頼係数はいくつにするか？`,options:[`99%`,`95%`,`99.5%`,`97.5%`],correctAnswer:0,explanation:`$\\alpha = 0.05$ を5で割った $0.01$ を1本ごとの $\\alpha$ にするので、1本ごとに99%の区間を作ります。1本ごとに95%のままだと、独立なら5本全部が含む確率は $0.95^5 \\approx 0.77$ です。99.5% は10本のときの値です。`},{id:`cb1-10`,question:`電池の寿命で、データを見てから下側限界と上側限界のうち都合のよい方を選んで報告しました。何が起きるか？`,options:[`信頼係数が95%から97.5%に上がる`,`限界が $\\mu$ を外す確率が5%ではなくなる`,`限界の値が変わらないので、問題は起きない`,`限界の値が両側区間の端と同じになる`],correctAnswer:1,explanation:`片側の限界は、どちらの側を使うかをデータを見る前に決めたときに、$\\mu$ を外す確率が5%になります。データを見て都合のよい側を選ぶと、その確率は5%ではなくなります。信頼係数が上がるわけではありません。`}]},{id:`1.22-asymptotic`,updatedAt:`2026-11-13`,title:`漸近理論の基礎：フィッシャー情報量・MLE漸近正規性・デルタ法`,chapter:7,description:`推定値がどれくらい当てになるかを、対数尤度の山の鋭さ（フィッシャー情報量）から標準誤差と信頼区間にします。区間が1を超える問題を対数オッズとデルタ法で解くところまで、コインの例と図で計算します。`,content:`💡 **このモジュールで学ぶこと**

コインを10回投げて表が7回でも、100回投げて70回でも、表の確率の推定値は同じ0.70です。ただし、推定値が当てになる度合いは違います。その度合いを数にします。

推定値の散らばり方は、正確には求められないのが普通です。それでも多くのモデルで、データが多ければ最尤推定量の散らばりは正規分布に近づきます。データが多いときの振る舞いを**漸近的性質**と呼びます。読み終えると、次の3つができるようになります。

1. フィッシャー情報量を対数尤度の山の鋭さとして説明し、ベルヌーイ分布で計算できる
2. 最尤推定量の漸近正規性から、標準誤差と信頼区間を出せる
3. デルタ法で、推定値を変換した量（対数オッズなど）の標準誤差を計算できる

---

### 1. フィッシャー情報量：当てになる度合いを数にする

同じ7割でも、データが多いほど対数尤度の山は鋭くなります。

[[f-loglik]]

鋭さは、頂上での曲がり具合で測ります。曲がり具合は傾きの変わり方、つまり2階微分です。山では負の値になるので、マイナスを付けて正の数にします。

#### これから投げる1回で、山はどれだけ鋭くなるか

コイン1回の対数尤度は、表（$X=1$）なら $\\log p$、裏（$X=0$）なら $\\log(1-p)$ です。山の鋭さはデータごとに変わるので、真の $p$ だけで決まるよう、投げる前の1回を、出やすさで重みを付けて平均します（期待値）。

[[f-loglik-mix]]

この平均した山の鋭さが**フィッシャー情報量**です。$f$ は1回分の確率、$\\theta$ は母数です。

$$\\begin{aligned} I(\\theta) &= -E\\!\\left[\\frac{\\partial^2 \\log f(X;\\theta)}{\\partial \\theta^2}\\right] \\\\ &= E\\!\\left[\\left(\\frac{\\partial \\log f(X;\\theta)}{\\partial \\theta}\\right)^2\\right] \\end{aligned}$$

2行目は[推定量の性質：有効性とクラーメル・ラオの下限](/stats-pre1/1.15b-efficiency-cramer-rao/)でクラーメル・ラオの下限に使った形で、1行目と同じ値になります。計算は1行目が楽なことが多いです。

コイン1回分の対数尤度を2回微分します。

$$\\begin{aligned} \\log f &= X\\log p + (1-X)\\log(1-p) \\\\ \\frac{\\partial^2 \\log f}{\\partial p^2} &= -\\frac{X}{p^2} - \\frac{1-X}{(1-p)^2} \\end{aligned}$$

真の $p$ と尤度の中で動かす $p$（候補）を同じ $p$ とおき、$E[X] = p$ を入れてマイナスを付けます。

$$I(p) = \\frac{1}{p} + \\frac{1}{1-p} = \\frac{1}{p(1-p)}$$

$p = 0.7$ なら $1/0.21 = 4.76$ です。

独立な $n$ 回分の情報量は $n I(\\theta)$ です（加法性）。最初の図の山の鋭さは、10回で47.6、100回で476です。この数が推定値のずれを決めます（次の節）。

---

### 2. 最尤推定量の漸近正規性：推定値はどれくらいずれるか

同じ実験をくり返すと、推定値は毎回違う値になります。その散らばり方を見ます。

[[f-mle-sampling]]

尤度が $\\theta$ についてなめらかな多くのモデルでは、データが多いとき、最尤推定量（MLE）$\\hat{\\theta}_n$ の散らばりは、真の値 $\\theta$ を中心とする正規分布で近似できます（**漸近正規性**）。

$$\\hat{\\theta}_n \\approx N\\!\\left(\\theta,\\, \\frac{1}{nI(\\theta)}\\right), \\qquad \\text{標準誤差} = \\frac{1}{\\sqrt{nI(\\theta)}}$$

分散が情報量の逆数なので、山が鋭いほど推定値のばらつきは小さくなります。コインの例で計算します。$p$ は未知なので推定値0.70で代用します（代用してよい理由は下の📖）。

| | 10回中7回 | 100回中70回 |
|---|---|---|
| 情報量 $nI(\\hat{p})$ | 47.6 | 476 |
| 標準誤差 $1/\\sqrt{nI}$ | 0.145 | 0.046 |
| 95%区間 | 0.42〜0.98 | 0.61〜0.79 |

標準誤差 $1/\\sqrt{n/(p(1-p))} = \\sqrt{p(1-p)/n}$ は、[母比率の区間](/stats-pre1/1.16b-ci-proportion-variance/)の式と同じです。あの公式は、この一般則の1つの例でした。

近似の分散（**漸近分散**）$1/(nI(\\theta))$ は、クラーメル・ラオの下限と同じ値です。データが多ければ、最尤推定量のばらつきは下限とほぼ同じになります（**漸近有効**）。最尤法が広く使われる理由です。

#### 試験で使う書き方

$n$ を増やすと分散 $1/(nI(\\theta))$ は0に近づき、分布は1点に潰れます。そこで、ずれを $\\sqrt{n}$ 倍に引き伸ばして書きます。

[[f-sqrtn]]

$$\\sqrt{n}(\\hat{\\theta}_n - \\theta) \\xrightarrow{d} N\\!\\left(0,\\, \\frac{1}{I(\\theta)}\\right)$$

📖 **連続写像定理とスルツキーの補題：推定値を入れてよい理由**

上の表では、未知の $p$ に推定値を入れました。それでよい理由が、次の2つの定理です。

**連続写像定理**：$Z_n$ が $Z$ に分布（または確率）収束するとき、連続な関数 $g$ について $g(Z_n)$ も同じ意味で $g(Z)$ に収束します。

**スルツキーの補題**：$Z_n$ が $Z$ に分布収束し、$Y_n$ が定数 $c$ に確率収束するとき、次の3つが成り立ちます。

- $Z_n + Y_n \\xrightarrow{d} Z + c$
- $Z_n Y_n \\xrightarrow{d} cZ$
- $Z_n / Y_n \\xrightarrow{d} Z / c$（$c \\neq 0$）

コインでは、$\\hat{p}$ が $p$ に確率収束するので、$\\sqrt{\\hat{p}(1-\\hat{p})}$ は定数 $\\sqrt{p(1-p)}$ に確率収束します（連続写像定理）。

$\\sqrt{n}(\\hat{p}-p)$ は $N(0, p(1-p))$ に分布収束するので、$\\sqrt{n}(\\hat{p}-p)/\\sqrt{\\hat{p}(1-\\hat{p})}$ は $N(0,1)$ に近づきます（スルツキーの補題）。$\\hat{p} \\pm 1.96 \\times$ 標準誤差が使えるのはこのためです。

🎯 **つまずきやすい点**：$Z_n$ と $Y_n$ がどちらも分布収束するだけでは、和や積の極限は決まりません。スルツキーの補題が使えるのは、$Y_n$ が定数に収束するときだけです。

---

### 3. デルタ法：変換した量の標準誤差

#### 区間が1を超えてしまう

10回中9回が表だと、推定値は0.9、標準誤差は $\\sqrt{0.9 \\times 0.1/10} = 0.095$ で、95%区間は 0.71〜1.09 になります。確率なのに1を超えます。正規分布の裾が1の外まで伸びるからです。

そこで、範囲に限りのない量に直してから区間を作ります。よく使うのが**対数オッズ** $\\log\\{p/(1-p)\\}$ です。オッズ $p/(1-p)$ は表が裏の何倍出やすいかで（0.9なら9倍）、その対数は負から正までどんな値もとります。この区間を $p = 1/(1+e^{-t})$（$t$ は対数オッズ）で確率に戻せば、0と1の間に収まります。

[[f-logit-interval]]

この区間を作るには、対数オッズの標準誤差が要ります。変換した後の標準誤差を出す方法が**デルタ法**（Delta Method）です。

#### 傾きの分だけ揺れが伸び縮みする

[[f-delta-slope]]

標準誤差は $|g'(\\theta)|$ 倍、分散は $[g'(\\theta)]^2$ 倍になります（$g$ が微分でき、$g'(\\theta) \\neq 0$ のとき）。試験で使う書き方では次のとおりです。

$$\\begin{aligned} &\\sqrt{n}(g(\\hat{\\theta}_n) - g(\\theta)) \\\\ &\\xrightarrow{d} N\\!\\left(0,\\, [g'(\\theta)]^2 \\cdot \\frac{1}{I(\\theta)}\\right) \\end{aligned}$$

対数オッズ $g(p) = \\log\\{p/(1-p)\\}$ では $g'(p) = 1/\\{p(1-p)\\}$ なので、標準誤差は次の式になります。

$$\\sqrt{\\frac{p(1-p)}{n}} \\times \\frac{1}{p(1-p)} = \\frac{1}{\\sqrt{np(1-p)}}$$

| | 10回中9回 | 100回中70回 |
|---|---|---|
| 対数オッズ | 2.20 | 0.85 |
| 標準誤差 | 1.05 | 0.22 |
| 95%区間（対数オッズ） | 0.13〜4.26 | 0.42〜1.28 |
| 確率に戻した区間 | 0.53〜0.99 | 0.60〜0.78 |

デルタ法は、2群のオッズの比（オッズ比）や相関係数など、推定値を変換した量に広く使います。

2群のオッズ比のように**母数が2つ以上**なら、$\\hat{\\boldsymbol{\\theta}}$ の漸近分散共分散行列 $\\Sigma$ は情報量を並べた行列 $nI$ の逆行列 $(nI)^{-1}$ です。$\\mathbf{g}(\\hat{\\boldsymbol{\\theta}})$ では $J \\Sigma J^\\top$ になります。$J$ は $g'$ の行列版で、$(i,j)$ 成分が $\\partial g_i/\\partial \\theta_j$ のヤコビアン行列です。$g$ が1つの値なら $J$ は横ベクトルで、$J\\Sigma J^\\top$ は1変数の「$g'^2 \\times$ 分散」と同じ形です。`,keyFormulas:[{label:`フィッシャー情報量`,formula:`I(\\theta) = -E\\!\\left[\\dfrac{\\partial^2 \\log f}{\\partial \\theta^2}\\right]`},{label:`MLE の漸近正規性`,formula:`\\sqrt{n}(\\hat{\\theta}_n - \\theta) \\xrightarrow{d} N\\!\\left(0,\\, \\dfrac{1}{I(\\theta)}\\right)`},{label:`デルタ法（1変数）`,formula:`\\begin{aligned} &\\sqrt{n}(g(\\hat{\\theta})-g(\\theta)) \\\\ &\\xrightarrow{d} N(0,\\,[g'(\\theta)]^2/I(\\theta)) \\end{aligned}`},{label:`n 回分の情報量（加法性）`,formula:`n \\cdot I(\\theta)`}],quiz:[{id:`asy1-2`,question:`MLE $\\hat{\\theta}_n$ の漸近分布 $\\hat{\\theta}_n \\approx N(\\theta, 1/(nI(\\theta)))$ から言えることはどれか？`,options:[`$n$ がいくつでも、MLE の分布は左右対称な形になる`,`$n$ が10程度と少なくても、この近似は正確に成り立つ`,`$n$ が増えるほど分散が増え、推定が難しくなる`,`$n$ が増えるほど分散が $n$ に反比例して減り、精度が上がる`],correctAnswer:3,explanation:`漸近分散 $1/(nI(\\theta))$ は $n$ に反比例するため、サンプルが増えるほど精度が上がります（標準誤差 $\\propto 1/\\sqrt{n}$）。この近似はデータが多いときのものです。10回のコインでは、推定値の分布は左右対称にならず、正規分布からずれます。`},{id:`asy1-7`,question:`$N(\\mu, \\sigma^2)$（$\\sigma^2$ は既知）で、観測1個あたりの $\\mu$ についての情報量 $I(\\mu)$ はいくらか？`,options:[`$1/\\sigma^2$`,`$n/\\sigma^2$`,`$\\sigma/n$`,`$\\sigma^2$`],correctAnswer:0,explanation:`$\\log f(x;\\mu) = -\\frac{(x-\\mu)^2}{2\\sigma^2} + \\text{定数}$、$\\frac{\\partial \\log f}{\\partial \\mu} = \\frac{x-\\mu}{\\sigma^2}$、$I(\\mu) = E[(x-\\mu)^2/\\sigma^4] = \\sigma^2/\\sigma^4 = 1/\\sigma^2$。これより漸近分散は $1/(nI(\\mu)) = \\sigma^2/n$、標準誤差 $= \\sigma/\\sqrt{n}$（標本平均の標準誤差の公式と一致）。`},{id:`asy1-9`,question:`デルタ法で $g(\\hat{p}) = \\log(\\hat{p}/(1-\\hat{p}))$（対数オッズ）の漸近分散を求める。$\\hat{p}$ の漸近分散が $p(1-p)/n$ のとき、対数オッズの漸近分散はどれか？`,options:[`$np(1-p)$`,`$p(1-p)/n$`,`$1/(np(1-p))$`,`$1/(n(1-p)^2)$`],correctAnswer:2,explanation:`$g'(p) = 1/(p(1-p))$ より、デルタ法で漸近分散 $= [g'(p)]^2 \\cdot \\text{Var}(\\hat{p}) = \\frac{1}{p^2(1-p)^2} \\cdot \\frac{p(1-p)}{n} = \\frac{1}{np(1-p)}$。本文の対数オッズの区間の表で使った式です。`},{id:`asy1-11`,question:`フィッシャー情報量の加法性とは何か？`,options:[`2つのモデルの対数尤度の差が、データの個数に比例すること`,`最尤推定量の偏りが、データの個数に反比例して小さくなること`,`2つの異なる母数の情報量を足すと、分散の下限になること`,`独立な $n$ 個の観測値の情報量が、1個のときの $n$ 倍になること`],correctAnswer:3,explanation:`$n$ 個の独立な観測値 $X_1,\\ldots,X_n$ が同一分布に従うとき、フィッシャー情報量は $I_n(\\theta) = n \\cdot I(\\theta)$ と $n$ 倍になります（加法性）。これにより MLE の漸近分散が $1/(nI(\\theta))$（$n$ に反比例）になることが直接示せます。`},{id:`asy1-12`,question:`MLE が「漸近有効」であるとはどういう意味か？`,options:[`$n$ が大きいときクラーメル・ラオ下限を達成する`,`標本の大きさによらず常に不偏推定量である`,`ほかの推定量より少ない計算で求められる`,`有限の標本でも、分散が必ず下限に一致する`],correctAnswer:0,explanation:`漸近有効とは、$n$ が大きいとき分散がクラーメル・ラオの下限 $1/(nI(\\theta))$ とほぼ同じになること、正確には $\\sqrt{n}(\\hat{\\theta}_n-\\theta)$ の漸近分散が $1/I(\\theta)$ に等しいことです。有限 $n$ では不偏でないこともあり、必ずしも分散が最小ではありませんが、大標本では「理論的に最善の精度」を達成します。`},{id:`asy1-13`,question:`多変量のデルタ法で、$\\mathbf{g}(\\hat{\\boldsymbol{\\theta}})$ の漸近分散共分散行列はどれか（$J$ の $(i,j)$ 成分は $\\partial g_i/\\partial \\theta_j$）？`,options:[`$J^\\top \\Sigma J$`,`$J \\Sigma J^\\top$`,`$\\Sigma^{-1}$`,`$J \\Sigma J$`],correctAnswer:1,explanation:`デルタ法の多変量版では、漸近分散共分散行列は $J \\Sigma J^\\top$ です。ここで $J$ はヤコビアン行列（$\\partial g_i/\\partial \\theta_j$ の偏微分からなる行列）、$\\Sigma$ は $\\hat{\\boldsymbol{\\theta}}$ の漸近分散共分散行列です。`},{id:`asy1-14`,question:`フィッシャー情報量を「対数尤度の2階微分」で表した $I(\\theta) = -E[\\partial^2 \\log f / \\partial \\theta^2]$ の先頭にマイナスが付く理由は？`,options:[`期待値をとると、どんな関数でも符号が逆になるから`,`確率は1以下なので、対数尤度が常に負の値になるから`,`対数尤度の山の頂上では、2階微分が負（上に凸）だから`,`偏微分は、ほかの変数を止めるぶん常に負になるから`],correctAnswer:2,explanation:`値の符号ではなく、曲がり具合の符号の話です。1回分の対数尤度を出やすさで平均した山（本文の太線）は真の値で頂上になり、頂上では2階微分（曲率）が負になります（上に凸の山形）。この「上に凸の度合い」（負の曲率）にマイナスをつけて正にしたものがフィッシャー情報量です。曲率が大きい（急な山）ほど $I(\\theta)$ が大きく、$\\theta$ を精密に特定できます。`},{id:`asy1-15`,question:`表が出る確率 $p$ のコインで、1回あたりのフィッシャー情報量 $I(p)$ はどれか？`,options:[`$p$`,`$p(1-p)$`,`$n/(p(1-p))$`,`$1/(p(1-p))$`],correctAnswer:3,explanation:`ベルヌーイ分布で $I(p) = 1/(p(1-p))$ です。$n$ 回の観測では $nI(p) = n/(p(1-p))$、MLE の漸近分散は $1/(nI(p)) = p(1-p)/n$ となります。これは $\\hat{p}$ の分散 $p(1-p)/n$ と一致し、MLE が漸近有効であることの確認になります。`},{id:`asy1-16`,question:`コイン1回のフィッシャー情報量 $I(p) = 1/\\{p(1-p)\\}$ が最も小さくなるのは、$p$ がいくつのときか？`,options:[`$p = 0.1$ のとき`,`$p = 0.5$ のとき`,`$p = 0.9$ のとき`,`$p$ によらず一定`],correctAnswer:1,explanation:`分母の $p(1-p)$ は $p = 0.5$ で最大の $0.25$ になるので、$I(0.5) = 4$ が最小です。$p = 0.1$ や $0.9$ では $1/0.09 = 11.1$ と大きくなります。表と裏が半々のコインは結果のばらつきが最も大きく、1回の結果から $p$ について分かることが最も少なくなります。`},{id:`asy1-17`,question:`推定値 $\\hat{\\theta}$ の標準誤差が $0.05$ で、変換 $g$ の傾きが $g'(\\hat{\\theta}) = 3$ です。デルタ法による $g(\\hat{\\theta})$ の標準誤差はどれか？`,options:[`$0.017$`,`$0.05$`,`$0.15$`,`$0.45$`],correctAnswer:2,explanation:`標準誤差は傾きの絶対値倍になるので、$0.05 \\times 3 = 0.15$ です。傾きの2乗（9倍）が掛かるのは分散のほうです。$0.45$ は標準誤差に9を掛けた誤り、$0.017$ は3で割った誤りです。`}]},{id:`1.18-inference`,updatedAt:`2026-11-25`,title:`仮説検定の手順とP値の解釈`,chapter:8,description:`帰無仮説を立てて検定統計量を計算する手順を新薬の例で追い、P値を分布の面積として求めます。P値の読み違いを見分け、効果量と区別します。`,content:`💡 **このモジュールで学ぶこと**

新薬とプラセボ（有効成分の入っていない薬）を50人ずつに試したところ、血圧の下がり方の平均に 3.5 mmHg の差が出ました。この薬は効くと言えるでしょうか。

同じ薬でも、2グループの平均はぴったり一致しません。3.5 mmHg が、効果が無くても偶然出る程度の差なのかを確かめます。この確かめ方を**仮説検定**と呼びます。

読み終えると、次のことができるようになります。

- 帰無仮説を立て、検定統計量で棄却するかを判断できる
- P値を分布の面積として求められる
- P値の読み違いを見分け、効果量で効果の大きさを比べられる

---

### 1. 仮説検定の手順

母標準偏差はどちらも 8 mmHg と分かっているとします（数字はすべて説明用です）。

| | 新薬 | プラセボ |
|---|---|---|
| 人数 | 50 | 50 |
| 下がり方の平均（mmHg） | 8.2 | 4.7 |

**ステップ1：「差は0」と仮定する**

まず、**帰無仮説** $H_0$「新薬とプラセボの効果は同じ（差は0）」を立てます。これに対する「差がある」を**対立仮説** $H_1$ と呼びます。

確かめたいのは $H_1$ なのに $H_0$ を立てるのは、効果が無いとすれば差は0の1つに決まり、偶然の揺れだけでどんな差が出るかを計算できるからです。

**ステップ2：差を標準誤差で割る**

本当の差が0でも、観測される平均の差は人を選び直すたびに揺れます。その揺れの大きさ（標準誤差）は、[2つの平均の差の信頼区間](/stats-pre1/1.17-ci-advanced/)と同じ式で $8\\sqrt{1/50+1/50} = 1.6$ mmHg です。

観測した差を標準誤差で割った値を**検定統計量**と呼びます。差が偶然の揺れの何倍かを表します。

$$z = \\frac{3.5}{1.6} = 2.19$$

**ステップ3：棄却域と比べる**

$H_0$ が正しければ、$z$ は標準正規分布に従います。本当の差が0でも、$|z|$ が1.96以上になる確率は左右合わせて5%です。

そこで、この5%を**有意水準** $\\alpha$ としてデータを見る前に決めておき、$|z| \\ge 1.96$ の範囲を**棄却域**とします。$z$ が棄却域に入ったら $H_0$ を**棄却**し、差は**統計的に有意**だと言います。

[[f-reject]]

新薬は $2.19 \\ge 1.96$ なので棄却し、「差がある」と判断します。

[[think:差が 2.5 mmHg だったら、どう判断するでしょうか。]]$z = 2.5/1.6 = 1.56 < 1.96$ なので、$H_0$ を棄却しません。差が0と分かったのではなく、偶然の揺れと区別できなかっただけです。[[/think]]

母標準偏差が分からなければ、標本標準偏差で置き換えて $t$ 分布の点と比べます（**$t$ 検定**。[平均の t 検定](/stats-pre1/1.18c-t-tests/)で詳しく扱います）。

---

### 2. P値は面積

棄却したかだけでは、1.96をわずかに超えたのか大きく超えたのかが分かりません。そこで、観測値より端の側（左右とも）にある面積も報告します。これが**P値**です。

[[f-pvalue]]

新薬では左右に0.014ずつ、合わせて0.029（約0.03）です。「差が本当に0なら、どちら向きにでも 3.5 mmHg 以上の差が出るのは100回に3回ほど」という意味です。

図の灰色の点線より外なら面積は5%以下なので、$P \\le \\alpha$ と「$z$ が棄却域に入る」は同じ判断です。

左右を合わせるこの検定を**両側検定**と呼びます。向き（新薬のほうが下がる）を前もって決めるのが**片側検定**で、その側だけでP値は0.014です。後から向きを選べるとP値を半分にできてしまいます。

---

### 3. P値で言えないこと

P値は差の大きさを表しません。大きさは95%信頼区間で見ます。

$$3.5 \\pm 1.96 \\times 1.6 = [0.36,\\ 6.64]$$

[[f-ci-test]]

区間が0を含まないのは $|z| > 1.96$ のときで、棄却する条件と同じです。

| 読み違い | 正しくは |
|---|---|
| $H_0$ が正しい確率は3% | $H_0$ が正しいと**仮定したとき**に、この差以上が出る確率が3% |
| P > 0.05 だから差は無い | 差を見つける力が足りなかっただけかもしれない（[検定の誤りと検出力](/stats-pre1/1.18b-power/)） |
| P値が小さいほど効果が大きい | 差が小さくても、人数を増やせばP値は小さくなる |

たとえば差が 0.5 mmHg でも、1万人ずつなら標準誤差は $8\\sqrt{2/10000} = 0.113$、$z = 4.42$ で、P値は0.00001程度です。

差を（標準誤差でなく）標準偏差で割った**効果量** $d$ も見ます。単位や人数の違う研究どうしでも比べられます。目安は0.2で小、0.5で中、0.8で大です。

| | 新薬 | 大人数 |
|---|---|---|
| 人数 | 50人ずつ | 1万人ずつ |
| 差（mmHg） | 3.5 | 0.5 |
| P値 | 0.03 | 0.00001 |
| 効果量 $d$ | $0.44$ | $0.06$ |

大人数の例はP値が小さいのに $d$ は小の目安にも届きません。統計的に有意とは「偶然とは言いにくい」という意味で、実用上の大きさとは別です。新薬の 3.5 mmHg は偶然とは言いにくく、$d = 0.44$ は小と中の間です。区間からは、0.4 mmHg ほどの小さな効果である可能性も残ります。`,keyFormulas:[{label:`P値の定義（両側）`,formula:`P = P(|Z| \\ge |z_{\\text{obs}}| \\mid H_0)`},{label:`2群の平均の差の z（母標準偏差が既知）`,formula:`z = \\dfrac{\\bar{x}_1 - \\bar{x}_2}{\\sigma\\sqrt{1/n_1 + 1/n_2}}`}],quiz:[{id:`i1-1`,question:`P値の正しい定義は？`,options:[`帰無仮説のもとで観測値以上に極端なデータが得られる確率`,`データを見たあとで、対立仮説が正しいと言える確率`,`差の大きさを、標準偏差を単位にして表した指標`,`データを見たあとで、帰無仮説が正しいと言える確率`],correctAnswer:0,explanation:`P値は「帰無仮説が正しいという仮定のもとで、今回と同じかそれ以上に極端な結果が起きる確率」です。帰無仮説が正しい確率でも、対立仮説が正しい確率でもありません。P値が小さい（例：0.03 < 0.05）ほど「帰無仮説のもとではこのデータは起きにくい」ことを示し、帰無仮説を棄却する根拠になります。`},{id:`i1-21`,question:`2群の平均の差の95%信頼区間が $[-0.5,\\ 4.1]$ でした。同じデータで「差は0」を有意水準5%の両側検定にかけると、どう判断するか？`,options:[`区間の大半が正の側にあるので、帰無仮説を棄却する`,`区間が0を含んでいるので、帰無仮説を棄却しない`,`区間の幅が4.6と広いので、帰無仮説を棄却する`,`区間からは分からないので、P値を計算し直す`],correctAnswer:1,explanation:`95%信頼区間が0を含まないことと、両側5%の検定で棄却することは、どちらも $|z| > 1.96$ という同じ条件です。この区間は0を含むので棄却しません。ただし差が0と分かったのではなく、$-0.5$ から $4.1$ までのどの差もデータと矛盾しない、ということです。`},{id:`i1-6`,question:`効果量とは何か？`,options:[`P値の逆数で、偶然とは言いにくい度合いを表す値`,`差を標準偏差で割り、人数に左右されない形にした値`,`差を標準誤差で割り、人数が増えるほど大きくなる値`,`有意水準からP値を引いて、余裕の大きさを表す値`],correctAnswer:1,explanation:`効果量は、差の大きさを人数に左右されない形で表す指標です。代表例は平均の差を標準偏差で割った $d$ で、$d = 0.2$ が小、$0.5$ が中、$0.8$ が大の目安とされます。本当の差が0でない限り、人数を増やせばP値はいくらでも小さくなります。本文の例では、1万人ずつ集めた差 0.5 mmHg（$d = 0.06$）のほうが、50人ずつの差 3.5 mmHg（$d = 0.44$）よりP値がずっと小さくなりました。`},{id:`i1-11`,question:`標準偏差 8 の測定で、32人ずつの2群を比べたところ、平均の差は 4.0 でした。差が0という帰無仮説のもとでの検定統計量 $z$ はいくつか？`,options:[`$2.83$`,`$0.50$`,`$2.00$`,`$8.00$`],correctAnswer:2,explanation:`標準誤差は $8\\sqrt{1/32 + 1/32} = 8 \\times 0.25 = 2.0$ なので、$z = 4.0/2.0 = 2.00$ です。$2.83$ は1群分の標準誤差 $8/\\sqrt{32}$ で割った値、$0.50$ は標準偏差で割った効果量、$8.00$ は平方根を取り忘れた値です。`},{id:`i1-12`,question:`検定統計量が $z_{\\text{obs}} = 2.00$ でした。$P(Z \\ge 2.00) = 0.023$ を使うと、両側検定のP値はいくつか？`,options:[`$0.023$`,`$0.046$`,`$0.977$`,`$0.954$`],correctAnswer:1,explanation:`両側検定では、差の向きを問わないので左右の面積を合わせ、$P = 2 \\times 0.023 = 0.046$ です。$0.023$ は右側だけの面積（片側検定のP値）、$0.977$ は観測値より左側の面積、$0.954$ は $-2$ から $2$ までの内側の面積です。`},{id:`i1-13`,question:`新薬の例では $z_{\\text{obs}} = 2.19$ で、両側検定のP値は 0.03 でした。「新薬のほうが下がる」と向きを前もって決めた片側検定なら、P値はおよそいくつか？`,options:[`$0.986$`,`$0.03$`,`$0.06$`,`$0.014$`],correctAnswer:3,explanation:`片側検定では右側の面積だけをとるので、両側の 0.029 の半分の $P(Z \\ge 2.19) = 0.014$ です。$0.03$ は両側のP値のまま、$0.06$ は2倍にした値、$0.986$ は観測値より左側の面積です。`},{id:`i1-14`,question:`100人ずつの2群で、平均の差が 6、標準偏差がどちらも 12 でした。効果量 $d$ はいくつか？`,options:[`$3.54$`,`$2.0$`,`$0.5$`,`$0.06$`],correctAnswer:2,explanation:`効果量は差を標準偏差で割った $d = 6/12 = 0.5$ で、人数には左右されません。$3.54$ は差を標準誤差 $12\\sqrt{2/100}$ で割った検定統計量 $z$、$2.0$ は割る向きを逆にした値、$0.06$ は人数で割った値です。`},{id:`i1-15`,question:`検定統計量が $z_{\\text{obs}} = 2.19$ のとき、有意水準 5%（境界 1.96）と有意水準 1%（境界 2.58）の両側検定の判断はどうなるか？`,options:[`1%では棄却し、5%では棄却しない`,`5%でも1%でも、帰無仮説を棄却する`,`5%でも1%でも、帰無仮説を棄却しない`,`5%では棄却し、1%では棄却しない`],correctAnswer:3,explanation:`$|z| = 2.19$ は 1.96 を超えるので5%では棄却域に入りますが、2.58 には届かないので1%では入りません。P値 0.03 で言えば、$0.01 < 0.03 < 0.05$ という関係と同じです。`},{id:`i1-16`,question:`新薬とプラセボを比べる検定で、帰無仮説 $H_0$ に置くのはどれか？`,options:[`新薬の効果は、プラセボより 3.5 mmHg 大きい`,`新薬とプラセボの効果は同じで、差は0である`,`新薬の効果は、プラセボより大きい`,`差の向きは、データを見てから決める`],correctAnswer:1,explanation:`帰無仮説には「効果は同じ（差は0）」を置きます。効果が無いとすれば差は0の1つに決まり、偶然の揺れだけでどんな差が出るかを計算できるからです。3.5 は観測した値で、確かめたい仮説ではありません。「差がある」「新薬のほうが大きい」は対立仮説で、向きを決めるなら片側検定として、データを見る前に決めておきます。`},{id:`i1-17`,question:`標準偏差 8 の測定で、1万人ずつの2群の平均の差が 0.5 でした。検定統計量 $z$ はおよそいくつか？`,options:[`$0.06$`,`$6.25$`,`$4.42$`,`$0.11$`],correctAnswer:2,explanation:`標準誤差は $8\\sqrt{2/10000} = 0.113$ なので、$z = 0.5/0.113 = 4.42$ で、P値はとても小さくなります。けれども効果量は $0.5/8 = 0.06$ しかなく、統計的に有意であることと効果が大きいことは別です。$6.25$ は1群分の標準誤差 $8/\\sqrt{10000}$ で割った値、$0.11$ は標準誤差そのものです。`}]},{id:`1.18c-t-tests`,updatedAt:`2026-12-03`,title:`平均の t 検定：1標本・対応のあるデータ・2標本・ウェルチ`,chapter:8,description:`新薬の例で、平均を決まった値と比べる1標本 t 検定、同じ人の前後を比べる対応のある t 検定、2つの群を比べる2標本 t 検定とウェルチの t 検定を学びます。`,content:`💡 **このモジュールで学ぶこと**

新薬を10人に試したところ、血圧が平均5mmHg下がりました（[信頼区間：考え方と母平均](/stats-pre1/1.16-ci/)と同じ例です）。この薬で、血圧は下がったと言えるでしょうか。また、プラセボ（有効成分の入っていない薬）と比べても、下がると言えるでしょうか。

[仮説検定の手順](/stats-pre1/1.18-inference/)では、母標準偏差 $\\sigma$ が分かるとして $z$ で判断しました。実際には $\\sigma$ は分からないことがほとんどです。

そこで $\\sigma$ の代わりに標本標準偏差 $s$ を使い、$t$ 分布で判断します。これを **$t$ 検定**と呼びます。

読み終えると、次のことができるようになります。

- 1つの群の平均を決まった値と比べる $t$ 検定ができる
- 同じ人の前後を比べるとき、差をとって $t$ 検定ができる
- 2つの群を比べる $t$ 検定で、プール分散とウェルチの方法の違いが分かり、ふつうはウェルチを選べる
- 前後の比較だけでは薬の効果と言えない理由を説明できる

---

### 1. 平均を決まった値と比べる：1標本 $t$ 検定

10人それぞれについて、薬を飲む前と後の血圧の差（下がった量）をとりました。その平均は $\\bar{x} = 5$ mmHg、標本標準偏差は $s = 6$ mmHg です。

下がった量の母平均を $\\mu$ とし、[仮説検定の手順](/stats-pre1/1.18-inference/)と同じく帰無仮説 $H_0: \\mu = 0$ を立てます。向きを前もって決めず、上がる向きも下がる向きも区別しない両側検定で、「$\\mu$ は0ではない」と言えるかを確かめます。

検定統計量は、$z$ の式の $\\sigma$ を $s$ に置き換えたものです。

$$t = \\frac{\\bar{x} - 0}{s/\\sqrt{n}} = \\frac{5}{6/\\sqrt{10}} \\approx 2.64$$

$H_0$ が正しく、母集団が正規分布なら、この $t$ は自由度 $n-1 = 9$ の $t$ 分布に従います。両側5%の棄却域は、[信頼区間](/stats-pre1/1.16-ci/)で倍率に使った $t_{0.025}(9) = 2.262$ より外側です。

[[f-ttest-one]]

$2.64 \\ge 2.262$ なので $H_0$ を棄却し、「下がった量の平均は0ではない」と判断します。P値は約0.027です。

このように、1つの群の平均を決まった値 $\\mu_0$ と比べる検定を **1標本 $t$ 検定**と呼びます。

両側検定で棄却したこの結論は、95%信頼区間 $[0.71,\\ 9.29]$ が0を含まないことと同じです。区間も検定も同じ倍率2.262を使うので、「区間が $\\mu_0$ を含まない」と「$|t| \\ge 2.262$」は同じ判断になります。

「下がる向き」だけを前もって決めておく片側検定なら、棄却域は $t_{0.05}(9) = 1.833$ より右で、P値は約0.014です。

---

### 2. 同じ人の前後を比べる：対応のある $t$ 検定

第1節のデータは、同じ10人の前と後を測った[対応のあるデータ](/stats-pre1/1.17-ci-advanced/)でした。前と後を別々の群として比べず、1人ごとに差をとったのはなぜでしょうか。

血圧は人によって大きく違い、前と後の標準偏差がそれぞれ15mmHgあるとします。前と後を別々の群として比べると $t = 5/\\sqrt{15^2/10 + 15^2/10} \\approx 0.75$ で、差をとったときの2.64よりずっと小さくなります。差をとると、もともと血圧が高い人と低い人の違いが消えるからです。

前の分散を $\\sigma_{\\text{前}}^2$、後の分散を $\\sigma_{\\text{後}}^2$、前と後の共分散を $\\text{Cov}$ とすると、差の分散は $\\text{Var}(D) = \\sigma_{\\text{前}}^2 + \\sigma_{\\text{後}}^2 - 2\\,\\text{Cov}$ です。この例では前と後の相関が約0.92と強く、$\\text{Cov}$ を引く分だけ、差の分散は別々の群とみなしたときよりずっと小さくなります。

このように1人ごとに前後の差 $d_i$ を求め、その値に1標本 $t$ 検定を使う方法を **対応のある $t$ 検定**と呼びます。第1節の $\\bar{x} = 5$ と $s = 6$ は差の平均 $\\bar{d}$ と差の標準偏差 $s_d$ のことで、$t = 2.64$ がそのまま対応のある $t$ 検定の値です。

ただし、前後の比較には弱点があります。血圧が下がったのが薬の効果なのか、時間がたったことや、薬を飲んだという思い込み（プラセボ効果）によるのかを、区別できません。

薬の効果を確かめるには、同じ時期にプラセボを飲んだ人と比べる必要があります。

---

### 3. 2つの群を比べる：2標本 $t$ 検定（プール分散）

そこで、別の試験で20人を無作為に10人ずつ分け、一方に新薬、もう一方にプラセボを飲んでもらいました。

| | 新薬 | プラセボ |
|---|---|---|
| 人数 | 10 | 10 |
| 下がった量の平均（mmHg） | 5 | 1 |
| 下がった量の標準偏差 | 6 | 5 |

帰無仮説は $H_0$「2つの群の母平均は等しい」です。新薬（群1）とプラセボ（群2）の平均の差 $\\bar{x}_1 - \\bar{x}_2 = 5 - 1 = 4$ mmHg を、差の標準誤差で割ります。

2つの群の母分散が等しいと仮定すると、**プール分散** $S_p^2$ が使えます。2つの標本分散を自由度で重みづけした平均で、[2つの平均の差の信頼区間](/stats-pre1/1.17-ci-advanced/)と同じものです。

$$S_p^2 = \\frac{9 \\times 6^2 + 9 \\times 5^2}{18} = 30.5, \\qquad S_p \\approx 5.52$$

$$t = \\frac{5 - 1}{S_p\\sqrt{1/10 + 1/10}} = \\frac{4}{2.47} \\approx 1.62$$

$H_0$ のもとで、この $t$ は自由度 $n_1 + n_2 - 2 = 18$ の $t$ 分布に従い、両側5%の点は $t_{0.025}(18) = 2.101$ です。$1.62 < 2.101$ なので棄却しません。P値は約0.12です。

このように2つの群の平均を比べる検定をまとめて **2標本 $t$ 検定**と呼び、この節の方法はそのプール分散版です。

棄却しないのは、差が0と分かったからではありません。10人ずつでは、4mmHg の差を偶然の揺れと区別できなかっただけです。

[[think:各群30人で、平均と標準偏差が同じだったら、どうなるでしょうか。]]$S_p$ は同じ5.52で、標準誤差は $5.52\\sqrt{2/30} \\approx 1.426$ です。$t = 4/1.426 \\approx 2.81$ が、自由度58の両側5%の点2.002を超えるので、棄却して「差がある」と判断できます。[[/think]]

---

### 4. 分散が等しいと言えないとき：ウェルチの $t$ 検定

プール分散は、2つの群の母分散が等しいという仮定の上に立っています。とくに2群の人数が違うときにこの仮定が外れると、本当は差が無いのに棄却する確率が5%からずれます。

そこで、2つの分散を別々に使って標準誤差を求め、自由度は[ウェルチ・サタースウェイトの近似](/stats-pre1/1.17-ci-advanced/)で決めます。これが2標本 $t$ 検定のウェルチ版で、**ウェルチの $t$ 検定**と呼びます。

$$t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}} = \\frac{4}{\\sqrt{3.6 + 2.5}} \\approx 1.62$$

この比較試験では2つの群の人数が同じなので、標準誤差はプール分散のときと同じ2.47です。自由度は約17.4、両側5%の点は約2.106で、結論も変わりません。

[[think:新薬5人（標準偏差10）とプラセボ15人（標準偏差4）で、平均の差が7だったら、2つの方法の結論はどうなるでしょうか。]]プール分散では $S_p \\approx 5.89$、標準誤差 $\\approx 3.04$ で $t \\approx 2.30$ となり、自由度18の点2.101を超えて棄却します。ウェルチでは標準誤差 $\\sqrt{10^2/5 + 4^2/15} \\approx 4.59$ で $t \\approx 1.53$、自由度は約4.4で点は約2.67なので棄却しません。プール分散は、人数の多いプラセボ群の小さな分散に引っぱられます。新薬5人の平均の揺れ（$10^2/5 = 20$）を、$5.89^2/5 \\approx 6.9$ と小さく見積もっていたのです。[[/think]]

分散が等しいかどうか分からないときは、ウェルチの $t$ 検定を使います。分散が本当に等しいときでも、差を見つける力はわずかに落ちるだけです。「[等分散の検定](/stats-pre1/1.18d-variance-tests/)で棄却されなければプール分散」と2段に選ぶやり方は、有意水準が5%からずれるので勧められません。

---

### 5. どれを使うか、そして最初の問いの答え

どの $t$ 検定を使うかは、データの取り方で決まります。

| データの取り方 | 使う検定 |
|---|---|
| 1群の平均を決まった値と比べる | 1標本 $t$ 検定 |
| 同じ人の前後・2人1組 | 対応のある $t$ 検定（差の1標本 $t$ 検定） |
| 別々の人の2つの群を比べる | 2標本 $t$ 検定（ふつうはウェルチ） |

どれも、母集団（対応のある $t$ 検定では差）が正規分布に近いことを前提にしています。外れ値が混じるときや裾が重いときは、[順位を使う検定](/stats-pre1/1.20c-rank-tests/)を考えます。

最初の問いに戻ります。飲んだ10人の血圧は、対応のある $t$ 検定で下がったと言えます（$t = 2.64$、P値0.027）。一方、プラセボと10人ずつ比べた試験では、差を示せませんでした（$t = 1.62$、P値0.12。人数が同じなのでウェルチでも同じ結論です）。

薬の効果と言うには、プラセボと比べる試験で確かめる必要があります。第3節の問いのとおり、平均と標準偏差が同じままなら、各群30人で $t \\approx 2.81$ となり差を示せます。`,keyFormulas:[{label:`1標本 t 検定（自由度 n−1）`,formula:`t = \\dfrac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}`},{label:`対応のある t 検定（自由度 n−1）`,formula:`t = \\dfrac{\\bar{d}}{s_d/\\sqrt{n}}\\quad(\\text{差 } d_i \\text{ の1標本 } t \\text{ 検定})`},{label:`2標本 t 検定・プール分散版（自由度 n₁+n₂−2）`,formula:`\\begin{aligned} t &= \\dfrac{\\bar{x}_1 - \\bar{x}_2}{S_p\\sqrt{1/n_1 + 1/n_2}} \\\\ S_p^2 &= \\dfrac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2} \\end{aligned}`},{label:`2標本 t 検定・ウェルチ版（自由度 ν はウェルチ・サタースウェイトの近似）`,formula:`\\begin{aligned} t &= \\dfrac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}} \\\\ \\nu &\\approx \\dfrac{(s_1^2/n_1 + s_2^2/n_2)^2}{\\dfrac{(s_1^2/n_1)^2}{n_1-1} + \\dfrac{(s_2^2/n_2)^2}{n_2-1}} \\end{aligned}`}],quiz:[{id:`tt1-1`,question:`正規分布に従う母集団から16個とり、$\\bar{x} = 52$、$s = 8$ を得ました。$H_0: \\mu = 50$ の1標本 $t$ 検定の $t$ の値はどれですか。`,options:[`$0.25$`,`$1.0$`,`$4.0$`,`$2.0$`],correctAnswer:1,explanation:`$t = (52-50)/(8/\\sqrt{16}) = 2/2 = 1.0$ です。$0.25$ は $\\sqrt{n}$ で割らずに $s$ で割った値、$4.0$ は $s/n$ で割った値、$2.0$ は標準誤差で割る前の差です。`},{id:`tt1-2`,question:`問1と同じデータ（16個）で、向きを前もって決めた片側検定 $H_1: \\mu > 50$ を有意水準5%で行います。棄却域の境はどれですか。`,options:[`$t_{0.025}(15) = 2.131$`,`$t_{0.05}(15) = 1.753$`,`$t_{0.05}(16) = 1.746$`,`$z_{0.05} = 1.645$`],correctAnswer:1,explanation:`片側5%なので右側の面積が5%の点、自由度は $n-1 = 15$ で $t_{0.05}(15) = 1.753$ です。2.131 は両側5%の点、1.746 は自由度を $n$ にした値、1.645 は $\\sigma$ が分かるときの $z$ の点です。問1の $t = 1.0$ は1.753より小さいので、片側でも棄却しません。`},{id:`tt1-3`,question:`新薬を飲んだ10人の、飲む前と後の血圧を比べる対応のある $t$ 検定で、実際に検定しているのはどれですか。`,options:[`「前」の平均と「後」の平均を、別々の群として比べる`,`1人ごとの差の母平均が0かどうか`,`「後」の標準偏差が「前」より小さいかどうか`,`10人のうち血圧が下がった人の割合が50%かどうか`],correctAnswer:1,explanation:`1人ごとの差 $d_i$ を1つの値として、その母平均が0かを1標本 $t$ 検定で調べます。前と後を別々の群として比べると、人による血圧の違いが差の揺れに入ってしまいます。`},{id:`tt1-4`,question:`同じ人の前後のデータで、対応のある $t$ 検定が2標本 $t$ 検定より差を見つけやすい理由はどれですか。`,options:[`差をとると自由度が大きくなり、棄却域の境が下がるから`,`差をとると、時間による変化やプラセボ効果が消えるから`,`$t$ 分布の代わりに正規分布を使えるから`,`差をとると、人による血圧の違いが消えて、ばらつきが小さくなるから`],correctAnswer:3,explanation:`もともと血圧が高い人も低い人も、差をとれば同じ土台で比べられ、差のばらつき $s_d$ が小さくなります。自由度はむしろ $n-1$ で小さくなります。プラセボ効果は、前後の比較では取り除けません。`},{id:`tt1-5`,question:`$n_1 = n_2 = 10$、$s_1 = 6$、$s_2 = 5$ のとき、プール分散 $S_p^2$ はいくらですか。`,options:[`$30.5$`,`$5.5$`,`$61$`,`$6.1$`],correctAnswer:0,explanation:`$S_p^2 = (9 \\times 36 + 9 \\times 25)/18 = 30.5$ です。$5.5$ は標準偏差の平均、$61$ は2つの分散を足しただけの値、$6.1$ は $s_1^2/n_1 + s_2^2/n_2$ でウェルチの標準誤差の2乗です。`},{id:`tt1-6`,question:`新薬12人とプラセボ10人を比べる、プール分散を使う2標本 $t$ 検定の自由度はいくつですか。`,options:[`22`,`21`,`11`,`20`],correctAnswer:3,explanation:`自由度は $n_1 + n_2 - 2 = 20$ です。2つの群の平均をそれぞれ推定した分の2を引きます。22 は人数の合計のまま、21 は1つしか引かない値、11 は人数の平均です。`},{id:`tt1-7`,question:`新薬とプラセボの2群で、母分散が等しいかどうか分かりません。平均の差を検定するとき、勧められる進め方はどれですか。`,options:[`先に等分散の検定をして、棄却されなければプール分散を使う`,`はじめからウェルチの $t$ 検定を使う`,`2群のうち大きい方の標準偏差を、両方の群に使う`,`対応のある $t$ 検定で、組にせずに差をとって使う`],correctAnswer:1,explanation:`分散が等しいか分からないときは、はじめからウェルチの $t$ 検定を使います。分散が本当に等しくても差を見つける力はわずかに落ちるだけで、等しくないのにプール分散を使うと、本当は差が無いのに棄却する確率が5%からずれます。等分散の検定で選ぶ2段のやり方も、全体の有意水準が5%からずれるので勧められません。大きい方の標準偏差を使う決まりは無く、対応のある $t$ 検定は同じ人を組にしたデータに使う方法です。`},{id:`tt1-8`,question:`2標本 $t$ 検定で $t = 1.62$、自由度18の両側5%の点が2.101でした。正しい読み方はどれですか。`,options:[`2つの群の母平均は等しいと証明された`,`母平均の差は、観測した 4mmHg だと分かった`,`棄却しないが、差が0と分かったわけではない`,`P値は0.05より小さく、差があると言える`],correctAnswer:2,explanation:`$1.62 < 2.101$ なので $H_0$ を棄却しません。差を偶然の揺れと区別できなかっただけで、差が0だと分かったのではありません。人数を増やせば差を示せることがあります。`},{id:`tt1-9`,question:`10人の下がった量について、母平均の95%信頼区間が $[0.71,\\ 9.29]$ でした。$H_0: \\mu = 0$ の両側5%の1標本 $t$ 検定の結論はどれですか。`,options:[`棄却する`,`棄却しない`,`区間からは判断できない`,`片側検定でないと判断できない`],correctAnswer:0,explanation:`区間と検定は同じ倍率 $t_{0.025}(9) = 2.262$ を使うので、「95%信頼区間が0を含まない」と「両側5%で棄却する」は同じ判断です。区間は0を含まないので棄却します。`},{id:`tt1-10`,question:`薬を飲む前と後の比較だけでは、薬の効果だと言い切れない理由はどれですか。`,options:[`10人では自由度が小さく、t 分布が使えないから`,`前後のデータは正規分布に従わないから`,`時間がたったことや、薬を飲んだという思い込みと区別できないから`,`同じ人を2回測ったデータには、$t$ 検定を使えないから`],correctAnswer:2,explanation:`前後で血圧が下がっても、薬以外の理由、たとえば時間による変化や、薬を飲んだという思い込み（プラセボ効果）で下がった可能性が残ります。同じ時期にプラセボを飲んだ群と比べる2標本の試験で確かめます。`}]},{id:`1.18d-variance-tests`,updatedAt:`2026-12-04`,title:`分散の検定：母分散のカイ二乗検定と等分散の F 検定`,chapter:8,description:`ボルトの直径の例で、母分散を決まった値と比べるカイ二乗検定と、2つの母分散を比べる F 検定を学びます。片側と両側の違い、信頼区間との対応、正規分布の仮定への強い依存も確かめます。`,content:`💡 **このモジュールで学ぶこと**

工場の機械Aで作るボルトは、直径の標準偏差が0.05 mm に保たれているはずです。10本を測ると $s = 0.07$ mm でした（[標本分布：カイ二乗分布と t 分布](/stats-pre1/1.12-sampling/)と同じ例です）。機械Aのばらつきは、大きくなったと言えるでしょうか。また、新しく入れた機械Bと比べて、ばらつきに違いはあると言えるでしょうか。

[平均の t 検定](/stats-pre1/1.18c-t-tests/)では、平均を比べました。このモジュールでは、ばらつきそのものを比べる検定を学びます。

読み終えると、次のことができるようになります。

- 母分散を決まった値と比べる $\\chi^2$ 検定ができ、片側と両側の違いを説明できる
- 2つの母分散が等しいかを、$F$ 検定で判断できる
- 検定の結論を、[母分散の信頼区間](/stats-pre1/1.16b-ci-proportion-variance/)や[分散の比の信頼区間](/stats-pre1/1.17b-ci-ratio-onesided/)と結びつけられる
- 分散の検定が正規分布の仮定に強く頼ることと、使ってはいけない場面を説明できる

---

### 1. 母分散を決まった値と比べる：$\\chi^2$ 検定

工場で困るのは、ばらつきが大きくなったときです。そこで、データを見る前から向きを決め、帰無仮説 $H_0: \\sigma^2 = 0.05^2$ と、対立仮説 $H_1: \\sigma^2 > 0.05^2$ を立てます（保たれているはずの 0.05 を $\\sigma_0$ と書きます）。

$H_0$ が正しく、母集団が正規分布なら、次の量は自由度 $n-1 = 9$ のカイ二乗分布に従います。

$$\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2} = \\frac{9 \\times 0.07^2}{0.05^2} = 17.64$$

$s$ が $\\sigma_0$ より大きいほど、この値は大きくなります。そこで、自由度9のカイ二乗分布の上側5%点 $\\chi^2_{0.05}(9) = 16.92$ 以上を棄却域にします。

$17.64 \\ge 16.92$ なので $H_0$ を棄却し、「ばらつきは大きくなった」と判断します。P値は、[標本分布](/stats-pre1/1.12-sampling/)で求めた右の面積と同じ約0.040です。

このように母分散を決まった値 $\\sigma_0^2$ と比べる検定を、**母分散の $\\chi^2$ 検定**と呼びます。[適合度の検定](/stats-pre1/1.20-testing-applied/)も $\\chi^2$ 分布を使いますが、度数のずれを見る別の検定です。

向きを決めない両側検定なら、5%を左右に2.5%ずつ分け、2.70以下か19.02以上で棄却します。17.64 は19.02に届かないので、両側では棄却しません。両側のP値は、観測値のある右の裾の面積0.040を2倍した約0.08です。

[[f-chi2-test]]

両側で棄却しないことは、[母分散の信頼区間](/stats-pre1/1.16b-ci-proportion-variance/)の結論と一致します。両側95%の区間 $[0.00232,\\ 0.0163]$ は、$0.05^2 = 0.0025$ を含んでいました。

片側の検定には、[片側信頼限界](/stats-pre1/1.17b-ci-ratio-onesided/)が対応します。5%を片側にまとめた下側限界は $9s^2/16.92 \\approx 0.00261$ で、0.0025 を上回るので、「母分散は0.0025より大きい」と言えます。

両側と片側のどちらを使うかは、データを見る前に決めておきます。結果を見てから片側に切り替えると、本当は変わっていないのに棄却する確率が、最大で10%になります。

[[think:ばらつきが小さくなったかを確かめたいときは、どの点と比べればよいでしょうか。]]向きが逆なので、棄却域は左の裾になります。下側5%点 $\\chi^2_{0.95}(9) = 3.33$ 以下なら棄却します。[[/think]]

---

### 2. 2つの母分散を比べる：$F$ 検定

機械Aのばらつきが大きくなったので、工場は新しい機械Bを入れ、ボルトを16本測りました。標準偏差は $s_B = 0.035$ mm です。機械Aの10本（$s_A = 0.07$）と比べて、2台のばらつきは違うと言えるでしょうか。

帰無仮説は $H_0: \\sigma_A^2 = \\sigma_B^2$、対立仮説は $H_1: \\sigma_A^2 \\ne \\sigma_B^2$ です。2つの標本が独立で、母集団がどちらも正規分布なら、$H_0$ のもとで標本分散の比は $F$ 分布に従います（[標本分布：F 分布と非心分布](/stats-pre1/1.12b-f-noncentral/)）。ふつうは大きい方を分子に置きます。

$$F = \\frac{s_A^2}{s_B^2} = \\frac{0.07^2}{0.035^2} = 4.0, \\qquad F \\sim F(9,\\ 15)$$

両側5%なら、上側2.5%点 $F_{0.025}(9, 15) = 3.12$ 以上か、下側2.5%点 $F_{0.975}(9, 15) = 0.265$ 以下で棄却します。下側の点は、自由度を入れ替えた上側の点の逆数 $1/F_{0.025}(15, 9) = 1/3.77$ で求めます。

[[f-f-test]]

$4.0 \\ge 3.12$ なので $H_0$ を棄却し、「2台のばらつきは違う」と判断します。P値は、計算ソフトで求めた右の面積0.0089を2倍した約0.018です。

分子と分母を逆に置いても、結論は同じです。比 $s_B^2/s_A^2 = 0.25$ は $F(15, 9)$ に従い、その下側2.5%点 $1/F_{0.025}(9, 15)$、つまり $1/3.12 \\approx 0.32$ を下回ります。

このように2つの母分散が等しいかを確かめる検定を、**等分散の $F$ 検定**と呼びます。この結論は、[分散の比の信頼区間](/stats-pre1/1.17b-ci-ratio-onesided/)とも対応します。$\\sigma_A^2/\\sigma_B^2$ の95%区間は $[4.0/3.12,\\ 4.0/0.265] = [1.28,\\ 15.1]$ で、1を含みません。

---

### 3. 使うときの注意

分散の検定は、母集団が正規分布であることに、平均の $t$ 検定よりずっと強く頼ります。母集団の[尖度](/stats-pre1/1.5-dist-features/)が大きいと、$s^2$ は $\\chi^2$ 分布の前提より大きく揺れ、本数を増やしてもこのずれは消えないからです。

裾の重い分布では、本当は分散が等しくても5%よりずっと多く棄却してしまいます。使う前に、後で学ぶ [Q-Q プロット](/stats-pre1/1.20b-nonparametric/)などで、正規分布に近いかを確かめます。

正規分布から外れていても結論がぶれにくい方法として、ルビーン検定があり、3台以上にも使えます。3台以上に $F$ 検定を広げたバートレット検定は、正規分布に同じく強く頼ります。

また、2標本の平均を比べる前に $F$ 検定をして、棄却されなければプール分散を使う、という2段の選び方は勧められません（[平均の t 検定](/stats-pre1/1.18c-t-tests/)の第4節）。分散が等しいか分からないときは、はじめからウェルチの $t$ 検定を使います。

---

### 4. 最初の問いへの答え

機械Aのばらつきは、片側の $\\chi^2$ 検定で大きくなったと言えます（$\\chi^2 = 17.64$、P値0.040）。両側の検定や両側95%の区間では言い切れず、向きを前もって決めておいたかどうかが結論を分けました。

機械Bとのばらつきの違いは、$F$ 検定で示せました（$F = 4.0$、P値0.018）。分散の比は1.28倍から15.1倍と見積もれ、機械Aの方がばらつきは大きいと言えます。`,keyFormulas:[{label:`母分散のカイ二乗検定（帰無仮説のもとでの分布）`,formula:`\\chi^2 = (n-1)S^2/\\sigma_0^2 \\sim \\chi^2(n-1)`},{label:`等分散の F 検定（帰無仮説のもとでの分布）`,formula:`F = S_1^2/S_2^2 \\sim F(n_1-1,\\ n_2-1)`},{label:`F 分布の下側の点`,formula:`F_{1-\\alpha/2}(m,\\ n) = 1/F_{\\alpha/2}(n,\\ m)`}],quiz:[{id:`vt1-1`,question:`$\\sigma_0 = 0.05$ の工程で10本を測ると $s = 0.06$ でした。$H_0: \\sigma^2 = 0.05^2$ の検定統計量 $(n-1)s^2/\\sigma_0^2$ はいくつですか。`,options:[`$10.8$`,`$12.96$`,`$14.4$`,`$1.44$`],correctAnswer:1,explanation:`$9 \\times 0.06^2/0.05^2 = 9 \\times 1.44 = 12.96$ です。$14.4$ は $n-1$ でなく $n = 10$ を掛けた値、$10.8$ は標準偏差の比 1.2 に9を掛けた値で2乗を忘れています。$1.44$ は分散の比だけで、自由度を掛けていません。`},{id:`vt1-2`,question:`ボルトの例で、統計量17.64を「ばらつきが大きくなったか」の片側5%検定にかけるとき、比べる点はどれですか。`,options:[`上側5%点 16.92`,`下側5%点 3.33`,`両側の上の点 19.02`,`自由度そのものの 9`],correctAnswer:0,explanation:`大きくなったかだけを問うので、棄却域は右の裾に5%をまとめた $\\chi^2_{0.05}(9) = 16.92$ 以上です。17.64 はこれを超えるので棄却します。19.02 は両側検定で右に2.5%を置いたときの点、3.33 は小さくなったかを問うときの点です。`},{id:`vt1-3`,question:`ボルトの例で、両側5%の検定では棄却せず、片側5%の検定では棄却しました。正しい説明はどれですか。`,options:[`片側は5%を右にまとめるので、境目が16.92に下がるから`,`片側の検定のほうが、自由度が1つ大きくなって境目が下がるから`,`両側の検定は母分散の区間と対応しないから`,`片側の検定ではP値が2倍になるから`],correctAnswer:0,explanation:`両側では右の裾に2.5%しか置かないので境目は19.02ですが、片側では5%をまとめて置くので16.92まで下がります。17.64 はその間にあります。自由度はどちらも9で、P値は片側のほうが小さく（両側の半分に）なります。両側で棄却しないことは、母分散の両側95%区間が0.0025を含むことと同じです。`},{id:`vt1-4`,question:`両側の検定で棄却されなかったのを見てから、片側の検定に切り替えて棄却しました。何が問題ですか。`,options:[`片側にすると自由度が変わるので、統計量の計算をやり直す必要がある`,`片側の検定は母分散には使えない`,`P値が大きくなりすぎる`,`本当は変わっていないのに棄却する確率が、5%より大きくなる`],correctAnswer:3,explanation:`結果を見てから都合のよい向きを選ぶと、左右どちらに外れても棄却できることになり、誤って棄却する確率は5%を超えます。向きは、データを見る前に問いから決めておきます。`},{id:`vt1-5`,question:`機械Aの10本で $s_A^2 = 0.0049$、機械Bの16本で $s_B^2 = 0.001225$ でした。$F = s_A^2/s_B^2$ の値と、$H_0$ のもとでの分布の組はどれですか。`,options:[`$4.0$、$F(10,\\ 16)$`,`$2.0$、$F(9,\\ 15)$`,`$0.25$、$F(9,\\ 15)$`,`$4.0$、$F(9,\\ 15)$`],correctAnswer:3,explanation:`$0.0049/0.001225 = 4.0$ で、自由度は分子が $10-1 = 9$、分母が $16-1 = 15$ です。$F(10,\\ 16)$ は人数をそのまま使った誤り、$2.0$ は標準偏差の比、$0.25$ は分子と分母を逆にした比です。`},{id:`vt1-6`,question:`$F(9,\\ 15)$ の下側2.5%点を、上側の点の表から求めるにはどうしますか（$F_{0.025}(9,\\ 15) = 3.12$、$F_{0.025}(15,\\ 9) = 3.77$）。`,options:[`$1/3.12 \\approx 0.32$`,`$3.12 - 3.77$ の絶対値`,`$1/3.77 \\approx 0.265$`,`$3.12/3.77 \\approx 0.828$`],correctAnswer:2,explanation:`比の上下を入れ替えると自由度も入れ替わるので、$F_{0.975}(9,\\ 15) = 1/F_{0.025}(15,\\ 9) = 1/3.77 \\approx 0.265$ です。$1/3.12 \\approx 0.32$ は自由度を入れ替え忘れた値（$F(15,\\ 9)$ の下側の点）、$3.12/3.77$ は2つの点を割っただけで意味のない値です。`},{id:`vt1-7`,question:`ボルトの例の $F = 4.0$ を両側5%で検定しました。正しい結論はどれですか。`,options:[`5%点 2.59 と比べて棄却するが、両側では判断できない`,`3.12 以上なので、2台のばらつきは違うと判断する`,`4.0 は1より大きいので、比べるまでもなく棄却する`,`自由度が違うので、F 検定は使えない`],correctAnswer:1,explanation:`両側5%では上側2.5%点 $F_{0.025}(9,\\ 15) = 3.12$ と比べ、$4.0 \\ge 3.12$ なので棄却します。P値は約0.018です。比が1より大きいだけでは、偶然の揺れとの区別はつきません。自由度は2つの標本で違っていてかまいません。`},{id:`vt1-8`,question:`2つの母分散の比 $\\sigma_A^2/\\sigma_B^2$ の95%信頼区間が $[1.28,\\ 15.1]$ でした。同じデータで等分散の両側5%の $F$ 検定をすると、どうなりますか。`,options:[`区間が広すぎるので、判断できない`,`区間が1を含まないので、等分散を棄却する`,`区間が4.0を含むので、棄却しない`,`区間の幅が1より大きいので、棄却しない`],correctAnswer:1,explanation:`比の区間が1を含まないことと、両側5%の $F$ 検定で「比は1」を棄却することは同じ条件です。区間が推定値4.0を含むかで判断するのではありません。`},{id:`vt1-9`,question:`分散の $\\chi^2$ 検定や $F$ 検定を使うときの注意として、正しいものはどれですか。`,options:[`標本が大きければ、母集団が正規分布でなくても結論は正しくなる`,`外れ値があっても、結論はほとんど変わらない`,`平均の $t$ 検定より強く、母集団が正規分布であることに頼る`,`母集団の尖度が大きいほど、棄却しにくくなる`],correctAnswer:2,explanation:`$s^2$ の揺れ方は母集団の尖度で大きく変わるので、人数を増やしても正規分布でないことの影響は消えません。裾の重い分布では、分散が等しくても5%より多く棄却してしまいます。`},{id:`vt1-10`,question:`2標本の平均を比べる前に等分散の $F$ 検定をして、棄却されなければプール分散の $t$ 検定を使う、というやり方について正しいのはどれですか。`,options:[`等分散が確かめられるので、最も正確なやり方`,`$F$ 検定の有意水準を1%に下げて棄却しにくくすれば、2段に選んでも問題はない`,`2段だと有意水準が5%からずれるので、はじめからウェルチの $t$ 検定を使う`,`人数が同じときだけ、このやり方が必要になる`],correctAnswer:2,explanation:`$F$ 検定で棄却されないことは等分散の証明にならず、2段に選ぶと最終的な $t$ 検定の有意水準が5%からずれます。分散が等しいか分からないときは、はじめからウェルチの $t$ 検定を使います。`}]},{id:`1.18b-power`,updatedAt:`2026-11-28`,title:`検定の誤りと検出力：必要な人数と多重検定`,chapter:8,description:`第1種と第2種の過誤と検出力を2つの山で見て、見逃しを抑えるのに必要な人数を逆算します。検定を何回も行うときの補正も学びます。`,content:`💡 **このモジュールで学ぶこと**

[仮説検定の手順とP値の解釈](/stats-pre1/1.18-inference/)では、新薬とプラセボを50人ずつで比べました。母標準偏差は 8 mmHg で、差 3.5 mmHg を標準誤差 1.6 で割った $z = 2.19$ から「差がある」と判断しました。

この判断は誤りうるのでしょうか。差が無いのに「有る」と言う誤りは、有意水準 $\\alpha$ で5%に抑えました。では、差が有るのに見逃す誤りはどれくらい起き、何人集めれば小さくできるのでしょうか。

読み終えると、次の3つができるようになります。

1. 第1種の過誤、第2種の過誤、検出力を、2つの山と境界で説明できる
2. 見逃しを20%以下にするのに何人要るかを計算し、見つけたい差が半分なら人数が4倍になる理由を言える
3. 検定を何回も行うと誤りが増える理由を説明し、ボンフェローニ補正を使える

---

### 1. 2種類の誤りと検出力

本当の状態（差が有るか無いか）と検定の判断（棄却するかしないか）を組み合わせると4通りあり、そのうち2つが誤りです。

[[type-error-table]]

- **第1種の過誤**：差が無いのに「差がある」とする誤り。起きる確率の上限が有意水準 $\\alpha$ で、検定の前に決めておきます
- **第2種の過誤**：差が有るのに見逃す誤り。その確率を $\\beta$ と書きます
- **検出力** $1-\\beta$：差が有るときに、正しく棄却できる確率

$\\alpha$ は自分で決められますが、$\\beta$ は本当の差の大きさ、ばらつき、人数で決まります。観測された差 3.5 mmHg が本当の差だったとして、50人ずつの検定がそれを見つける確率を求めます。

棄却するのは $|z| \\ge 1.96$、つまり観測される差が $\\pm 1.96 \\times 1.6 = \\pm 3.14$ mmHg より外のときです。

[[f-power-design]]

- 青の山は、本当の差が0のときに観測される差の分布です。左右の赤い部分を合わせた面積が $\\alpha = 5\\%$ です
- 本当の差が 3.5 なら、観測される差は 3.5 を中心に標準誤差 1.6 で揺れます（緑の山）。緑の山は左の境界から遠く、その外に出る確率はほぼ0なので、右の境界を超える確率が検出力です

$$P\\left(Z > \\frac{3.14 - 3.5}{1.6}\\right) = P(Z > -0.23) = 0.59$$

今回は棄却できましたが、差が本当にあっても4割の確率で見逃す試験だったのです。

境界を右へ動かす（$\\alpha$ を小さくする）と、第1種の過誤は減り、灰色の $\\beta$ は増えます。$\\alpha$ を変えずに $\\beta$ を減らすには、人数を増やします。

---

### 2. 何人集めればよいか

次の試験に向けて「本当の差が 3.5 mmHg なら、検出力 80% で見つけたい」と決め、必要な人数を逆算します。

検出力 80% は、見逃す確率 $\\beta = 0.2$ のことです。図の下段（82人ずつ）がちょうどこの状態で、境界は次の2つを同時に満たしています。

- 青の山の中心 0 から、標準誤差の 1.96 個分だけ右（右端の面積が $\\alpha/2 = 0.025$）
- 緑の山の中心 3.5 から、標準誤差の 0.84 個分だけ左（左側の面積が $\\beta = 0.2$）

2つの長さを足すと、差 3.5 がちょうど埋まります。標準正規分布で上側の面積が $p$ になる点を $z_p$ と書くと、$z_{0.025} = 1.96$、$z_{0.2} = 0.84$ です（左右対称なので左側も同じ）。

$$\\delta = (z_{\\alpha/2} + z_{\\beta}) \\times \\text{SE}, \\qquad \\text{SE} = \\sigma\\sqrt{\\frac{2}{n}}$$

$\\delta$ は見つけたい差、$n$ は1群の人数です。これを $n$ について解き、$\\sigma = 8$、$\\delta = 3.5$ を入れます。

$$\\begin{aligned} n &= \\frac{2(z_{\\alpha/2} + z_{\\beta})^2\\sigma^2}{\\delta^2} \\\\ &= \\frac{2 \\times (1.96 + 0.84)^2 \\times 8^2}{3.5^2} = 81.92 \\end{aligned}$$

切り上げて82人ずつ、合わせて164人です。

[[think:見つけたい差が半分の 1.75 mmHg なら、1群は何人要るでしょうか。]]$\\delta$ は2乗で分母にあるので、差が半分なら人数は4倍です。$81.92 \\times 4 = 327.7$ を切り上げて328人ずつになります。[[/think]]

群が1つで、平均を決まった値と比べるとき（1標本）は、SE が $\\sigma/\\sqrt{n}$ なので式の 2 が消えます。同じ人で新薬とプラセボを比べる[対応のあるデータ](/stats-pre1/1.18c-t-tests/)なら、組ごとの差の標準偏差 $\\sigma_D$ を入れた1標本の式を使います。ばらつきが減る分、人数は少なくて済みます。

#### 検出力曲線

本当の差は 3.5 とは限らないので、差の大きさごとに検出力を描きます。これが**検出力曲線**です。

[[f-power-curve]]

- 差が0のとき、どの曲線も高さは $\\alpha = 0.05$ です。差が無いのに棄却する確率なので、第1種の過誤そのものです
- 差が大きいほど、人数が多いほど、曲線は早く1に近づきます
- 20人ずつの小さな試験だと、差が 3.5 でも検出力は 0.28 しかありません。この人数で P > 0.05 が出ても、「差は無い」とは言えません

---

### 3. 検定を何回も行うとき

ここまでは検定を1回だけ行う前提でした。新薬の試験で、血圧のほかに体重や脈拍など20項目を測り、1つずつ検定したとします。新薬が何にも効かなくても、どれかで「差がある」が出やすくなります。

第1種の過誤の確率は、1回の検定なら5%です。すべての $H_0$ が正しく、しかも検定どうしが独立なら、$k$ 回のうち1回も誤らない確率は $0.95^k$ なので、少なくとも1回誤る確率は $1 - 0.95^k$ です。

| 検定の回数 $k$ | 少なくとも1回誤る確率 |
|---|---|
| 1 | 5% |
| 3 | 14% |
| 5 | 23% |
| 10 | 40% |
| 20 | 64% |

これを**多重検定**の問題と呼びます。よく使う対策が**ボンフェローニ補正**で、各検定の有意水準を $\\alpha/k$ にします。20回なら1回ごとに 0.0025 で判定します。

包除原理から、少なくとも1回誤る確率は各回の確率を足した $k \\times \\alpha/k = \\alpha$ を超えません。検定が独立でなくても成り立つので、全体を5%以下に抑えられます。代わりに1回ごとの検出力は下がります。

群の組をすべて比べる**多重比較**の方法は[分散分析](/stats-pre1/1.21-anova/)で扱います。

冒頭の問いに答えると、50人ずつでは本当の差 3.5 を4割見逃し、82人ずつなら2割に減ります。`,keyFormulas:[{label:`検出力`,formula:`1-\\beta = P(\\text{棄却} \\mid \\text{本当に差が有る})`},{label:`2群の比較で必要な1群の人数`,formula:`n = \\dfrac{2(z_{\\alpha/2}+z_{\\beta})^2 \\sigma^2}{\\delta^2}`},{label:`k 回の独立な検定で少なくとも1回誤る確率（すべての H₀ が正しいとき）`,formula:`1-(1-\\alpha)^k`},{label:`ボンフェローニ補正（k 回の検定の1回ごとの有意水準）`,formula:`\\alpha / k`}],quiz:[{id:`i1-2`,question:`「本当は差がないのに差があると判断する」誤りを何と呼びますか。`,options:[`測定誤差`,`第1種の過誤`,`第2種の過誤`,`標本誤差`],correctAnswer:1,explanation:`第1種の過誤は「帰無仮説が真なのに棄却する」誤りです。有意水準 $\\alpha$ はこの誤りを犯す確率の上限として事前に設定します（通常5%）。第2種の過誤は「対立仮説が真なのに帰無仮説を棄却しない」誤りで、$\\beta$ と表します。人数が同じなら、$\\alpha$ を厳しくすると $\\beta$ が増えます。`},{id:`i1-9`,question:`「検出力 80%」という設計は何を意味しますか。`,options:[`真の効果があるとき 80% の確率で正しく検出できる`,`どの検定でもP値が 0.2 以下に収まるように設計する`,`差が無いのに差ありとする確率を 20% に抑える`,`差が無いのに差ありと誤って判定する確率が 80%`],correctAnswer:0,explanation:`検出力80%とは「実際に差があるとき80%の確率で正しく有意差を検出できる」設計です（$\\beta = 0.2$）。必要な人数は①見つけたい差 $\\delta$ と標準偏差 $\\sigma$、②有意水準 $\\alpha$、③検出力 $1-\\beta$ の3つが決まれば計算できます。例えば見つけたい差 $\\delta$ が半分になると、$n$ は約4倍になります。試験の前にこの計算で $n$ を決めます。`},{id:`i1-18`,question:`標準偏差 10 の測定で、50人ずつの2群を有意水準 5%（両側）で比べます。本当の差が 5 のときの検出力はおよそいくつですか（$P(Z > -0.54) = 0.705$）。`,options:[`$0.71$`,`$0.29$`,`$0.05$`,`$0.54$`],correctAnswer:0,explanation:`標準誤差は $10\\sqrt{2/50} = 2$ で、棄却の境界は差の単位で $1.96 \\times 2 = 3.92$ です。本当の差が 5 なら観測される差は 5 を中心に標準誤差 2 で揺れるので、検出力は $P(Z > (3.92 - 5)/2) = P(Z > -0.54) = 0.71$ です（$0.29$ は見逃す確率 $\\beta$、$0.05$ は $\\alpha$ です）。`},{id:`i1-4`,question:`他の条件を一定として、サンプルサイズを増やすと検出力はどうなりますか。`,options:[`有意水準に依存する`,`低下する`,`変わらない`,`上昇する`],correctAnswer:3,explanation:`サンプルサイズ $n$ が大きくなると標準誤差 $\\sigma/\\sqrt{n}$ が小さくなり（2群なら $\\sigma\\sqrt{2/n}$）、小さな差でも統計的に有意になります（検出力が上がる）。ただし人数がとても多いと、実用上意味のない小さな差でも有意になります。有意かどうかだけでなく、差の大きさも合わせて見ます。`},{id:`i1-7`,question:`本当の差が予想した向きにあるとき、同じ有意水準の両側検定と比べて、片側検定の検出力はどうなりますか。`,options:[`低くなる`,`変わらない`,`高くなる`,`サンプルサイズに依存する`],correctAnswer:2,explanation:`片側検定（[仮説検定の手順とP値の解釈](/stats-pre1/1.18-inference/)で学んだもの）は「$\\mu > \\mu_0$」のように一方向だけを棄却域にするので、有意水準 5% を片側に全部使えます（境界が $z_{0.025}=1.96$ から $z_{0.05}=1.645$ に下がる）。そのため、予想した向きの差に対しては検出力が上がります。ただし向きはデータを見る前に決めておく必要があり、逆向きの差はどれだけ大きくても検出できません。`},{id:`i1-10`,question:`標準偏差 10 の測定で、2群の差 5 を有意水準 5%（両側）、検出力 80% で見つけたい。1群あたり何人必要ですか（$z_{0.025}=1.96$、$z_{0.2}=0.84$）。`,options:[`32人`,`63人`,`126人`,`314人`],correctAnswer:1,explanation:`2群の比較では $n = 2(z_{\\alpha/2}+z_{\\beta})^2\\sigma^2/\\delta^2 = 2 \\times 2.8^2 \\times 10^2 / 5^2 = 62.7$ で、切り上げて63人ずつです。32人は式の 2 を落とした1標本の式、126人は2群の合計（63人×2）と取り違えた値、314人は $\\delta$ を2乗し忘れた値です。`},{id:`i1-20`,question:`標準偏差 8 の測定で、1つの群の平均を決まった値と比べます（1標本）。差 4 を有意水準 5%（両側）、検出力 80% で見つけたいとき、何人必要ですか（$z_{0.025} = 1.96$、$z_{0.2} = 0.84$）。`,options:[`63人`,`32人`,`126人`,`6人`],correctAnswer:1,explanation:`1標本では標準誤差が $\\sigma/\\sqrt{n}$ なので式の $2$ が消え、$n = (1.96 + 0.84)^2 \\times 8^2/4^2 = 31.4$ で、切り上げて32人です。63人は2群の式を使った値、126人は $\\delta$ を2乗し忘れた値、6人は $(1.96 + 0.84) \\times 8/4 = 5.6$ と、どこも2乗しなかった値です。`},{id:`i1-3`,question:`20人ずつの2群を比べたところ、差は 3.5 mmHg、P値は 0.17 でした（有意水準 5%）。読み方として正しいものはどれですか。`,options:[`差は無いと分かったので、これ以上人数を増やして調べる必要はない`,`本当に差が有る確率は17%で、差が無い確率は83%である`,`棄却はできないが、この人数では見逃しやすく、差が無いとも言えない`,`帰無仮説が正しい確率が83%と高いので、帰無仮説を採択してよい`],correctAnswer:2,explanation:`P値は「帰無仮説が正しいと仮定したとき、この差以上が出る確率」で、仮説が正しい確率ではありません。標準偏差 8 なら、20人ずつの検定は本当の差が 3.5 でも検出力が 0.28 しかなく、7割以上の確率で見逃します（本文の検出力曲線）。P > 0.05 は「差がある」と言えなかっただけで、「差が無い」ことの証明にはなりません。`},{id:`i1-19`,question:`独立な検定を10回、それぞれ有意水準 5% で行います。すべての帰無仮説が正しいとき、少なくとも1回誤って棄却する確率にもっとも近いのはどれですか。`,options:[`$0.40$`,`$0.50$`,`$0.05$`,`$0.005$`],correctAnswer:0,explanation:`1回も誤らない確率は $0.95^{10} = 0.60$ なので、少なくとも1回誤る確率は $1 - 0.60 = 0.40$ です。$0.50$ は 0.05 を10回足した値で、少なくとも1回誤る確率の上限です（実際はそれより小さい）。$0.005$ は、ボンフェローニ補正で全体を5%に抑えるときの1回ごとの水準です。`},{id:`i1-22`,question:`20項目を検定し、少なくとも1回誤って「差がある」とする確率を全体で5%以下に抑えたいとします。ボンフェローニ補正では、1回ごとの有意水準をいくつにしますか。`,options:[`$0.05$`,`$0.025$`,`$0.0025$`,`$1.0$`],correctAnswer:2,explanation:`各検定の有意水準を $\\alpha/k = 0.05/20 = 0.0025$ にすると、少なくとも1回誤る確率は和 $20 \\times 0.0025 = 0.05$ を超えません。$0.05$ のままだと全体では約64%、$0.025$ は両側検定の片側の面積と取り違えた値、$1.0$ は割らずに掛けた値です。`}]},{id:`1.19-testing-adv`,updatedAt:`2026-11-25`,title:`検定の理論：ネイマン・ピアソンの基本定理と一様最強力検定`,chapter:8,description:`同じ有意水準でも検出力が最も高い棄却域はどれかを、ネイマン・ピアソンの基本定理と一様最強力検定で考え、正規分布の平均の例で棄却域と検出力を計算します。`,content:`💡 **このモジュールで学ぶこと**

分散1の正規分布から25個のデータを取り、平均 $\\mu$ が0なのか0.5なのかを有意水準5%で検定します。[検定の誤りと検出力](/stats-pre1/1.18b-power/)では境界を両側に引きましたが、$H_0$ のもとで確率が5%になる棄却域は、右側だけ、左側だけなど何通りも作れます。

[[think:本当は $\\mu = 0.5$ のとき、見逃しが最も少ないのは、どこに置いた棄却域でしょうか。]]右側です。ただし、ほかのどんな取り方より検出力が高いことは、まだ示していません。[[/think]]

同じ $\\alpha$ のもとで検出力が最も高い棄却域を与えるのが、ネイマン・ピアソンの基本定理です。読み終えると、次の3つができるようになります。

1. 尤度比の大きい順に棄却域を選ぶと検出力が最大になる理由を言える
2. 正規分布の平均の検定で、検出力が最大になる棄却域と、その検出力を計算できる
3. 正規分布の平均で、片側の対立仮説には一様最強力検定があり、両側には無い理由を言える

---

### 1. 同じ α でも検出力は違う

- 帰無仮説 $H_0: \\mu = 0$、対立仮説 $H_1: \\mu = 0.5$
- 標本平均 $\\bar{X}$ の標準誤差は $1/\\sqrt{25} = 0.2$

$H_0$ のもとで確率がちょうど5%になる棄却域を3つ作り、$\\mu = 0.5$ のときの検出力を比べます。境界の 0.329 と 0.392 は、標準誤差 0.2 に $z_{0.05} = 1.645$ と $z_{0.025} = 1.96$ を掛けた値です。

| 棄却域（どれも α = 0.05） | 検出力 |
|---|---|
| 右側：$\\bar{X} > 0.329$ | 0.80 |
| 両側：$\\lvert\\bar{X}\\rvert > 0.392$ | 0.71 |
| 左側：$\\bar{X} < -0.329$ | 0.00002 |

$\\mu = 0.5$ なら $\\bar{X}$ は右に寄るので、右側の検出力が最も高くなります。

ただし5%の棄却域はほかにも無数にあり、右側より検出力の高い取り方が無いかは、この表では分かりません。

---

### 2. ネイマン・ピアソンの基本定理

25個のデータをまとめて $\\boldsymbol{x}$、$\\mu$ の2つの値を $\\theta_0 = 0$、$\\theta_1 = 0.5$ と書きます。無数の棄却域を全部比べる代わりに、$\\boldsymbol{x}$ のとりうる値の1つずつについて、棄却域に入れるかを決めます。

有意水準 $\\alpha$ は、棄却域に入れられる確率の予算だと考えます。

- 値 $\\boldsymbol{x}$ を棄却域に入れると、$H_0$ のもとで $\\boldsymbol{x}$ が出る確率（連続なら密度）$f(\\boldsymbol{x};\\theta_0)$ だけ予算が減る
- 同時に、$H_1$ のもとでの確率 $f(\\boldsymbol{x};\\theta_1)$ だけ検出力が増える
- 予算は合計5%まで。検出力を最大にするには、使う予算あたりの増え方が大きい値から入れればよい

この順で選んでいない棄却域なら、増え方の小さい値を外し、その分の予算で大きい値を入れ直すと、$\\alpha$ は同じまま検出力が上がります。

この増え方が尤度の比です。

$$\\Lambda(\\boldsymbol{x}) = \\frac{L(\\theta_1)}{L(\\theta_0)} = \\frac{f(\\boldsymbol{x};\\theta_1)}{f(\\boldsymbol{x};\\theta_0)}$$

第1節の例では尤度比が $\\bar{X}$ の密度の比と一致するので（$\\bar{X}$ は十分統計量なので）、$\\bar{x}$ ごとに2つの仮説のもとでの密度と比を並べます。

| $\\bar{x}$ | $\\mu = 0$ | $\\mu = 0.5$ | 比 $\\Lambda$ |
|---|---|---|---|
| $-0.3$ | 0.65 | 0.0007 | 0.0010 |
| $0$ | 1.99 | 0.088 | 0.044 |
| $0.3$ | 0.65 | 1.21 | 1.9 |
| $0.6$ | 0.022 | 1.76 | 79 |

$\\bar{x}$ が大きいほど比は大きいので、$\\bar{x}$ の大きい側から入れます。$H_0$ のもとでの確率が $\\alpha$ に達した所の $\\Lambda$ を $c$ とすると、棄却域は $\\Lambda(\\boldsymbol{x}) > c$ です。

パラメータを1つの値に決める仮説を**単純仮説**と呼びます。この棄却域が、単純仮説どうしの検定で水準 $\\alpha$ のもとで検出力を最大にする、というのが**ネイマン・ピアソンの基本定理**です。この棄却域を使う検定を**最強力検定**と呼びます。

---

### 3. 正規分布の例で棄却域を求める

表で見たのは4つの値だけなので、式で確かめて境界を求めます。

データが独立なら、尤度比は1個ずつの比の積です。分散1の正規分布の密度を25個掛け、比の対数をとります。指数の中の $\\sum (x_i - \\mu)^2$ を展開すると、$\\mu$ を含まない $\\sum x_i^2$ が分子と分母で打ち消し合います。

$$\\begin{aligned} \\log \\Lambda &= -\\tfrac{1}{2}\\sum (x_i - 0.5)^2 + \\tfrac{1}{2}\\sum x_i^2 \\\\ &= 0.5\\sum_{i=1}^{25} x_i - \\frac{25 \\times 0.5^2}{2} \\\\ &= 25\\,(0.5\\,\\bar{x} - 0.125) \\end{aligned}$$

右辺は $\\bar{x}$ が大きいほど大きいので、「$\\Lambda > c$」は「$\\bar{x} > k$」と同じ棄却域で、$k$ は $\\alpha$ から決まります。

$$\\begin{aligned} &P(\\bar{X} > k \\mid \\mu = 0) = 0.05 \\\\ &\\Longrightarrow\\; k = 1.645 \\times 0.2 = 0.329 \\end{aligned}$$

$\\bar{x} = 0.329$ を上の式に入れると $\\log\\Lambda = 0.987$ で、$c = e^{0.987} = 2.68$ です（下の図の横線）。

[[f-np-region]]

検出力を計算すると、第1節の表と同じ 0.80 です。

$$z = \\frac{0.329 - 0.5}{0.2} = -0.855$$

$$\\begin{aligned} &P(\\bar{X} > 0.329 \\mid \\mu = 0.5) \\\\ &= P(Z > -0.855) = 0.80 \\end{aligned}$$

尤度比で選ぶと第1節の右側の棄却域になり、水準5%のどの棄却域もこの 0.80 を超えられません。これが冒頭の問いの答えです。

---

### 4. 一様最強力検定：対立仮説が範囲のとき

実際の対立仮説は「$\\mu > 0$」のような範囲がほとんどです。このように範囲で決める仮説を**複合仮説**と呼びます。

第3節の計算で、0.5 の代わりに正の値 $\\mu_1$ を入れると $\\log\\Lambda = 25(\\mu_1\\bar{x} - \\mu_1^2/2)$ になります。$\\mu_1 > 0$ なら、$\\log\\Lambda$ はやはり $\\bar{x}$ が大きいほど大きくなります。境界 $k$ は $H_0$ だけで決まるので、$\\mu_1$ がいくつでも棄却域は同じ $\\bar{X} > 0.329$ です。

対立仮説の範囲のどの値に対しても最強力になる検定を、**一様最強力検定**（UMP検定）と呼びます。$\\bar{X} > 0.329$ は、$H_1: \\mu > 0$ に対する一様最強力検定です。一般には、分散 $\\sigma^2$ が既知なら $\\bar{X} > \\mu_0 + z_{\\alpha}\\,\\sigma/\\sqrt{n}$ が $H_1: \\mu > \\mu_0$ の一様最強力検定です。

[[think:正規分布以外でも、片側の対立仮説に一様最強力検定はあるでしょうか。]]尤度比がある統計量 $T$ について単調に増えるなら、どの $\\theta_1$ に対しても棄却域は「$T$ が境界を超える」になり、同じ理由で一様最強力検定があります（単調尤度比）。[[/think]]

両側の対立仮説 $H_1: \\mu \\neq 0$ では事情が変わります。$\\mu_1 < 0$ なら、$\\bar{x}$ が小さいほど $\\log\\Lambda$ は大きくなるので、最強力の棄却域は左側 $\\bar{X} < -0.329$ です。第1節の3つの棄却域の検出力を、本当の $\\mu$ ごとに描きます。

[[f-ump-power]]

$\\mu > 0$ の範囲では右側の線が、$\\mu < 0$ の範囲では左側の線がいちばん上にあり、両方で最強力になる棄却域はありません。このため両側の対立仮説には、一般に一様最強力検定がありません。両側では、第1節の両側の棄却域のように、どちらの向きにも検出力をもつ検定を使います。`,keyFormulas:[{label:`ネイマン・ピアソンの棄却域（最強力検定）`,formula:`\\Lambda(\\boldsymbol{x}) = \\dfrac{f(\\boldsymbol{x};\\theta_1)}{f(\\boldsymbol{x};\\theta_0)} > c`},{label:`正規分布の平均（分散既知）、平均が大きい向きの片側対立仮説に対する一様最強力検定の棄却域`,formula:`\\bar{X} > \\mu_0 + z_{\\alpha}\\,\\frac{\\sigma}{\\sqrt{n}}`}],quiz:[{id:`tst1-1`,question:`ネイマン・ピアソンの基本定理が与える棄却域はどれですか。`,options:[`水準 $\\alpha$ を守る棄却域のうち、検出力が最も高いもの`,`水準 $\\alpha$ を守る棄却域のうち、P値が最も小さくなるもの`,`検出力80%を守る棄却域のうち、必要な人数が最も少ないもの`,`$H_0$ の値から遠いデータから順に、確率が $\\alpha$ になるまで入れたもの`],correctAnswer:0,explanation:`単純仮説どうしの検定で、第1種の過誤の確率を $\\alpha$ に固定したうえで、検出力（$1-\\beta$）が最大になる棄却域を与えます。P値や必要な人数を基準にした定理ではありません。`},{id:`tst1-2`,question:`分散1の正規分布から25個取り、$H_0: \\mu = 0$ 対 $H_1: \\mu = 0.5$ を水準5%で検定するとき、最強力検定の検出力に最も近いのはどれですか。`,options:[`0.05`,`0.71`,`0.80`,`0.95`],correctAnswer:2,explanation:`尤度比は $\\bar{x}$ が大きいほど大きいので、最強力検定の棄却域は $\\bar{X} > 1.645 \\times 0.2 = 0.329$ です。$\\mu = 0.5$ のとき $P(Z > (0.329-0.5)/0.2) = P(Z > -0.855) = 0.80$。0.71 は両側の棄却域 $|\\bar{X}| > 0.392$ の検出力、0.05 は $\\mu = 0$ のときに棄却する確率（$\\alpha$）です。`},{id:`tst1-8`,question:`単純仮説と複合仮説の違いとして正しいものはどれですか。`,options:[`単純仮説は片側の仮説で、複合仮説は両側の仮説である`,`単純仮説は分布を1つに決め、複合仮説は複数の分布を含む`,`単純仮説は帰無仮説にしか使えず、複合仮説は対立仮説にしか使えない`,`単純仮説は離散分布に使い、複合仮説は連続分布に使う`],correctAnswer:1,explanation:`単純仮説は $\\mu = 0.5$ のようにパラメータを1つの値に決めるので、データの分布が1つに決まります。$\\mu > 0$ のような範囲で決める複合仮説は、分布をたくさん含みます。片側か両側か、帰無か対立かとは関係ありません（$H_1: \\mu > 0$ は片側の複合仮説、$H_1: \\mu \\neq 0$ は両側の複合仮説）。`},{id:`tst1-11`,question:`本文の例（25個・分散1）で、棄却域 $\\bar{X} > 0.329$ が一様最強力検定になるのは、$H_0: \\mu = 0$ に対してどの対立仮説のときですか。`,options:[`$H_1: \\mu \\neq 0$`,`$H_1: \\mu < 0$`,`どの対立仮説に対してもならない`,`$H_1: \\mu > 0$`],correctAnswer:3,explanation:`正の $\\mu_1$ なら、$\\log\\Lambda = 25(\\mu_1\\bar{x} - \\mu_1^2/2)$ は $\\bar{x}$ が大きいほど大きいので、どの $\\mu_1 > 0$ に対しても最強力の棄却域は $\\bar{X} > 0.329$ です。$\\mu_1 < 0$ に対しては左側が最強力になり、右側の棄却域の検出力はほぼ0です。`},{id:`tst1-17`,question:`ネイマン・ピアソンの棄却域を、尤度比 $f(x;\\theta_1)/f(x;\\theta_0)$ の大きい値から順に選ぶ理由はどれですか。`,options:[`$\\alpha$ を同じだけ使うなら、検出力を最も多く増やせる値から入れるため`,`尤度比の大きい値ほど、帰無仮説のもとで出やすい値になるため`,`尤度比の大きい値を選ぶと、第2種の過誤の確率が0になるため`,`尤度比の対数をとると、各データの寄与を足し算で表せるため`],correctAnswer:0,explanation:`値 $x$ を棄却域に入れると、$\\alpha$ を $f(x;\\theta_0)$ だけ使い、検出力が $f(x;\\theta_1)$ だけ増えます。使える $\\alpha$ が決まっているので、使う量あたりの増え方（尤度比）が大きい値から入れると検出力が最大になります。対数で足し算になるのは計算の便利さで、選び方の理由ではありません。尤度比が大きい値は、むしろ $H_1$ のもとで出やすい値です。`},{id:`tst1-31`,question:`分散1の正規分布から25個取り、$H_0: \\mu = 0$ 対 $H_1: \\mu = 0.5$ を水準1%で検定します。最強力検定の検出力に最も近いのはどれですか（$z_{0.01} = 2.326$）`,options:[`0.80`,`0.43`,`0.57`,`0.99`],correctAnswer:2,explanation:`棄却域は $\\bar{X} > 2.326 \\times 0.2 = 0.465$ で、$\\mu = 0.5$ のとき $P(Z > (0.465-0.5)/0.2) = P(Z > -0.175) = 0.57$ です。水準を5%から1%に厳しくすると、検出力は 0.80 から下がります。`},{id:`tst1-32`,question:`本文の例（25個、分散1、$H_0: \\mu = 0$ 対 $H_1: \\mu = 0.5$）で、標本平均が $\\bar{x} = 0.4$ でした。尤度比 $\\Lambda = L(0.5)/L(0)$ に最も近いのはどれですか。`,options:[`6.52`,`1.88`,`2.68`,`0.15`],correctAnswer:0,explanation:`$\\log\\Lambda = 25(0.5 \\times 0.4 - 0.125) = 1.875$ なので、$\\Lambda = e^{1.875} = 6.52$ です。1.88 は $\\log\\Lambda$ の値、2.68 は棄却の境界 $c$ です。`},{id:`tst1-33`,question:`本文の棄却域 $\\bar{X} > 0.329$（25個、分散1、水準5%）を使うとき、本当の平均が $\\mu = 0.3$ なら検出力に最も近いのはどれですか。`,options:[`0.80`,`0.05`,`0.56`,`0.44`],correctAnswer:3,explanation:`$P(\\bar{X} > 0.329 \\mid \\mu = 0.3) = P(Z > (0.329-0.3)/0.2) = P(Z > 0.145) = 0.44$ です。棄却域は $\\mu_1$ によらず同じなので、0.3 に対しても最強力ですが、0.5 のときより検出力は下がります。`},{id:`tst1-34`,question:`正規分布の平均で、$H_0: \\mu = 0$ 対 $H_1: \\mu \\neq 0$ に一様最強力検定が無い理由はどれですか。`,options:[`両側の棄却域は、水準 $\\alpha$ を守れないから`,`$\\mu > 0$ では右側、$\\mu < 0$ では左側の棄却域が最強力で、両方を兼ねる棄却域が無いから`,`対立仮説が複合仮説だと、尤度比を計算できないから`,`分散が1と分かっているときは、検出力を計算できないから`],correctAnswer:1,explanation:`最強力の棄却域は、$\\mu_1 > 0$ なら $\\bar{X} > 0.329$、$\\mu_1 < 0$ なら $\\bar{X} < -0.329$ で、向きによって変わります。両側の棄却域 $|\\bar{X}| > 0.392$ は水準を守りますが、どちらの側でも最強力にはなりません。`},{id:`tst1-35`,question:`ネイマン・ピアソンの棄却域 $\\Lambda(\\boldsymbol{x}) > c$ で、境界 $c$ はどう決めますか。`,options:[`$H_1$ のもとで検出力が0.8になるように決める`,`尤度が等しくなる $c = 1$ に決める`,`$H_0$ のもとで棄却域の確率がちょうど $\\alpha$ になるように決める`,`標本の大きさ $n$ だけから決める`],correctAnswer:2,explanation:`$\\Lambda$ の大きい値から棄却域に入れ、$H_0$ のもとでの確率が $\\alpha$ になったところで止めた値が $c$ です。本文の例では $c = e^{0.987} = 2.68$ でした。`}]},{id:`1.19b-large-sample-tests`,updatedAt:`2026-11-29`,title:`大標本の検定：尤度比検定、ワルド検定、スコア検定`,chapter:8,description:`一様最強力検定が無い両側の仮説にも使える尤度比検定、ワルド検定、スコア検定を、1本の対数尤度の曲線で説明し、コイン投げの例で3つの統計量を計算して比べます。`,content:`💡 **このモジュールで学ぶこと**

コインを50回投げたら、表が32回出ました。このコインは表と裏が同じように出る（表の確率 $p = 0.5$）と言えるでしょうか。偏りはどちら向きもありうるので、対立仮説は $H_1: p \\neq 0.5$ の両側です。

[検定の理論：ネイマン・ピアソンの基本定理と一様最強力検定](/stats-pre1/1.19-testing-adv/)で見たとおり、両側の対立仮説には一様最強力検定がありません。

そこで最強力はあきらめ、標本が大きければ $H_0$ のもとでの分布が近似的に分かる統計量を使います。尤度比検定、ワルド検定、スコア検定です。読み終えると、次のことができるようになります。

1. 尤度比検定、ワルド検定、スコア検定が、対数尤度の曲線のどこを測っているかを説明できる
2. コイン投げのデータで3つの統計量を計算し、$\\chi^2$ 分布の上側5%点と比べて判定できる
3. パラメータの表し方で値が変わる検定はどれかを言い、場面に応じて3つを使い分けられる

---

### 1. 対立仮説の1点の代わりに最尤推定値を使う

ネイマン・ピアソンの尤度比 $L(p_1)/L(p_0)$ は、対立仮説の値 $p_1$ を1つ決めないと計算できません。両側では $p_1$ が1つに決まりません。

そこで $p_1$ の代わりに、最尤推定値 $\\hat{p}$ を使います。コインの例の対数尤度と最尤推定値は次のとおりです。

$$\\begin{aligned} \\ell(p) &= 32\\log p + 18\\log(1-p) \\\\ \\hat{p} &= \\frac{32}{50} = 0.64 \\end{aligned}$$

[[f-three-tests]]

曲線は $\\hat{p}$ で最も高くなります（図の山頂）。$H_0$ が正しければ、山頂は $p_0 = 0.5$ の近くに来るはずで、3つの検定はこの離れ具合を別の場所で測ります。

- **尤度比検定**：山頂と $p_0$ の、高さの差 $\\ell(\\hat{p}) - \\ell(p_0)$ を測る
- **ワルド検定**：山頂の位置 $\\hat{p}$ と $p_0$ の横の距離を、$\\hat{p}$ の標準誤差を単位にして測る
- **スコア検定**：$p_0$ での曲線の傾きを測る。この傾き $U(p) = d\\ell/dp$ を**スコア**と呼び、$p_0$ が山頂なら0になる

### 2. 3つの統計量を $\\chi^2$ 分布と比べる

測った量が大きいかどうかは、$H_0$ のもとでの分布と比べて決めます。

最尤推定量は、標本が大きいと近似的に正規分布に従います（[漸近理論の基礎](/stats-pre1/1.22-asymptotic/)）。ワルド検定の統計量 $W$ は $\\hat{p}$ を標準化した $z$ の2乗なので、$H_0$ のもとで自由度1の $\\chi^2$ 分布に近づきます。

標本が大きいと、対数尤度の曲線は山頂の近くで放物線とみなせます。放物線なら、高さの差の2倍、横の距離、傾きの3つは同じ $z^2$ に換算できるので、尤度比検定とスコア検定の統計量もワルドとほぼ同じ値になります（**漸近的に同等**）。

尤度比検定の統計量 $2\\{\\ell(\\hat{p}) - \\ell(p_0)\\}$ を $-2\\log\\Lambda$ と書くのは、$\\Lambda = L(p_0)/L(\\hat{p})$ と置くからです（前のページの比とは上下が逆）。

一般には、3つの統計量は自由度 $r$ の $\\chi^2$ 分布に近づきます。$r$ は $H_0$ が値を指定するパラメータの数で、この例では $r = 1$ です。尤度比検定についてのこの結果を**ウィルクスの定理**と呼びます。

この例の値は次のとおりです。

$$\\begin{aligned} -2\\log\\Lambda &= 2 \\times 1.986 = 3.97 \\\\ W &= 0.14^2/0.00461 = 4.25 \\\\ S &= 28^2/200 = 3.92 \\end{aligned}$$

ワルドの分母 0.00461 は、$\\hat{p}$ で見積もった分散 $\\hat{p}(1-\\hat{p})/50$ です。$S$ では、$p_0$ での傾き $U(0.5) = 32/0.5 - 18/(1-0.5) = 28$ を2乗し、スコアの分散である50回分のフィッシャー情報量 $nI(p_0) = 50/\\{p_0(1-p_0)\\} = 200$ で割ります。$S$ は $0.14^2/0.005$ とも書け、ワルドとの違いは分散を $p_0$ で見積もることだけです。

$\\chi^2(1)$ の上側5%点は 3.84 なので、3つとも $H_0$ を棄却します。

### 3. 表し方や計算のしかたで結論が変わるとき

統計量が 3.84 に近いときは、計算のしかたで結論が変わります。

統計ソフトは比率を対数オッズ $\\log\\{p/(1-p)\\}$ で推定することがよくあります。対数オッズの推定値は $\\log(0.64/0.36) = 0.575$、デルタ法で求めた分散は 0.0868 なので、ワルド統計量は $0.575^2/0.0868 = 3.81$ です。

近似を使わない二項分布の正確な検定と並べます。

| 検定 | 値 | P値 |
|---|---|---|
| 尤度比 | 3.97 | 0.046 |
| ワルド（$p$） | 4.25 | 0.039 |
| スコア | 3.92 | 0.048 |
| ワルド（対数オッズ） | 3.81 | 0.051 |
| 二項分布の正確な検定 | － | 0.065 |

横軸の目盛りを付け替えても曲線の高さは変わりませんが、横の距離は変わります。このためワルド検定だけ値が変わり、5%での結論まで変わります。

正確な検定のP値は、二項分布で32回以上と18回以下になる確率の和です。値がとびとびで5%ちょうどに合わせられないため、大きめに出ます。

冒頭のコインは、近似では5%でぎりぎり棄却され、正確な検定では棄却されない例です。

### 4. どれを使うか

- **尤度比検定**（$p_0$ と $\\hat{p}$ の両方）：表し方によらず、$\\hat{p}$ が求まるならふつうはこれを基準にする
- **ワルド検定**（$\\hat{p}$ だけ）：推定値と標準誤差だけで計算できる。棄却は、信頼区間 $\\hat{p} \\pm 1.96 \\times \\text{標準誤差}$ が $p_0$ を含まないことと同じ。$\\hat{p}$ が0や1に近いと標準誤差が0近くに見積もられ、結果が当てにならない
- **スコア検定**（$p_0$ だけ）：$H_0$ の値に縛らない最尤推定値 $\\hat{p}$ を求めずに計算できる。パラメータが多く、その推定にくり返し計算が要るときに便利
- **標本が小さいとき**：境界の近くでは、近似に頼らない正確な検定でも確かめる`,keyFormulas:[{label:`尤度比検定（ウィルクスの定理。本文の p を一般のパラメータで書いています）`,formula:`-2\\log\\Lambda = 2\\{\\ell(\\hat{\\theta}) - \\ell(\\theta_0)\\} \\xrightarrow{d} \\chi^2(r)`},{label:`ワルド検定`,formula:`W = \\dfrac{(\\hat{\\theta}-\\theta_0)^2}{\\widehat{\\mathrm{Var}}(\\hat{\\theta})}`},{label:`スコア検定`,formula:`S = \\dfrac{U(\\theta_0)^2}{nI(\\theta_0)}, \\quad U(\\theta) = \\dfrac{d\\ell}{d\\theta}`}],quiz:[{id:`tst1-41`,question:`コインの例の対数尤度の曲線で、スコア検定が測っているものはどれですか。`,options:[`山頂 $\\hat{p}$ と $p_0$ の、曲線の高さの差`,`山頂 $\\hat{p}$ と $p_0$ の、横の距離`,`$p_0$ での曲線の傾き`,`山頂 $\\hat{p}$ での、曲線の曲がり具合`],correctAnswer:2,explanation:`スコアは対数尤度の微分で、$p_0$ での曲線の傾きです（例では28）。$p_0$ が山頂なら傾きは0なので、傾きが大きいほど $H_0$ から離れています。高さの差は尤度比検定、横の距離はワルド検定が測るものです。`},{id:`tst1-13`,question:`コインを50回投げて表が32回出ました。$H_0: p = 0.5$ のワルド検定統計量 $(\\hat{p}-p_0)^2/\\widehat{\\mathrm{Var}}(\\hat{p})$ に最も近いのはどれですか。`,options:[`3.92`,`4.25`,`3.97`,`1.98`],correctAnswer:1,explanation:`$\\hat{p} = 0.64$、ワルド検定は分散を $\\hat{p}$ で見積もるので $\\widehat{\\mathrm{Var}}(\\hat{p}) = 0.64 \\times 0.36/50 = 0.00461$、統計量は $0.14^2/0.00461 = 4.25$ です。分散を $p_0 = 0.5$ で見積もると $0.14^2/0.005 = 3.92$ になり、これはスコア検定の値です。3.97 は尤度比検定の値です。1.98 はスコア検定の値の平方根で、分散を $p_0$ で見積もったときの $z$ です。`},{id:`tst1-14`,question:`ワルド検定とスコア検定の違いとして正しいものはどれですか。`,options:[`ワルドは $H_0$ の値に縛らず求めた推定値で分散を見積もり、スコアは $H_0$ の値で見積もる`,`ワルドは $H_0$ の値で分散を見積もり、スコアは $H_0$ を課さない推定値で見積もる`,`ワルドは小標本用の正確な検定で、スコアは大標本用の近似の検定である`,`ワルドは $\\chi^2$ 分布と比べ、スコアは $t$ 分布と比べて棄却を決める`],correctAnswer:0,explanation:`ワルド検定は $H_0$ を課さない最尤推定値 $\\hat{\\theta}$ と $\\theta_0$ の距離を、$\\hat{\\theta}$ の標準誤差で測ります。スコア検定は $\\theta_0$ での対数尤度の傾きを、$\\theta_0$ でのフィッシャー情報量で測ります。どちらも大標本の近似で、$H_0$ のもとで同じ $\\chi^2$ 分布に近づきます。`},{id:`tst1-15`,question:`スコア検定が特に便利なのはどんな場面ですか。`,options:[`帰無仮説のモデルが複雑で、$H_0$ のもとの最尤推定が難しいとき`,`対立仮説のモデルが複雑で、$H_0$ の値に縛らない最尤推定が難しいとき`,`標本が小さく、$\\chi^2$ 分布への近似が当てにならないとき`,`推定値とその標準誤差だけから、手早く検定したいとき`],correctAnswer:1,explanation:`スコア検定は $H_0$ の値だけで計算でき、$H_0$ に縛らない最尤推定値を求めずに済みます。コインの例でも、$\\hat{p}$ を求めずに $p_0 = 0.5$ だけで $28^2/200$ と計算できました。推定値と標準誤差だけで済むのはワルド検定の特徴です。`},{id:`tst1-16`,question:`同じデータ・同じ仮説でも、パラメータの表し方（$p$ を対数オッズに替えるなど）で統計量の値が変わるのはどれですか。`,options:[`尤度比検定`,`スコア検定`,`3つとも変わらない`,`ワルド検定`],correctAnswer:3,explanation:`ワルド検定は推定値と標準誤差の比なので、パラメータの表し方を変えると値が変わります。本文のコインの例では、$p$ で書くと 4.25、対数オッズで書くと 3.81 で、5%の境界 3.84 をはさんで結論が分かれました。尤度比検定とスコア検定は、表し方を変えても値が変わりません。`},{id:`tst1-36`,question:`コインを100回投げて表が60回出ました。$H_0: p = 0.5$ の尤度比検定の統計量 $-2\\log\\Lambda$ に最も近いのはどれですか。`,options:[`4.17`,`4.03`,`4.00`,`2.01`],correctAnswer:1,explanation:`$\\hat{p} = 0.6$ で、$-2\\log\\Lambda = 2\\{60\\log(0.6/0.5) + 40\\log(0.4/0.5)\\} = 4.03$ です。4.17 はワルド、4.00 はスコアの値、2.01 は2倍する前の高さの差 $\\ell(\\hat{p}) - \\ell(p_0)$ です。`},{id:`tst1-37`,question:`コインを100回投げて表が60回出ました。$H_0: p = 0.5$ のスコア検定の統計量 $U(p_0)^2/\\{nI(p_0)\\}$ に最も近いのはどれですか。`,options:[`4.17`,`4.03`,`2.00`,`4.00`],correctAnswer:3,explanation:`スコア検定は分散を $p_0$ で見積もるので、$0.1^2/(0.5 \\times 0.5/100) = 4.00$ です。分散を $\\hat{p} = 0.6$ で見積もると $0.1^2/(0.6 \\times 0.4/100) = 4.17$ でワルドの値になり、2.00 は $z$ の値です。`},{id:`tst1-38`,question:`正規分布の $H_0: \\mu = 0,\\ \\sigma^2 = 1$ を、尤度比検定で水準5%で検定します。大標本で $-2\\log\\Lambda$ と比べる境界に最も近いのはどれですか。`,options:[`5.99`,`3.84`,`7.81`,`1.96`],correctAnswer:0,explanation:`$H_0$ が値を決めるパラメータは $\\mu$ と $\\sigma^2$ の2つなので、ウィルクスの定理により $\\chi^2(2)$ と比べます。その上側5%点は 5.99 で、3.84 は $\\chi^2(1)$ の値です。`},{id:`tst1-39`,question:`比率 $p$ のワルド検定が水準5%で $H_0: p = p_0$ を棄却することと同じなのはどれですか。`,options:[`$p_0$ での対数尤度の傾きが0になること`,`$\\hat{p} \\pm 1.96 \\times$ 標準誤差の区間が $p_0$ を含まないこと`,`$\\hat{p}$ が0か1になること`,`正確な二項分布のP値が0.05を下回ること`],correctAnswer:1,explanation:`ワルド統計量は $\\{(\\hat{p}-p_0)/\\text{標準誤差}\\}^2$ なので、3.84 を超えることは $|\\hat{p}-p_0|$ が $1.96 \\times$ 標準誤差を超えることと同じです。$\\hat{p}$ が0や1に近いと標準誤差が小さく見積もられ、この区間は当てにならなくなります。`},{id:`tst1-40`,question:`$H_0$ が正しいとき、標本を大きくしていくと、尤度比、ワルド、スコアの3つの統計量はどうなりますか。`,options:[`ワルドだけが大きくなり、ほかの2つは0に近づいていく`,`3つとも標準正規分布 $N(0,1)$ に近づいていく`,`値がほぼそろい、同じ $\\chi^2$ 分布に近づく`,`3つの値の差は、標本の大きさによらず一定のまま残る`],correctAnswer:2,explanation:`3つは漸近的に同等で、大標本では値がほぼそろい、どれも自由度 $r$ の $\\chi^2$ 分布に近づきます。50回の例ではまだ差が残り、境界の近くでは結論が分かれることがあります。`}]},{id:`1.20-testing-applied`,updatedAt:`2026-11-30`,title:`検定の実践：相関と適合度`,chapter:9,description:`母相関係数が0かの検定、フィッシャーの z 変換による母相関の検定と区間、度数の表が分布に合うかを調べる適合度検定を、勉強時間とサイコロの数値例で学びます。`,content:`💡 **このモジュールでできるようになること**

20人の勉強時間と点数を調べたら、相関係数が $r = 0.45$ でした。サイコロを60回投げたら、3の目が14回、5の目が7回でした。どちらも、偶然の範囲かを知りたい場面です。

相関係数も目の回数も、標本ごとに変わります。偶然かどうかは、$H_0$ が正しいときの散らばりと比べて決めます。読み終えると、次のことができるようになります。

- 相関係数から、母相関が0かを $t$ 分布で検定できる
- 母相関が0.8のような決まった値かを、フィッシャーの $z$ 変換で検定し、区間を作れる
- 度数の表が分布に合うかを適合度検定で調べ、自由度を数えられる

---

### 1. 母相関係数の検定：相関は0でないと言えるか

母集団の相関係数を $\\rho$、20人の標本から計算した相関係数を $r$ と書きます。$\\rho$ が0でも、$r$ は0からずれます。$r = 0.45$ がそのずれの範囲に入るかを、次の統計量で調べます。

$$t = \\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}} = \\frac{0.45\\sqrt{18}}{\\sqrt{1-0.2025}} = 2.14$$

- 分母の中の $1-r^2$ は、散布図に当てはめた直線で説明できない散らばりの割合。点が直線に沿うほど $1-r^2$ は小さく、$t$ は大きくなる
- $\\sqrt{n-2}$ は人数の効果。同じ $r$ でも、人数が多いほど偶然とは考えにくい

2つの変数が2変量正規分布に従い $\\rho = 0$ のとき、$t$ は自由度 $n-2 = 18$ の $t$ 分布に従います。両側5%の境目は 2.10 で、2.14 はこれをわずかに超えるので棄却します（P値は約0.047）。

自由度が2つ減るのは、この $t$ が散布図の直線の傾きの検定と同じ値で、直線の切片と傾きをデータから決めるからです（[回帰係数の推測](/stats-pre1/2.1e-regression-inference/)）。

[[think:10人で同じ $r = 0.45$ を得たら、結論はどうなるでしょうか。]]$t = 0.45\\sqrt{8}/\\sqrt{0.7975} = 1.43$ で、自由度8の境目 2.31 に届かず、棄却できません。[[/think]]

境目の $t$ を $r$ に戻すと、人数ごとの棄却の境目が描けます。

[[f-corr-crit]]

1000人なら $r = 0.1$ でも棄却されます。相関が0でないことと、相関が強いことは別の話です。

---

### 2. フィッシャーの z 変換：相関が0.8か、母相関の区間

同じ勉強時間と点数の相関が、前年の調査では0.8でした。今年の20人の $r = 0.45$ から、相関は0.8から変わったと言えるでしょうか。

第1節の $t$ が $t$ 分布に従うのは $\\rho = 0$ のときだけなので、$H_0: \\rho = 0.8$ には使えません。$\\rho$ が0から離れると、$r$ の分布の形そのものが変わるからです。

[[f-fisher-z]]

そこで $r$ を次の $z$ に変換します（**フィッシャーの $z$ 変換**。$\\log$ は自然対数）。

$$z = \\frac{1}{2}\\log\\frac{1+r}{1-r}$$

$z$ は近似的に、平均 $z_0$（$\\rho$ を同じ式で変換した値）、分散 $1/(n-3)$ の正規分布に従います。分散が分かっているので、標準化して正規分布と比べます。$r = 0.45$ は $z = 0.485$、$\\rho = 0.8$ は $z_0 = 1.099$ です。

$$\\begin{aligned}Z &= (z - z_0)\\sqrt{n-3} \\\\ &= (0.485 - 1.099)\\sqrt{17} = -2.53\\end{aligned}$$

$\\lvert Z \\rvert > 1.96$ なので棄却し、相関は0.8から変わったと結論します。前年の0.8も30人の標本の値なら、分散を足した次の量を正規分布と比べます（2つの相関の差の検定）。

$$\\frac{z - z_0}{\\sqrt{1/17 + 1/27}} = -1.98$$

第1節では「0でない」までしか言えませんでした。$\\rho$ の大きさは、$z$ で区間を作って戻せば分かります。$z$ の区間は $0.485 \\pm 1.96/\\sqrt{17} = (0.009,\\ 0.960)$ です。

これを $z$ 変換の逆 $(e^{2z}-1)/(e^{2z}+1)$ で戻すと、$\\rho$ の95%信頼区間は $(0.01,\\ 0.74)$ です。0を含まないので、第1節で $\\rho = 0$ を棄却した結論と合っています。

---

### 3. 適合度検定：度数の表が分布に合うか

冒頭の14回や7回が、公正なサイコロの偶然のばらつきに収まるかを調べます。公正なら、どの目も $60/6 = 10$ 回ずつと見込めます。このように $H_0$ が正しいときに見込まれる度数を**期待度数**と呼びます。

| 目 | 1 | 2 | 3 | 4 | 5 | 6 |
|----|----|----|----|----|----|----|
| 観測 $O_i$ | 8 | 12 | 14 | 9 | 7 | 10 |
| 期待 $E_i$ | 10 | 10 | 10 | 10 | 10 | 10 |

6つのずれを1つの数にまとめて判断するのが**適合度検定**（Goodness-of-fit Test）です。

$$\\chi^2 = \\sum_{i=1}^k \\frac{(O_i - E_i)^2}{E_i}$$

- 2乗するのは、多い向きと少ない向きのずれが打ち消し合わないため
- $E_i$ で割るのは、期待度数が大きいほど度数のばらつきも大きく、同じ2回のずれでも起きやすいから

$$\\begin{aligned}\\chi^2 =\\;& \\frac{(8-10)^2}{10} + \\frac{(12-10)^2}{10} + \\frac{(14-10)^2}{10} \\\\ &+ \\frac{(9-10)^2}{10} + \\frac{(7-10)^2}{10} + \\frac{(10-10)^2}{10} \\\\ =\\;& 0.4 + 0.4 + 1.6 + 0.1 + 0.9 + 0 = 3.4\\end{aligned}$$

$H_0$ のもとで、この量は近似的に自由度 $k-1-m$ の $\\chi^2$ 分布に従います。$k$ はカテゴリの数、$m$ はデータから推定したパラメータの数です。サイコロでは何も推定していないので $m = 0$、合計60が決まっているので1つ減り、自由度は $6-1 = 5$ です。

[[f-gof-dice]]

$3.4$ は $\\chi^2(5)$ の境目 11.07 より小さいので棄却できず、「公正でないとは言えない」と結論します。

パラメータを推定すると、期待度数がデータに寄せられて、自由度はさらに1つずつ減ります。たとえば値を10区間に分け、平均と分散を推定した正規分布に合うかを調べるなら $m = 2$ で、自由度は $10-1-2 = 7$ です。

$\\chi^2$ 分布に近づくのは、期待度数がどれも5くらい以上のときです。期待度数が小さい区間は隣とまとめ、まとめた後の数を $k$ とします。

---

### 4. この章の検定の選び方

冒頭の相関は偶然とは言いにくく、サイコロは偶然の範囲でした。どちらも $H_0$ のもとでの分布と比べました。比べる分布は、データの形で選びます。

| データ | 使う方法 |
|---|---|
| 2つの量の相関 | 第1・2節 |
| 度数と分布 | 第3節 |
| 何人中何人、何件 | [比率とポアソン分布の検定](/stats-pre1/1.20d-proportion-poisson/) |
| 正規分布か不安 | [Q-Q プロット](/stats-pre1/1.20b-nonparametric/) |
| 外れ値、順位だけ | [順位を使う検定](/stats-pre1/1.20c-rank-tests/) |
| 2つの分類の関連 | [独立性の検定](/stats-pre1/3.4-contingency/) |`,keyFormulas:[{label:`母相関係数の検定（相関0か）`,formula:`t = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}} \\sim t(n-2)`},{label:`フィッシャーの z 変換（相関が0.8のような値か、母相関の区間）`,formula:`\\begin{aligned} z &= \\tfrac{1}{2}\\log\\dfrac{1+r}{1-r} \\\\ &\\approx N\\!\\left(\\tfrac{1}{2}\\log\\dfrac{1+\\rho}{1-\\rho},\\ \\dfrac{1}{n-3}\\right) \\end{aligned}`},{label:`適合度検定（m は推定したパラメータの数）`,formula:`\\begin{aligned} \\chi^2 &= \\sum_{i=1}^k \\dfrac{(O_i-E_i)^2}{E_i} \\\\ &\\sim \\chi^2(k-1-m) \\end{aligned}`}],quiz:[{id:`tst1-4`,question:`1日の故障件数を100日分、0件・1件・2件・3件以上の4区分の度数表にまとめ、平均をデータから推定したポアソン分布に合うかを適合度検定します。自由度はいくつですか。`,options:[`4`,`3`,`2`,`1`],correctAnswer:2,explanation:`自由度は $k-1-m$ です（$m$ は推定したパラメータの数）。区分が $k=4$、度数の合計が100に決まっているので1つ減り、さらにポアソン分布の平均 $\\lambda$ をデータから $m=1$ 個推定したので1つ減ります。$4-1-1=2$ です。`},{id:`tst1-6`,question:`勉強時間と点数の相関係数 $r = 0.45$ を得ました。母相関が0かを両側5%で検定するとき、正しいものはどれですか（境目は自由度13で2.16、自由度28で2.05）。`,options:[`人数によらず、$r$ が0.3を超えていれば棄却する`,`30人なら棄却し、15人なら棄却しない`,`15人なら棄却し、30人なら棄却しない`,`相関係数は人数で変わらないので、どちらも同じ結論になる`],correctAnswer:1,explanation:`$t = r\\sqrt{n-2}/\\sqrt{1-r^2}$ です。30人なら $t = 0.45\\sqrt{28}/\\sqrt{0.7975} = 2.67$ で、境目2.05を超えて棄却します。15人なら $t = 0.45\\sqrt{13}/\\sqrt{0.7975} = 1.82$ で、境目2.16に届きません。同じ $r$ でも、人数が少ないと偶然の範囲に入ります。`},{id:`tst1-25`,question:`サイコロを30回投げると、1〜6の目が 3, 7, 5, 6, 4, 5 回出ました。公正なサイコロかを調べる適合度検定の $\\chi^2$ 統計量はいくつですか。`,options:[`0.4`,`5.0`,`10.0`,`2.0`],correctAnswer:3,explanation:`期待度数はどの目も $30/6 = 5$ です。$\\chi^2 = (4 + 4 + 0 + 1 + 1 + 0)/5 = 2.0$ で、自由度5の境目 11.07 よりずっと小さいので、公正でないとは言えません。`},{id:`tst1-61`,question:`30人の相関係数 $r=0.36$ から、母相関が0.6かを検定します。フィッシャーの $z$ 変換 $z=\\frac{1}{2}\\log\\frac{1+r}{1-r}$（$\\log$ は自然対数）で作る統計量 $Z$ に最も近いのはどれですか。`,options:[`$-1.64$`,`$-1.67$`,`$-1.25$`,`$-1.73$`],correctAnswer:0,explanation:`$r=0.36$ は $z=0.377$、$\\rho=0.6$ は $z_0=0.693$ に変換されます。$z$ の分散は $1/(n-3)$ なので、$Z=(0.377-0.693)\\sqrt{27}=-1.64$ です。$\\lvert Z\\rvert<1.96$ なので、両側5%では棄却できません。$\\sqrt{n-2}$ を掛けると $-1.67$、$\\sqrt{n}$ を掛けると $-1.73$、変換せずに $(0.36-0.6)\\sqrt{27}$ とすると $-1.25$ です。`},{id:`tst1-27`,question:`20人の相関係数 $r=0.45$ から、フィッシャーの $z$ 変換で作った母相関 $\\rho$ の95%信頼区間に最も近いのはどれですか。`,options:[`$(0.01,\\ 0.74)$`,`$(0.009,\\ 0.960)$`,`$(-0.03,\\ 0.93)$`,`$(0.05,\\ 0.73)$`],correctAnswer:0,explanation:`$z=0.485$ の区間は $0.485\\pm1.96/\\sqrt{17}=(0.009,\\ 0.960)$ で、これを $(e^{2z}-1)/(e^{2z}+1)$ で戻すと $(0.01,\\ 0.74)$ です。$(0.009,\\ 0.960)$ は戻す前の $z$ の区間、$(-0.03,\\ 0.93)$ は変換せずに $0.45\\pm1.96/\\sqrt{17}$ とした区間、$(0.05,\\ 0.73)$ は分散を $1/n$ にした区間です。`},{id:`tst1-51`,question:`27人の2つの測定値から相関係数 $r=0.4$ を得ました。母相関が0かを検定する $t$ 統計量の値と自由度の組はどれですか。`,options:[`$t \\approx 2.27$、自由度27`,`$t \\approx 2.38$、自由度25`,`$t \\approx 2.18$、自由度25`,`$t \\approx 2.00$、自由度26`],correctAnswer:2,explanation:`$t = 0.4\\sqrt{25}/\\sqrt{1-0.16} = 2/0.917 = 2.18$ で、自由度は $n-2 = 25$ です。自由度25の両側5%の境目2.06を超えるので棄却します（P値は約0.039）。$\\sqrt{n}$ を使うと2.27、分母の平方根を忘れると2.38になります。`},{id:`tst1-52`,question:`200個のデータを8つの区間に分けて度数を数え、平均と分散をデータから推定した正規分布に合うかを適合度検定します。自由度はいくつですか。`,options:[`7`,`6`,`8`,`5`],correctAnswer:3,explanation:`自由度は $k-1-m$ です。区間が $k=8$、合計が決まっているので1つ減り、平均と分散の2つを推定したので $m=2$ です。$8-1-2=5$ になります。`},{id:`tst1-53`,question:`100人の血液型が A, O, B, AB の順に 45, 25, 22, 8 人でした。比率 4:3:2:1 に合うかを調べる適合度検定の $\\chi^2$ 統計量はいくつですか。`,options:[`約2.06`,`約2.24`,`約0.58`,`14`],correctAnswer:0,explanation:`期待度数は40, 30, 20, 10人です。$\\chi^2 = 25/40 + 25/30 + 4/20 + 4/10 = 0.625 + 0.833 + 0.2 + 0.4 \\approx 2.06$ で、自由度3の境目7.81より小さいので棄却できません。観測度数で割ると2.24、ずれの2乗の和を人数で割ると0.58、ずれの絶対値の和は14です。`},{id:`tst1-54`,question:`適合度検定の統計量 $\\sum (O_i-E_i)^2/E_i$ で、ずれの2乗を期待度数 $E_i$ で割る理由はどれですか。`,options:[`割らないと、統計量が負の値になることがあるから`,`同じ2回のずれでも、期待度数が大きいほど偶然に起きやすいから`,`期待度数の合計が、観測度数の合計と等しくなるようにするため`,`カテゴリの数が多いほど、統計量が小さくなるようにするため`],correctAnswer:1,explanation:`期待10回での2回のずれと、期待100回での2回のずれでは、後の方がずっと起きやすいずれです。$E_i$ で割ってずれの重みをそろえます。2乗しているので割らなくても負にはなりません。`},{id:`tst1-55`,question:`1000人のデータで相関係数 $r=0.1$ を得て、母相関が0かの検定は $t \\approx 3.18$ で棄却されました（P値は約0.002）。正しい解釈はどれですか。`,options:[`P値がとても小さいので、2つの量には強い相関がある`,`1000人もいれば、どんな相関でも必ず棄却されるので結果に意味はない`,`$r$ が0.5より小さいので、検定の結果にかかわらず相関は無いと結論する`,`母相関が0ではないとは言えるが、相関そのものは弱い`],correctAnswer:3,explanation:`$t = 0.1\\sqrt{998}/\\sqrt{0.99} \\approx 3.18$ です。人数が多いと、弱い相関でも0ではないと言えます。相関の大きさと、相関が0でないと言えるかは別の話で、$r = 0.1$ は弱い相関です。`}]},{id:`1.20d-proportion-poisson`,updatedAt:`2026-12-04`,title:`検定の実践：比率とポアソン分布`,chapter:9,description:`母比率の検定、2つの比率の差の検定、ポアソン分布の検定を、広告のクリック率、工場の不良率、交差点の事故の数値例で学びます。`,content:`💡 **このモジュールで学ぶこと**

[検定の実践：相関と適合度](/stats-pre1/1.20-testing-applied/)では、度数の表全体がある分布に合うかを $\\chi^2$ で調べられるようになりました。けれども適合度検定は表全体のずれを1つの数にまとめるので、「クリック率は10%より高いか」「事故は増えたか」のような、母数1つについての向きのある問いには答えにくいです。

何人中何人や何件と数えたデータでは、帰無仮説の値のもとでの二項分布やポアソン分布から、観測した値の起こりにくさを直接測ります。人数や件数が少ないときは、正規分布で近似せずに確率を足し上げます。

読み終えると、次のことができるようになります。

- 母比率を検定し、統計量とP値を計算できる
- 2つの比率の差を、2つを合わせた比率を使って検定できる
- 同じ人の前と後で比率が変わったかを、マクネマー検定で調べられる
- ポアソン分布の母数を、正確な確率と正規近似の両方で検定できる

正規分布の仮定が怪しいときの確かめ方は[正規性の確認](/stats-pre1/1.20b-nonparametric/)で、順位を使う検定は[ノンパラメトリック検定](/stats-pre1/1.20c-rank-tests/)で扱います。

---

### 1. 母比率の検定とポアソン分布の検定

「新しい広告のクリック率は、これまでの10%より高いか？」「交差点の事故は増えたか？」のように、何人中何人・何件と数えたデータで母数を検定する場面です。正規分布の検定と同じく、帰無仮説の値を仮定して、観測した値がどれくらい起こりにくいかを測ります。

#### 母比率の検定：何人中何人

400人に新しい広告を見せたら、52人がクリックしました（$\\hat{p} = 0.13$）。帰無仮説 $H_0: p = 0.10$、対立仮説 $H_1: p > 0.10$ で検定します。

$H_0$ のもとでクリックした人数は $B(400,\\, 0.10)$ に従い、平均 $40$、標準偏差 $\\sqrt{400 \\times 0.1 \\times 0.9} = 6$ です。$n$ が大きいので正規分布で近似します（[二項分布](/stats-pre1/1.6-binomial/)）。比率で書くと次の式です。

$$Z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}} = \\frac{0.13 - 0.10}{0.015} = 2.0$$

$Z$ がこれを超える確率が5%の境目 1.645 を超えるので、$H_0$ を棄却し「クリック率は10%より高い」と結論します。P値は約0.023です。

- 分母の標準誤差には、$\\hat{p}$ ではなく帰無仮説の値 $p_0$ を使う。検定は $H_0$ が正しいと仮定して計算するため。[信頼区間：母比率と母分散](/stats-pre1/1.16b-ci-proportion-variance/)では仮定する値が無いので $\\hat{p}$ を使う
- 連続修正をすると $(51.5 - 40)/6 \\approx 1.92$ で P値は約0.028、二項分布で正確に足すと約0.031。どれも5%を下回る
- $n$ が小さいときは二項分布で正確に計算する。たとえば10回中9回成功で $p_0 = 0.5$ なら、$P(X \\ge 9) = 11/1024 \\approx 0.011$

#### 2つの比率の差：2つの工場の不良率

工場Aは200個中12個（6%）、工場Bは300個中9個（3%）が不良でした。不良率に差があるかを両側で検定します。$H_0$ のもとでは2つの不良率は等しいので、2つを合わせた比率 $\\hat{p} = 21/500 = 0.042$ で標準誤差を計算します。

$$\\begin{aligned} Z &= \\frac{\\hat{p}_A - \\hat{p}_B}{\\sqrt{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_A} + \\frac{1}{n_B}\\right)}} \\\\ &= \\frac{0.06 - 0.03}{0.0183} \\approx 1.64 \\end{aligned}$$

$\\lvert Z \\rvert$ がこれを超える確率が5%の境目 1.96 に届かないので、差があるとは言えません（P値は約0.10）。不良率は2倍でも、不良の数が12個と9個と少ないので、偶然の範囲を出ません。この $Z$ の2乗は、後で学ぶ2×2の表の、連続修正をしないカイ二乗統計量（[分割表の解析](/stats-pre1/3.4-contingency/)）と一致します。

#### 同じ人の前と後：マクネマー検定

同じ100人に、広告を見る前と後で「買いたいか」を聞きました。「買いたい」は前が30人、後が40人です。工場の例と違って同じ人を2回数えているので、2つの比率は独立ではなく、上の式は使えません。

| | 後：買いたい | 後：買わない | 計 |
| --- | --- | --- | --- |
| 前：買いたい | 25 | $b=5$ | 30 |
| 前：買わない | $c=15$ | 55 | 70 |
| 計 | 40 | 60 | 100 |

前後の比率の差は $(c-b)/100$ で、前後で答えが同じ25人と55人は差に入りません。そこで、答えが変わった $b+c = 20$ 人だけを見ます。

前後で差が無い（$H_0$）なら、変わった人が「買わない→買いたい」になるか、その逆になるかは半々です。そのため、答えが変わった20人の中で見ると $c$ は $B(20,\\, 0.5)$ に従い、平均10から大きく外れるほど差があると考えます。正規分布で近似すると $Z = (15 - 10)/\\sqrt{20 \\times 0.5 \\times 0.5} \\approx 2.24$ で、その2乗が次の式です。

$$\\chi^2 = \\frac{(b-c)^2}{b+c} = \\frac{(5-15)^2}{20} = 5.0$$

自由度1のカイ二乗分布で P値は約0.025なので、5%で「前後で差がある」と結論します。これを**マクネマー検定**と呼びます。変わった人数が少ない（目安として $b + c$ が25未満の）ときは、$B(b+c,\\, 0.5)$ の確率を正確に足します（この例では両側で約0.041）。

#### ポアソン分布の検定：何件

ある交差点の事故は、これまで年平均4件でした。今年は9件起きています。増えたと言えるでしょうか。$H_0: \\lambda = 4$ のもとで、1年の事故の件数は $\\text{Po}(4)$ に従います（[ポアソン分布](/stats-pre1/1.7-poisson/)）。$\\lambda$ が4と小さく分布が右に裾を引くので、正規分布で近似せず、9件以上になる確率を確率の式から直接足します。

$$P(X \\ge 9) = 1 - \\sum_{k=0}^{8} e^{-4}\\frac{4^k}{k!} \\approx 0.021$$

[[f-poisson-test]]

P値 0.021 が5%を下回るので、$H_0$ を棄却し「事故は増えた」と結論します。

- 正規近似 $Z = (9 - 4)/\\sqrt{4} = 2.5$ を使うと P値は約0.006 で、正確な値の3分の1以下になる。左右対称の正規分布では、9件以上のような大きな値の確率が小さすぎる
- $\\lambda_0$ が大きいときは $Z = (X - \\lambda_0)/\\sqrt{\\lambda_0}$ で近似できる。分母が $\\sqrt{\\lambda_0}$ なのは、ポアソン分布の分散が平均と同じ $\\lambda_0$ だから
- 何年分かをまとめるときは、ポアソン分布の和もポアソン分布になる性質を使い、$t$ 年の合計を $\\text{Po}(t\\lambda_0)$ で検定する`,keyFormulas:[{label:`母比率の検定`,formula:`Z = \\dfrac{\\hat{p}-p_0}{\\sqrt{p_0(1-p_0)/n}}`},{label:`2つの比率の差（p̂ は2つを合わせた比率）`,formula:`Z = \\dfrac{\\hat{p}_A-\\hat{p}_B}{\\sqrt{\\hat{p}(1-\\hat{p})(1/n_A+1/n_B)}}`},{label:`マクネマー検定（b, c は前後で答えが変わった人数）`,formula:`\\chi^2 = \\dfrac{(b-c)^2}{b+c} \\sim \\chi^2(1)`},{label:`ポアソン分布の検定（平均の件数が大きいときの正規近似）`,formula:`Z = \\dfrac{X-\\lambda_0}{\\sqrt{\\lambda_0}}`}],quiz:[{id:`tst1-10`,question:`コインを10回投げて9回表が出た。表の確率0.5に対して片側検定するとき、正規近似ではなく二項分布で直接足したP値（正確検定）はいくつか？`,options:[`約0.001`,`約0.055`,`約0.10`,`約0.011`],correctAnswer:3,explanation:`9回以上になる確率を二項分布で足します。$P(X=9) = 10/1024$、$P(X=10) = 1/1024$ で、合わせて $11/1024 \\approx 0.011$ です。10回のような小さい $n$ では、正規近似より二項分布で直接計算する方が確かです。`},{id:`tst1-21`,question:`母比率の検定 $H_0: p = p_0$ で、統計量 $Z$ の分母の標準誤差に使う比率はどれか？`,options:[`帰無仮説の値 $p_0$（$H_0$ が正しいと仮定して計算するため）`,`観測した比率 $\\hat{p}$（データから実際に分かる値なので、より正確に見積もれるため）`,`$p_0$ と $\\hat{p}$ の平均（両方の情報を使うため）`,`0.5（分散が最大になる値で、安全側に見積もるため）`],correctAnswer:0,explanation:`検定は $H_0$ が正しいと仮定して、観測した値の起こりにくさを測ります。そのため標準誤差は $\\sqrt{p_0(1-p_0)/n}$ です。信頼区間では仮定する値が無いので $\\hat{p}$ を使います。`},{id:`tst1-22`,question:`工場Aは200個中12個、工場Bは300個中9個が不良だった。不良率が等しいかを検定するとき、標準誤差の計算に使う比率はどれか？`,options:[`2つを合わせた $21/500 = 0.042$`,`工場Aの $12/200 = 0.06$`,`工場Bの $9/300 = 0.03$`,`2つの不良率の差 $0.06 - 0.03 = 0.03$`],correctAnswer:0,explanation:`$H_0$ のもとでは2つの不良率は等しいので、合わせた比率で共通の不良率を見積もります。$Z = (0.06 - 0.03)/\\sqrt{0.042 \\times 0.958 \\times (1/200 + 1/300)} \\approx 1.64$ で、両側5%の境目 1.96 に届きません。`},{id:`tst1-23`,question:`交差点の事故が年平均4件のところ、今年は9件だった。正規近似 $Z = (9-4)/\\sqrt{4} = 2.5$ のP値（約0.006）は、ポアソン分布で直接足したP値（約0.021）よりかなり小さい。理由として正しいものはどれか？`,options:[`ポアソン分布の分散は平均とは別の値なので、標準偏差を $\\sqrt{4}$ ではなく4として計算すべきだったから`,`$\\lambda$ が小さいとポアソン分布は右に裾を引き、左右対称の正規分布では右の裾が薄すぎるから`,`ポアソン分布は連続分布で、正規分布は離散分布だから`,`9件は観測した値なので、P値の計算に使ってはいけないから`],correctAnswer:1,explanation:`ポアソン分布の分散は平均と同じ4なので、$\\sqrt{4}$ は正しい値です。ずれの原因は形で、$\\lambda = 4$ のポアソン分布は右に裾を引きます。左右対称の正規分布は右の裾が薄いので、9件以上の確率を小さく見積もります。`},{id:`tst1-56`,question:`225人に新しい案を見せたら126人が支持した（$\\hat{p}=0.56$）。$H_0: p=0.5$、$H_1: p>0.5$ を有意水準5%で検定するとき、正しいものはどれか？`,options:[`$Z = 1.80$ で、1.645 を超えないので棄却しない`,`$Z = 3.60$ で、1.645 を超えるので棄却する`,`$Z = 1.80$ で、1.645 を超えるので棄却する`,`$Z = 0.12$ で、1.645 を超えないので棄却しない`],correctAnswer:2,explanation:`標準誤差は $\\sqrt{0.5 \\times 0.5/225} = 1/30 \\approx 0.0333$ で、$Z = 0.06/0.0333 = 1.80$ です。片側5%の境目1.645を超えるので棄却します（P値は約0.036）。平方根をとり忘れると3.60、$n$ で割り忘れると0.12になります。`},{id:`tst1-57`,question:`ある機械の故障は月平均2件だった。今月は6件起きた。$H_0: \\lambda=2$ のもとで、ポアソン分布で直接足した片側のP値 $P(X \\ge 6)$ はいくつか？`,options:[`約0.012`,`約0.002`,`約0.053`,`約0.017`],correctAnswer:3,explanation:`$P(X \\ge 6) = 1 - \\sum_{k=0}^{5} e^{-2}2^k/k! \\approx 0.017$ です。$P(X=6)$ だけなら約0.012、5件以上なら約0.053です。正規近似 $Z = 4/\\sqrt{2} = 2.83$ では約0.002で、右に裾を引くポアソン分布の確率を小さく見積もります。`},{id:`tst1-58`,question:`案Aは500人中150人、案Bは500人中120人がクリックしました。クリック率に差があるかを両側5%で検定するとき、正しいものはどれか？`,options:[`$Z \\approx 2.14$ で、差があるとは言えない`,`$Z \\approx 2.14$ で、差があると言える`,`$Z \\approx 3.02$ で、差があると言える`,`$Z \\approx 0.06$ で、差があるとは言えない`],correctAnswer:1,explanation:`合わせた比率は $270/1000 = 0.27$ で、標準誤差は $\\sqrt{0.27 \\times 0.73 \\times (1/500 + 1/500)} \\approx 0.0281$ です。$Z = 0.06/0.0281 \\approx 2.14$ が1.96を超えるので、差があると言えます（P値は約0.033）。$(1/n_A + 1/n_B)$ を $1/500$ だけにすると3.02になります。`},{id:`tst1-64`,question:`同じ50人に、講習の前と後で同じ問題を解いてもらいました。前は正解で後は不正解の人（$b$）が3人、前は不正解で後は正解の人（$c$）が12人、残りの35人は前後で変わりませんでした。マクネマー検定の統計量 $(b-c)^2/(b+c)$ はいくつですか。`,options:[`0.6`,`1.62`,`5.4`,`9.0`],correctAnswer:2,explanation:`答えが変わった $b + c = 12 + 3 = 15$ 人だけを使い、$(12-3)^2/15 = 81/15 = 5.4$ です。自由度1のカイ二乗分布の5%の点3.84を超えるので、講習の前後で正答率に差があると言えます。0.6 は2乗をせずに $9/15$、1.62 は変わらなかった人も含めて $81/50$、9.0 は差 $12-3$ そのものです。`},{id:`tst1-62`,question:`マクネマー検定で、前と後で答えが変わらなかった人の数を統計量に使わないのはなぜですか。`,options:[`変わらなかった人の答えは、どちらの時点でも同じ人数に偏りやすく信頼できないから`,`変わらなかった人を入れると、統計量が従う分布の自由度が1から2に増えるから`,`変わらなかった人は、前後の比率の差にどちらの向きにも加わらないから`,`変わらなかった人の数は、帰無仮説のもとで必ず0になると決まっているから`],correctAnswer:2,explanation:`前後の比率の差は（前は違い後は該当する人数 − 前は該当し後は違う人数）/全体 で、答えが変わらなかった人は分子に入りません。差について情報を持つのは答えが変わった人だけなので、その中で向きが半々かを調べます。自由度や信頼性の話ではなく、帰無仮説のもとでも変わらない人は何人いてもかまいません。`},{id:`tst1-59`,question:`事故が年平均 $\\lambda_0 = 4$ 件かを、3年の合計18件で検定します。正規近似の $Z$ はいくつか？`,options:[`0.5`,`3.0`,`1.0`,`約1.73`],correctAnswer:3,explanation:`3年の合計は $H_0$ のもとで $\\text{Po}(12)$ に従い、平均も分散も12です。$Z = (18-12)/\\sqrt{12} \\approx 1.73$ で、両側5%の境目1.96に届きません。分散12で割ると0.5、1年分の分散4の平方根で割ると3.0です。`}]},{id:`1.20b-nonparametric`,updatedAt:`2026-12-04`,title:`正規性の確認：Q-Q プロットと正規性の検定`,chapter:9,description:`Q-Q プロットの点の曲がり方からデータの分布の形を読み、正規性の検定が何を測るかと、棄却されないことの意味を学びます。`,content:`💡 **このモジュールで学ぶこと**

$t$ 検定や分散分析は、データが正規分布から来ていることを前提にしています。では、手元のデータでその前提が成り立ちそうかは、どう確かめればよいでしょうか。

読み終えると、次の3つができるようになります。

1. Q-Q プロットを作る手順を説明し、点の曲がり方から、データが正規分布からどうずれているかを言える
2. シャピロ・ウィルク検定、コルモゴロフ・スミルノフ検定、ジャック・ベラ検定が、それぞれ何を測っているかを区別できる
3. 正規性の検定で棄却されないことが、正規分布である証明にならない理由を説明できる

---

### 1. 正規分布か確かめる：Q-Q プロット

平均の $t$ 検定は $n$ が大きければ正規分布からの多少のずれに耐えますが、母分散の $\\chi^2$ 検定はずれに弱く、P値が大きく狂います。そこで手元のデータが正規分布に近いかを確かめたいのですが、ヒストグラムは区切り方で形が変わり、数十個のデータでは判断しにくいです。そこで使うのが **Q-Q プロット**です。

1. データを小さい順に並べ、標準化する（平均を引き、標準偏差で割る）
2. $n$ 個のうち $i$ 番目のデータに、標準正規分布で同じ位置に来るはずの値（確率 $(i-0.5)/n$ の分位点。$i/n$ だと最大のデータが確率1で無限大になる）を組にする
3. 横軸に正規分布の値、縦軸にデータを取って点を打つ

データが正規分布なら、点は斜め45度の直線の上に並びます。離れ方で、どんな分布かが分かります。

[[f-qq]]

- **右に裾が長い**（所得や待ち時間）：点が弓なりに並び、左下は直線より上に浮き、右上は上へそる。大きい側に、正規分布よりずっと遠くまで値が出る
- **両裾が重い**：左下は直線より下、右上は直線より上に離れる。両側とも、正規分布より極端な値が出やすい
- **左に裾が長い**：右に裾が長いときを上下左右に裏返した形になる

同じことを数で判定する検定もあります。どれも帰無仮説は「データは正規分布に従う」です。

- **シャピロ・ウィルク検定**：考え方は、Q-Q プロットの点がどれだけ直線に近いかを1つの数にしたもの。よく使われる
- **コルモゴロフ・スミルノフ検定**：データの累積分布と、理論の累積分布の差の最大値を測る。平均と分散をデータから推定したときは、理論の分布がデータに寄って差が小さく出るので、補正した棄却域が要る
- **ジャック・ベラ検定**：歪度と尖度が、正規分布の値（0 と 3）からどれだけ離れているかを測る。データが多いとき向け

#### 例：ジャック・ベラ検定を手で計算する

ジャック・ベラ検定は、歪度と尖度が分かれば手で計算できます。統計量は次の式で、データが正規分布なら、$n$ が大きいとき近似的に自由度2のカイ二乗分布に従います。$n \\times \\text{歪度}^2/6$ と $n(\\text{尖度} - 3)^2/24$ はそれぞれ近似的に自由度1のカイ二乗分布に従い、その2つを足すので自由度は2です。

$$JB = \\frac{n}{6}\\left(\\text{歪度}^2 + \\frac{(\\text{尖度} - 3)^2}{4}\\right)$$

ある店の1日の売上を100日分調べると、歪度0.6、尖度4.0でした。$JB = (100/6)(0.36 + 0.25) \\approx 10.2$ で、自由度2のカイ二乗分布でこれを超える確率は約0.006です。5%の点5.99を超えるので、「正規分布に従う」は棄却されます。

一方、正規性の検定で棄却されないことは、正規分布である証明にはなりません。

- $n$ が小さいと検出力が低く、正規分布でなくても棄却されにくい
- $n$ が数千あると、実用上かまわない小さなずれでも棄却される

正規性はデータの性質（負の値が出ない・上限があるなど）から前もって判断し、Q-Q プロットや検定はその確認に使います。`,keyFormulas:[{label:`Q-Q プロットで i 番目のデータと組にする値（n 個のデータ）`,formula:`z_{(i)} = \\Phi^{-1}\\!\\left(\\dfrac{i-0.5}{n}\\right)`}],quiz:[{id:`tst1-3`,question:`Q-Q プロットで、点が左下では直線より下に、右上では直線より上に離れていた。データの分布について言えることはどれか？`,options:[`両側とも、正規分布より極端な値が出やすい`,`右に裾が長く、小さい側はあまり伸びていない`,`正規分布より裾が軽く、極端な値が出にくい`,`左に裾が長く、大きい側はあまり伸びていない`],correctAnswer:0,explanation:`左下で直線より下＝小さい側の値が、正規分布で来るはずの値より遠くまで出ています。右上で直線より上＝大きい側も同じです。両側が遠くまで伸びる「両裾が重い」形です。右に裾が長いときは点が弓なりに並び、右上だけが大きく上へそります。`},{id:`tst1-18`,question:`15個のデータでシャピロ・ウィルク検定をしたら、P値は0.40だった。正しい読み方はどれか？`,options:[`データが正規分布に従う確率が40%と分かった`,`正規分布でないとは言えないが、正規分布だとも言えない`,`15個でも十分なので、正規分布だと確かめられた`,`P値が0.05より大きいので、$t$ 検定は使えない`],correctAnswer:1,explanation:`帰無仮説は「正規分布に従う」で、棄却しないことは正規分布の証明になりません。15個では検出力が低く、正規分布でなくても棄却されにくいです。P値は仮説が正しい確率でもありません。Q-Q プロットの形とデータの性質と合わせて判断します。`},{id:`tst1-28`,question:`50個のデータの歪度が0.4、尖度が3.8でした。ジャック・ベラ統計量と、有意水準5%での結論の組はどれですか（自由度2のカイ二乗分布の5%の点は5.99）。`,options:[`約1.33で、5.99を下回るので棄却しない`,`約16.0で、5.99を上回るので棄却する`,`約2.67で、5.99を下回るので棄却しない`,`約6.67で、5.99を上回るので棄却する`],correctAnswer:2,explanation:`$JB = (50/6)\\,(0.4^2 + 0.8^2/4) = 8.33 \\times (0.16 + 0.16) \\approx 2.67$ で、5.99を下回るので「正規分布に従う」は棄却しません。ただし棄却しないことは正規分布である証明ではありません。6.67 は尖度のずれを4で割り忘れた値、16.0 は6で割り忘れた値、1.33 は6でなく12で割った値です。`},{id:`tst1-29`,question:`ジャック・ベラ検定は、データのどんな値を正規分布の値と比べる検定か？`,options:[`Q-Q プロットの点と直線の距離の和`,`データの累積分布と、理論の累積分布の差の最大値`,`平均と中央値の差`,`歪度と尖度（正規分布では 0 と 3）`],correctAnswer:3,explanation:`ジャック・ベラ検定は、歪度が0、尖度が3という正規分布の値からの離れ具合を1つの統計量にします。大標本向けです。累積分布の差の最大値はコルモゴロフ・スミルノフ検定、点が直線にどれだけ近いかはシャピロ・ウィルク検定の考え方です。`},{id:`tst1-63`,question:`世帯の所得のデータで Q-Q プロットを描きました。点の並び方として予想されるものはどれか？`,options:[`点が弓なりに並び、左下は直線より上に浮き、右上は上へそる`,`左下は直線より下、右上は直線より上に、同じくらい離れる`,`点が斜め45度の直線の上に、ほぼまっすぐ並ぶ`,`点が弓なりに並び、右上は直線より下に沈み、左下は下へそる`],correctAnswer:0,explanation:`所得は右に裾が長い量なので、大きい側に正規分布よりずっと遠くまで値が出て、右上が上へそります。両側が同じように離れるのは両裾が重いとき、右上が下にあって左下が下へそるのは左に裾が長いときです。`},{id:`tst1-42`,question:`10個のデータで Q-Q プロットを作ります。小さいほうから3番目のデータと組にする標準正規分布の値はどれか（確率 0.25 の分位点は $-0.67$、確率 0.30 の分位点は $-0.52$）？`,options:[`$-0.52$`,`$-0.67$`,`$0.67$`,`$0.25$`],correctAnswer:1,explanation:`$i$ 番目のデータには確率 $(i-0.5)/n$ の分位点を組にするので、$(3-0.5)/10 = 0.25$ の分位点 $-0.67$ です。$-0.52$ は $3/10$ を使った値、$0.25$ は確率そのもので分位点ではありません。`},{id:`tst1-43`,question:`平均と分散をデータから推定してコルモゴロフ・スミルノフ検定を行うとき、補正しない棄却域をそのまま使うとどうなるか？`,options:[`累積分布の差が大きく出るので、棄却されやすくなりすぎる`,`推定値を使っても、理論の分布は変わらないので、結果も変わらない`,`理論の分布がデータに寄るので差が小さく出て、棄却されにくくなる`,`歪度と尖度を計算できなくなるので、検定そのものができなくなる`],correctAnswer:2,explanation:`データから推定した平均と分散を使うと、理論の累積分布がデータに合わせて寄るので、差の最大値は小さく出ます。そのままの棄却域では棄却されにくくなるので、補正した棄却域を使います。`},{id:`tst1-44`,question:`5000個のデータでシャピロ・ウィルク検定をしたら、P値は 0.001 でしたが、Q-Q プロットの点はほぼ直線の上に並んでいました。読み方として適切なものはどれか？`,options:[`棄却されたので、このデータに正規分布を仮定する方法は一切使えない`,`P値が小さいので、正規分布からのずれが大きいと分かった`,`Q-Q プロットが直線なので、検定の結果は計算の誤りである`,`小さなずれでも棄却されうるので、図やデータの性質と合わせて判断する`],correctAnswer:3,explanation:`データが数千個あると、実用上かまわない小さなずれでも検出力が高くて棄却されます。P値はずれの大きさを表すものではないので、Q-Q プロットの形や測る量の性質と合わせて判断します。`},{id:`tst1-45`,question:`左に裾が長い分布から取ったデータの Q-Q プロットはどうなるか？`,options:[`左下は直線より上に浮き、右上は上へそる`,`右上は直線より下にあり、左下は下へそる`,`点が斜め45度の直線の上に、ほぼ並ぶ`,`左下は直線より下、右上は直線より上に離れる`],correctAnswer:1,explanation:`左に裾が長いときは、右に裾が長いときの形を上下左右に裏返した形になります。小さい側に値が遠くまで出るので左下が下へそり、右上は直線より下に来ます。`},{id:`tst1-46`,question:`シャピロ・ウィルク検定の帰無仮説はどれか？`,options:[`データは正規分布に従わない`,`2つの群の平均は等しい`,`データは正規分布に従う`,`データの尖度は0である`],correctAnswer:2,explanation:`正規性の検定は、どれも帰無仮説を「データは正規分布に従う」とします。そのため棄却されなくても、正規分布だと示されたことにはなりません。`}]},{id:`1.20c-rank-tests`,updatedAt:`2026-11-25`,title:`ノンパラメトリック検定：順位和検定と並べ替え検定`,chapter:9,description:`外れ値に強い順位和検定を数値例で計算し、ほかの順位の検定と並べ替え検定を学びます。データの形から検定を選ぶ手順もまとめます。`,content:`💡 **このモジュールで学ぶこと**

[正規性の確認](/stats-pre1/1.20b-nonparametric/)では、Q-Q プロットや正規性の検定で、データが正規分布に近いかを確かめられるようになりました。ところが確かめた結果、裾が重かったり外れ値が混じっていたりしたら、$t$ 検定をそのまま使ってよいのかに困ります。

外れ値が1つあるだけで平均と標準偏差は大きく動き、$t$ 検定は差を見逃すことがあります。値の大きさの代わりに順位を使えば、こうした影響を受けにくくなります。

読み終えると、次の3つができるようになります。

1. 順位を使う検定がいつ役に立つかを言え、2群の順位和検定を計算できる
2. データの形に合う順位の検定を選び、並べ替え検定の考え方を説明できる
3. データの種類と調べ方から、使う検定を選べる

---

### 1. 順位で比べる：ウィルコクソンの順位和検定

正規分布でない・外れ値があるときの比べ方を、例で見ます。新しい作業手順を7人、今の手順を7人に試し、作業時間（分）を測りました。

- 新しい手順 A：11, 12, 13, 14, 15, 16, 60
- 今の手順 B：17, 18, 19, 20, 21, 22, 23

作業時間はまれに大きく遅れる人が出る量で、ここでも A の1人が60分かかっています。平均は A が 20.1分、B が 20.0分でほぼ同じで、2標本 $t$ 検定は $t = 0.02$、P値 0.98 です。60分の1人が、A の平均と標準偏差（17.7分）を大きく引き上げたからです。

**順位和検定**は、値の大きさの代わりに、14人を合わせて短い順に並べた順位を使います。

[[f-rank-ab]]

A の順位の和は $W_A = 35$ です。A と B に差が無ければ、1から14の順位はどちらのグループにも同じように散らばるはずです。A が1〜7位を占めたときの最小の和 $1+2+\\cdots+7 = 28$ を引いて、次の量を作ります。

$$U_A = W_A - \\frac{7 \\times 8}{2} = 35 - 28 = 7$$

$U_A$ は、A と B から1人ずつ選んだ $7 \\times 7 = 49$ 組のうち、A の方が遅かった組の数です（60分の人が B の7人全員より遅い7組）。差が無ければ平均は $49/2 = 24.5$ 組なので、7組はかなり少ない側です。

- **正確なP値**：14個の順位から A の7個を選ぶ選び方は $\\,{}_{14}\\mathrm{C}_{7} = 3432$ 通り。$U_A = 0, 1, \\ldots, 7$ となる選び方は 1, 1, 2, 3, 5, 7, 11, 15 通りで計45通り。A が速い向きだけなら $45/3432 = 0.013$、逆向きも合わせて 0.026
- **正規近似**：差が無いとき $U_A$ の分散は $7 \\times 7 \\times 15/12 = 61.25$。$z = (7 - 24.5)/\\sqrt{61.25} = -2.24$ で、両側P値 0.025

5%で棄却し、「A の方が短く終わりやすい」と結論します。60分が25分でも1000分でも順位は14のままなので、この結論は変わりません。$t$ 検定は、遅れた1人が25分なら P値 0.028 で差を見つけ、60分なら 0.98 で見逃します。

- 順位和検定が調べるのは「どちらのグループの値が大きくなりやすいか」で、平均の差ではない
- 2つの分布が同じ形で位置だけずれていると仮定できるときは、中央値の差の検定として読める
- 正規分布が正しいときは $t$ 検定より検出力がわずかに低い。外れ値が出るときや裾の重い分布では、順位の検定の方が検出力が高い
- ウィルコクソンの順位和検定と**マン・ホイットニーの $U$ 検定**は、同じ検定の別名

#### ほかの順位の検定と並べ替え検定

データの形ごとに、正規分布を仮定する検定の代わりになる順位の検定があります。分散分析は、3群以上の平均を1回の検定で比べる方法で、次の[分散分析](/stats-pre1/1.21-anova/)で学びます（反復測定の分散分析はその一種）。

| データの形 | 正規分布の検定 | 順位の検定 |
|---|---|---|
| 2群（対応なし） | 2標本 $t$ 検定 | 順位和検定 |
| 2群（同じ人の前と後） | 対応のある $t$ 検定 | 符号付き順位検定 |
| 3群以上 | 分散分析 | クラスカル・ウォリス検定 |
| 3群以上（同じ人が全条件） | 反復測定の分散分析 | フリードマン検定 |
| 2つの変数の関係 | 相関係数の検定 | スピアマンの順位相関 |

順位の付け方は検定ごとに違います（計算は[順位の検定の計算](/stats-pre1/1.20e-rank-tests-calc/)で扱います）。

- **符号付き順位検定**：前後の差の絶対値に順位を付け、プラスとマイナスのうち小さい方の側の順位の和を見る
- **クラスカル・ウォリス検定**：全員に順位を付け、群ごとの順位の平均がどれだけ散らばるかを見る
- **フリードマン検定**：人ごとに条件の順位を付け、条件ごとの順位の和の散らばりを見る
- **スピアマンの順位相関係数** $r_s = 1 - \\dfrac{6\\sum d_i^2}{n(n^2-1)}$（順位どうしの相関係数。$d_i$ は2つの順位の差）：直線的でなくても、一方が増えると他方も必ず増える関係なら1になる

順位和検定の正確なP値は、3432通りの分け方を全部数えて出しました。同じ数え方を、順位でなく値そのものに使うのが**並べ替え検定**（順列検定）です。

- A と B に差が無ければ、14人の値を A と B に分けるどの分け方も同じように起こりうる
- 3432通りの分け方それぞれで平均の差を計算し、実際の差より極端なものの割合をP値にする
- 分布の仮定が要らず、データが少なくてもP値が正確
- ただし平均の差を使うと外れ値の影響は残る。この例の実際の差 0.14分は3432通りの中で最小の差で、P値は1。順位和検定が外れ値に強いのは、順位に置き換えたから

---

### 2. 検定の選び方

検定は、データを見る前に、測る量の性質（所得や待ち時間は右に裾が長い、など）と調べ方から決めます。

[[f-test-choice]]

数えたデータの検定は[検定の実践：相関と適合度](/stats-pre1/1.20-testing-applied/)と[検定の実践：比率とポアソン分布](/stats-pre1/1.20d-proportion-poisson/)、期待度数の小さい分割表に使うフィッシャーの正確検定は[分割表の解析](/stats-pre1/3.4-contingency/)で扱います。

⚠️ 同じデータで「正規性の検定で棄却されたら順位の検定、されなければ $t$ 検定」と2段に重ねるやり方は、第1種の過誤の確率が、決めておいた有意水準5%からずれます。正規性は測る量の性質から前もって判断し、[Q-Q プロット](/stats-pre1/1.20b-nonparametric/)は確認に使います。`,keyFormulas:[{label:`順位和検定の U（A が m 人、B が n 人）`,formula:`\\begin{aligned} U_A &= W_A - \\dfrac{m(m+1)}{2} \\\\ E[U_A] &= \\dfrac{mn}{2},\\ \\ \\mathrm{Var}(U_A) = \\dfrac{mn(m+n+1)}{12} \\end{aligned}`},{label:`スピアマンの順位相関係数`,formula:`r_s = 1 - \\dfrac{6\\sum d_i^2}{n(n^2-1)}`}],quiz:[{id:`tst1-5`,question:`A の4人の作業時間が 5, 7, 8, 30 分、B の4人が 9, 10, 12, 13 分だった。8人を合わせて短い順に順位を付けたとき、A の順位の和 $W_A$ はいくつか？`,options:[`11`,`14`,`18`,`26`],correctAnswer:1,explanation:`短い順に 5(1位), 7(2位), 8(3位), 9, 10, 12, 13(4〜7位), 30(8位) です。A は1・2・3・8位で、$W_A = 1+2+3+8 = 14$ です。$U_A = 14 - 4 \\times 5/2 = 4$ で、30分の人が B の4人全員より遅い4組に当たります。30分が100分でも順位は8位のままです。`},{id:`tst1-7`,question:`3つの店舗の待ち時間を比べたい。どの店にも極端に長い待ち時間が数件ある。分散分析の代わりに使う検定はどれか？`,options:[`ウィルコクソンの符号付き順位検定`,`フリードマン検定`,`マン・ホイットニーの $U$ 検定`,`クラスカル・ウォリス検定`],correctAnswer:3,explanation:`3群以上で対応が無いので、全員に順位を付けて群ごとの順位の平均の散らばりを見るクラスカル・ウォリス検定です。符号付き順位検定は対応のある2群、フリードマン検定は同じ人が全部の条件を試す3群以上、マン・ホイットニーの $U$ 検定は2群のための検定です。`},{id:`tst1-9`,question:`$x$ と $y$ が $y = x^3$ の関係にあり、同じ値は無い。このデータのスピアマンの順位相関係数 $r_s$ はいくつか？`,options:[`0`,`約0.9（直線ではないので1より小さい）`,`1`,`値が分からないので求められない`],correctAnswer:2,explanation:`$y = x^3$ では $x$ が大きいほど $y$ も必ず大きいので、$x$ の順位と $y$ の順位が完全に一致し、順位の差 $d_i$ はすべて0です。$r_s = 1 - 6 \\times 0/\\{n(n^2-1)\\} = 1$ です。順位しか見ないので、直線でなくても1になります。`},{id:`tst1-19`,question:`本文の作業時間の例（A：11〜16分の6人と60分の1人、B：17〜23分の7人）で、遅れた1人が60分ではなく25分だったらどうなるか？`,options:[`順位和検定の結論は同じで、$t$ 検定は差を見つけるようになる`,`$t$ 検定の結論は同じで、順位和検定は差を見つけるようになる`,`両方とも、差を見つけられなくなる`,`順位和検定は差を見つけられなくなり、$t$ 検定は変わらない`],correctAnswer:0,explanation:`25分でも60分でも、その人は14人の中で最後の14位なので、順位和検定の $U_A = 7$ もP値0.026も変わりません。$t$ 検定は、60分なら平均と標準偏差が大きく引き上げられてP値0.98でしたが、25分ならP値0.028で差を見つけます。`},{id:`tst1-20`,question:`並べ替え検定（順列検定）のP値の出し方として正しいものはどれか？`,options:[`グループのラベルを付け替えた全通りで統計量を計算し、実際より極端な割合を数える`,`データを復元抽出で何度も作り直して標準誤差を求め、正規分布の表と比べる`,`統計量を標準化して、$t$ 分布の表から棄却域を読む`,`各データを順位に置き換え、順位の平均を正規分布の表と比べる`],correctAnswer:0,explanation:`差が無ければ、どのデータがどちらのグループに入っても同じように起こりえます。分け方を全部（多いときは大量に無作為に）試して統計量の分布を作り、実際の値より極端なものの割合をP値にします。分布の仮定が要りません。復元抽出で作り直すのはブートストラップ法です。`},{id:`tst1-30`,question:`「まず正規性の検定をして、棄却されたら順位の検定、棄却されなければ $t$ 検定」と2段に分けるやり方の問題はどれか？`,options:[`順位の検定は、データが正規分布に従うときには使ってはいけない`,`正規性の検定は、$n$ が大きいと計算が重くなりすぎて、現実的な時間で結果が出ない`,`どちらの検定を使うかがデータで決まるので、第1種の過誤の確率が名目の5%からずれる`,`$t$ 検定の方が、順位の検定より常に検出力が低い`],correctAnswer:2,explanation:`使う検定をデータで選ぶと、2段全体で見た第1種の過誤の確率が5%になりません。正規性は、データの性質と Q-Q プロットで判断します。順位の検定は正規分布のデータにも使え、検出力が少し低いだけです。`},{id:`tst1-47`,question:`A が5人、B が4人で、9人を合わせて短い順に順位を付けたところ、A の順位の和は $W_A = 20$ でした。$U_A$ と、差が無いときの $U_A$ の平均はいくつか？`,options:[`$U_A = 20$、平均 10`,`$U_A = 5$、平均 10`,`$U_A = 5$、平均 20`,`$U_A = 10$、平均 10`],correctAnswer:1,explanation:`$U_A = W_A - m(m+1)/2 = 20 - 5 \\times 6/2 = 5$ です。差が無いときの平均は、$5 \\times 4 = 20$ 組の半分で $mn/2 = 10$ です。`},{id:`tst1-48`,question:`A と B が10人ずつで、$U_A = 20$ でした。差が無いときの平均と分散を使って正規近似すると、$z$ はおよそいくつか？`,options:[`$-3.00$`,`$-2.32$`,`$-0.17$`,`$-2.27$`],correctAnswer:3,explanation:`平均は $10 \\times 10/2 = 50$、分散は $10 \\times 10 \\times 21/12 = 175$ なので、$z = (20 - 50)/\\sqrt{175} = -2.27$ です。$-2.32$ は分散の式の $m+n+1$ を $m+n$ にした値、$-0.17$ は平方根を取らずに分散で割った値です。`},{id:`tst1-49`,question:`5人について2つの順位を付けたところ、順位の差の2乗の和は $\\sum d_i^2 = 4$ でした。スピアマンの順位相関係数 $r_s$ はいくつか？`,options:[`$0.9$`,`$0.8$`,`$0.2$`,`$0.6$`],correctAnswer:1,explanation:`$r_s = 1 - 6 \\times 4/\\{5 \\times (25 - 1)\\} = 1 - 24/120 = 0.8$ です。$0.2$ は1から引くのを忘れた値です。`},{id:`tst1-50`,question:`同じ10人の血圧を薬を飲む前と後に測りました。前後の差に極端な値が1つあるとき、対応のある $t$ 検定の代わりに使う検定はどれか？`,options:[`ウィルコクソンの順位和検定`,`クラスカル・ウォリス検定`,`フリードマン検定`,`ウィルコクソンの符号付き順位検定`],correctAnswer:3,explanation:`同じ人の前と後を比べる対応のある2群なので、前後の差の絶対値に順位を付ける符号付き順位検定を使います。順位和検定は対応の無い2群、クラスカル・ウォリス検定は3群以上、フリードマン検定は同じ人が3つ以上の条件を試すときに使います。`}]},{id:`1.20e-rank-tests-calc`,updatedAt:`2026-12-04`,title:`順位の検定の計算：符号付き順位・クラスカル・ウォリス・順位相関`,chapter:9,description:`作業手順の例で、対応のあるデータの符号付き順位検定、3群以上を比べるクラスカル・ウォリス検定、スピアマンとケンドールの順位相関係数を計算します。`,content:`💡 **このモジュールで学ぶこと**

[ノンパラメトリック検定](/stats-pre1/1.20c-rank-tests/)では、2つの群を順位で比べる順位和検定を計算し、ほかの順位の検定は表で名前を見ました。同じ人の前と後を比べるとき、3つ以上の群を比べるとき、2つの量の関係を見るときは、順位をどう使って判断するのでしょうか。

ここでも作業手順の例で考えます。どの検定も、値を順位に置き換え、差が無いときに順位がどう散らばるかと比べる、という同じ考え方です。

読み終えると、次のことができるようになります。

- 対応のあるデータで、符号付き順位検定を計算できる
- 3つ以上の群を、クラスカル・ウォリス検定で比べられる
- スピアマンとケンドールの順位相関係数を計算し、違いを説明できる

---

### 1. 同じ人の前と後：符号付き順位検定

同じ8人に、今の手順と新しい手順の両方を試してもらいました。新しい手順にして短くなった時間（分）は次のとおりです。

$$d = 3,\\ 5,\\ -1,\\ 4,\\ 7,\\ 2,\\ 40,\\ 6$$

1人だけ40分も短くなっています。[対応のある $t$ 検定](/stats-pre1/1.18c-t-tests/)では、平均8.25、標準偏差13.07で $t = 1.79$、P値は0.12となり、差を示せません。40分の1人が標準偏差を大きく引き上げたからです。

**（ウィルコクソンの）符号付き順位検定**では、差の絶対値に小さい順の順位を付け、符号は元のまま残します。

[[f-signed-rank]]

小さい方の側であるマイナスの差の順位の和は $T_- = 1$、プラスの差の順位の和は $T_+ = 35$ です。2つを足すと、いつも $1 + 2 + \\cdots + 8 = 36$ になります。

差が0の周りに対称に散らばるなら、どの順位にもプラスとマイナスが半々の確率で付きます。符号の付き方は $2^8 = 256$ 通りです。$T_-$ が1以下になるのは、マイナスが無いときと、順位1だけがマイナスのときの2通りです。

片側のP値は $2/256$ で、両側ではその2倍の $0.016$ です。5%で棄却します。

人数が多いときは正規近似を使います。8人で試すと、差が無いとき、$T_-$ の平均は合計36の半分の $n(n+1)/4 = 18$ です。各順位 $i$ は確率1/2で入るので、分散は $\\sum i^2/4 = n(n+1)(2n+1)/24 = 51$ です。$z = (1 - 18)/\\sqrt{51} = -2.38$ で、両側P値は約0.017です。

差が0の人は除いて数えます。

比較のために、差の大きさを使わず符号だけを数える**符号検定**も見ます。差が無ければマイナスの人数は $B(8,\\, 1/2)$ に従います。マイナスが0人の1通りと1人の8通りを合わせて、確率は $(1 + 8)/256 = 9/256$、両側ではその2倍の $0.070$ です。5%では棄却できません。符号付き順位検定で棄却できたのは、マイナスの1人の差がいちばん小さい（順位1）ことまで使ったからで、符号検定はこの大きさの情報を捨てています。

---

### 2. 3つ以上の群：クラスカル・ウォリス検定

3つの手順を、5人ずつ別の人に試してもらいました。2つずつ順位和検定をすると3回の検定になり、どれか1回で誤って棄却する確率が5%を超えます。3つの群を1回の検定で比べたいところです。

作業時間（分）は、A が 12, 14, 15, 17, 20、B が 16, 19, 21, 23, 24、C が 22, 25, 26, 28, 40 です。15人を合わせて、短い順に1から15の順位を付けます。

[[f-kw-ranks]]

順位の和は A が18、B が39、C が63 で、5人で割った順位の平均は 3.6、7.8、12.6 です。差が無ければ、どの群の順位の平均も、全体の平均 $(15+1)/2 = 8$ の近くに来るはずです。

**クラスカル・ウォリス検定**は、群ごとの順位の平均が8からどれだけ散らばるかを、順位そのものの散らばりの大きさで割って測ります。$N$ は全体の人数、$n_j$ と $\\bar{R}_j$ は群ごとの人数と順位の平均、$\\bar{R} = 8$ は全体の順位の平均です。

$$\\begin{aligned} H &= \\frac{12}{N(N+1)} \\sum_j n_j \\bigl(\\bar{R}_j - \\bar{R}\\bigr)^2 \\\\ &= \\frac{12}{15 \\times 16} \\times 5 \\times (4.4^2 + 0.2^2 + 4.6^2) \\\\ &= 10.14 \\end{aligned}$$

差が無いとき、$H$ は近似的に自由度「群の数 − 1」$= 2$ の $\\chi^2$ 分布に従います。5%点5.99を超えるので棄却します。自由度2なら P値は $e^{-H/2} \\approx 0.006$ です。

2群に使うと、正規近似の順位和検定と同じ判断になります。どの手順の間に差があるかまでは、この検定では分かりません。値のまま3群以上を比べる方法は、次の[分散分析](/stats-pre1/1.21-anova/)で学びます。

同じ人が3つ以上の条件をすべて試したときは、人ごとに条件の順位を付けるフリードマン検定を使います。考え方はクラスカル・ウォリス検定と同じです。

---

### 3. 2つの量の関係：順位相関

6人の経験年数と作業時間を調べました。

[[f-rank-scatter]]

経験が長いほど時間は短くなりますが、減り方は初めに大きく、後で鈍ります。値そのものの相関係数（ピアソン）は $-0.862$ で、曲がった関係を直線への当てはまりで測るため、$-1$ から離れます。曲がっていても「一方が増えると他方が減る」向きの強さを測るのが、順位相関です。

経験年数の順位は少ない順に1〜6、時間の順位は図の点の横の数字で、左から 6, 4, 5, 3, 2, 1 です。**スピアマンの順位相関係数**は、2つの順位の差 $d_i$ から求めます。差は $-5, -2, -2, 1, 3, 5$ で、2乗の和は68です。

$$r_s = 1 - \\frac{6\\sum d_i^2}{n(n^2-1)} = 1 - \\frac{6 \\times 68}{6 \\times 35} = -0.943$$

順位どうしで普通の相関係数を計算したのと同じ値で、ピアソンの $-0.862$ より $-1$ に近くなります。

スピアマンは順位の差を2乗するので、順位が大きくずれた1人に強く引きずられます。そうならないよう、2人ずつの組の向きだけを数えるのが**ケンドールの順位相関係数**です。

6人から2人を選ぶ15組のうち、経験の長い方が時間の短い組（逆向き）は14組です。経験の長い方が時間も長い組（同じ向き）は、図の2年と3年の1組です。

$$\\tau = \\frac{(\\text{同じ向き}) - (\\text{逆向き})}{n(n-1)/2} = \\frac{1 - 14}{15} = -0.867$$

どちらも、一方が増えると他方が必ず減る関係なら $-1$ です。

人数が多いときは、母集団の順位相関が0かどうかを、[相関係数の検定](/stats-pre1/1.20-testing-applied/)と同じ形の $t$ で検定できます。

$$t = \\frac{r_s\\sqrt{n-2}}{\\sqrt{1-r_s^2}}$$

これを自由度 $n-2$ の $t$ 分布と比べます。

---

### 4. まとめと最初の問いへの答え

どの検定でも、同じ値があるときは、その順位の平均を付けます（2位と3位が同じ値なら、どちらも2.5位）。同じ値が多いときは、正規近似の分散に補正が要ります。

最初の問いに戻ります。前と後の比較は、差に符号付きの順位を付けて判断しました（$T_- = 1$、P値0.016）。3つの群は、順位の平均の散らばりで判断しました（$H = 10.14$、P値0.006）。2つの量の関係は、順位の差や組の向きで、$-0.943$ や $-0.867$ のように表せます。どれも外れ値の大きさに左右されません。`,keyFormulas:[{label:`符号付き順位検定の正規近似（T₋ はマイナスの差の順位の和）`,formula:`E[T_-] = \\dfrac{n(n+1)}{4},\\qquad V[T_-] = \\dfrac{n(n+1)(2n+1)}{24}`},{label:`クラスカル・ウォリス検定（自由度は群の数−1）`,formula:`H = \\dfrac{12}{N(N+1)} \\sum_j n_j (\\bar{R}_j - \\bar{R})^2`},{label:`スピアマンの順位相関係数`,formula:`r_s = 1 - \\dfrac{6\\sum d_i^2}{n(n^2-1)}`},{label:`ケンドールの順位相関係数`,formula:`\\tau = \\dfrac{(\\text{同じ向きの組}) - (\\text{逆向きの組})}{n(n-1)/2}`},{label:`順位相関の検定（人数が多いとき、自由度 n−2）`,formula:`t = \\dfrac{r_s\\sqrt{n-2}}{\\sqrt{1-r_s^2}}`}],quiz:[{id:`rnk1-1`,question:`5人の前後の差が $4,\\ -2,\\ 6,\\ 1,\\ 3$ でした。符号付き順位検定の $T_-$（マイナスの差の順位の和）はいくつですか。`,options:[`$-2$`,`$2$`,`$13$`,`$1$`],correctAnswer:1,explanation:`差の絶対値 4, 2, 6, 1, 3 に小さい順の順位を付けると 4, 2, 5, 1, 3 です。マイナスの差は $-2$ の1つで、その順位は2なので $T_- = 2$ です。$-2$ は差そのもの、13 はプラスの側の和 $T_+$ です。`},{id:`rnk1-2`,question:`5人全員の前後の差がプラスでした。符号付き順位検定の正確な両側P値はいくつですか。`,options:[`$0$`,`$1/32 \\approx 0.031$`,`$0.05$`,`$1/16 \\approx 0.063$`],correctAnswer:3,explanation:`符号の付き方は $2^5 = 32$ 通りで、全員プラスは1通りなので片側 $1/32$、両側で $2/32 = 1/16 \\approx 0.063$ です。5人では、全員そろって変わっても両側5%では棄却できません。`},{id:`rnk1-3`,question:`10人の符号付き順位検定で正規近似を使います。差が無いときの $T_-$ の平均と分散の組はどれですか。`,options:[`平均27.5、分散96.25`,`平均55、分散385`,`平均27.5、分散9.81`,`平均5、分散2.5`],correctAnswer:0,explanation:`平均は $n(n+1)/4 = 10 \\times 11/4 = 27.5$、分散は $n(n+1)(2n+1)/24 = 10 \\times 11 \\times 21/24 = 96.25$ です。55 は順位の合計、9.81 は標準偏差、5 と 2.5 はプラスの人数の平均と分散です。`},{id:`rnk1-4`,question:`4つの手順を比べるクラスカル・ウォリス検定で、$H$ を近似的に比べる分布はどれですか。`,options:[`自由度4の $\\chi^2$ 分布`,`標準正規分布`,`自由度3の $\\chi^2$ 分布`,`自由度 $(3,\\ N-4)$ の $F$ 分布`],correctAnswer:2,explanation:`4つの順位の平均は全体の平均の周りに散らばり、その散らばりの自由度は群の数から1を引いた $4 - 1 = 3$ です。`},{id:`rnk1-5`,question:`3群を4人ずつ比べ（全体12人）、順位の平均が 3、6.5、10 でした。クラスカル・ウォリス検定の $H$ はいくつですか。`,options:[`$98$`,`$1.88$`,`$7.54$`,`$24.5$`],correctAnswer:2,explanation:`全体の順位の平均は $(12+1)/2 = 6.5$ で、$H = \\dfrac{12}{12 \\times 13} \\times 4 \\times (3.5^2 + 0^2 + 3.5^2) = \\dfrac{12 \\times 98}{156} \\approx 7.54$ です。自由度2の5%点5.99を超えます。98 は前の係数 $12/(12 \\times 13)$ を掛け忘れた値、24.5 は2乗の和だけで、人数4も前の係数も掛けていない値、1.88 は人数4を掛け忘れた値です。`},{id:`rnk1-11`,question:`スピアマンとケンドールの順位相関係数の違いとして、正しいのはどれですか。`,options:[`スピアマンは値そのものの大きさを使い、ケンドールは値の順位だけを使う`,`スピアマンは直線の関係だけを測り、ケンドールは曲がった関係も測る`,`スピアマンは順位の差の大きさを使い、ケンドールは2人ずつの組の向きだけを数える`,`スピアマンは −1 から1までの値をとり、ケンドールは0から1までをとる`],correctAnswer:2,explanation:`スピアマンは2つの順位の差 $d_i$ を2乗して使うので、順位が大きくずれた人ほど強く効きます。ケンドールは、組ごとに同じ向きか逆向きかだけを数えます。どちらも順位だけを使い、範囲は $-1$ から1です。本文の例では $r_s = -0.943$、$\\tau = -0.867$ でした。`},{id:`rnk1-7`,question:`5人から2人を選ぶ10組のうち、2つの量が同じ向きの組が8組、逆向きの組が2組でした。ケンドールの順位相関係数はいくつですか。`,options:[`$0.8$`,`$0.4$`,`$0.75$`,`$0.6$`],correctAnswer:3,explanation:`$\\tau = (8 - 2)/10 = 0.6$ です。0.8 は同じ向きの組の割合で、逆向きの組を引いていません。0.4 は差6を組の数ではなく15で割った値、0.75 は差6を同じ向きの組の数8で割った値です。`},{id:`rnk1-8`,question:`対応のある $t$ 検定では差を示せなかったのに、符号付き順位検定では棄却できました（差に1つ大きな外れ値がある）。理由として正しいのはどれですか。`,options:[`符号付き順位検定は、正規分布のときいつも $t$ 検定より検出力が高いから`,`外れ値の差も順位では最大の順位にとどまり、標準偏差のように大きく引き上げないから`,`符号付き順位検定は、平均の差を調べる検定だから`,`外れ値を除いてから計算する検定だから`],correctAnswer:1,explanation:`$t$ 検定では1つの外れ値が標準偏差を大きくし、$t$ を小さくします。順位にすると、外れ値も最大の順位 $n$ にとどまります。外れ値を除くわけではなく、正規分布が正しいときは $t$ 検定の方がわずかに検出力が高くなります。`},{id:`rnk1-12`,question:`30人のデータで、スピアマンの順位相関係数が $r_s = 0.4$ でした。母集団の順位相関が0かどうかを $t$ で近似して調べるとき、$t$ の値はおよそいくつですか。`,options:[`$2.12$`,`$2.52$`,`$2.39$`,`$2.31$`],correctAnswer:3,explanation:`$t = 0.4\\sqrt{28}/\\sqrt{1-0.16} = 0.4 \\times 5.29/0.917 \\approx 2.31$ で、自由度28の $t$ 分布の両側5%点2.05を超えます。2.12 は分母の $\\sqrt{1-r_s^2}$ を忘れた値、2.52 は平方根を取らずに0.84で割った値、2.39 は $\\sqrt{n-2}$ の代わりに $\\sqrt{n}$ を使った値です。`},{id:`rnk1-10`,question:`順位を付けるとき、2番目と3番目に小さい値が同じでした。この2つに付ける順位はどれですか。`,options:[`どちらも2位`,`どちらも2.5位`,`どちらも3位`,`片方を2位、もう片方を3位にくじで決める`],correctAnswer:1,explanation:`同じ値には、その値が占める順位の平均 $(2+3)/2 = 2.5$ を付けます。同じ値が多いときは、正規近似の分散に補正が要ります。`}]},{id:`1.21-anova`,updatedAt:`2026-11-23`,title:`分散分析：一元配置の F 検定と多重比較`,chapter:10,description:`3つ以上の群の平均を1回で比べる一元配置分散分析を、トッピングと売上の例で、分散分析表の F 検定から、テューキー法などの多重比較まで学びます。`,content:`💡 **このモジュールで学ぶこと**

ラーメン屋で3種類のトッピングを10日ずつ試し、売上に差があるかを調べたいとします。[検定の誤りと検出力](/stats-pre1/1.18b-power/)で見たとおり、検定を3回繰り返すと、本当は差が無くてもどこかで「差あり」が出る確率は独立なら約14%に膨らみます（2種類ずつの $t$ 検定は同じデータを使い合うので、実際は約12%）。3つ以上の群の平均を1回の検定で比べるのが**分散分析**です。読み終えると、次の3つができるようになります。

1. 全体のばらつきを群間と群内に分け、分散分析表を埋めて $F$ 検定ができる
2. テューキー法で、どの群の間に差があるかを調べられる
3. ボンフェローニ法・ダネット法を、比べる組に合わせて使い分けられる

2つの要因を同時に調べる方法は[二元配置分散分析：主効果と交互作用](/stats-pre1/1.21c-two-way-anova/)で、差を見つけやすいデータの集め方は[実験計画法](/stats-pre1/1.21b-experimental-design/)で扱います。

---

### 1. 仕組み：ばらつきを「群の差」と「誤差」に分解する

**具体例**：ラーメン屋でトッピング（煮玉子・チャーシュー・メンマ）が売上に与える効果を検証します。各トッピングを10日間試したところ、日ごとの売上（万円）は以下のとおりでした。

[[anova-table]]

平均は 51・59・50 と違いますが、同じトッピングでも売上は日によって数万円動きます。この違いが日ごとの揺れで出ただけではないかを確かめるため、全体の「ばらつき（変動）」を2つに分けて大きさを比べます：

1. **群間変動**：各群の平均と全体平均 53.3 の差を2乗し、各群のデータ数10を掛けて足したもの（群の10日分それぞれに、同じ群平均の差が入るため）。トッピングで差があれば大きくなる
2. **群内変動**：各データと自分の群の平均の差を2乗して足したもの。同じトッピングでも日によって違う分（誤差）

[[f-anova]]

$k$ を群の数、$n$ を全データ数として、次の比 $F$ を作ります。

$$F = \\frac{\\text{群間変動} \\div (k-1)}{\\text{群内変動} \\div (n-k)}$$

変動を自由度（$k-1$、$n-k$）で割った値を**平均平方**と呼びます（標本分散で $n-1$ で割るのと同じ考え方）。トッピングで差が無ければ、群間・群内の平均平方はどちらも日ごとの誤差の分散を見積もる値になり、F は1の近くになります。差があると群間の平均平方だけが大きくなるので、F が大きいほど差がある証拠になります。

#### 分散分析表にまとめる

この計算は、次の**分散分析表**にまとめると見通しがよくなります。上のトッピングの30日分で計算した値です。群間変動・群内変動は2乗の合計なので、**平方和**とも呼びます。

| | 群間 | 群内 | 全体 |
|---|---|---|---|
| 平方和 | 486.7 | 100.0 | 586.7 |
| 自由度 | 2 | 27 | 29 |
| 平均平方 | 243.3 | 3.70 | |
| $F$ | 65.7 | | |

上の行から順に、1つ前の行を使って次の行が出ます。

- **平方和**：群間は $10 \\times (2.3^2+5.7^2+3.3^2) \\approx 486.7$ です。群間と群内を足すと全体になります（486.7 + 100.0 = 586.7）。全体の平方和は、30個の売上が全体平均 53.3 からどれだけ離れているかを2乗して足したものです
- **自由度**：群間は群の数 − 1 = 2、群内は全データ数 − 群の数 = 30 − 3 = 27 です。足すと全体の 30 − 1 = 29 になります
- **平均平方**：平方和 ÷ 自由度です（486.7 ÷ 2 = 243.3、100.0 ÷ 27 = 3.70）
- **$F$**：群間の平均平方 ÷ 群内の平均平方 = 243.3 ÷ 3.70 = 65.7 です

トッピングで差が無ければ、$F$ は自由度 (2, 27) の $F$ 分布に従い、上側5%の点は約3.35です。65.7 はそれよりはるかに大きいので、「3つのトッピングで売上の平均は同じ」という仮説を退けます。表の一部が空欄でも、平方和の足し算と自由度の足し算から残りを埋められます。

🎯 **分散分析の前提条件**：各グループが**正規分布**に従い、グループ間で**分散が等しい（等分散性）**こと、データどうしが**独立**であること。

---

### 2. 多重比較：どこが違うかを調べる

第1節の $F$ 検定で分かるのは「3つのトッピングのどこかに差がある」までです。どの組の間に差があるかを調べるのが**多重比較**です。$t$ 検定を3回繰り返すと誤りが膨らむので、全部の組を同時に比べる**テューキー法**を使い、次の幅（HSD）より平均の差が大きい組を「差あり」とします。

$$\\begin{aligned} \\text{HSD} &= q \\sqrt{\\frac{\\text{群内の平均平方}}{\\text{各群のデータ数}}} \\\\ &= 3.51 \\times \\sqrt{\\frac{3.70}{10}} = 2.13 \\end{aligned}$$

$q = 3.51$ は、群の数3・誤差の自由度27のときの**スチューデント化された範囲**の上側5%点です。差が無いときに「3つの平均のうち最大と最小の差」がどこまで広がるかから決まるので、3組を同時に比べても、どれか1組を誤って「差あり」とする確率が5%に収まります。

| 組 | 平均の差 | 2.13 と比べると |
|---|---|---|
| チャーシューと煮玉子 | 8 | 差あり |
| チャーシューとメンマ | 9 | 差あり |
| 煮玉子とメンマ | 1 | 差があるとは言えない |

平均は チャーシュー 59・煮玉子 51・メンマ 50 です。チャーシューだけが他の2つより売れ、煮玉子とメンマの差は日ごとの揺れで出る程度です。

- **ボンフェローニ法**：有意水準を比べる回数で割る（3組なら 0.05 ÷ 3。3回合わせても誤りは5%以下）。どんな組の選び方にも使えるが、テューキー法より差を見つけにくい
- **ダネット法**：対照群（たとえば今のトッピング）とほかの群だけを比べるときに使う。比べる組が少ない分、全部の組を比べるより差を見つけやすい`,keyFormulas:[{label:`F 統計量（一元配置）`,formula:`F = \\dfrac{\\text{群間変動}/(k-1)}{\\text{群内変動}/(n-k)} \\sim F(k-1,\\,n-k)`},{label:`テューキー法の幅（q は群の数 k・自由度 n−k の上側5%点）`,formula:`\\text{HSD} = q\\sqrt{\\frac{\\text{群内の平均平方}}{\\text{各群のデータ数}}}`},{label:`平方和の分解（一元配置）`,formula:`\\text{全体} = \\text{群間} + \\text{群内}`}],quiz:[{id:`a1-1`,question:`一元配置分散分析で、群の数が4、全データが20個、群間平方和が60、群内平方和が48だった。$F$ の値はいくつか？`,options:[`1.25`,`6.67`,`5.00`,`20.0`],correctAnswer:1,explanation:`群間の自由度は $4-1=3$、群内の自由度は $20-4=16$ です。平均平方は群間 $60 \\div 3 = 20$、群内 $48 \\div 16 = 3$ で、$F = 20 \\div 3 = 6.67$ です。平方和どうしの比 $60/48 = 1.25$ ではなく、自由度で割った平均平方どうしの比をとります。`},{id:`a1-4`,question:`テューキー法の幅 HSD が 2.13 で、3群の平均が 59・51・50 だった。「差あり」となる組はいくつか？`,options:[`0組`,`1組`,`2組`,`3組`],correctAnswer:2,explanation:`平均の差は $59-51=8$、$59-50=9$、$51-50=1$ です。2.13 を超えるのは最初の2組だけなので、2組です。59 の群だけが他の2つと違い、51 と 50 の差は誤差の範囲です。`},{id:`a1-5`,question:`分散分析の結果、「差がある」と分かった後に具体的にどこに差があるか調べる手法は？`,options:[`多重比較`,`ロジスティック回帰`,`判別分析`,`主成分分析`],correctAnswer:0,explanation:`多重比較は、$F$ 検定で「どこかに差がある」と分かった後に、どの組の間に差があるかを調べます。全部の組を比べるならテューキー法、どんな比べ方にも使えるが差を見つけにくいのがボンフェローニ法、対照群とだけ比べるのがダネット法です。$t$ 検定を繰り返すのと違い、どれか1組を誤って「差あり」とする確率を5%に抑えます。`},{id:`a1-6`,question:`一元配置分散分析において、自由度が (2, 27) のとき、群の数はいくつか？`,options:[`2`,`3`,`27`,`30`],correctAnswer:1,explanation:`一元配置ANOVAのF統計量の自由度は（群間自由度 $k-1$、群内自由度 $n-k$）です。自由度 $(2, 27)$ は $k-1=2$（群数 $k=3$）、$n-k=27$（全 $n=30$ 個、3群）を意味します。F表やソフトウェアでこの自由度の上側5%点を求め、統計量と比べて有意性を判断します。`},{id:`a1-8`,question:`分散分析の前提として必要な条件は？`,options:[`独立性のみ`,`データが正であること`,`各群の平均が等しいこと`,`正規性・等分散性・独立性`],correctAnswer:3,explanation:`前提は、各群のデータが正規分布に従う（正規性）、群の間で分散が等しい（等分散性）、データどうしが独立、の3つです。独立性だけでは足りません。各群の平均が等しいかは検定で調べることで、前提ではありません。正規分布から大きく外れる・外れ値があるときは、順位を使うクラスカル・ウォリス検定を使います。`},{id:`a1-9`,question:`要因の効果がないとき、F統計量の値はいくつに近くなるか？`,options:[`1`,`10`,`無限大`,`0`],correctAnswer:0,explanation:`帰無仮説（全群の母平均が等しい）が正しいとき、群間変動は「偶然のばらつき」だけで群内変動と同じ $\\sigma^2$ を推定します。そのため $F$ ＝ 群間の平均平方 ÷ 群内の平均平方 $\\approx \\sigma^2/\\sigma^2 = 1$ に近づきます。実際の効果（群間差）があると 群間の平均平方が $\\sigma^2$ よりも大きくなり、F値が1より大きくなります。`},{id:`a1-11`,question:`一元配置分散分析で、5つの群に6個ずつ、全部で30個のデータがある。群内の自由度はいくつか？`,options:[`29`,`25`,`4`,`24`],correctAnswer:1,explanation:`群内の自由度は 全データ数 − 群の数 = $30 - 5 = 25$ です。群間は $5 - 1 = 4$ で、足すと全体の $30 - 1 = 29$ になります。`},{id:`tw1-1`,question:`一元配置分散分析で、4つの群に5個ずつ、全部で20個のデータがある。全体の平方和が200、群内の平方和が128だった。$F$ の値はいくつか？`,options:[`0.56`,`2.25`,`3.00`,`3.75`],correctAnswer:2,explanation:`群間の平方和は $200-128=72$ です。自由度は群間 $4-1=3$、群内 $20-4=16$ なので、平均平方は $72 \\div 3 = 24$ と $128 \\div 16 = 8$ で、$F = 24 \\div 8 = 3.00$ です。2.25 は群間を群の数4で割った値で、自由度は群の数 − 1 です。`},{id:`tw1-2`,question:`4つの群の平均を、ボンフェローニ法で全部の組について比べる。全体の有意水準を5%にするとき、1組あたりの有意水準はいくつか？`,options:[`0.0125`,`0.0167`,`0.0250`,`0.0083`],correctAnswer:3,explanation:`4群から2つを選ぶ組は $4 \\times 3 \\div 2 = 6$ 組なので、$0.05 \\div 6 \\approx 0.0083$ です。0.0125 は群の数4で割った値で、割るのは群の数ではなく比べる回数です。`},{id:`tw1-3`,question:`4つの群に5個ずつのデータで、群内の平均平方が8だった。群の数4・誤差の自由度16のスチューデント化された範囲の上側5%点を $q = 4.05$ とすると、テューキー法の幅 HSD はいくつか？`,options:[`5.12`,`6.48`,`2.56`,`11.46`],correctAnswer:0,explanation:`$\\text{HSD} = 4.05 \\times \\sqrt{8 \\div 5} = 4.05 \\times 1.26 \\approx 5.12$ です。6.48 は平方根をとり忘れた値、2.56 は各群のデータ数5ではなく全データ数20で割った値です。`}]},{id:`1.21c-two-way-anova`,updatedAt:`2026-11-23`,title:`二元配置分散分析：主効果と交互作用`,chapter:10,description:`2つの要因を同時に調べる二元配置分散分析を、トッピングと立地の例で、主効果・交互作用のグラフの読み方と分散分析表の数値例から学びます。`,content:`💡 **このモジュールで学ぶこと**

[分散分析：一元配置の F 検定と多重比較](/stats-pre1/1.21-anova/)では、トッピングという1つの要因で売上の平均を比べました。ところが、トッピングの効果が店の立地によって違うなら、トッピングごとの平均だけを見て「どの店でもチャーシューが売れる」とは言えません。要因が2つあるとき、それぞれの効果と、組み合わせによって効果が変わる分を、どう分けて調べればよいのでしょうか。読み終えると、次の3つができるようになります。

1. 組み合わせごとの平均のグラフから、主効果と交互作用を読み取れる
2. 二元配置の分散分析表で、平方和と自由度を要因・交互作用・誤差に分け、$F$ 検定ができる
3. 交互作用が有意なときの結論の出し方と、反復が要る理由を説明できる

---

### 1. 二元配置：2つの要因と交互作用

売上はトッピングだけでなく、店の立地でも変わるかもしれません。トッピング（煮玉子・チャーシュー）と立地（オフィス街・住宅街）の2つの要因を同時に調べるのが**二元配置分散分析**です。[分散分析：一元配置の F 検定と多重比較](/stats-pre1/1.21-anova/)のトッピングの比較のように、要因が1つなら**一元配置**と呼びます。

4つの組み合わせを、それぞれ3日ずつ試しました（説明のための模擬の数字）。

| | 煮玉子 | チャーシュー |
|---|---|---|
| オフィス街 | 48, 50, 52（平均50） | 58, 60, 62（平均60） |
| 住宅街 | 52, 54, 56（平均54） | 50, 52, 54（平均52） |

要因ごとに平均すると、トッピングは煮玉子52・チャーシュー56、立地はオフィス街55・住宅街53です。ここだけ見ると「チャーシューの方が4万円売れる」と言いたくなりますが、組み合わせごとの平均をグラフにすると話が変わります。

[[f-interaction]]

オフィス街ではチャーシューが10万円高いのに、住宅街では煮玉子の方が2万円高くなっています。一方の要因の効果が、もう一方の要因（立地）によって変わることを**交互作用**と呼びます。それぞれの要因を単独で平均した効果は**主効果**です。

この交差が日ごとの揺れで出ただけかを確かめるため、二元配置の分散分析表では全体の平方和を4つに分けます。

| 要因 | 平方和 | 自由度 | $F$ |
|---|---|---|---|
| トッピング | 48 | 1 | 12.0 |
| 立地 | 12 | 1 | 3.0 |
| 交互作用 | 108 | 1 | 27.0 |
| 誤差（組の中） | 32 | 8 | |
| 全体 | 200 | 11 | |

- トッピングの平方和は $6 \\times ((52-54)^2+(56-54)^2) = 48$（煮玉子・チャーシュー各6日）。立地も同様に 12。自由度は要因ごとに 2−1＝1、交互作用はその積で1、誤差は 12−4＝8。誤差は組の中のばらつきで、平均平方 32 ÷ 8 = 4 で各要因の平均平方を割ったものが $F$
- 自由度 (1, 8) の $F$ 分布の上側5%点は 5.32。トッピング（P値 0.008）と交互作用（P値 0.0008）は有意で、立地（P値 0.12）は有意でない
- 交互作用の平方和は、組み合わせの平均と「全体平均＋トッピングの全体平均からのずれ＋立地の全体平均からのずれ」の差を2乗し、各組の日数3を掛けて足したもの。オフィス街のチャーシューなら、交互作用が無ければ 全体平均54＋(56−54)＋(55−54)＝57 万円で、実際の60万円との差3万円が交互作用の分（4組とも差は $\\pm 3$ なので 9×3×4＝108）

交互作用が有意なときは、主効果の有意は「立地を平均すれば」の話にとどまります。「チャーシューの方が売れる」はオフィス街でしか成り立たないので、立地ごとに分けてトッピングを比べます。

- 交互作用を調べるには、各組み合わせに2回以上のデータ（反復）が要る。誤差は組の中のばらつきなので、1回ずつでは測れず、交互作用と区別できない（交互作用が無いとみなせば、交互作用の分を誤差として主効果は検定できる）`,keyFormulas:[{label:`平方和の分解（二元配置）`,formula:`\\text{全体} = \\text{要因A} + \\text{要因B} + \\text{交互作用} + \\text{誤差}`},{label:`二元配置の自由度（水準の数 a・b、全データ数 n）`,formula:`\\begin{aligned} \\text{A} &: a-1 \\\\ \\text{B} &: b-1 \\\\ \\text{交互作用} &: (a-1)(b-1) \\\\ \\text{誤差} &: n-ab \\end{aligned}`}],quiz:[{id:`a1-2`,question:`2つの要因 A・B の組み合わせごとの平均が、A1B1 = 10、A1B2 = 14、A2B1 = 12、A2B2 = 16 だった。正しいものはどれか？`,options:[`A の主効果は無い`,`B の主効果は無い`,`交互作用は無い`,`交互作用があり、B2 で A の差が大きい`],correctAnswer:2,explanation:`A2 と A1 の差は、B1 でも B2 でも $12-10 = 16-14 = 2$ で同じです。組み合わせごとの平均のグラフでは2本の線が平行になり、交互作用はありません。A の効果（2）と B の効果（4）はどちらもあり、主効果は両方とも0ではありません。`},{id:`a1-3`,question:`本文の二元配置の例（トッピング×立地）で、交互作用が有意だった。結論の出し方として適切なものはどれか？`,options:[`トッピングの主効果が有意なので「チャーシューがよく売れる」とまとめる`,`立地の主効果は有意でないので、立地は無視して比べる`,`交互作用を誤差に入れ、一元配置で計算し直す`,`立地ごとに分けて、トッピングの売上を比べる`],correctAnswer:3,explanation:`交互作用が有意なら、トッピングの効果は立地によって違います。オフィス街ではチャーシューが10万円高く、住宅街では煮玉子が2万円高いので、主効果の「チャーシューが4万円高い」はどちらの立地にも当てはまりません。立地ごとに分けて比べます。`},{id:`a1-12`,question:`二元配置で、各組み合わせを1回ずつしか試していないとき、正しいものはどれか？`,options:[`交互作用と誤差を分けられないので、交互作用は調べられない`,`交互作用は調べられるが、主効果は調べられない`,`主効果も交互作用も、まったく調べられない`,`反復が無くても、交互作用と誤差は平方和で分けられる`],correctAnswer:0,explanation:`各組み合わせが1回ずつだと、組み合わせの平均と主効果だけの予想とのずれが、交互作用なのか日ごとの誤差なのか区別できません。交互作用を調べるには、各組み合わせに2回以上のデータが要ります。主効果は、交互作用が無いと仮定すれば調べられます。`},{id:`tw1-4`,question:`要因 A が3水準、要因 B が2水準の二元配置で、6つの組み合わせをそれぞれ4回ずつ試しました。誤差の自由度はいくつか？`,options:[`20`,`18`,`2`,`23`],correctAnswer:1,explanation:`全データは $3 \\times 2 \\times 4 = 24$ 個で、全体の自由度は23です。A に2、B に1、交互作用に $2 \\times 1 = 2$ を使うので、誤差は $23-2-1-2=18$（全データ数 − 組み合わせの数 $= 24-6$）です。20 は交互作用の分を引き忘れた値です。`},{id:`tw1-5`,question:`二元配置の分散分析表で、交互作用の平方和が24（自由度2）、誤差の平方和が36（自由度12）だった。交互作用の $F$ はいくつか？`,options:[`4.0`,`0.67`,`8.0`,`2.0`],correctAnswer:0,explanation:`平均平方は交互作用 $24 \\div 2 = 12$、誤差 $36 \\div 12 = 3$ で、$F = 12 \\div 3 = 4.0$ です。0.67 は平方和どうしの比 $24/36$ で、自由度で割った平均平方どうしで比べます。`},{id:`tw1-6`,question:`2つの要因 A・B の組み合わせごとの平均が、A1B1 = 20、A1B2 = 30、A2B1 = 26、A2B2 = 24 だった（各組のデータ数は同じ）。正しいものはどれか？`,options:[`A の主効果はあるが、交互作用は無い`,`A の主効果は無いが、交互作用はある`,`A の主効果も交互作用も、どちらも無い`,`B の主効果は無いが、交互作用はある`],correctAnswer:1,explanation:`A ごとに平均すると A1 も A2 も25で、A の主効果はありません。一方、A2 と A1 の差は B1 で $+6$、B2 で $-6$ と向きが逆で、グラフの線が交差するので交互作用があります。B ごとの平均は23と27で、B の主効果はあります。`},{id:`tw1-7`,question:`組み合わせごとの平均が A1B1 = 20、A1B2 = 30、A2B1 = 26、A2B2 = 24（全体平均25）で、各組2回ずつのデータだった。交互作用の平方和はいくつか？`,options:[`36`,`24`,`18`,`72`],correctAnswer:3,explanation:`主効果だけの予想は、A1B1 なら $25 + 0 + (23-25) = 23$ で、実際の20との差は $-3$ です。4組とも差は $\\pm 3$ なので、$9 \\times 2 \\times 4 = 72$ です。36 は各組の回数2を掛け忘れた値です。`},{id:`tw1-8`,question:`二元配置の分散分析表で、全体の平方和が150、要因 A が40、要因 B が20、誤差が60だった。交互作用の平方和はいくつか？`,options:[`90`,`110`,`30`,`270`],correctAnswer:2,explanation:`二元配置では、全体の平方和 = 要因 A + 要因 B + 交互作用 + 誤差 です。交互作用は $150-40-20-60=30$ です。90 は全体から誤差だけを引いた値で、A と B の主効果の分も含んでしまいます。`},{id:`tw1-9`,question:`要因 A が3水準で、各水準に4個ずつ（全12個）のデータがある。A の水準ごとの平均が10・12・14、全体平均が12のとき、A の平方和はいくつか？`,options:[`32`,`8`,`96`,`16`],correctAnswer:0,explanation:`各水準の平均と全体平均の差を2乗して足すと $4+0+4=8$ で、各水準のデータ数4を掛けて $8 \\times 4 = 32$ です。8 はデータ数を掛け忘れた値、96 は全データ数12を掛けた値です。`},{id:`tw1-10`,question:`2×2の二元配置（各組のデータ数は同じ）で、A2 と A1 の平均の差が、B1 では10、B2 では $-2$ だった。A の主効果（A2 の平均 − A1 の平均）はいくつか？`,options:[`12`,`4`,`10`,`8`],correctAnswer:1,explanation:`A の主効果は、B の2つの水準での差を平均した $(10 + (-2)) \\div 2 = 4$ です。12 は2つの差の開き（交互作用の大きさの目安）で、主効果ではありません。B によって差が10と $-2$ に分かれるので、交互作用があり、主効果の4だけで結論はしません。`}]},{id:`1.21b-experimental-design`,updatedAt:`2026-12-04`,title:`実験計画法：反復・無作為化・ブロック計画`,chapter:10,description:`実験計画の3原則、乱塊法で畑の違いを誤差から取り除く数値例、不完備ブロック計画、ラテン方格法と分割法、一部実施要因計画と直交配列を学びます。`,content:`💡 **このモジュールで学ぶこと**

[分散分析](/stats-pre1/1.21-anova/)で見たとおり、$F$ は群間の平均平方を誤差の平均平方で割った値です。同じ差でも、誤差が小さいほど $F$ は大きくなり、差を見つけやすくなります。誤差を正しく測り、小さくし、少ない回数で済ませる工夫は、データを集める前の計画にあります。読み終えると、次のことができるようになります。

1. フィッシャーの3原則（反復・無作為化・局所管理）が、それぞれ何のためにあるかを言える
2. ブロックを使う実験計画が、なぜ同じ回数の実験で差を見つけやすくするかを数値で説明できる
3. ラテン方格法と分割法を、どんな場面で使い、何を誤差にするかを言える
4. 因子が多いとき、一部実施要因計画や直交配列で実験の回数を減らす考え方を言える

---

### 1. 実験計画の3原則

新しい肥料を試すのに、土の良い畑に新しい肥料、やせた畑に今の肥料を1枚ずつ使ったとします。収量に差が出ても、肥料のおかげか畑のおかげか分からず、たまたまの差かどうかも判断できません。

結果を変えると考えて比べる条件（肥料の種類）を**因子**、因子がとる値（肥料 A・B・C）を**水準**と呼びます。実際に割り当てる水準（因子が複数なら水準の組み合わせ）を**処理**、処理を割り当てる1つ1つの区画を**実験単位**と呼びます。上の困りごとを防ぐのが、フィッシャーが示した**実験計画の3原則**です。

| 原則：すること | 防ぐこと |
|---|---|
| **反復**：同じ処理を独立な実験単位に複数回 | 誤差の大きさが分からず、差がたまたまか判断できない |
| **無作為化**：処理の割り当てをくじで決める | 良い畑に新しい肥料を回すなどの偏り。測っていない要因もくじなら各処理へ偏りなく散る |
| **局所管理**：似た条件のまとまり（**ブロック**）の中で処理を比べる | ブロック間の違いが誤差に混ざり、処理の差が埋もれる |

🎯 **つまずきやすい点**：「反復」と「繰り返し測定」は別物です。同じ個体を何度も測っても個体どうしのばらつきは入らず、誤差を小さく見積もりすぎます。

---

### 2. ブロック計画：畑の違いを誤差から取り除く

3種類の肥料 A・B・C の収量（kg）を比べます。使える畑は4枚で、畑によって土の良さがかなり違います。そこで各畑を3区画に分け、畑ごとに3つの肥料をくじで区画に割り当てました。ここでは畑がブロックです。このように、1つのブロックに全部の処理を1つずつ無作為に置く計画を**乱塊法**と呼びます（説明のための模擬の数字）。

| | A | B | C |
|---|---|---|---|
| 畑1 | 20 | 23 | 23 |
| 畑2 | 26 | 27 | 29 |
| 畑3 | 27 | 30 | 33 |
| 畑4 | 31 | 34 | 35 |
| 平均 | 26.0 | 28.5 | 30.0 |

[[f-rcbd-layout]]

畑の平均は 22.0・27.3・30.0・33.3 で、肥料の差（最大4kg）よりずっと大きく違います。2通りに分析すると結論が変わります。

| 分析 | 肥料の $F$ | P値 |
|---|---|---|
| 畑を無視した一元配置 | 0.70 | 0.52 |
| 畑をブロックにした二元配置 | 21.0 | 0.002 |

[[f-rcbd-ss]]

ブロックにすると誤差の自由度は 9 から $(3-1)(4-1)=6$ に減ります（畑の分に自由度を3つ使う）が、誤差の平方和が 211 から 4.7 に減るので、差は見つけやすくなります。

ブロックに全部の処理が入らないこともあり、2つの型があります。

- **完備型**：1つのブロックに全部の処理が入る。上の乱塊法がこれ
- **不完備型**：1つのブロックに全部の処理は入らず、たとえば1日に2種類しか試食できないとき、3種類 A・B・C を {A, B}・{A, C}・{B, C} の3日に分ける。どの2つの処理の比較も同じ精度になるよう、どの2つも同じ回数ずつ同じブロックに入るように組んだものを、**釣合い型不完備ブロック計画**と呼ぶ

ばらつきの元が2つあるときや、変えるのに手間のかかる因子があるときの型もあります。

- **ラテン方格法**：畑の南北（行）と東西（列）のように、ブロックの元が2つあるときに使う。3種類の肥料なら3×3の区画に、どの行にもどの列にも A・B・C が1回ずつ入るように並べる（下の表）。9区画で、行の違いと列の違いの両方を誤差から取り除ける。行・列・処理の効果を除いた残りが誤差になる。行・列・処理の間に交互作用が無いことが前提。誤差の自由度は $k$ 種類なら $(k-1)(k-2)$ で、3種類では2と小さいので、方格をくり返して使うこともある

| | 列1 | 列2 | 列3 |
|---|---|---|---|
| 行1 | A | B | C |
| 行2 | B | C | A |
| 行3 | C | A | B |

- **分割法**：水やりの方法のように変えるのに手間がかかる因子を、大きな区画（1次単位）に割り当てる。その中を小さな区画（2次単位）に分け、変えやすい因子（肥料など）を割り当てる。大きな区画の因子は区画どうしのばらつき（1次誤差）で、小さな区画の因子と交互作用は小さな区画の中のばらつき（2次誤差）と比べる。1次誤差は自由度が少なく値も大きくなりやすいので、大きな区画の因子は差を見つけにくい

---

### 3. 因子が多いとき：一部実施要因計画と直交配列

2水準の因子が $k$ 個あると、全部の組み合わせは $2^k$ 通りで、$k = 10$ なら1024回の実験になります。**一部実施要因計画**は、一部の交互作用（多くは3つ以上の因子の組み合わせ。下の $L_4$ では2因子のもの）は小さいと考えて調べるのをやめ、実験を $2^{k-p}$ 回（全部の $1/2^p$。$p$ は半分にする回数）に減らす計画です。

回数を減らしても因子ごとの効果を分けて読めるように使うのが**直交配列**で、どの2つの因子を取り出しても、水準の組み合わせが同じ回数ずつ現れるように作った実験の表です。$L_n$ の $n$ は実験の回数で、$n$ 回の実験で比べられる効果は $n-1$ 個（全体の自由度）までで、2水準の因子は1つで効果を1個分使うので、$L_8$ には2水準の因子を最大7個まで割り付けられます。

一番小さい $L_4$ は、4回の実験に2水準の因子を3つまで割り付ける表です（1と2は水準）。

| 実験 | 因子1 | 因子2 | 因子3 |
|---|---|---|---|
| 1回目 | 1 | 1 | 1 |
| 2回目 | 1 | 2 | 2 |
| 3回目 | 2 | 1 | 2 |
| 4回目 | 2 | 2 | 1 |

どの2列を取り出しても、(1, 1)・(1, 2)・(2, 1)・(2, 2) が1回ずつ現れます。だから、因子1の水準1（1・2回目）と水準2（3・4回目）の平均を比べると、因子2と因子3の水準1・2がどちらの側にも1回ずつ入り、因子2と因子3の効果は打ち消し合います。

$L_4$ は、3因子の全組み合わせ8通りから半分を選んだ $2^{3-1}$ 回の一部実施要因計画でもあります。その代わり、因子3の列は「因子1と因子2が同じ水準なら1、違えば2」と同じ並びで、因子1と因子2の交互作用があると、因子3の効果と見分けがつきません。このように効果が区別できなくなることを**交絡**と呼びます。調べるのをやめた交互作用はどれかの因子の効果と交絡するので、小さいと考えられるときにだけ使います。`,keyFormulas:[{label:`乱塊法の自由度（処理 t・ブロック b）`,formula:`\\begin{aligned} &\\text{処理 } t-1,\\ \\ \\text{ブロック } b-1 \\\\ &\\text{誤差 } (t-1)(b-1) \\end{aligned}`},{label:`一部実施要因計画の実験回数`,formula:`2^{k-p}\\ \\text{回（2水準の因子 } k \\text{ 個）}`}],quiz:[{id:`a1-7`,question:`本文の乱塊法の例で、畑を無視して一元配置で分析すると、肥料の $F$ が 21.0 から 0.70 に下がった。主な理由はどれか？`,options:[`畑を無視すると、肥料どうしの平均の差が小さく計算されるから`,`畑の違いが誤差に混ざり、誤差の平均平方が大きくなったから`,`誤差の自由度が増え、$F$ 分布の境目が上がったから`,`畑ごとに肥料の順位が入れ替わっているから`],correctAnswer:1,explanation:`肥料の平方和 32.7 は、どちらの分析でも同じです。一元配置では畑の違い 206.3 が誤差に入り、誤差の平均平方が 0.78 から 23.4 に増えるので $F$ が小さくなります。誤差の自由度は 6 から 9 に増え、境目はむしろ下がります（5.14 から 4.26）。`},{id:`a1-10`,question:`畑の南北と東西の両方に土の良さの違いがあります。4種類の肥料を4×4の区画で比べるとき、どの行にもどの列にも各肥料が1回ずつ入るように並べる計画はどれですか。`,options:[`ラテン方格法`,`分割法`,`乱塊法`,`釣合い型不完備ブロック計画`],correctAnswer:0,explanation:`ばらつきの元（行と列）が2つあり、どの行・どの列にも各処理が1回ずつ入るのはラテン方格法です。乱塊法はブロックの元が1つのときの計画、分割法は変えにくい因子を大きな区画に割り当てる計画、釣合い型不完備ブロック計画は1つのブロックに全部の処理が入らないときの計画です。4×4のラテン方格なら、誤差の自由度は $3 \\times 2 = 6$ です。`},{id:`a1-13`,question:`フィッシャーの3原則のうち、処理の割り当てをくじ引きで決め、測っていない要因による偏りを取り除くものはどれか？`,options:[`無作為化`,`反復`,`局所管理`,`直交化`],correctAnswer:0,explanation:`割り当てを人が選ぶと、条件のよい畑へ新しい肥料を回すなどの偏りが入ります。くじで決める無作為化は、測っていない要因も各群へ平均的に散らします。反復は誤差の大きさを見積もるため、局所管理は誤差そのものを小さくするためにあります。`},{id:`a1-14`,question:`同じ条件で独立に複数回実験する「反復」が無いと、何ができなくなるか？`,options:[`処理の割り当てを、くじ引きで無作為に決めること`,`誤差の大きさを見積もり、差が処理の効果か偶然かを区別すること`,`似た条件のブロックを作り、ブロック間の差を取り除くこと`,`因子の数を増やして、一度に調べること`],correctAnswer:1,explanation:`群内のばらつき（誤差の大きさ）は、同じ条件のデータが複数あって初めて計算できます。1回ずつでは、差が処理の効果なのか偶然なのかを区別できません。`},{id:`a1-15`,question:`肥料の効果を比べるため、各肥料を1枚の畑だけに使い、その畑の収量を5回ずつ測った。この計画について正しいものはどれか？`,options:[`5回測ったので、反復が5回ある`,`測る回数を増やしていけば、畑そのものの違いも誤差から取り除ける`,`独立な実験単位（畑）は各肥料1つで、反復にはならない`,`無作為化しているので、反復は要らない`],correctAnswer:2,explanation:`反復は、独立な実験単位を増やすことです。同じ畑を何度測っても、畑そのものの違いと肥料の効果は分けられず、誤差の見積もりは小さすぎるものになります。`},{id:`a1-16`,question:`処理が4種類、ブロックが5つの乱塊法で、誤差の自由度はいくつか？`,options:[`19`,`15`,`20`,`12`],correctAnswer:3,explanation:`全体の自由度は $4 \\times 5 - 1 = 19$ で、処理に $4 - 1 = 3$、ブロックに $5 - 1 = 4$ を使います。残りの誤差は $19 - 3 - 4 = 12 = (4-1)(5-1)$ です。`},{id:`a1-17`,question:`本文の乱塊法の例で、肥料の平方和は 32.7（自由度2）、誤差の平方和は 4.7（自由度6）だった。肥料の $F$ はいくつか？`,options:[`0.70`,`7.0`,`21`,`32.7`],correctAnswer:2,explanation:`肥料の平均平方は $32.7 \\div 2 = 16.3$、誤差の平均平方は $4.7 \\div 6 = 0.78$ で、$F = 16.3 \\div 0.78 \\approx 21$ です。畑を無視すると畑の違いが誤差に入り、$F$ は 0.70 になります。`},{id:`a1-18`,question:`1日に2種類しか試食できないので、3種類 A・B・C を {A, B}・{A, C}・{B, C} の3日に分けた。この計画の名前はどれか？`,options:[`乱塊法`,`ラテン方格法（2方向のブロックを使う計画）`,`一部実施要因計画`,`釣合い型不完備ブロック計画`],correctAnswer:3,explanation:`1つのブロック（日）に全部の処理が入らないので不完備型です。どの2つの処理も同じ回数ずつ同じ日に入るように組んであるので、釣合い型不完備ブロック計画と呼びます。乱塊法は、1つのブロックに全部の処理が入る完備型です。`},{id:`a1-19`,question:`2水準の因子が10個ある。一部実施要因計画で $2^{10-3}$ 回の実験にすると、何回になるか？`,options:[`1024回`,`30回`,`128回`,`7回`],correctAnswer:2,explanation:`$2^{10-3} = 2^7 = 128$ 回です。全部の組み合わせ $2^{10} = 1024$ 回の8分の1で、主に3つ以上の因子の組み合わせの効果（高次の交互作用）を小さいと考えて調べるのをやめ、それらはほかの効果と交絡します。`},{id:`a1-20`,question:`直交配列 $L_8$ について正しいものはどれか？`,options:[`8個の因子を、それぞれ8水準で割り付けられる`,`実験は8回で、2水準の因子なら最大8個まで割り付けられる`,`どの因子の組み合わせでも、交互作用を全部調べられる`,`8回の実験で、2水準の因子を最大7個まで割り付けられる`],correctAnswer:3,explanation:`$L_n$ の $n$ は実験の回数です。$L_8$ は8回の実験で、2水準の因子を最大7個まで割り付けられます。どの2つの因子を取り出しても、水準の組み合わせが同じ回数ずつ現れるように作られています。`}]},{id:`2.1-regression`,updatedAt:`2026-11-23`,title:`重回帰分析：偏回帰係数と最小二乗法`,chapter:11,description:`ほかの変数をそろえたときの差としての偏回帰係数の読み方、ダミー変数、最小二乗法の行列の式とガウス＝マルコフの定理を、カフェの売上の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

「気温が1度上がると売上はどれだけ増えるか。ただし暑い日は週末も多い」。ほかの要因と切り分けて、それぞれの効きを測るのが重回帰分析です。読み終えると、次の3つができるようになります。

1. 重回帰の係数を「ほかの変数をそろえたときの差」として読める
2. 区分で表す変数を、ダミー変数にして式に入れられる
3. 最小二乗法の式で係数の求め方を説明でき、ガウス＝マルコフの定理の条件を言える

係数が偶然ではないかの検定と予測の幅は[回帰係数の推測](/stats-pre1/2.1e-regression-inference/)で、当てはめた式をどう比べ、どの変数を入れるかは[モデルの評価と変数選択](/stats-pre1/2.1c-model-evaluation/)で、式に問題がないかを確かめる回帰診断は[回帰診断：多重共線性、てこ比、系列相関](/stats-pre1/2.1b-regression-diagnostics/)で、見つけた問題への対処は[回帰の改善：Box-Cox 変換、正則化、一般化最小二乗法](/stats-pre1/2.1d-regularization-gls/)で扱います。

- **単回帰**：「気温だけ」で売上を予測する（1つの要因）
- **重回帰**：「気温＋週末かどうか＋イベントの有無」で売上を予測する（複数の要因）

出発点となる単回帰そのもの（最小二乗法・決定係数・回帰直線が平均点を通ること）は、[統計検定2級の「回帰分析」](/stats-g2/5.1-regression/) で扱っています。

---

### 1. 重回帰モデル：予測の方程式

カフェの1日の売上（万円）で、気温が1度上がると売上がどれだけ増えるかを知りたいとします。ところがこの店では、暑い日に週末が重なりがちです。気温だけで直線を引くと、週末の上乗せまで気温のせいに見えます。

[[f-weekend-slope]]

週末かどうかとイベントの有無も同じ式に入れて当てはめた結果が、次の式だったとします。週末とイベントは、当てはまる日を1、そうでない日を0とする変数（**ダミー変数**）です。平日・週末の2区分なら1個で足り、区分が $m$ 個なら $m-1$ 個にします（全部作ると、足して常に1になり切片の列と重なるため）。

$$\\hat{y} = 15 + 0.3 \\times \\text{気温} + 3.5 \\times \\text{週末} + 2.1 \\times \\text{イベント}$$

0.3 は「**週末かどうかとイベントの有無が同じ日どうしで比べたとき**の、気温1度あたりの差」で、**偏回帰係数**と呼びます。同じように、週末は平日より3.5万円、イベントのある日は2.1万円多いと読みます。

記号で書くと次の形で、$\\beta_1, \\ldots, \\beta_p$ が偏回帰係数、$\\varepsilon$ は式で説明しきれない**誤差項**です。

$$y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\cdots + \\beta_p X_p + \\varepsilon$$

**最小二乗法（OLS）** を使って「実際のデータ」と「方程式の予測」のズレ（残差）の二乗和を最小化する $\\beta$ を求めます。データを行列にまとめ、$n$ 日分の売上を縦に並べたものを $\\mathbf{y}$、各日の説明変数（先頭に切片用の1）を行に並べたものを $X$ とすると、答えは1本の式で書けます。

$$\\hat{\\boldsymbol{\\beta}} = (X^{\\top}X)^{-1}X^{\\top}\\mathbf{y}$$

残差の二乗和を各係数で微分して0と置いた連立方程式（正規方程式 $X^{\\top}X\\boldsymbol{\\beta} = X^{\\top}\\mathbf{y}$）を解いたものです。説明変数が1つなら、単回帰の傾きと切片を決める2本の式に戻ります。説明変数どうしがほぼ同じ動きをすると逆行列が不安定になり、データが少し変わるだけで係数が大きく動きます（[多重共線性](/stats-pre1/2.1b-regression-diagnostics/)）。

📖 **ガウス＝マルコフの定理：二乗和を最小にする求め方は、ほかより良いのか**

誤差項は「偶然のズレ」の受け皿で、「たまたま近くで工事をしていた」日の売上の落ち込みなどがここに入ります。

誤差項について次の3つが成り立てば、最小二乗法の推定量は、線形で偏りのない推定量の中で分散が最小になります。

1. 期待値が0（$E[\\varepsilon_i] = 0$）：平均すると、式より上や下に偏ったずれが無い
2. 分散がどのデータでも同じ（$V[\\varepsilon_i] = \\sigma^2$）：崩れたときの対処は[一般化最小二乗法](/stats-pre1/2.1d-regularization-gls/)
3. 誤差どうしが無相関：時系列で前日のずれが翌日に残ると崩れる（調べ方は[回帰診断](/stats-pre1/2.1b-regression-diagnostics/)で扱う）

正規分布であることは要りません。正規性は、係数の検定や区間を正確に出すときに使う追加の仮定です（[回帰係数の推測](/stats-pre1/2.1e-regression-inference/)で扱います）。この仮定が満たされるとき、OLS推定量は**最良線形不偏推定量（BLUE: Best Linear Unbiased Estimator）**になることを**ガウス＝マルコフの定理**が保証します。

「最良」は、比べる相手を $\\mathbf{y}$ の1次式で不偏な推定量に限ったときの話です。誤差が正規分布ならさらに、線形に限らずすべての不偏推定量の中で分散が最小（[推定量の性質：有効性とクラーメル・ラオの下限](/stats-pre1/1.15b-efficiency-cramer-rao/)で学んだ最小分散不偏推定量）になります。偏りを許すと、OLS より平均二乗誤差の小さい推定量（[正則化](/stats-pre1/2.1d-regularization-gls/)のリッジ回帰など）があります。

[[f-estimator-classes]]`,keyFormulas:[{label:`重回帰モデル`,formula:`y = \\beta_0 + \\beta_1 X_1 + \\cdots + \\beta_p X_p + \\varepsilon`},{label:`OLS 推定量（行列形）`,formula:`\\hat{\\boldsymbol{\\beta}} = (X^{\\top}X)^{-1}X^{\\top}\\mathbf{y}`}],quiz:[{id:`r1-8`,question:`血液型のように $m$ 個のカテゴリをもつ変数を、ダミー変数にして切片のある重回帰に入れる。必要なダミー変数の数は？`,options:[`$2m$`,`$m$`,`$m-1$`,`$m+1$`],correctAnswer:2,explanation:`例えば「血液型（A/B/O/AB）」を4つのダミー変数 $d_A, d_B, d_O, d_{AB}$ で全部作ると $d_A+d_B+d_O+d_{AB}=1$ が常に成立し、切片の列（すべて1）と完全に重なり、係数が決まりません（完全な多重共線性）。そのため1カテゴリを「基準」にして除外し、$m-1=3$ 個のダミー変数を使います。係数は「基準カテゴリとの差」として解釈します。`},{id:`r1-9`,question:`最小二乗推定量が「最良線形不偏推定量(BLUE)」であることを保証する定理は？`,options:[`大数の法則`,`ベイズの定理`,`中心極限定理`,`ガウス＝マルコフの定理`],correctAnswer:3,explanation:`ガウス＝マルコフの定理は「誤差が期待値0・等分散・無相関という条件のもとで、最小二乗推定量（OLS）は線形不偏推定量の中で分散が最小（BLUE）」であることを保証します。正規性の仮定は不要です。比べる相手は線形で不偏な推定量に限られ、偏りのある推定量（リッジ回帰など）は比べる対象に入りません。`},{id:`r1-11`,question:`カフェの売上の式 $\\hat{y} = 15 + 0.3 \\times \\text{気温} + 3.5 \\times \\text{週末} + 2.1 \\times \\text{イベント}$ で、0.3 の読み方として正しいものはどれか？`,options:[`気温が売上の変動のうち30%を説明している`,`週末かどうかとイベントの有無が同じ日どうしで比べたときの、気温1度あたりの売上の差`,`ほかの変数は考えずに、気温だけで単回帰したときの、気温1度あたりの売上の平均的な差`,`気温が1度上がると、売上が0.3%増える`],correctAnswer:1,explanation:`偏回帰係数は、式に入っているほかの変数（週末・イベント）を同じにしたときの差です。気温だけの単回帰では、暑い日に週末が多いと週末の効果まで気温の係数に入り込みます。0.3 は割合ではなく、売上の単位（万円）での差です。`},{id:`r1-15`,question:`説明変数の行列を $X$、目的変数のベクトルを $\\mathbf{y}$ とするとき、最小二乗推定量はどれか？`,options:[`$X^{\\top}\\mathbf{y}$`,`$(X^{\\top}X)^{-1}X^{\\top}\\mathbf{y}$`,`$(X^{\\top}X + I)^{-1}X^{\\top}\\mathbf{y}$`,`$X^{-1}\\mathbf{y}$`],correctAnswer:1,explanation:`残差の二乗和を各係数で微分して0と置くと、正規方程式 $X^{\\top}X\\boldsymbol{\\beta} = X^{\\top}\\mathbf{y}$ が出ます。両辺に $(X^{\\top}X)^{-1}$ を掛けたものが最小二乗推定量です。$X$ はふつう正方行列ではないので、逆行列 $X^{-1}$ はありません。`},{id:`rg1-1`,question:`本文のカフェの売上の式 $\\hat{y} = 15 + 0.3 \\times \\text{気温} + 3.5 \\times \\text{週末} + 2.1 \\times \\text{イベント}$ で、気温25度・週末・イベントなしの日の売上の予測値はどれか？（単位：万円）`,options:[`24.6`,`22.5`,`26.0`,`28.1`],correctAnswer:2,explanation:`$15 + 0.3 \\times 25 + 3.5 \\times 1 + 2.1 \\times 0 = 26.0$ です。週末は1、イベントなしは0を入れます。24.6 は週末とイベントを取り違えた値、22.5 は週末を0にした値、28.1 はイベントも1にした値です。`},{id:`rg1-2`,question:`暑い日に週末が多い店で、気温だけの単回帰で求めた傾きが、週末を加えた重回帰の気温の係数より大きく出た。理由として正しいものはどれか？`,options:[`重回帰では誤差項が加わるので、係数はいつも小さくなるから`,`週末の上乗せの分まで、気温の傾きに入り込んでいたから`,`単回帰では最小二乗法を使わないから`,`重回帰では気温の単位が変わるから`],correctAnswer:1,explanation:`暑い日ほど週末が多いと、気温だけの直線は「暑い日＝週末で売上が多い」分まで気温のせいにします。週末を式に入れると、週末かどうかが同じ日どうしで比べた傾きになり、上乗せの分が外れます。重回帰の係数がいつも小さくなるわけではありません。`},{id:`rg1-3`,question:`気温と曜日（月〜日の7区分）で売上を説明する、切片のある重回帰を作る。曜日をダミー変数で入れるとき、切片を含めた係数の数はいくつか？`,options:[`7`,`8`,`9`,`14`],correctAnswer:1,explanation:`7区分なら、1つ（例えば月曜）を基準にしてダミー変数は $7 - 1 = 6$ 個です。切片1つ・気温1つと合わせて $1 + 1 + 6 = 8$ 個です。7個全部を作ると足して常に1になり、切片の列と重なって係数が決まりません。`},{id:`rg1-4`,question:`ガウス＝マルコフの定理で、最小二乗推定量が最良線形不偏推定量（BLUE）になるための条件に**含まれない**ものはどれか？`,options:[`誤差の期待値が0`,`誤差の分散がどのデータでも同じ`,`誤差どうしが無相関`,`誤差が正規分布に従う`],correctAnswer:3,explanation:`必要なのは、期待値が0・分散が同じ・無相関の3つです。正規分布であることは要らず、係数の検定や区間を正確に出すときに加える仮定です。`},{id:`rg1-5`,question:`説明変数が1つのとき、最小二乗推定量 $\\hat{\\boldsymbol{\\beta}} = (X^{\\top}X)^{-1}X^{\\top}\\mathbf{y}$ の2つの成分は何になるか？`,options:[`単回帰の切片と傾き`,`目的変数と説明変数の平均`,`相関係数と決定係数`,`残差の平均と分散`],correctAnswer:0,explanation:`$X$ は「1の列」と「説明変数の列」の2列になり、正規方程式 $X^{\\top}X\\boldsymbol{\\beta} = X^{\\top}\\mathbf{y}$ は、単回帰の切片と傾きを決める2本の式そのものです。`},{id:`rg1-6`,question:`説明変数どうしがほぼ同じ動きをする（例えば気温と体感温度を両方入れる）と、最小二乗推定量はどうなるか？`,options:[`$X^{\\top}X$ が単位行列になり、係数が0になる`,`決定係数が必ず下がる`,`$(X^{\\top}X)^{-1}$ が不安定になり、データが少し変わるだけで係数が大きく揺れる`,`誤差が正規分布でなくなる`],correctAnswer:2,explanation:`2つの列がほぼ同じだと $X^{\\top}X$ の逆行列が不安定になり、データが少し変わるだけで係数が大きく動きます。これが多重共線性で、調べ方と対処は回帰診断・正則化のモジュールで扱います。決定係数は下がりません。`}]},{id:`2.1e-regression-inference`,updatedAt:`2026-12-03`,title:`回帰係数の推測：t 検定・F 検定・予測区間`,chapter:11,description:`カフェの売上の重回帰で、誤差分散の推定、係数の標準誤差と t 検定・信頼区間、回帰全体の F 検定と分散分析表、平均の売上の信頼区間と予測区間の違いを学びます。`,content:`💡 **このモジュールで学ぶこと**

[重回帰分析](/stats-pre1/2.1-regression/)では、カフェの1日の売上（万円）を、気温、週末かどうか、イベントの有無で表す式を求めました。

$$\\hat{y} = 15 + 0.3 \\times \\text{気温} + 3.5 \\times \\text{週末} + 2.1 \\times \\text{イベント}$$

この式は30日分のデータ（説明用の模擬データ）から求めたので、別の30日なら係数は少し違います。そこで、次の3つを確かめます。

1. 気温の0.3やイベントの2.1は、偶然ではないと言えるか
2. 式全体は、売上の説明に役立っているか
3. 明日の売上は、どのくらいの幅で予測できるか

読み終えると、次のことができるようになります。

- 残差から誤差の大きさを推定し、係数の標準誤差の意味を説明できる
- 係数が0かどうかを $t$ 検定で調べ、係数の信頼区間を作れる
- 回帰全体の $F$ 検定で、式が役に立っているかを調べられる
- 平均の売上の信頼区間と、1日の売上の予測区間を区別できる

---

### 1. 誤差の大きさを推定する

係数の揺れは、式で説明しきれない誤差項 $\\varepsilon$ の大きさで決まります。そこで、まず誤差の分散 $\\sigma^2$ を推定します。

手がかりは、実際の売上と式の予測のずれ（残差）です。30日分の残差の2乗和（**残差平方和**）は74.3でした。これを自由度 $n - p - 1$ で割ったのが、誤差分散の推定値 $s^2$ です。$n$ はデータの数、$p$ は説明変数の数です。

$$s^2 = \\frac{\\text{残差平方和}}{n - p - 1} = \\frac{74.3}{30 - 3 - 1} \\approx 2.86, \\qquad s \\approx 1.69$$

$n - p - 1$ で割るのは、係数を $p + 1$ 個（切片を含む）推定した分だけ残差が小さめに出るからで、こう割ると $s^2$ は $\\sigma^2$ の不偏推定量になります。標本分散を $n - 1$ で割るのと同じ考え方です。

$s \\approx 1.69$ は、実際の売上が式の予測からふつう1.7万円ほどずれることを表します。

---

### 2. 係数の $t$ 検定と信頼区間

**係数の標準誤差**

問いの1つ目に答えるため、第1節の $s$ から係数の揺れの大きさ（**係数の標準誤差**）を測ります。

説明変数が1つ（単回帰）なら、傾きの標準誤差は $s/\\sqrt{\\sum (x_i - \\bar{x})^2}$ です。誤差が小さいほど、また $x$ が広く散らばっているほど、傾きはよく決まります。

重回帰では、行列 $s^2 (X^{\\top}X)^{-1}$ の対角に、各係数の標準誤差の2乗が並びます。説明変数どうしが似た動きをすると、その係数の標準誤差が大きくなります（[多重共線性](/stats-pre1/2.1b-regression-diagnostics/)）。次の表はソフトの計算です。

| | 係数 | 標準誤差 | $t$ | P値 |
|---|---|---|---|---|
| 切片 | 15 | 1.6 | 9.38 | <0.001 |
| 気温 | 0.30 | 0.064 | 4.69 | <0.001 |
| 週末 | 3.5 | 0.72 | 4.86 | <0.001 |
| イベント | 2.1 | 1.04 | 2.02 | 0.054 |

**係数が0かどうかの $t$ 検定**

帰無仮説 $H_0: \\beta_j = 0$ は、「ほかの変数をそろえたとき、その変数は売上と関係がない」ことを表します。[平均の $t$ 検定](/stats-pre1/1.18c-t-tests/)と同じく、推定値を標準誤差で割ります。

$$t = \\frac{\\hat{\\beta}_j}{\\text{標準誤差}}$$

誤差が正規分布に従うなら、$H_0$ のもとでこの $t$ は自由度 $n - p - 1 = 26$ の $t$ 分布に従います（標準誤差の $\\sigma$ を推定値 $s$ に置き換えたためです）。両側5%の点は $t_{0.025}(26) = 2.056$ です。

気温と週末の $t$（4.69、4.86）は2.056を超えるので $H_0$ を棄却し、イベントの $t$（2.02）はわずかに届かないので棄却しません。

単回帰なら自由度は $n - 2$ で、傾きの $t$ は[相関係数の検定](/stats-pre1/1.20-testing-applied/)の $t = r\\sqrt{n-2}/\\sqrt{1-r^2}$ と一致します。

**係数の信頼区間**

0かどうかだけでなく効果の大きさを見るには、区間を作ります。作り方は[母平均の信頼区間](/stats-pre1/1.16-ci/)と同じで、推定値の左右に「$t$ 分布の点 × 標準誤差」の幅をとります。気温の係数の95%信頼区間は次のとおりです。

$$0.30 \\pm 2.056 \\times 0.064 = [0.17,\\ 0.43]$$

ほかの条件が同じなら、気温1度あたりの売上の増え方は0.17万〜0.43万円と見積もれます。0を含まず、$t$ 検定の結論と一致します。イベントの区間 $2.1 \\pm 2.056 \\times 1.04 = [-0.04,\\ 4.24]$ は0をわずかにまたぎます。

---

### 3. 式全体は役に立っているか：回帰全体の $F$ 検定

次は問いの2つ目、式全体が役立っているかです。「説明変数はどれも売上と関係ない」（$H_0: \\beta_1 = \\beta_2 = \\beta_3 = 0$）かどうかを、1回の検定で調べます。

売上のばらつき全体（**総平方和** 276.7）は、式で説明できた分（**回帰平方和** 202.4）と、残差平方和74.3に分けられます。平方和を自由度で割って並べたのが、回帰の**分散分析表**です（[一元配置の分散分析](/stats-pre1/1.21-anova/)の群間・群内と同じ分け方）。

| | 平方和 | 自由度 | 平均平方 |
|---|---|---|---|
| 回帰 | 202.4 | 3 | 67.5 |
| 残差 | 74.3 | 26 | 2.858 |
| 総平方和 | 276.7 | 29 | |

$$F = \\frac{\\text{回帰平方和}/p}{\\text{残差平方和}/(n-p-1)} = \\frac{67.5}{2.858} \\approx 23.6$$

$H_0$ のもとで、$F$ は自由度 $(3,\\ 26)$ の[$F$ 分布](/stats-pre1/1.12b-f-noncentral/)に従います。23.6は5%の点2.975を大きく超えるので、式は売上の説明に役立っていると判断します。

$F$ で分かるのは式全体が役立つかまでで、どの係数が効いているかは第2節の $t$ で1つずつ見ます。実際この例では、$F$ は有意でも、イベントの $t$ は2.056に届きませんでした。

一部の係数がまとめて0かどうかは、それらを除いた式での残差平方和の増え方を $F$ にして調べます（**部分 $F$ 検定**）。1つの係数だけを調べる部分 $F$ は、その係数の $t$ の2乗に等しく、イベントなら $2.02^2 \\approx 4.08$ です。

$F$ は決定係数 $R^2 = 202.4/276.7 \\approx 0.731$ でも書けます（ページ末の主要公式。$R^2$ は次のモジュールで扱います）。

---

### 4. 明日の売上を予測する：2つの区間

明日は気温25度の週末で、イベントはありません。予測は次のとおりです。

$$\\hat{y} = 15 + 0.3 \\times 25 + 3.5 \\times 1 + 2.1 \\times 0 = 26 \\text{ 万円}$$

この予測の幅には2種類あります。1つ目は、この条件の日の平均の売上の**信頼区間**です。幅を決めるのは係数の推定の揺れだけで、この条件で平均の売上を推定したときの標準誤差は、ソフトで計算すると0.48でした。

$$26 \\pm 2.056 \\times 0.48 = [25.0,\\ 27.0]$$

2つ目は、明日1日の売上が入る範囲で、**予測区間**と呼びます。係数の揺れに明日1日の誤差 $\\varepsilon$ も加わるので、$0.48^2$ と $s^2$ を足して平方根をとります。

$$26 \\pm 2.056 \\times \\sqrt{0.48^2 + 1.69^2} = 26 \\pm 3.61 = [22.4,\\ 29.6]$$

[[f-pred-interval]]

データを増やすと0.48は0に、$t$ の点は1.96に近づきますが、$\\pm 1.96 \\times 1.69 \\approx \\pm 3.3$ ほどの幅は残ります。1日ごとの偶然のずれは消えないからです。[信頼区間](/stats-pre1/1.16-ci/)で見た「区間は平均の範囲で、一人ひとりの値の範囲ではない」と同じ話です。

図の細い帯が両端で広がるのは、平均の売上を推定したときの標準誤差が、データの中心から離れるほど大きくなるからです。単回帰で気温が $x_0$ の日の平均を推定するときの標準誤差は $s\\sqrt{1/n + (x_0-\\bar{x})^2/\\sum(x_i-\\bar{x})^2}$ で、予測区間では根号の中に1が加わります。

---

### 5. 前提と注意、そして答え

この節までの検定と区間はどれも、誤差が平均0・分散一定・互いに独立で、正規分布に従うことを前提にしています。崩れていないかは[回帰診断](/stats-pre1/2.1b-regression-diagnostics/)で確かめます。

問いに戻ります。気温と週末の係数は0とは考えにくく（P<0.001）、イベントの2.1万円は30日分では偶然と区別しきれません（P値0.054）。式全体は $F \\approx 23.6$ で、売上の説明に役立っています。

明日の予測は26万円です。この条件の日の平均なら25.0万〜27.0万円ですが、明日1日の売上としては22.4万〜29.6万円の幅を見込みます。`,keyFormulas:[{label:`誤差分散の推定値（p は説明変数の数）`,formula:`s^2 = \\text{残差平方和} / (n-p-1)`},{label:`係数の t 検定と区間（自由度 n−p−1、SE＝標準誤差）`,formula:`t = \\hat{\\beta}_j / \\text{SE}(\\hat{\\beta}_j),\\qquad \\hat{\\beta}_j \\pm t_{\\alpha/2}(n-p-1)\\,\\text{SE}(\\hat{\\beta}_j)`},{label:`回帰全体の F 検定（自由度 p, n−p−1）`,formula:`F = \\dfrac{\\text{回帰平方和}/p}{\\text{残差平方和}/(n-p-1)} = \\dfrac{R^2/p}{(1-R^2)/(n-p-1)}`},{label:`部分 F 検定（q 個の係数を除く。自由度 q, n−p−1）`,formula:`F = \\dfrac{(\\text{除いた式の残差平方和} - \\text{残差平方和})/q}{\\text{残差平方和}/(n-p-1)}`},{label:`平均の売上の信頼区間`,formula:`\\hat{y}_0 \\pm t_{\\alpha/2}(n-p-1)\\,\\text{SE}(\\hat{y}_0)`},{label:`1日の売上の予測区間`,formula:`\\hat{y}_0 \\pm t_{\\alpha/2}(n-p-1)\\sqrt{s^2 + \\text{SE}(\\hat{y}_0)^2}`}],quiz:[{id:`rgi1-1`,question:`30日分のデータで説明変数3つの重回帰を当てはめ、残差平方和が78でした。誤差分散の推定値 $s^2$ はいくらですか。`,options:[`$2.6$`,`$3.0$`,`$2.69$`,`$0.33$`],correctAnswer:1,explanation:`$s^2 = 78/(30-3-1) = 3.0$ です。2.6 は $n$、2.69 は $n-1$ で割った値で、推定した係数4つ（切片を含む）の分を引き切れていません。0.33 は割る向きが逆です。`},{id:`rgi1-2`,question:`誤差分散を推定するとき、残差平方和を $n$ でなく $n-p-1$ で割る理由はどれですか。`,options:[`計算を簡単にするため`,`外れ値に引っ張られた残差の影響を小さくするため`,`係数を $p+1$ 個推定した分、残差が小さめに出るのを補うため`,`説明変数の数が多いほど、誤差そのものの分散が大きくなるから`],correctAnswer:2,explanation:`係数を推定すると、式がデータに合わせて動く分だけ残差が小さくなります。推定した数 $p+1$ を自由度から引くと、$s^2$ は $\\sigma^2$ の不偏推定量になります。標本分散で $n-1$ で割るのと同じ考え方です。`},{id:`rgi1-3`,question:`係数 0.30、標準誤差 0.064、自由度26（$t_{0.025}(26) = 2.056$）のとき、$H_0: \\beta = 0$ の両側5%検定の結論はどれですか。`,options:[`$t \\approx 4.69$ で棄却する`,`$t \\approx 0.019$ で棄却しない`,`$t \\approx 4.69$ だが自由度が小さいので判断できない`,`$t \\approx 0.21$ で棄却しない`],correctAnswer:0,explanation:`$t = 0.30/0.064 \\approx 4.69$ で2.056を超えるので棄却します。0.019 は係数と標準誤差を掛けた値、0.21 は標準誤差を係数で割った値です。`},{id:`rgi1-4`,question:`イベントの係数 2.1、標準誤差 1.04 で $t \\approx 2.02$（P値0.054）でした。正しい読み方はどれですか。`,options:[`イベントの日も売上は変わらない、つまり係数は0だとこのデータで分かった`,`イベントの係数は2.02万円である`,`イベントを式から必ず除かなければならない`,`イベントの日の上乗せは、このデータでは偶然の揺れと区別しきれなかった`],correctAnswer:3,explanation:`棄却しないのは、係数が0だと分かったからではありません。30日分では標準誤差が1.04と大きく、2.1万円の差を偶然と区別しきれなかっただけです。データを増やせば区別できるかもしれません。`},{id:`rgi1-5`,question:`係数 0.30、標準誤差 0.064、$t_{0.025}(26) = 2.056$ のとき、係数の95%信頼区間はどれですか。`,options:[`$[0.24,\\ 0.36]$`,`$[0.29,\\ 0.31]$`,`$[0.17,\\ 0.43]$`,`$[0.10,\\ 0.50]$`],correctAnswer:2,explanation:`$0.30 \\pm 2.056 \\times 0.064 = 0.30 \\pm 0.13$ で $[0.17,\\ 0.43]$ です。$[0.24,\\ 0.36]$ は $t$ 分布の点を掛け忘れた区間です。`},{id:`rgi1-6`,question:`重回帰で係数の標準誤差が大きくなりやすいのはどんなときですか。`,options:[`その説明変数がほかの説明変数と強く相関しているとき`,`データの数が多いとき`,`誤差の分散が小さいとき`,`説明変数の値が、平均から遠くまで広く散らばっているとき`],correctAnswer:0,explanation:`説明変数どうしが似た動きをすると、それぞれの効果を分けにくくなり、$s^2(X^{\\top}X)^{-1}$ の対角が大きくなります（多重共線性）。データが多いとき、誤差が小さいとき、値が広く散らばっているときは、逆に小さくなります。`},{id:`rgi1-7`,question:`$n = 30$、$p = 3$、回帰平方和202.4、残差平方和74.3のとき、回帰全体の $F$ はいくらですか。`,options:[`$2.72$`,`$67.5$`,`$23.6$`,`$0.37$`],correctAnswer:2,explanation:`$F = (202.4/3)/(74.3/26) = 67.5/2.858 \\approx 23.6$ で、5%の点2.975を超えるので「説明変数がどれも関係ない」は棄却します。2.72 は平方和をそのまま割った値、67.5 は分子（回帰の平均平方）だけ、0.37 は平方和を逆に割った値です。`},{id:`rgi1-8`,question:`予測値26万円、この条件で平均の売上を推定したときの標準誤差0.48、$t_{0.025}(26) = 2.056$ のとき、この条件の日の平均の売上の95%信頼区間はどれですか。`,options:[`$[22.4,\\ 29.6]$`,`$[25.0,\\ 27.0]$`,`$[25.5,\\ 26.5]$`,`$[24.0,\\ 28.0]$`],correctAnswer:1,explanation:`$26 \\pm 2.056 \\times 0.48 = 26 \\pm 0.99$ で $[25.0,\\ 27.0]$ です。$[22.4,\\ 29.6]$ は、誤差の分散 $s^2$ も足した1日の売上の予測区間です。$[25.5,\\ 26.5]$ は $t$ 分布の点を掛け忘れた区間、$[24.0,\\ 28.0]$ は幅を2倍にした区間です。`},{id:`rgi1-9`,question:`予測区間が、同じ条件の平均の売上の信頼区間より必ず広くなる理由はどれですか。`,options:[`予測区間は信頼係数を99%にとって作るから`,`予測区間は平均の区間より自由度が小さく、t 分布の点が大きくなるから`,`予測区間は単回帰でしか使えないから`,`予測区間には、係数の揺れに加えて、その1日の誤差の分散 $s^2$ も入るから`],correctAnswer:3,explanation:`平均の区間は係数の揺れだけを見ますが、1日の売上には、その日の偶然のずれ $\\varepsilon$ も加わります。分散を足すので、$\\sqrt{s^2 + (\\text{平均の売上を推定したときの標準誤差})^2}$ となって広くなります。`},{id:`rgi1-10`,question:`データの数を大きく増やしたとき、予測区間の幅はどうなりますか。`,options:[`平均の区間と同じように、いくらでも狭くなって0に近づく`,`狭くなるが、$\\pm t_{\\alpha/2}\\,s$ 程度より狭くはならない`,`広くなる`,`変わらない`],correctAnswer:1,explanation:`データを増やすと平均の売上を推定したときの標準誤差は0に近づきますが、1日ごとの誤差 $s$ は残ります。そのため予測区間は $\\pm t_{\\alpha/2}\\,s$ 程度より狭くなりません。`}]},{id:`2.1c-model-evaluation`,updatedAt:`2026-11-23`,title:`モデルの評価と変数選択：決定係数・AIC・変数増加法`,chapter:11,description:`変数の数が違う回帰式を、決定係数・自由度調整済み決定係数・AIC で比べ、変数増加法で入れる変数を決める手順を、カフェの売上の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

[重回帰分析](/stats-pre1/2.1-regression/)では、カフェの売上を気温・週末・イベントで説明する式を最小二乗法で当てはめました。候補に湿度も加えたとき、入れた式と入れない式のどちらがよいのでしょうか。当てはまりだけで比べると、変数の多い式がいつも勝ってしまいます。読み終えると、次の3つができるようになります。

1. 決定係数が、変数を足すと下がらない理由を説明できる
2. 自由度調整済み決定係数と AIC で、変数の数が違う式を比べられる
3. 変数増加法などで、どの変数を入れるかを決められる

---

### 1. モデルの評価：変数の数が違う式をどう比べるか

係数が求まったら、式がどれだけ当てはまるかを、まず**決定係数 $R^2$**（coefficient of determination）で測ります。「目的変数のばらつきのうち、モデルで説明できた割合」です。

$$R^2 = 1 - \\frac{\\text{残差平方和（説明できなかった部分）}}{\\text{全体の変動（総平方和）}}$$

1に近いほど当てはまりが良く、0に近いほど説明力が低いです。ただし、変数を足しても $R^2$ は**下がりません**。足した変数の係数を0にすれば元の式に戻るので、最小二乗法で求めた残差平方和は増えないからです。

$R^2$ だけで選ぶと、変数の多い式ほど良く見えます。同じ10点に、複雑さの違う3つの式を当てはめて比べます。2次式・9次式は、$x^2, x^3, \\ldots$ を説明変数として足したものです。注目するのは、当てはめに使ったデータでの誤差と、使っていない別のデータでの誤差の差です。
[[f-overfit]]

手元のデータにぴったり合う式ほど、新しいデータでは予測が大きく外れます。これが**過学習**です。新しいデータは手元に無いことが多いので、代わりに変数の数に罰則をつけた指標で比べます。

- **自由度調整済み決定係数 $\\bar{R}^2$**：残差平方和を $n-p-1$、総平方和を $n-1$ で割って比べます（$p$ は切片を除く説明変数の数）。変数を足すと分母 $n-p-1$ が減るぶん、値が下がる方向の罰になります。$\\bar{R}^2 = 1-(1-R^2)\\frac{n-1}{n-p-1}$ で、役に立たない変数を加えると下がることがあります
- **AIC（赤池情報量規準）** $= -2\\log L + 2k$（$L$：誤差を正規分布とみたときの最大尤度、$k$：推定するパラメータの数）：当てはまりの良さ（$-2\\log L$）とパラメータ数の少なさ（$2k$ の罰則）のバランスを測る。正規誤差では $-2\\log L = n\\log(\\text{残差平方和}/n) +$ 定数 なので、変数を増やしても $-2\\log L$ は上がらず $2k$ が増えるため、役に立たない変数は入りにくくなる。低いほど良い。なぜ $2k$ なのかは、後の[KL情報量と AIC](/stats-pre1/1.23-model-selection/)で扱います

手元に無いデータでの誤差を直接測る交差妥当化（クロスバリデーション）も、[BIC・マローズの Cp・クロスバリデーション](/stats-pre1/1.23b-bic-cv/)で扱います。

---

### 2. どの変数を入れるか：変数選択

候補の説明変数が多いとき、どれをモデルに入れるかを決める作業が**変数選択**です。全部入れると $R^2$ は最も高くなりますが、効いていない変数は係数の推定を不安定にし、新しいデータでの予測を悪くします。

すべての組み合わせ（候補が $m$ 個なら $2^m$ 通り）を比べる**総当たり法**が確実ですが、$m$ が大きいと数が増えすぎます。そこで、1つずつ足したり外したりする方法を使います。

- **変数増加法**：変数なしから始め、AIC が最も下がる変数を1つずつ足す。どれを足しても下がらなくなったら止める
- **変数減少法**：全部入りから始め、外すと AIC が最も下がる変数を1つずつ外し、下がらなくなったら止める
- **ステップワイズ法**：各段で、足すことと外すことの両方を試す

同じ店の30日分の模擬データで、湿度を加えた候補4つに変数増加法を当てはめます。湿度は売上に関係しないように作ってあります。ここでの AIC は $n\\log(\\text{残差平方和}/n) + 2 \\times (\\text{係数の数})$ です（$-2\\log L + 2k$ と定数だけ違い、大小の比べ方は同じです）。

| 段 | 足す候補ごとの AIC | 選ぶ |
|---|---|---|
| 0 | 変数なしで 68.7 | 出発点 |
| 1 | 気温 56.4、週末 58.8、イベント 58.8、湿度 70.4 | 気温 |
| 2 | 週末 38.6、イベント 52.3、湿度 58.4 | 週末 |
| 3 | イベント 35.2、湿度 40.6 | イベント |
| 4 | 湿度 36.7（今の 35.2 より大きい） | 止める |

湿度を足すと、$R^2$ は 0.731 から 0.736 に上がります。一方で AIC は 35.2 から 36.7 に上がり、自由度調整済み決定係数は 0.700 から 0.694 に下がります。$R^2$ が上がった 0.005 は、手元の30日の偶然に合わせた分だからです。

- 1つずつ選ぶ方法は、最良の組み合わせの保証がありません。選んだのと同じデータで各係数が0かを検定すると、偶然大きく出た効果も有意に見えやすく、P値は小さく出がちです
- AIC の代わりに、罰則の重い BIC（$2k$ を $k\\log n$ に替えたもの）を使うと、変数は少なめに選ばれます（[BIC・マローズの Cp・クロスバリデーション](/stats-pre1/1.23b-bic-cv/)）
- [回帰の改善：Box-Cox 変換、正則化、一般化最小二乗法](/stats-pre1/2.1d-regularization-gls/)で扱う Lasso 回帰は、係数を0にすることで、選択と推定を一度に行います
`,keyFormulas:[{label:`決定係数`,formula:`R^2 = 1 - \\dfrac{\\text{残差平方和}}{\\text{総平方和}}`},{label:`自由度調整済み決定係数`,formula:`\\bar{R}^2 = 1-(1-R^2)\\dfrac{n-1}{n-p-1}`},{label:`AIC`,formula:`\\text{AIC} = -2\\log L + 2k`}],interactiveType:`overfit`,quiz:[{id:`r1-1`,question:`モデルの当てはまりの良さと、パラメータ数の少なさを同時に評価する代表的な指標は？`,options:[`$t$ 値`,`相関係数`,`寄与率`,`AIC`],correctAnswer:3,explanation:`AIC（赤池情報量規準）$= -2\\log L + 2k$（$L$：最大尤度、$k$：パラメータ数）は「当てはまりの良さ」と「パラメータ数の少なさ（シンプルさ）」を同時に評価します。変数を増やしても $-2\\log L$ は上がりませんが $2k$ が増えるため、役に立たない変数は入りにくくなります。AICが小さいモデルほど良いとされます。`},{id:`r1-16`,question:`変数増加法で選んだ3つの変数で重回帰をやり直し、各係数が0かどうかを検定してP値を出すとき、このP値について正しいものはどれか？`,options:[`変数を選ぶ過程を考えに入れていないぶん、小さく出がちである`,`選んだ変数は AIC で確かめ済みなので、P値は正確である`,`変数の数が減ったので、P値は大きく出がちである`,`AIC と同じ値になるので、どちらを見ても同じ判断になる`],correctAnswer:0,explanation:`変数増加法は、手元のデータで効いて見える変数を選びます。その同じデータで係数を検定すると、選ぶ段階で偶然大きく出た効果も「有意」に見えやすく、P値は小さく出がちです。選んだ組み合わせが最良である保証もありません。`},{id:`r1-6`,question:`最小二乗法で当てはめた重回帰の決定係数 $R^2$ について、正しいものはどれか？`,options:[`役に立たない変数を足すと、下がることがある`,`変数を足しても、下がることはない`,`売上の単位を円から万円に変えると、値が変わる`,`1に近いほど、係数が原因の効果を表している`],correctAnswer:1,explanation:`足した変数の係数を0にすれば元の式に戻るので、残差の二乗和は増えず、$R^2$ は下がりません。役に立たない変数で下がることがあるのは自由度調整済み決定係数 $\\bar{R}^2$ です。$R^2$ は割合なので単位を変えても同じで、1に近くても因果の効果を表すとは限りません。`},{id:`r1-12`,question:`30日分のデータで説明変数3つの重回帰をしたら、$R^2 = 0.731$ だった。自由度調整済み決定係数 $\\bar{R}^2$ はいくつか？`,options:[`0.731`,`0.762`,`0.669`,`0.700`],correctAnswer:3,explanation:`$\\bar{R}^2 = 1-(1-R^2)\\frac{n-1}{n-p-1} = 1 - 0.269 \\times \\frac{29}{26} = 0.700$ です。変数の数で補正するので $R^2$ より小さくなります。本文の変数増加法の例で、湿度を足す前の値です。`},{id:`r1-13`,question:`本文の変数増加法で、気温・週末・イベントの3つを入れたあと湿度を足すと、$R^2$ は 0.731 から 0.736 に上がり、AIC は 35.2 から 36.7 に上がった。どう判断するか？`,options:[`$R^2$ が上がったので、湿度を足して4つにする`,`AIC が上がったので湿度は足さず、3つで止める`,`$R^2$ と AIC が両方上がったので、どちらとも決められない`,`湿度を足し、代わりに AIC への寄与が最も小さいイベントを外す`],correctAnswer:1,explanation:`変数増加法では、足しても AIC が下がらなければ止めます。$R^2$ は変数を足しても下がらないので、判断には使えません。$R^2$ が上がった分は、手元の30日の偶然に合わせた分です。`},{id:`r1-14`,question:`AIC の代わりに BIC を使って変数選択をすると、選ばれる変数の数は一般にどうなるか？`,options:[`多めになる（罰則が $k\\log n$ で、データが多いほど $2k$ より軽くなる）`,`AIC と必ず同じになる（罰則の形が同じ）`,`少なめになる（罰則が $k\\log n$ で、$n \\ge 8$ なら $2k$ より重い）`,`データの数によらず、全部の変数が選ばれる`],correctAnswer:2,explanation:`BIC は $-2\\log L + k\\log n$ で、罰則が $\\log n$ 倍です。$n \\ge 8$ なら $\\log n > 2$ なので AIC より罰則が重く、変数は少なめに選ばれます。`},{id:`me1-1`,question:`データ21件・説明変数4つの重回帰で $R^2 = 0.80$ だった。自由度調整済み決定係数 $\\bar{R}^2$ はいくつか？`,options:[`0.84`,`0.80`,`0.75`,`0.70`],correctAnswer:2,explanation:`$\\bar{R}^2 = 1 - (1 - R^2)\\frac{n-1}{n-p-1} = 1 - 0.20 \\times \\frac{20}{16} = 0.75$ です。0.84 は分数を逆さにした値で、自由度で補正すると $R^2$ より小さくなります。`},{id:`me1-2`,question:`候補の説明変数が10個あるとき、総当たり法で比べるモデルの数（変数なしのモデルを含む）はいくつか？`,options:[`10`,`100`,`1024`,`3628800`],correctAnswer:2,explanation:`各変数を「入れる・入れない」の2通りで選ぶので $2^{10} = 1024$ 通りです。3628800 は $10!$（並べ方の数）で、選ぶ順番は関係ありません。`},{id:`me1-3`,question:`変数減少法の手順として正しいものはどれか？`,options:[`変数なしから始め、AIC が最も下がる変数を1つずつ足す`,`全部入りから始め、外すと AIC が最も下がる変数を1つずつ外す`,`各段で、足すことと外すことの両方を試す`,`すべての組み合わせの AIC を計算して最小を選ぶ`],correctAnswer:1,explanation:`変数減少法は全部入りから外していきます。1つ目は変数増加法、3つ目はステップワイズ法、4つ目は総当たり法です。`},{id:`me1-4`,question:`本文の図で、同じ10点に1次式・2次式・9次式を当てはめた。次数を上げたときの誤差の変わり方として正しいものはどれか？`,options:[`当てはめに使ったデータの誤差は下がるが、使っていないデータの誤差は9次式で大きくなる`,`当てはめに使ったデータの誤差も、使っていないデータの誤差も、次数とともに下がり続ける`,`当てはめに使ったデータの誤差は上がるが、使っていないデータの誤差は下がる`,`次数を変えても、どちらの誤差もほとんど変わらない`],correctAnswer:0,explanation:`9次式は10点をすべて通るので、当てはめに使ったデータの誤差は0になります。一方で点どうしの間で大きく曲がり、使っていないデータでは大きく外れます。これが過学習です。`}]},{id:`2.1b-regression-diagnostics`,updatedAt:`2026-11-25`,title:`回帰診断：多重共線性、てこ比、系列相関`,chapter:11,description:`当てはめた回帰式に問題が無いかを、VIF、てこ比、クックの距離、ダービン・ワトソン比と残差プロットで調べる回帰診断を、具体的な数値と図で学びます。`,content:`💡 **このモジュールで学ぶこと**

[重回帰分析](/stats-pre1/2.1-regression/)では、カフェの売上を気温、週末、イベントで説明する式を最小二乗法で当てはめ、[モデルの評価と変数選択](/stats-pre1/2.1c-model-evaluation/)で変数を選びました。ただ、当てはめた式を信頼できるのは、最小二乗法の前提（誤差の期待値が0、分散がそろう、誤差どうしが無相関）が成り立ち、係数を不安定にする変数や、1点に引っ張られた直線が無いときです。

こうした問題は、1つの数にして測る方法と、残差を図に描いて見る方法の両方で確かめられます。読み終えると、次の3つができるようになります。

1. VIF で多重共線性を見つけ、係数の分散がどれだけ膨らむかを言える
2. てこ比とクックの距離の違いを説明し、直線を強く動かす点を見つけられる
3. ダービン・ワトソン比と残差プロットで、系列相関や誤差の分散の不ぞろいを確かめられる

---

### 1. 回帰診断：当てはめた式の問題を見つける

当てはめた式を信じてよいかを、説明変数どうしが似すぎていないか、1つの点に直線が引っ張られていないか、誤差が時間でつながっていないかの3点で、それぞれ1つの数にして調べます。これが**回帰診断**です。

- **多重共線性**：説明変数どうしの相関が強いと、係数が不安定になります。**VIF（Variance Inflation Factor: 分散拡大係数）** が 10 を超えたら要注意。$\\text{VIF}_j = 1/(1-R_j^2)$ で、$R_j^2$ は変数 $j$ をほかの説明変数で回帰したときの決定係数です。たとえば気温をほかの説明変数で $R_j^2 = 0.9$ まで説明できるなら VIF は 10 で、気温の係数の分散が相関の無い場合の10倍（標準誤差は約3.2倍）に膨らみます
- **leverage（てこ比）**：その点の説明変数の値が、ほかの点からどれだけ離れているか。高い点ほど回帰直線を強く引っ張ります。予測値 $\\hat{y}_i$ の中で $y_i$ 自身にかかる重み $h_{ii}$（$\\hat{\\mathbf{y}} = H\\mathbf{y}$ と書く**ハット行列** $H = X(X^\\top X)^{-1}X^\\top$ の対角成分）がてこ比で、平均 $(p+1)/n$（$p+1$ は切片を含む係数の数）の2〜3倍を超えると高いとみます
- **クックの距離**：てこ比と残差がともに大きい、影響力の高い点を見つける指標。$D_i = \\dfrac{e_i^2}{(p+1)\\,s^2}\\cdot\\dfrac{h_{ii}}{(1-h_{ii})^2}$（$e_i$ は残差、$s^2$ は誤差分散の推定値）で、その点を除いたときに予測値がどれだけ動くかを測ります。$D_i \\geq 1$（または $4/n$）の点は特に要調査
- **ダービン・ワトソン比（DW比）**：「残差（予測とのズレ）に時間的なつながり（**系列相関**）がないか」を調べる指標。$DW = \\dfrac{\\sum_{t=2}^{n}(e_t - e_{t-1})^2}{\\sum_{t=1}^{n}e_t^2} \\approx 2(1-r)$ （$r$ は隣どうしの残差の相関）なので、相関が無ければ **2**、正の系列相関で0、負の系列相関で4に近づきます

てこ比とクックの距離の違いを、10点の例で見ます。端にある点と、中央で外れた点を比べます。

[[f-cook]]

数にせず、形で見る確かめ方もあります。横軸に予測値、縦軸に残差をとった**残差プロット**で、点が0の上下に模様なく散らばるかを見ます。

[[f-resid]]

t 検定や信頼区間の前提である残差の正規性は、**正規Q-Qプロット**（[正規性の確認](/stats-pre1/1.20b-nonparametric/)）で確かめます。

誤差の分布を仮定しにくいときは、係数の標準誤差を**ブートストラップ法**（手元のデータから復元抽出で作り直した標本で何度も推定し直す方法。[シミュレーション手法：モンテカルロ法・乱数生成・ブートストラップ法](/stats-pre1/3.6-simulation/)で扱います）で求めることもできます。`,keyFormulas:[{label:`VIF（分散拡大係数）`,formula:`\\text{VIF}_j = \\frac{1}{1-R_j^2}`},{label:`ダービン・ワトソン比`,formula:`DW = \\frac{\\sum_{t=2}^{n}(e_t - e_{t-1})^2}{\\sum_{t=1}^{n}e_t^2} \\approx 2(1-r)`}],quiz:[{id:`r1-2`,question:`VIF（分散拡大係数）がいくらを超えると、多重共線性が疑われるか？`,options:[`10`,`100`,`1`,`2`],correctAnswer:0,explanation:`VIF（Variance Inflation Factor）$= 1/(1-R_j^2)$ は「説明変数 $j$ が他の説明変数でどれだけ説明できるか」を表します。$R_j^2$ が高い（説明変数間の相関が強い）ほど VIF が大きくなります。VIF が 10 を超えるのは「その変数の標準誤差が多重共線性がない場合の $\\sqrt{10} \\approx 3.2$ 倍以上に膨らんでいる」ことを意味し、係数推定が不安定になるサインです。`},{id:`r1-5`,question:`外れ値が回帰モデルに与える影響力を測るための指標は？`,options:[`ダービン・ワトソン比`,`AIC`,`VIF`,`クックの距離`],correctAnswer:3,explanation:`クックの距離（Cook's Distance）は「$i$ 番目のデータを除外したとき、予測値がどれだけ動くか」を測ります。leverage（てこ比）が高い点（説明変数空間で外れた点）かつ残差が大きい点が影響力の高い点です。クックの距離が1以上（または $4/n$ 以上）の点は特に調査が必要です。`},{id:`r1-10`,question:`再抽出（サンプリング）を繰り返して推定値の標準誤差を求めるシミュレーション手法は？`,options:[`最尤法`,`ブートストラップ法`,`主成分分析`,`因子分析`],correctAnswer:1,explanation:`ブートストラップ法は「元のデータから復元抽出で同サイズの標本を作る操作」を1000回以上繰り返し、推定量の分布を近似します。中央値・相関係数の変換など標準誤差を式で書くのが難しい統計量でも標準誤差や信頼区間を計算できます。正規分布を仮定しなくてよいのが利点ですが、標本が小さいと近似は粗くなります。`},{id:`r1-31`,question:`回帰分析で、てこ比（leverage）が高い点とはどんな点か？`,options:[`説明変数は平均に近いが、目的変数だけが予測から大きく外れている点（残差が大きい点）`,`残差の符号が、前後の点と同じ向きにそろう点`,`説明変数の値がほかの点から離れた位置にあり、直線を引っ張る力が強い点`,`目的変数と説明変数の両方が、平均に近い点`],correctAnswer:2,explanation:`てこ比はハット行列 $H = X(X^{\\top}X)^{-1}X^{\\top}$ の対角成分 $h_{ii}$ で、説明変数の空間でその点がどれだけ外れているかを表します。目的変数が外れた点は残差が大きい点で、てこ比とは別です。両方が大きい点はクックの距離が大きくなります。`},{id:`r1-17`,question:`時系列データの回帰で、ダービン・ワトソン比が 0.4 だった。読み方として正しいものはどれか？`,options:[`残差に正の系列相関（自己相関）があり、前のずれが次に残っている`,`残差に自己相関は無く、問題は無い`,`残差に負の自己相関があり、ずれの符号が交互に変わる`,`多重共線性があり、係数が不安定になっている`],correctAnswer:0,explanation:`ダービン・ワトソン比は2に近いと自己相関が無く、0に近いと正の自己相関、4に近いと負の自己相関です。0.4 は0に近いので、前の日のずれが翌日にも残っています。多重共線性は VIF で調べます。`},{id:`r1-21`,question:`説明変数 $j$ をほかの説明変数で回帰したときの決定係数が $R_j^2 = 0.8$ だった。$\\text{VIF}_j$ はいくらか？`,options:[`0.2`,`1.25`,`5`,`4`],correctAnswer:2,explanation:`$\\text{VIF}_j = 1/(1-0.8) = 5$ です。係数の分散が、相関の無い場合の5倍に膨らんでいます。`},{id:`r1-22`,question:`データが20個、説明変数が3つ（切片を含めて係数は4つ）の重回帰で、てこ比 $h_{ii}$ の平均はいくらか？`,options:[`0.15`,`0.40`,`0.05`,`0.20`],correctAnswer:3,explanation:`てこ比の平均は $(p+1)/n = 4/20 = 0.20$ です。その2倍の 0.40 を超える点を、てこ比が高いとみる目安にします。`},{id:`r1-23`,question:`時系列データの回帰で、隣どうしの残差の相関が $r = 0.3$ だった。ダービン・ワトソン比に最も近いのは？`,options:[`1.4`,`0.6`,`2.6`,`0.3`],correctAnswer:0,explanation:`$DW \\approx 2(1-r) = 2 \\times 0.7 = 1.4$ です。2より小さいので、弱い正の系列相関があります。`},{id:`r1-24`,question:`係数が2つ（切片と傾き）の単回帰で、$s^2 = 1$ とします。残差 $e_i = 1.5$、てこ比 $h_{ii} = 0.4$ の点のクックの距離 $D_i$ に最も近いのは？`,options:[`0.45`,`1.25`,`0.75`,`2.25`],correctAnswer:1,explanation:`$D_i = \\dfrac{1.5^2}{2 \\times 1} \\cdot \\dfrac{0.4}{(1-0.4)^2} = 1.125 \\times 1.111 = 1.25$ です。1を超えるので、除いたときに予測値が大きく動く点として調べます。`},{id:`r1-25`,question:`横軸に予測値、縦軸に残差をとった残差プロットで、予測値が大きいほど残差の上下の幅が広がっていた。まず疑うことはどれか？`,options:[`説明変数どうしの相関が強い`,`誤差の分散がそろっていない`,`残差に正の系列相関がある`,`切片を入れ忘れている`],correctAnswer:1,explanation:`幅が予測値とともに広がるのは、誤差の分散がデータごとに違うしるしです。説明変数どうしの相関は VIF で、系列相関はダービン・ワトソン比で調べます。`}]},{id:`2.1d-regularization-gls`,updatedAt:`2026-11-25`,title:`回帰の改善：Box-Cox 変換、正則化、一般化最小二乗法`,chapter:11,description:`回帰診断で見つけた問題に、Box-Cox 変換、Ridge 回帰と Lasso 回帰、重み付き最小二乗法と一般化最小二乗法で対処する方法を、図と式で学びます。`,content:`💡 **このモジュールで学ぶこと**

[回帰診断：多重共線性、てこ比、系列相関](/stats-pre1/2.1b-regression-diagnostics/)では、VIF や残差プロットで、当てはめた式の問題点を見つけられるようになりました。見つけた後に困るのは、その問題をどう直すかです。

残差の幅が予測値とともに広がる、VIF が大きく係数が揺れる、店ごとに誤差の振れ幅が違う、といった問題には、それぞれに合った対処の方法があります。読み終えると、次の3つができるようになります。

1. Box-Cox 変換で目的変数を変換し、残差の形を整えられる
2. Ridge 回帰と Lasso 回帰の違いを説明し、多重共線性や説明変数の多さに対処できる
3. 誤差のばらつきがそろわないとき、重み付き最小二乗法と一般化最小二乗法を使える

---

### 1. 問題への対処：Box-Cox 変換と正則化回帰

#### Box-Cox 変換：残差の形を整える

予測値が大きいほど残差の幅が広がる（[回帰診断](/stats-pre1/2.1b-regression-diagnostics/)の残差プロットの③）、残差の分布が右に長く伸びる、といった仮定違反があるとき、目的変数 $y$（正の値）を次の形で変換すると改善することがあります。

$$y^{(l)} = \\begin{cases} \\dfrac{y^{l}-1}{l} & (l \\neq 0) \\\\ \\log y & (l = 0) \\end{cases}$$

- 1を引いて $l$ で割るのは、$l \\to 0$ で $\\log y$ につながるようにするためです。$l=1$ は変換なし、$l=1/2$ は平方根変換に相当します。
- $l$ は最尤法で選びます。変換後の残差が最も正規分布に近く、等分散になる $l$ を探す考え方です。
- 変換したスケールで推定した係数は、元の単位に戻すと解釈が変わります。予測値は逆変換して使います。

🎯 **つまずきやすい点**：Box-Cox 変換は $y>0$ が前提です。0や負の値を含むときは、定数を足してから使います。

#### 正則化回帰：係数を小さく抑える

VIF が大きいときや説明変数が多すぎるとき、係数が大きく揺れるのを抑えるため、残差平方和に係数の大きさの罰則を足して最小にします。これを**正則化**と呼びます。

**Ridge 回帰（L2正則化）**は、係数の2乗和を罰則にします。

$$\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}} = \\arg\\min_{\\beta} \\left[ \\sum_{i}(y_i - \\boldsymbol{x}_i^{\\top}\\beta)^2 + \\lambda \\sum_{j=1}^{p} \\beta_j^2 \\right]$$

説明変数を標準化し、$y$ から平均を引いておくと切片が要らなくなり、解は1つの式で書けます。

$$\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}} = (X^{\\top}X + \\lambda I)^{-1}X^{\\top}y$$

- $\\lambda=0$ なら通常の最小二乗法に一致し、$\\lambda$ を大きくするほど係数は0に向かって縮みます。
- $X^{\\top}X$ の逆行列がほぼ作れない（多重共線性）ときも、$\\lambda I$ を足すと逆行列が安定します。
- 標準化するのは、罰則が係数の大きさに課され、単位の取り方で結果が変わるためです。切片は罰則に含めません。
- $\\lambda$ は推定の偏り（バイアス）とばらつき（バリアンス）のバランスを決めます。大きいほど偏りが増え、ばらつきが減ります。通常は、データを分けて予測の誤差が最小になる $\\lambda$ を選びます（[クロスバリデーション](/stats-pre1/1.23b-bic-cv/)）。

**Lasso 回帰（L1正則化）**は、係数の絶対値の和を罰則にします。Ridge と違い、係数がちょうど0になる変数が出るので、変数選択も同時にできます。

$$\\hat{\\boldsymbol{\\beta}}_{\\text{lasso}} = \\arg\\min_{\\beta} \\left[ \\sum_{i}(y_i - \\boldsymbol{x}_i^{\\top}\\beta)^2 + \\lambda \\sum_{j=1}^{p} |\\beta_j| \\right]$$

罰則つきの最小化は「係数の大きさを一定以下に抑えた範囲（Ridge は円、Lasso はひし形）の中で残差平方和を最小にする」のと同じで、図にすると理由が見えます。

[[f-lasso-ridge]]

ひし形は角が軸の上にあるので、残差平方和の等高線が角で触れやすく、そのとき係数がちょうど0になります。

---

### 2. 誤差のばらつきがそろわないとき：一般化最小二乗法

[重回帰分析](/stats-pre1/2.1-regression/)で見たガウス＝マルコフの定理は、誤差の分散がどのデータでも同じで、誤差どうしが無相関であることを前提にしています。店の広さと売上のように、大きい店ほど売上の振れ幅も大きいと、この前提が崩れます。

[[f-wls]]

最小二乗法は、どの点のズレも同じ重みで数えます。振れ幅の大きい点のズレは偶然の部分が多いのに、ほかの点と同じだけ直線を引っ張ります。そこで、残差の2乗に誤差分散の逆数 $w_i = 1/\\sigma_i^2$ の重みをかけてから和を最小にします。これが**重み付き最小二乗法**（WLS）です。

$$\\min_{\\beta}\\ \\sum_i w_i\\,(y_i - \\boldsymbol{x}_i^{\\top}\\beta)^2$$

誤差どうしに相関がある場合（時系列で前日の誤差が翌日に残るなど）も含めて、誤差の分散共分散行列を $\\Sigma$ と書くと、推定量は次の形になります。これが**一般化最小二乗推定量**（GLS）です。

$$\\hat{\\boldsymbol{\\beta}}_{\\text{GLS}} = (X^{\\top}\\Sigma^{-1}X)^{-1}X^{\\top}\\Sigma^{-1}y$$

- $\\Sigma = \\sigma^2 I$（分散が同じで相関なし）なら、通常の最小二乗推定量 $(X^{\\top}X)^{-1}X^{\\top}y$ に戻ります。$\\Sigma$ が対角行列なら重み付き最小二乗法です
- 考え方は、データを変換して前提を満たす形に直してから最小二乗法を使う、というものです。WLS なら各行（$y_i$ と $\\boldsymbol{x}_i$）を $\\sigma_i$ で割ると、誤差の分散がそろいます
- $\\Sigma$ が分かっていれば、GLS 推定量は線形不偏推定量の中で分散が最小になります（ガウス＝マルコフの定理を広げたもの）。実際には $\\Sigma$ を残差から推定して使います

図の下段は、同じ条件でデータを作り直したときの傾きの分布です。平均はどちらもデータを作るときに決めた傾き 0.5 で偏りはなく、違うのは精度です。傾きの標準偏差は最小二乗法で 0.0311、重み付きで 0.0207 で、分散の比は約2.3、つまり最小二乗法で同じ精度を得るには約2.3倍のデータが要ります。`,keyFormulas:[{label:`Ridge 回帰`,formula:`\\hat{\\boldsymbol{\\beta}}_{\\text{ridge}} = (X^{\\top}X + \\lambda I)^{-1}X^{\\top}y`},{label:`一般化最小二乗推定量`,formula:`\\hat{\\beta}_{\\text{GLS}} = (X^{\\top}\\Sigma^{-1}X)^{-1}X^{\\top}\\Sigma^{-1}y`}],quiz:[{id:`r1-3`,question:`不要な変数の回帰係数を完全に 0 にし、自動的に変数選択を行ってくれる手法は？`,options:[`Ridge回帰`,`Lasso回帰`,`最小二乗法`,`モーメント法`],correctAnswer:1,explanation:`Lasso回帰はL1正則化（係数の絶対値の和にペナルティ）を使います。L1ノルムの形状から、最適解が「軸上（係数＝0）」に来やすく、不要な変数の係数が厳密に0になる変数選択の性質を持ちます。Ridge回帰（L2正則化）は係数をゼロに近づけますが、完全に0にはなりません。`},{id:`r1-7`,question:`Lasso回帰が罰則に使う、係数の大きさの測り方（ノルム）は？`,options:[`0ノルム`,`L1ノルム`,`L2ノルム`,`L∞ノルム`],correctAnswer:1,explanation:`L1ノルム（$\\sum |\\beta_j|$）の制約領域はひし形（角が尖っている）のため、最適解が「角の点（係数＝0）」に来やすい性質があります。一方、Ridge（L2ノルム: $\\sum \\beta_j^2$）の制約領域は球形で角がないため、係数はゼロに近づくものの厳密に0にはなりません。この幾何学的な違いが変数選択の有無を生みます。`},{id:`r1-18`,question:`Box-Cox 変換 $y^{(l)}$ で $l = 0$ としたときの変換はどれか？`,options:[`変換なし（定数を引くだけ）`,`平方根変換 $\\sqrt{y}$`,`対数変換 $\\log y$`,`逆数変換 $1/y$`],correctAnswer:2,explanation:`$l \\neq 0$ では $(y^l - 1)/l$、$l = 0$ ではその極限の $\\log y$ です。$l = 1$ は定数を引いただけで変換なし、$l = 1/2$ は平方根変換に当たります。$y > 0$ が前提です。`},{id:`r1-19`,question:`Ridge 回帰 $\\hat{\\boldsymbol{\\beta}} = (X^{\\top}X + \\lambda I)^{-1}X^{\\top}y$ について正しいものはどれか？`,options:[`$\\lambda$ を大きくするほど、係数は最小二乗推定量より大きくなる`,`$\\lambda$ を大きくすると、不要な変数の係数がちょうど0になり、残った変数だけが自動的に選ばれる`,`$\\lambda$ の値によらず、係数は通常の最小二乗推定量と同じになる`,`$\\lambda = 0$ なら最小二乗推定量に一致し、$\\lambda$ を大きくするほど係数は0に向かって縮む`],correctAnswer:3,explanation:`罰則 $\\lambda\\sum\\beta_j^2$ を足すので、$\\lambda$ を大きくするほど係数は0に向かって縮みますが、ちょうど0にはなりません。ちょうど0になって変数を選ぶのは Lasso 回帰です。$\\lambda I$ を足すと逆行列が安定するので、多重共線性の対策になります。`},{id:`r1-20`,question:`店が大きいほど売上の振れ幅も大きく、誤差の分散が店ごとに $\\sigma_i^2$ と違う。重み付き最小二乗法で、各点の残差の2乗にかける重みはどれか？`,options:[`$\\sigma_i^2$（振れ幅の大きい点を重く）`,`$\\sigma_i$（振れ幅の大きい点をやや重く）`,`$1/\\sigma_i^2$（振れ幅の大きい点を軽く）`,`すべて1（どの点も同じ重み）`],correctAnswer:2,explanation:`振れ幅の大きい点のずれは偶然の部分が多いので、軽く数えます。重みは誤差分散の逆数 $w_i = 1/\\sigma_i^2$ です。すべて1にすると通常の最小二乗法に戻ります。`},{id:`r1-26`,question:`Box-Cox 変換で $l = 1/2$ としたとき、$y = 9$ の変換後の値 $y^{(l)}$ はいくらか？`,options:[`3`,`4`,`2`,`8`],correctAnswer:1,explanation:`$(9^{1/2}-1)/(1/2) = (3-1) \\times 2 = 4$ です。3 は1を引いて割る前の $\\sqrt{9}$ で、平方根変換と同じ形になります。`},{id:`r1-27`,question:`標準化した説明変数が1つの Ridge 回帰で、$X^{\\top}X = 10$、$X^{\\top}y = 8$ だった。$\\lambda = 2$ のときの係数はいくらか？`,options:[`0.80`,`4.00`,`0.60`,`0.67`],correctAnswer:3,explanation:`$\\hat{\\beta} = 8/(10+2) = 0.67$ です。$\\lambda = 0$ なら最小二乗推定量の $8/10 = 0.80$ で、罰則によって0の側に縮んでいます。`},{id:`r1-28`,question:`本文の例で、傾きの標準偏差は最小二乗法で 0.0311、重み付き最小二乗法で 0.0207 だった。最小二乗法で重み付きと同じ精度を得るには、データがおよそ何倍要るか？`,options:[`1.5倍`,`2.3倍`,`0.67倍`,`3.0倍`],correctAnswer:1,explanation:`分散の比は $0.0311^2/0.0207^2 = 2.26$ です。分散はデータの数に反比例するので、約2.3倍のデータが要ります。`},{id:`r1-29`,question:`一般化最小二乗推定量 $(X^{\\top}\\Sigma^{-1}X)^{-1}X^{\\top}\\Sigma^{-1}y$ で、$\\Sigma$ が対角行列（誤差どうしは無相関で、分散だけが違う）のとき、何に一致するか？`,options:[`重み付き最小二乗法`,`通常の最小二乗法`,`Ridge 回帰`,`Lasso 回帰`],correctAnswer:0,explanation:`対角成分が $\\sigma_i^2$ なら、重み $1/\\sigma_i^2$ の重み付き最小二乗法になります。通常の最小二乗法に戻るのは $\\Sigma = \\sigma^2 I$ のときです。`},{id:`r1-30`,question:`誤差の分散が $\\sigma_i^2$ と点ごとに違うとき、重み付き最小二乗法を通常の最小二乗法で計算するにはどうすればよいか？`,options:[`各行の $y_i$ と $\\boldsymbol{x}_i$ に $\\sigma_i$ を掛ける`,`$y_i$ だけを $\\sigma_i$ で割る`,`各行の $y_i$ と $\\boldsymbol{x}_i$ を $\\sigma_i$ で割る`,`各行の $y_i$ と $\\boldsymbol{x}_i$ を $\\sigma_i^2$ で割る`],correctAnswer:2,explanation:`両方を $\\sigma_i$ で割ると、誤差 $\\varepsilon_i/\\sigma_i$ の分散が1にそろい、最小二乗法の前提を満たします。残差の2乗には $1/\\sigma_i^2$ の重みがかかります。`}]},{id:`2.6-glm`,updatedAt:`2026-11-25`,title:`ロジスティック回帰と一般化線形モデル`,chapter:12,description:`「Yes/No」のデータを分析するロジスティック回帰とGLMの枠組みを学びます。`,content:`💡 **このモジュールで学ぶこと**

「年齢から糖尿病を発症するか（する・しない）を予測したい」「雨の日は事故が何倍になるか」。目的変数が0か1か、あるいは0件・1件・2件…の件数のとき、[重回帰分析](/stats-pre1/2.1-regression/)の直線をそのまま当てはめると、確率が1を超えたり件数が負になったりします。読み終えると、次の3つができるようになります。

1. ロジスティック回帰の係数をオッズの倍率として読み、確率を計算できる
2. 目的変数の種類（連続・二値・件数）から、分布とリンク関数の組を選べる
3. プロビットとロジットの違いと、係数の大きさが約1.7倍違う理由を言える

---

### 1. ロジスティック回帰

確率 $p$ は0〜1に収まりますが、$\\beta_0 + \\beta_1 x$ はどんな実数にもなります。そこで $p$ を実数全体に広げてから直線で表します。**オッズ** $p/(1-p)$（起きる確率が起きない確率の何倍か）は0から∞までをとり、その対数（**対数オッズ**、**ロジット**）は −∞ から ∞ までをとります。これを線形の式で表すのが**ロジスティック回帰**です。

$$\\log \\frac{p}{1-p} = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_k x_k$$

右辺を**線形予測子**と呼びます。$p$ について解くと $p = 1/\\{1+e^{-(\\beta_0+\\beta_1 x_1+\\cdots)}\\}$（**シグモイド関数**）で、線形予測子がどんな値でも $p$ は0と1の間に収まります。

**係数の読み方**：$x_j$ が1増えると対数オッズが $\\beta_j$ 増えるので、オッズは $e^{\\beta_j}$ 倍になります（**オッズ比**）。

**数値例**：年齢 $x$（歳）から糖尿病の発症を予測する式が $\\log\\dfrac{p}{1-p} = -5 + 0.08x$ と推定されたとします。年齢が1歳上がるとオッズは $e^{0.08}\\approx 1.083$ 倍、10歳上がると $e^{0.8}\\approx 2.23$ 倍です。

[[f-logit-age]]

| 年齢 | 対数オッズ | オッズ $o$ | 確率 $o/(1+o)$ |
| --- | --- | --- | --- |
| 30 | $-2.6$ | $0.074$ | $0.069$ |
| 40 | $-1.8$ | $0.165$ | $0.142$ |
| 50 | $-1.0$ | $0.368$ | $0.269$ |
| 60 | $-0.2$ | $0.819$ | $0.450$ |
| 70 | $0.6$ | $1.822$ | $0.646$ |

10歳ごとにオッズは毎回 $2.23$ 倍ですが、確率の増え方は30歳から40歳で $+0.073$、50歳から60歳で $+0.181$ と、出発点によって変わります。係数は「オッズの倍率」として読み、「確率の差」としては読みません。

パラメータは[最尤法](/stats-pre1/1.14-estimation/)で推定します。重回帰のように式1本では解けず、反復計算で求めます。

🎯 **押さえどころ**：$\\beta_j > 0$（オッズ比 $e^{\\beta_j} > 1$）なら $x_j$ が増えるほど $Y=1$（発症など）が起きやすく、$\\beta_j < 0$（オッズ比 $< 1$）なら起きにくくなります。

---

### 2. プロビット分析

「薬の量を増やすと、副作用が出る確率はどう上がるか」を調べる毒性試験でも、目的変数は0か1かです。第1節の S 字の曲線は、別の見方からも出てきます。1匹ごとに「この量を超えると副作用が出る」境目（耐性）があり、それが正規分布 $N(\\mu,\\sigma^2)$ に従うと考えます。量 $x$ で副作用が出る確率は耐性が $x$ 以下の割合で、$p=\\Phi((x-\\mu)/\\sigma)$ です。そこで $\\Phi^{-1}(p)$ を直線で表すのが**プロビット分析**です。ロジスティック回帰のシグモイド関数も、**ロジスティック分布**（正規分布に似た左右対称の山形の分布）の累積分布関数で、耐性の分布の置き方だけが違います。

$$\\Phi^{-1}(p) = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_k x_k$$

[[f-logit-probit]]

ロジスティック分布は標準正規分布より広く、標準偏差で比べると $\\pi/\\sqrt{3}\\approx 1.81$ 倍、真ん中の傾きで比べると $1.60$ 倍です。同じ確率の変化を作るのに線形予測子を大きく動かす必要があるので、同じデータに当てはめると、ロジットの係数はプロビットの係数のおよそ1.6〜1.8倍（全体を最もよく重ねるのが図の1.7倍）になります。当てはめた確率はほとんど同じで、違うのは確率が0や1に近い端の部分だけです。

---

### 3. 一般化線形モデル（GLM）

冒頭の事故件数のような件数のデータも、重回帰・ロジスティック回帰・プロビット分析と同じ**一般化線形モデル**（GLM: Generalized Linear Model）という1つの枠組みで扱えます。GLM は次の3つを選んで組み立てます。

1. **確率分布**：$Y$ が従う分布。正規・二項・ポアソン・ガンマなど、**指数型分布族**と呼ばれる形の分布から選ぶ
2. **線形予測子**：$\\eta = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_k x_k$
3. **リンク関数** $g$：$g(E[Y]) = \\eta$ とおき、期待値が取りうる範囲を実数全体に広げる

| 目的変数（分布） | リンク関数 | 係数 |
| --- | --- | --- |
| 連続値（正規分布） | 恒等 $\\mu$ | 平均が $\\beta$ 増える |
| 二値（二項分布） | ロジット $\\log\\frac{p}{1-p}$ | オッズが $e^{\\beta}$ 倍 |
| 二値（二項分布） | プロビット $\\Phi^{-1}(p)$ | $z$ 値 $\\Phi^{-1}(p)$ が $\\beta$ 増える |
| 件数（ポアソン分布） | 対数 $\\log\\mu$ | 期待件数が $e^{\\beta}$ 倍 |

**ポアソン回帰の数値例**：1日の事故件数 $Y$ を、雨の日なら $x=1$、雨でない日は $x=0$ として $\\log\\mu = 0.5 + 0.4x$ と推定したとします。雨でない日の期待件数は $e^{0.5}\\approx 1.65$ 件、雨の日は $e^{0.9}\\approx 2.46$ 件で、雨の日は雨でない日の $e^{0.4}\\approx 1.49$ 倍です。対数リンクでは係数が足し算でなく掛け算の倍率になり、期待件数は負になりません。

パラメータは最尤法で推定します。対数尤度を微分して0とおいた式（**スコア方程式**）を、当てはめた値から決まる重み（二項なら $\\hat p(1-\\hat p)$）を更新しながら重み付き最小二乗法をくり返す方法（**IRLS**：反復重み付き最小二乗法）で解きます。

残差は $y-\\hat\\mu$ をその点の標準偏差の推定値（ポアソンなら $\\sqrt{\\hat\\mu}$）で割った**ピアソン残差**に直してから、[回帰診断：多重共線性、てこ比、系列相関](/stats-pre1/2.1b-regression-diagnostics/)と同じく図で確かめます。

---

### 4. ニューラルネットワーク

GLM は線形予測子をリンク関数で1回変換するだけなので、表せる関係の形は限られます。線形の式と非線形の変換を何段も重ねて、曲がった関係も表せるようにしたのが**ニューラルネットワーク**です。

入力層・隠れ層・出力層からなり、各層で線形の式を作って**活性化関数**（シグモイド関数や、負の値を0にする ReLU など）を通します。隠れ層が1層でも、隠れ層で計算する値の数（ユニット）を十分増やせば、決まった範囲の中のどんな連続関数でも好きな精度で近似できます（**普遍近似定理**）。隠れ層を置かず、出力をシグモイド関数に通すだけにすると、ロジスティック回帰そのものになります。

[[f-nn-layers]]

パラメータが多いので過学習が起きやすく、[正則化](/stats-pre1/2.1d-regularization-gls/)を使ったり、学習に使わなかったデータでの誤差を見てモデルを選んだりします。`,keyFormulas:[{label:`ロジスティック回帰モデル`,formula:`\\log\\dfrac{p}{1-p} = \\beta_0 + \\boldsymbol{\\beta}^\\top\\mathbf{x}`},{label:`GLM リンク関数`,formula:`g(E[Y]) = \\eta = \\beta_0 + \\beta_1 x_1 + \\cdots`},{label:`ポアソン回帰`,formula:`\\log\\mu = \\beta_0 + \\boldsymbol{\\beta}^\\top\\mathbf{x}`}],quiz:[{id:`glm1-1`,question:`ロジスティック回帰でモデル化する「ロジット」とは何か？`,options:[`確率 $p$ そのもの`,`$\\log(p/(1-p))$（対数オッズ）`,`$p^2/(1-p)$`,`$\\sqrt{p(1-p)}$`],correctAnswer:1,explanation:`ロジット（logit）は $\\log(p/(1-p))$ で、確率 $p$ のオッズの対数です。$p$ が0〜1の範囲にあるとき、ロジットは $(-\\infty, +\\infty)$ の範囲をとるため、範囲に制約のない線形予測子で表せます。`},{id:`glm1-2`,question:`ロジスティック回帰の係数 $\\beta_j = 0.5$ の解釈として正しいものはどれか？`,options:[`$x_j$ を標準化したときの係数が0.5で、効果の大きさの目安になる`,`$x_j$ が1増えると確率 $p$ が0.5増加する`,`$x_j$ が1増えるとオッズが $e^{0.5} \\approx 1.65$ 倍になる`,`$x_j$ が1増えると確率が1.65倍になる`],correctAnswer:2,explanation:`ロジスティック回帰の係数はオッズ比の対数なので、$x_j$ が1増えるとオッズが $e^{\\beta_j}$ 倍になります。$e^{0.5} \\approx 1.65$ 倍。「確率が○倍」ではなく「オッズが○倍」という解釈が重要です。`},{id:`glm1-3`,question:`GLMの「リンク関数」の役割はどれか？`,options:[`パラメータの推定方法を決める`,`データの標準化を行う`,`目的変数が従う確率分布の種類を決める`,`期待値と線形予測子をつなぐ変換`],correctAnswer:3,explanation:`GLMの3要素は①確率分布族、②線形予測子、③リンク関数です。リンク関数 $g$ は「$g(E[Y]) = \\eta$」という形で期待値を線形予測子に結びつけます。ロジスティック回帰のロジットリンクがその典型例です。`},{id:`glm1-4`,question:`件数のデータ（0件・1件・2件…）の回帰に適したGLMの組み合わせはどれか？`,options:[`ポアソン分布 + 対数リンク`,`ガンマ分布 + 逆数リンク`,`正規分布 + 恒等リンク`,`二項分布 + ロジットリンク`],correctAnswer:0,explanation:`件数のデータ（事故件数・来客数など）はポアソン分布が自然なモデルです。対数リンク $g(\\mu) = \\log\\mu$ なら $\\mu = e^{\\eta}$ なので、期待件数が負になりません。`},{id:`glm1-11`,question:`$\\log\\dfrac{p}{1-p} = -5 + 0.08x$（$x$ は年齢）のとき、50歳の発症の確率に最も近いものはどれか？`,options:[`$0.37$`,`$0.27$`,`$0.50$`,`$0.08$`],correctAnswer:1,explanation:`対数オッズは $-5 + 0.08 \\times 50 = -1.0$、オッズは $e^{-1.0} \\approx 0.368$ です。確率はオッズ $o$ から $p = o/(1+o) = 0.368/1.368 \\approx 0.27$ と戻します。$0.37$ はオッズのままで、確率に戻し忘れています。`},{id:`glm1-6`,question:`ロジスティック回帰のパラメータ推定に通常使われる方法はどれか？`,options:[`リッジ回帰`,`最小二乗法（OLS）`,`最尤法（MLE）`,`モーメント法`],correctAnswer:2,explanation:`ロジスティック回帰には重回帰のような式1本で書ける解がないため、最尤法を反復計算（IRLS：反復重み付き最小二乗法）で解きます。リッジ回帰は最小二乗に罰則を足す方法で、モーメント法は平均などを合わせる方法です。`},{id:`glm1-7`,question:`ロジスティック回帰とプロビット分析の主な違いはどれか？`,options:[`推定の方法（ロジットは最尤法、プロビットは最小二乗法）`,`プロビットだけが、説明変数に正規分布を仮定する`,`目的変数の型（プロビットは件数のデータ用）`,`リンク関数（ロジットか、$\\Phi^{-1}$ か）`],correctAnswer:3,explanation:`ロジスティック回帰のリンク関数はロジット $\\log(p/(1-p))$、プロビットは標準正規分布の累積分布関数の逆関数 $\\Phi^{-1}(p)$ です。本文のとおり、どちらも二値の目的変数を最尤法で推定し、違うのは確率と線形予測子をつなぐ関数（リンク関数）です。正規分布を仮定するのは説明変数ではなく、第2節の耐性です。当てはめた確率は通常ほぼ同じになります。`},{id:`glm1-12`,question:`1日の事故件数をポアソン回帰で $\\log\\mu = 0.5 + 0.4x$（雨の日 $x=1$、それ以外 $x=0$）と推定しました。係数 $0.4$ の読み方として正しいものはどれか？`,options:[`雨の日は期待件数が $0.4$ 件増える`,`雨の日は期待件数が $1.4$ 倍になる`,`雨の日は期待件数が約 $1.49$ 倍になる`,`雨の日は事故が起きる確率が $0.4$ 上がる`],correctAnswer:2,explanation:`対数リンクでは $\\mu = e^{0.5} \\times e^{0.4x}$ なので、$x$ が1増えると期待件数は $e^{0.4} \\approx 1.49$ 倍です（雨でない日 1.65 件→雨 2.46 件）。係数は足し算の差ではなく、指数をとった掛け算の倍率として読みます。`},{id:`glm1-13`,question:`二値の目的変数で、確率 $p$ をそのまま $\\beta_0 + \\beta_1 x$ と直線で表すと何が困るか？`,options:[`$x$ によって、予測した確率が0未満や1超えになる`,`最小二乗法を使うと、係数を求める式そのものが立てられなくなる`,`説明変数を2つ以上入れられなくなる`,`係数の符号が必ず実際と逆向きになる`],correctAnswer:0,explanation:`直線はどこまでも上がり下がりするので、年齢の例で40歳と60歳の確率を通る直線を引くと、直線の確率が31歳くらいより下で0を下回り、96歳くらいより上で1を超えます。ロジスティック回帰は、対数オッズを直線で表してから確率に戻すので、どんな $x$ でも確率が0と1の間に収まります。`},{id:`glm1-10`,question:`同じ二値データにロジスティック回帰とプロビット分析を当てはめたとき、係数の大きさの関係として正しいものはどれか？`,options:[`2つの係数はほぼ等しい`,`プロビットの係数がロジットの約1.6〜1.8倍になる`,`2つの係数の符号が逆になる`,`ロジットの係数がプロビットの約1.6〜1.8倍になる`],correctAnswer:3,explanation:`本文の第2節のとおり、ロジットの係数はプロビットの係数のおよそ1.6〜1.8倍です。ロジスティック分布は標準正規分布より広く（標準偏差で $\\pi/\\sqrt{3} \\approx 1.81$ 倍、真ん中の傾きで 1.60 倍）、同じ確率の変化を作るのに線形予測子を大きく動かす必要があるからです。向き（符号）は同じです。`}]},{id:`1.23-model-selection`,updatedAt:`2026-11-23`,title:`KL情報量と AIC：モデルの近さをはかる`,chapter:12,description:`過学習とバイアス・バリアンス分解から始め、真の分布とモデルのズレを測る KL情報量と、それを手元のデータで見積もる AIC を学びます。`,content:`💡 **このモジュールで学ぶこと**

「直線で当てはめるか、曲線で当てはめるか？」データへの当てはまりだけなら曲線の勝ちですが、未来のデータへの予測は直線の方が正確なこともあります。これが「どのモデルを選ぶか」という問いの核心です。読み終えると、次の3つができるようになります。

1. カルバック・ライブラー情報量（KL情報量）を、モデルの対数尤度が真の分布より平均でどれだけ低いかとして計算できる
2. AIC が $-2\\ell(\\hat{\\theta}) + 2k$ の形になる理由を、手元のデータで最大化した対数尤度が大きめに出る分（甘さ）から説明できる
3. AIC の差を読んでモデルを選べる

罰則を重くした BIC と、データを分けて予測誤差を直接測るクロスバリデーションは、[BIC・マローズの Cp・クロスバリデーション](/stats-pre1/1.23b-bic-cv/)で扱います。

対数尤度 $\\ell(\\hat{\\theta})$ の定義は[推定法](/stats-pre1/1.14-estimation/)で扱いました。

💡 **過学習の数値例：「9次多項式で10点を当てはめる」**

データ10点に対して**9次多項式**（係数10個）を当てはめると、手元のデータでの誤差はゼロになります。しかし将来のデータでの予測誤差は大きくなります。曲線が「データの偶然のばらつき」までなぞってしまうからです。これが**過学習**（overfitting）の典型例です。

手元のデータで当てはめた曲線 $\\hat{f}(x)$ と将来の観測 $Y$ の2乗誤差を、データの取り方について平均し、データを取り直すたびの曲線の揺れを過学習として取り出すと、次の3つに分けられます（**バイアス・バリアンス分解**）。

$$E[(Y-\\hat{f}(x))^2] = (\\text{バイアス})^2 + \\text{バリアンス} + \\sigma^2$$

- バイアス：モデルが単純すぎることによるずれ
- バリアンス：データを取り直すたびに曲線が変わる大きさ
- $\\sigma^2$：取り除けないノイズ

複雑なモデルほどバイアスは小さくなり、バリアンスは大きくなります。2つの和が最小になる複雑さを選ぶのがモデル選択の目標で、次の図の赤い線の最小点がそれにあたります。

10点・9次では揺れが極端なので、図は15点にして次数を変えたときの誤差を、実際にデータを取り直して確かめたものです。

[[f-biasvar]]

誤差が正規分布なら、対数尤度は2乗誤差の和に比例して下がる量です。これを一般の分布に広げて、将来のデータに強いモデル＝真の分布に近いモデルと考えます。では、その近さをどう測ればよいでしょうか。

---

### 1. カルバック・ライブラー情報量

2つの確率分布 $p(x)$（真の分布）と $q(x)$（推定したモデル、のちの $q_{\\hat{\\theta}}$）の「ズレ」を測る指標が**カルバック・ライブラー情報量**（KL情報量）です：

$$D_{\\text{KL}}(p \\| q) = E_p\\!\\left[\\log \\frac{p(X)}{q(X)}\\right] = \\int p(x) \\log \\frac{p(x)}{q(x)} dx$$

💡 **KL情報量の直感的意味**

$D_{\\text{KL}}(p\\|q)$ は「**真の分布 $p$ で観測したとき、$q$ の対数尤度が $p$ より平均でどれだけ低いか**」と解釈できます。$p = q$ なら差はゼロ、ずれるほど大きくなります。

$D_{\\text{KL}}(p \\| q) \\geq 0$、等号は $p = q$ のとき。ただし対称ではない（$D_{\\text{KL}}(p\\|q) \\neq D_{\\text{KL}}(q\\|p)$）。「距離」ではなく「乖離量」（divergence）と呼ぶのはこのためです。

離散型なら積分が和になります（$\\log$ は自然対数）。表と裏が半々の本物のコイン $p = (0.5,\\ 0.5)$ を、表が出やすいと思い込んだモデル $q = (0.8,\\ 0.2)$ で表したときのずれを計算します。

$$\\begin{aligned} D_{\\text{KL}}(p\\|q) &= 0.5\\log\\frac{0.5}{0.8} + 0.5\\log\\frac{0.5}{0.2} \\\\ &= 0.5 \\times (-0.470) + 0.5 \\times 0.916 = 0.223 \\end{aligned}$$

| | 真の分布 | モデル | KL情報量 |
|---|---|---|---|
| (a) | $(0.5,\\ 0.5)$ | $(0.8,\\ 0.2)$ | 0.223 |
| (b) | $(0.8,\\ 0.2)$ | $(0.5,\\ 0.5)$ | 0.193 |
| (c) | $(0.5,\\ 0.5)$ | $(0.6,\\ 0.4)$ | 0.020 |

(a) と (b) は同じ2つの分布なのに値が違います。これが非対称の意味です。(c) のようにモデルが真の分布に近いほど KL情報量は0に近づきます。

---

### 2. AIC が KL情報量でモデルを比べる道具になる理由

KL情報量でモデルを比べたくても、真の分布 $p$ は分かりません。手元にあるのはデータだけです。そこで次の順で考えます。

1. KL情報量は $E_p[\\log p(X)] - E_p[\\log q_{\\hat{\\theta}}(X)]$ と分けられ、第1項はモデルによりません。比べるべきは**新しいデータ** $n$ 点ぶんの対数尤度の期待値 $nE_p[\\log q_{\\hat{\\theta}}(X)]$ で、これが大きいモデルほど真の分布に近い
2. 代わりに手元のデータで最大化した $\\ell(\\hat{\\theta})$ を使うと、同じデータに合わせて $\\hat{\\theta}$ を選んだぶん、新しいデータでの値より大きめの（甘い）値になります。真の分布がモデルの形で表せて $n$ が大きいとき、その甘さは平均でおよそ $k$（パラメータ数）です（[漸近理論の基礎](/stats-pre1/1.22-asymptotic/)の漸近正規性から導かれます）
3. そこで $\\ell(\\hat{\\theta}) - k$ を新しいデータでの対数尤度の見積もりとし、$-2$ 倍したものが**AIC**（赤池情報量規準、赤池 1974）です

[[f-aic-optimism]]

$$\\text{AIC} = -2\\ell(\\hat{\\theta}) + 2k$$

$-2\\ell(\\hat{\\theta})$ は当てはまりの悪さ、$2k$ は複雑さへの罰則で、**AIC が小さい**モデルを選びます。パラメータを1個増やして AIC で得をするには、最大対数尤度が1より大きく増える必要があります。

⚠️ **よくある誤解**：「AIC が小さいモデル = 絶対的に良いモデル」と思いがちですが、誤りです。AIC は**同一データ・同一目的変数で計算された複数モデル間の相対指標**で、絶対値そのものに意味はありません（対数尤度の定数項や標本サイズの取り方で値が変わる）。「AIC = 200 のモデルは AIC = 5000 のモデルより25倍良い」のような解釈はできません。意味があるのは「差 $\\Delta\\text{AIC} = \\text{AIC}_i - \\text{AIC}_{\\min}$」で、慣例として $\\Delta < 2$ ならほぼ同等、$\\Delta > 10$ なら明確に劣ると判断します。`,keyFormulas:[{label:`KL情報量`,formula:`D_{\\text{KL}}(p\\|q) = E_p\\!\\left[\\log\\dfrac{p(X)}{q(X)}\\right]`},{label:`AIC`,formula:`\\text{AIC} = -2\\ell(\\hat{\\theta}) + 2k`}],quiz:[{id:`asy1-4`,question:`KL情報量 $D_{\\text{KL}}(p\\|q)$ の性質として正しいものはどれか？`,options:[`連続型には定義できない`,`常に0以上で、等号は $p = q$ のとき`,`対称性が成立する（$D_{\\text{KL}}(p\\|q) = D_{\\text{KL}}(q\\|p)$）`,`常に1以下`],correctAnswer:1,explanation:`$D_{\\text{KL}}(p\\|q) \\geq 0$ で、等号は $p = q$ のときのみです。対称ではない（距離ではなく「乖離量」）という点が重要です。AIC の理論的根拠はKL情報量の最小化です。`},{id:`asy1-5`,question:`AIC = $-2\\ell(\\hat{\\theta}) + 2k$（$k$ はパラメータ数）において、$2k$ の項が存在する理由はどれか？`,options:[`BICとの互換性を保つため`,`尤度を正規化するため`,`多すぎるパラメータへの罰則`,`残差の自由度を調整して分散を不偏にするため`],correctAnswer:2,explanation:`パラメータ数 $k$ が増えると手元のデータへの当てはまりは良くなりますが、増やしすぎると将来データへの予測は悪くなります（過学習）。$2k$ のペナルティ項がこの複雑さを罰することで、将来データでの予測と当てはまりのバランスをとります。`},{id:`asy1-10`,question:`同じデータに当てはめた3つのモデルの AIC がそれぞれ 120, 115, 118 のとき、どのモデルを選ぶか？`,options:[`AIC の絶対値に意味はないので比較できない`,`AIC = 120 のモデル（最大）`,`AIC = 115 のモデル（最小）`,`AIC = 118 のモデル（中間）`],correctAnswer:2,explanation:`AIC は小さいほど「よいモデル」です。AIC = 115 が最小なのでこのモデルを選びます。AIC の絶対値自体に意味はなく（比較のみが意味を持ちます）、同一データに対して計算された値同士でのみ比較できます。`},{id:`asy1-21`,question:`真の分布が $p = (0.5,\\ 0.5)$、モデルが $q = (0.9,\\ 0.1)$ のとき、$D_{\\text{KL}}(p\\|q)$ はどれか？（$\\log(0.5/0.9) = -0.588$、$\\log(0.5/0.1) = 1.609$）`,options:[`0.511`,`1.021`,`$-0.588$`,`0.223`],correctAnswer:0,explanation:`$0.5 \\times (-0.588) + 0.5 \\times 1.609 = 0.511$ です。真の分布 $p$ の確率で重みをつけて足します。本文の $q = (0.8,\\ 0.2)$ のときの 0.223 より大きく、モデルが真の分布から離れるほど値が大きくなることが確かめられます。1.021 は重み 0.5 を掛け忘れた値です。`},{id:`asy1-18`,question:`AIC が最小のモデルを選ぶことは、何を小さくすることをめざしているか？`,options:[`ベイズ事後確率の最大化`,`手元データの残差平方和の最小化`,`KL情報量の最小化`,`分散の最小化`],correctAnswer:2,explanation:`AIC は、KL情報量のうちモデルによって変わる部分（新しいデータでの平均の対数尤度）を、手元の $\\ell(\\hat{\\theta})$ から甘さ $k$ を引いて見積もり、$-2$ 倍したものです（赤池, 1974）。AIC が最小のモデルは、真の分布とのKL情報量が最も小さいと見積もられるモデルです。`},{id:`kl1-1`,question:`バイアス・バリアンス分解で、モデルを複雑にしたときの変わり方として正しいものはどれか？`,options:[`バイアスもバリアンスも小さくなる`,`バイアスは大きく、バリアンスは小さくなる`,`バイアスは小さく、バリアンスは大きくなる`,`取り除けないノイズ $\\sigma^2$ が小さくなる`],correctAnswer:2,explanation:`複雑なモデルは真の形に近づけるのでバイアスは小さくなりますが、データの揺れに合わせて形が変わるのでバリアンスは大きくなります。$\\sigma^2$ はモデルによらず残ります。`},{id:`kl1-2`,question:`本文の表で、真の分布 $(0.5,\\ 0.5)$・モデル $(0.8,\\ 0.2)$ の KL情報量は 0.223、2つを入れ替えると 0.193 だった。ここから分かる性質はどれか？`,options:[`KL情報量は対称でなく、$p$ と $q$ を入れ替えると値が変わる`,`KL情報量は負になることがある`,`KL情報量は2つの分布の距離で、三角不等式が成り立つ`,`KL情報量は表の出る確率の差の2乗に等しい`],correctAnswer:0,explanation:`同じ2つの分布でも、どちらを真の分布とするかで値が変わります。そのため「距離」ではなく「乖離量（divergence）」と呼びます。KL情報量は0以上です。`},{id:`kl1-3`,question:`パラメータを1個増やしたモデルの AIC が、元のモデルより小さくなるのはどのようなときか？`,options:[`最大対数尤度が2より大きく増えたとき`,`最大対数尤度が1より大きく増えたとき`,`最大対数尤度が少しでも増えたとき`,`最大対数尤度が $\\log n$ より大きく増えたとき`],correctAnswer:1,explanation:`AIC $= -2\\ell(\\hat{\\theta}) + 2k$ で、$k$ が1増えると罰則が2増えます。$-2\\ell$ が2より大きく下がる、つまり $\\ell$ が1より大きく増えれば AIC は小さくなります。$\\log n$ は BIC の罰則です。`},{id:`kl1-4`,question:`同じデータに当てはめた2つのモデルの AIC が 100.5 と 101.3 だった。慣例に従うとどう読むか？`,options:[`差が2未満なので、ほぼ同等とみる`,`AIC の比が約1.008なので、0.8%良いモデルを選ぶ`,`差が10未満なので、101.3 のモデルは明確に劣る`,`AIC は絶対値で読むので、どちらも100前後で良いモデルである`],correctAnswer:0,explanation:`意味があるのは差 $\\Delta\\text{AIC}$ で、$\\Delta < 2$ ならほぼ同等、$\\Delta > 10$ なら明確に劣ると読むのが慣例です。比や絶対値には意味がありません。`},{id:`kl1-5`,question:`手元のデータで最大化した対数尤度 $\\ell(\\hat{\\theta})$ を、新しいデータでの対数尤度の見積もりにそのまま使うと、どうなるか？`,options:[`同じデータで $\\hat{\\theta}$ を選んでいないので、小さく（厳しく）出る`,`同じデータに合わせて $\\hat{\\theta}$ を選んだぶん、大きく（甘く）出る`,`新しいデータでの値とちょうど等しくなる`,`甘さはパラメータ数によらず、$n$ だけで決まる`],correctAnswer:1,explanation:`$\\hat{\\theta}$ は手元のデータで対数尤度が最大になるように選ぶので、そのデータでの値は新しいデータより甘く出ます。その甘さは、モデルが真の分布を含み $n$ が大きいとき平均でおよそ $k$ で、これを引いて $-2$ 倍したのが AIC です。`}]},{id:`1.23b-bic-cv`,updatedAt:`2026-11-23`,title:`BIC・マローズの Cp・クロスバリデーション`,chapter:12,description:`罰則を n とともに重くする BIC、線形回帰で使うマローズの Cp、データを分けて予測誤差を直接測るクロスバリデーションを、AIC と比べながら学びます。`,content:`💡 **このモジュールで学ぶこと**

[KL情報量と AIC](/stats-pre1/1.23-model-selection/)では、手元のデータで最大化した対数尤度から甘さ $k$ を差し引いた AIC で、新しいデータに強いモデルを選びました。ただ、AIC は予測のための物差しで、効いている変数だけを当てたいときには余分な変数を残しがちです。また、分布を仮定した近似に頼っています。読み終えると、次の3つができるようになります。

1. AIC と BIC を対数尤度とパラメータ数から計算し、選ぶモデルが変わる理由を説明できる
2. 線形回帰でマローズの $C_p$ を計算して読める
3. クロスバリデーションの手順と、AIC との関係を説明できる

---

### 1. AIC・BIC・$C_p$：罰則の付け方

効いている変数を特定したいとき、AIC では $n$ が増えても余分なパラメータを含むモデルを選ぶ確率が0になりません（余分が1個なら、尤度比統計量（$-2\\ell$ の差）$\\sim\\chi^2_1$ が罰則の差2を超える確率なので、余分なモデルを選ぶ確率は約16%）。罰則を $n$ とともに重くしたのが**BIC**（ベイズ情報量規準）です：

$$\\text{BIC} = -2\\ell(\\hat{\\theta}) + k\\log n$$

| | AIC | BIC |
|---|---|---|
| 罰則 | $2k$ | $k\\log n$ |
| ねらい | 予測の良さ | 真のモデルを当てる |
| 大標本で | 余分なものも選ぶ | 真のモデルを選ぶ確率→1 |

BIC の「確率→1」（一致性）は、データを生んだ真のモデルが候補にあるときの性質です。$n \\geq 8$ なら $\\log n > 2$ なので、BIC のほうがパラメータの追加に厳しく、$n$ が大きいほど差が広がります（$n=100$ なら $\\log n \\approx 4.6$）。

📖 **マローズの $C_p$**

線形回帰なら、AIC の $-2\\ell$ を残差平方和に替えて、尤度を書かずに同じ補正ができます。それが**マローズの $C_p$** です。全変数を使ったモデルの誤差分散の推定値を $s^2$、候補モデルの残差平方和を $RSS$、係数の数を AIC と同じく $k$（定数項を含む）、データ数を $n$ として、

$$C_p = \\frac{RSS}{s^2} - n + 2k$$

と定義します。$k$ を増やすと $RSS$ は減りますが、$2k$ が罰則として増えます。必要な変数を落としていなければ $E[RSS]\\approx(n-k)\\sigma^2$（$s^2\\approx\\sigma^2$）なので $C_p$ は $k$ の近くになります。$C_p$ が $k$ を大きく超えない候補のうち、$k$ が小さいものが良いモデルです。誤差が正規分布に従う線形回帰では、AIC と $C_p$ は標本が大きいとき、ほぼ同じ順位づけになります。

🎯 **つまずきやすい点**：$C_p$ の $s^2$ は「全変数を入れたモデル」から求めるので、候補モデルごとに変わりません。候補モデルだけで $s^2$ を求めると、$C_p$ の意味が失われます。

---

### 2. クロスバリデーション（交差検証）

AIC は分布を仮定したうえでの近似でした。仮定に頼らず、データを訓練用と検証用に分けて、将来データでの予測誤差を**直接**測るのが**クロスバリデーション**（Cross-Validation, CV）です。

**K分割交差検証（K-fold CV）**：データを $K$ 個の塊（フォールド）に等分し、1つを検証用・残り $K-1$ を訓練用として $K$ 回繰り返します。全点を1回ずつ検証に使い、その平均を将来データでの予測誤差の推定値とします。

[[f-cv-grid]]

**Leave-One-Out CV（LOOCV）**：$K = n$ とし、学習データを最大限に使う場合です。1つずつ除いて学習し、除いた1点で検証を繰り返します。

💡 **CV と AIC の理論的関係**

LOOCV は AIC と**漸近的に同値**（$n$ が大きいとほぼ一致する）であることが知られています（Stone, 1977）。検証誤差を対数尤度で測ると、AIC と同じ量（新しいデータでの対数尤度）を推定することになるからで、大標本では同じモデルを選ぶ傾向があります。違いは：

- **AIC**：式で求める近似（計算が速い、対数尤度にもとづき理論的）
- **CV**：検証用データで実際に測る。2乗誤差など任意の物差しで測れる、計算コストが高い（$K$ 回学習）

---

### 3. 数値例：AIC と BIC で選ぶモデルが変わる

BIC が AIC より厳しいことが、実際に結論を変える例です。カフェの売上を予測する3つのモデルを比べます（$n = 100$）。$k$ は回帰係数の数で、誤差の分散の1個は3つに共通なので差には影響しません。

| モデル | $k$ | 最大対数尤度 $\\ell$ | AIC | BIC |
|---|---|---|---|---|
| M1：定数のみ | 1 | $-150$ | $302$ | $304.6$ |
| M2：気温 | 2 | $-130$ | $264$ | $269.2$ |
| M3：M2＋休日・イベント | 4 | $-126$ | $260$ | $270.4$ |

AIC では M3（260）が選ばれ、M2 は $\\Delta\\text{AIC} = 4$ で同等とは言えません（$\\Delta > 2$。目安は[KL情報量と AIC](/stats-pre1/1.23-model-selection/)）。BIC では M2（269.2）が最小です（M3 との差1.2）。パラメータ2個を足して $-2\\ell$ が8下がりました。AIC は8が罰則の増え4より大きいので M3 を採り、BIC は8が罰則の増え $2\\log 100 \\approx 9.2$ に届かないので採りません。

💡 **モデル選択の実務的な原則**

「AIC が最小だから最良」と機械的に決めるのは危険です。実務では：

1. **目的で選ぶ**：予測なら AIC・CV、効いている変数の特定なら BIC（上の例の予測なら M3）
2. **解釈可能性**：複雑なモデルが少しだけ AIC が低くても、シンプルなモデルを選ぶ判断もある
3. **検証データの確保**：CV や別データセットで予測精度を確認することが理想`,keyFormulas:[{label:`BIC`,formula:`\\text{BIC} = -2\\ell(\\hat{\\theta}) + k\\log n`},{label:`マローズの Cp`,formula:`C_p = \\dfrac{RSS}{s^2} - n + 2k`}],quiz:[{id:`asy1-6`,question:`AIC と BIC を比較したとき、BIC の特徴として正しいものはどれか？`,options:[`AIC と BIC は同じモデルを選ぶ`,`BIC は KL情報量の最小化と等価である`,`BIC は AIC よりパラメータの多いモデルを選びやすい`,`BIC の罰則は $k\\log n$ でデータ数 $n$ が多いほど大きくなる`],correctAnswer:3,explanation:`BIC $= -2\\ell(\\hat{\\theta}) + k\\log n$ のペナルティ $k\\log n$ はサンプルサイズ $n$ が増えるほど大きくなります。そのため大きな $n$ では AIC より複雑なモデルを嫌い、より少ないパラメータのモデルを選ぶ傾向があります。`},{id:`asy1-8`,question:`K分割交差検証（K-fold CV）の主な目的はどれか？`,options:[`データを使い切ることで推定の偏りをなくす`,`新しいデータでの予測誤差を推定する`,`サンプルサイズを $K$ 倍に増やす`,`モデルのパラメータを最尤法で推定する`],correctAnswer:1,explanation:`K-fold CV は「訓練に使っていない検証データでの誤差」を $K$ 回平均することで、モデルが新しいデータに対してどれだけうまく予測できるかを推定します。過学習の検出とモデル選択（正則化パラメータ・モデル複雑度の決定）に使います。`},{id:`asy1-22`,question:`Leave-One-Out CV（LOOCV）はどのような操作か？`,options:[`データを2分割してテストする`,`データ数と同じ回数だけ「1個除いて学習・その1個でテスト」を繰り返す`,`ランダムに10%を除いて学習を繰り返す`,`サンプルを複数の層に分けて層別抽出する`],correctAnswer:1,explanation:`LOOCV（Leave-One-Out Cross Validation）は $K=n$ の特殊な交差検証です。$n$ 個のデータのうち1個を除いた $n-1$ 個で学習し、除いた1個で予測精度を測る操作を $n$ 回繰り返します。予測誤差の推定の偏りが小さい（全データをほぼ使う）一方、計算コストが高いのが特徴です。`},{id:`asy1-19`,question:`$n = 50$（$\\log 50 \\approx 3.9$）のデータで、モデル A は $k = 2$・最大対数尤度 $-60$、モデル B は $k = 5$・最大対数尤度 $-56$ だった。AIC と BIC はそれぞれどちらを選ぶか？`,options:[`AIC も BIC も A`,`AIC も BIC も B`,`AIC は A、BIC は B`,`AIC は B、BIC は A`],correctAnswer:3,explanation:`AIC は A が $120 + 4 = 124$、B が $112 + 10 = 122$ で B が小さくなります。BIC は A が $120 + 2 \\times 3.9 = 127.8$、B が $112 + 5 \\times 3.9 = 131.5$ で A が小さくなります。パラメータ1個あたりの罰則が AIC は2、BIC は $\\log n \\approx 3.9$ なので、BIC のほうが単純なモデルを選びやすくなります。`},{id:`asy1-20`,question:`K分割交差検証で $K=10$ のとき、学習に使うデータの割合はどれか？`,options:[`50%`,`90%`,`100%`,`10%`],correctAnswer:1,explanation:`10分割交差検証では全データを10のグループに分け、9グループ（90%）で学習・1グループ（10%）で検証を10回繰り返します。全回の検証誤差を平均したものが、将来データでの予測誤差の推定値になります。$K$ を大きくすると学習データの割合が増え推定の偏りが減りますが、計算コストも増加します。`},{id:`bc1-1`,question:`BIC の罰則 $k\\log n$ が AIC の罰則 $2k$ より重くなる最小の $n$ はどれか？（$\\log 7 \\approx 1.95$、$\\log 8 \\approx 2.08$）`,options:[`2`,`3`,`8`,`100`],correctAnswer:2,explanation:`$\\log n > 2$ となるのは $n \\geq 8$ のときです（$e^2 \\approx 7.39$）。ふつうのデータでは $n$ は8より大きいので、BIC のほうがパラメータの追加に厳しくなります。`},{id:`bc1-2`,question:`線形回帰で、全変数のモデルから求めた誤差分散の推定値が $s^2 = 4$、候補モデルの残差平方和が $RSS = 180$、係数の数が $k = 3$、データ数が $n = 50$ のとき、マローズの $C_p$ はいくつか？`,options:[`51`,`−5`,`11`,`1`],correctAnswer:3,explanation:`$C_p = RSS/s^2 - n + 2k = 45 - 50 + 6 = 1$ です。−5 は罰則 $2k$ を忘れた値です。`},{id:`bc1-3`,question:`マローズの $C_p$ の $s^2$ の求め方として正しいものはどれか？`,options:[`候補モデルごとに、その候補の残差から求める`,`全変数を入れたモデルから求め、候補ごとに変えない`,`目的変数の分散をそのまま使う`,`残差平方和を係数の数で割る`],correctAnswer:1,explanation:`$s^2$ は全変数を入れたモデルから求めた誤差分散の推定値で、どの候補にも同じ値を使います。候補ごとに求めると、候補どうしを同じ物差しで比べられなくなります。`},{id:`bc1-4`,question:`Leave-One-Out CV（LOOCV）と AIC の関係として正しいものはどれか？`,options:[`大標本では漸近的に同値で、同じモデルを選ぶ傾向がある`,`LOOCV は BIC と同値で、AIC とは関係がない`,`AIC は LOOCV を $n$ 回繰り返したものである`,`LOOCV は2乗誤差でしか測れないので、AIC とは比べられない`],correctAnswer:0,explanation:`検証の誤差を対数尤度で測ると、LOOCV は AIC と同じ量（新しいデータでの対数尤度）を推定するので、大標本では漸近的に同値になります（Stone, 1977）。CV は2乗誤差など任意の物差しでも測れます。`},{id:`bc1-5`,question:`「どの変数が本当に効いているか」を当てたいとき、モデル選択に向く物差しはどれか？`,options:[`最大対数尤度`,`決定係数 $R^2$`,`AIC`,`BIC`],correctAnswer:3,explanation:`BIC は真のモデルが候補にあるとき、$n$ が大きくなるとそれを選ぶ確率が1に近づきます（一致性）。AIC は予測の良さをねらうので、余分な変数を含むモデルを選ぶ確率が0になりません。最大対数尤度と $R^2$ は変数を足すほど良く見えます。`}]},{id:`2.2-pca`,updatedAt:`2026-11-23`,title:`主成分分析 (PCA)`,chapter:13,description:`相関行列の固有値から主成分の向きと寄与率を求め、主成分負荷量で各主成分の意味を読む手順を、2変数と4科目の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

4科目（数学・理科・国語・英語）の点で生徒どうしを比べたいとします。4つの数を並べたままでは比べにくく、合計点1つにまとめると、理系と文系のどちらが得意かが消えます。**主成分分析（PCA）**は、元の変数に重みをかけて足し合わせた新しい変数（主成分）を作り、なるべく少ない個数で生徒どうしの違いを残す方法です。読み終えると、次の3つができるようになります。

1. 2変数の相関行列から、固有値と主成分の向きを手で求められる
2. 固有値から寄与率と累積寄与率を出し、主成分をいくつ残すか決められる
3. 主成分負荷量を見て、各主成分が何を表すかを読める

---

### 1. どの向きに足し合わせるか：ばらつきが最大の方向

まず2変数で考えます。数学と理科の点を標準化（平均0・分散1）して、相関が強いと、散布図の点は右上がりの細長い帯になります。1つの数にまとめるなら、帯の長い向きに沿った位置を使うと、生徒どうしの違いがいちばんよく残ります。帯の短い向きの位置はどの生徒もあまり変わらないので、捨てても失うものが少ないからです。

[[interactive:pca]]

赤線の向きに点を写した位置が**第1主成分スコア**、赤線と直交する灰色の破線の向きの位置が第2主成分スコアです。相関を0に近づけると帯が丸くなり、どの向きもばらつきが同じになるので、1つにまとめる利点が無くなります。

主成分スコアは、元の変数に重み $a_1, a_2, \\ldots$ をかけて足した値（**線形結合**）です。重みは2乗の和を1にそろえます。そろえないと、重みを大きくするだけで分散がいくらでも大きくなるからです。

$$\\begin{aligned} z &= a_1 X_1 + a_2 X_2 + \\cdots + a_p X_p \\\\ 1 &= a_1^2 + a_2^2 + \\cdots + a_p^2 \\end{aligned}$$

この条件のもとで $z$ の分散が最大になる重み $\\mathbf{a} = (a_1, \\ldots, a_p)$ は、相関行列 $R$ の**固有ベクトル**になり、そのときの分散が**固有値** $\\lambda$ になります。固有ベクトルとは、行列をかけても向きが変わらず長さだけが $\\lambda$ 倍になるベクトル（$R\\mathbf{a} = \\lambda\\mathbf{a}$）で、その倍率が固有値です。

**2変数で手計算する**：相関が $r = 0.8$ のとき、相関行列は $R = \\begin{pmatrix} 1 & 0.8 \\\\ 0.8 & 1 \\end{pmatrix}$ です。固有値は $\\det(R - \\lambda I) = 0$ を解いて求めます（$R\\mathbf{a} = \\lambda\\mathbf{a}$ は $(R - \\lambda I)\\mathbf{a} = \\mathbf{0}$ と書け、$\\mathbf{0}$ でない $\\mathbf{a}$ があるのは行列式が0のとき。$I$ は単位行列）。

$$\\begin{aligned} (1-\\lambda)^2 - 0.8^2 &= 0 \\\\ \\lambda &= 1 \\pm 0.8 = 1.8,\\ 0.2 \\end{aligned}$$

$R$ に $(1, 1)$ をかけると $(1.8, 1.8)$ で、向きはそのままで1.8倍です。長さを1にした $(1/\\sqrt{2},\\ 1/\\sqrt{2})$ が固有値1.8の固有ベクトルで、グラフの赤線（右上がり45度）の向きです。第1主成分スコア $z_1 = 0.71X_1 + 0.71X_2$ は2科目の点数の合計に比例し、その分散は $\\tfrac12(1 + 1 + 2 \\times 0.8) = 1.8$ で固有値と一致します。固有値0.2の固有ベクトル $(1/\\sqrt{2},\\ -1/\\sqrt{2})$ は灰色の破線の向きで、2科目の点数の差を表します。2つの向きは直交し、2つの主成分スコアの相関は0です。

---

### 2. いくつ残すか：寄与率と累積寄与率

主成分は変数の数だけ作れますが、残すのは生徒どうしの違いをよく表す最初の数個です。その目安が固有値の大きさです。固有値の和は元の変数の分散の合計（相関行列なら変数の数）に等しく、各固有値を和で割った**寄与率**は「全体のばらつきのうち、その主成分が受け持つ割合」です。行列の対角要素の和を**トレース**といい、「固有値の和＝トレース」と書くこともあります。

上の2変数では、固有値の和 $1.8 + 0.2 = 2$ に対して、第1主成分の寄与率は $1.8/2 = 90\\%$、第2主成分は 10% です。相関 $r$（0以上）を動かすと、第1主成分の寄与率は $(1+r)/2$ で変わります。

**4科目の例**：数学と理科の相関が 0.7、国語と英語が 0.6、文系と理系の組み合わせはどれも 0.3 とします。この相関行列の固有値（計算機で求める）を大きい順に並べ、寄与率と、最初から足した**累積寄与率**を添えたのが次の図です。

[[f-pca-scree]]

残す数の決め方は2つあり、この例ではどちらも2つです。

- **累積寄与率**が 70〜80% に届くまで残す（慣例の目安で、決まった値はありません）
- **カイザー基準**：固有値が1以上の主成分だけ残す。相関行列では元の変数1つの分散が1なので、「元の変数1つ分より多くのばらつきを受け持つ主成分」だけを残すことになります

---

### 3. 主成分が何を表すか：主成分負荷量

残した2つの主成分に名前を付けるには、各主成分と元の変数との相関を見ます。これが**主成分負荷量**です。相関行列から求めたとき、第 $k$ 主成分と変数 $j$ の負荷量は $\\sqrt{\\lambda_k}\\, a_{jk}$（$a_{jk}$ は第 $k$ 固有ベクトルの $j$ 番目の成分）です。分散共分散行列から求めたときは、これをさらに変数 $j$ の標準偏差で割ります。

[[f-pca-loading]]

固有ベクトルは向きを正負まるごと反対にしても固有ベクトルなので、負荷量の符号がすべて入れ替わっても同じ主成分です。読むときは、符号がそろう変数とそろわない変数の組み分けを見ます。

---

### 4. 単位がそろわないとき：相関行列を使う

身長（cm）と年収（円）を標準化せず、分散共分散行列で分析すると、年収の分散（標準偏差100万円なら $10^{12}$）が身長の分散（標準偏差6cmなら36）より桁違いに大きいので、第1主成分はほぼ年収だけの向きになり、寄与率はほぼ100%になります。身長を m で測れば分散は0.0036に縮むように、単位の選び方だけで結果が動くので、単位がそろわないときは標準化して**相関行列**で分析します。同じ単位で、ばらつきの大きさの違いにも意味があるときは、分散共分散行列のままでも使えます（満点が科目ごとに違う試験なら相関行列）。`,keyFormulas:[{label:`寄与率（第 j 主成分）`,formula:`\\text{寄与率}_j = \\frac{\\lambda_j}{\\sum_i \\lambda_i}`},{label:`第 k 主成分スコア`,formula:`z_k = a_{1k} X_1 + a_{2k} X_2 + \\cdots + a_{pk} X_p`}],interactiveType:`pca`,quiz:[{id:`q2-1`,question:`第1主成分の分散の大きさに対応する数学的指標は？`,options:[`平均値`,`固有値`,`トレース`,`逆行列`],correctAnswer:1,explanation:`分散共分散行列（または相関行列）を固有値分解すると $\\Sigma \\mathbf{a} = \\lambda \\mathbf{a}$ という式が得られます。この固有値 $\\lambda$ が、その主成分軸が保持する分散の大きさそのものです。第1固有値が最大なので、第1主成分が最も多くのばらつきを受け持ちます。トレースは全固有値の和であり、個々の主成分の分散ではありません。`},{id:`q2-2`,question:`各変数の単位が異なる場合、主成分分析を行う前に使用すべき行列は？`,options:[`正方行列`,`分散共分散行列`,`相関行列`,`単位行列`],correctAnswer:2,explanation:`身長（cm）と体重（kg）のように単位が異なる変数を混ぜると、分散が大きい変数が主成分を支配してしまいます。例えば身長を mm で測ると、分散が cm のときの100倍になり、体重（kg）の分散より桁違いに大きくなります。各変数を平均0・標準偏差1に標準化してから相関行列を使うと、単位に依存しない公平な比較ができます。単位がそろっている場合（例：複数の気温データ）は分散共分散行列でも構いません。`},{id:`q2-3`,question:`本文の4科目の例（固有値 2.25、1.05、0.40、0.30）で、累積寄与率 80% 以上を目安にすると、残す主成分はいくつか？`,options:[`1つ（56.3%）`,`2つ（82.5%）`,`3つ（92.5%）`,`4つ（100%）`],correctAnswer:1,explanation:`固有値の和は4なので、寄与率は順に 56.3%・26.2%・10.0%・7.5% です。最初から足すと 56.3% → 82.5% で、2つで 80% を超えます。4つ全部を残すと 100% ですが、変数の数が減らないので要約になりません。`},{id:`q2-4`,question:`各主成分同士の相関はいくらか？`,options:[`0`,`0.5`,`1`,`-1`],correctAnswer:0,explanation:`PCAは分散共分散行列の固有ベクトルを軸として変換するため、得られた主成分は互いに直交（数学的に垂直な方向）になります。固有ベクトルどうしは直交し、第 $j$・第 $k$ 主成分スコアの共分散は $\\lambda_k \\times$（2つの固有ベクトルの内積）$= 0$ となるので、主成分間の相関係数は0です（直交する向きならどれでも無相関になるわけではなく、固有ベクトルだから0になります）。これにより「重複した情報を持たない軸」として解釈でき、多重共線性の問題も生じません。`},{id:`q2-5`,question:`主成分負荷量とは何か？`,options:[`主成分の平均`,`主成分と元の変数の相関係数`,`主成分の二乗和`,`データの個数`],correctAnswer:1,explanation:`主成分負荷量は「第 $k$ 主成分と元の変数 $X_j$ の相関係数」で、相関行列から求めたときは $\\sqrt{\\lambda_k} \\cdot a_{jk}$（固有値の平方根 $\\times$ 固有ベクトルの成分）です。例えば第1主成分の負荷量が身長 $+0.8$・体重 $+0.7$ なら「第1主成分は体の大きさを表す軸」と解釈できます。固有ベクトル（係数）と混同しやすいので注意してください。`},{id:`q2-6`,question:`分散共分散行列のトレース（対角要素の和）と固有値の和の関係は？`,options:[`トレースの方が大きい`,`固有値の和の方が大きい`,`等しい`,`無関係`],correctAnswer:2,explanation:`行列のトレースは、固有ベクトルの向きに軸を取り直しても変わりません。分散共分散行列のトレースは「全変数の分散の合計」を表し、これは固有値の和と等しくなります。この性質を使って、各固有値を全固有値の和（＝トレース）で割ることで「その主成分の寄与率」が求まります。`},{id:`q2-7`,question:`PCAで主成分の重みを決めるとき、最大にする量は？`,options:[`平均`,`中央値`,`誤差`,`分散`],correctAnswer:3,explanation:`PCAの基本的な考え方は「元データをある方向の軸に写したとき、写した点のばらつき（分散）を最大化する方向を第1主成分軸とする」というものです。分散が大きい方向ほど、もとのデータの個体差（情報）をよく反映しています。第2主成分は「第1主成分と直交する制約のもとで、残りの分散を最大化する方向」として定まります。`},{id:`q2-8`,question:`固有値が 1 以上の主成分のみを採用する基準を何と呼ぶ？`,options:[`カイザー基準`,`エルボー法`,`AIC基準`,`スクリープロット法`],correctAnswer:0,explanation:`カイザー基準（Kaiser criterion）は「相関行列を使う場合、各標準化変数の分散は1なので、固有値1未満の主成分は元の変数1本よりも情報が少ない」という論理です。固有値 $\\geq 1$ の主成分だけを採用することで、情報量が元の1変数を上回る主成分のみを残します。ただしこれはあくまで目安で、本文の図のように固有値を大きい順に並べたグラフ（スクリープロット）や累積寄与率と合わせて判断します。`},{id:`q2-9`,question:`元の変数の線形結合で作られる、個々のデータの新しい座標値を何と呼ぶ？`,options:[`残差`,`主成分スコア`,`固有ベクトル`,`偏差`],correctAnswer:1,explanation:`主成分スコアは「各サンプルが主成分軸のどの位置にあるか」を示す値です。100人分のデータを2つの主成分にまとめた場合、各人に第1主成分スコア・第2主成分スコアの2つの値が割り当てられます。固有ベクトルは「軸の方向（係数）」であり、スコアは「その軸上のデータ点の座標値」です。スコアを散布図にプロットするとデータの構造が視覚化されます。`},{id:`q2-10`,question:`標準化した2変数の相関が $r = 0.6$ のとき、第1主成分の寄与率はどれか？`,options:[`60%`,`36%`,`40%`,`80%`],correctAnswer:3,explanation:`相関行列 $\\begin{pmatrix} 1 & 0.6 \\\\ 0.6 & 1 \\end{pmatrix}$ の固有値は $1 \\pm 0.6 = 1.6,\\ 0.4$ で、和は2です。第1主成分の寄与率は $1.6/2 = 80\\%$ で、本文の $(1+r)/2$ と一致します。60% は $r$、36% は $r^2$、40% は $1-r$ の値です。`}]},{id:`2.4-factor`,updatedAt:`2026-11-24`,title:`因子分析`,chapter:13,description:`アンケートの回答どうしの相関から、裏にある共通因子を探します。因子負荷量・共通性・回転の読み方と、主成分分析との違いを学びます。`,content:`💡 **このモジュールで学ぶこと**

性格アンケートで「人前で話せる」と「友人が多い」に高い点をつける人は、よく重なります。両方の裏に「外向性」という目に見えない共通の原因があると考えれば、この相関を説明できます。観測した変数どうしの相関から、裏にある共通の原因（**共通因子**）を探すのが因子分析です。読み終えると、次の3つができるようになります。

- 因子負荷量の表から共通性と独自分散を計算し、因子に名前を付けられる
- 回転で何が変わり何が変わらないかを言え、直交回転と斜交回転を選べる
- [主成分分析 (PCA)](/stats-pre1/2.2-pca/) との違いを、矢印の向きと扱う分散で説明できる

---

### 1. 因子分析のモデル

目に見えない外向性を式に入れるため、各観測変数を「共通因子の重み付きの和」と「その変数だけのばらつき」に分けて書きます。

$$x_j = \\lambda_{j1} F_1 + \\lambda_{j2} F_2 + \\cdots + \\lambda_{jm} F_m + u_j$$

- $x_j$：観測変数（アンケートの各回答。平均0・分散1に標準化しておく）
- $F_k$：**共通因子**（外向性など）。目に見えないので、平均0・分散1と約束する
- $\\lambda_{jk}$（ラムダ）：**因子負荷量**。因子 $k$ が1上がると $x_j$ がどれだけ上がるか
- $u_j$：**独自因子**。その変数だけのばらつき（測定の誤差も含む）で、因子とも互いとも無相関とする

因子が1つで、3つの質問に効く場面を矢印で描くと次のようになります。

[[f-factor-path]]

このモデルから、2つの変数の相関は負荷量の積（因子が複数なら因子ごとの積の和）になります。因子1つの図なら「人前で話せる」と「友人が多い」は $0.8 \\times 0.7 = 0.56$ です。因子分析は逆向きに、観測した相関の表から負荷量を推定します（主因子法や最尤法）。

---

### 2. 負荷量の表を読む：共通性と因子の名前

誠実性をたずねる質問を3つ足して6つにすると、相関行列の固有値は 2.39・1.54・0.68… で、1以上は2つです。そこで因子を2つにして推定した結果が次の表です（後で説明する直交回転をした後の値）。

| 質問 | 因子1 | 因子2 | 共通性 $h^2$ |
|---|---|---|---|
| 1 人前で話せる | **0.8** | 0.1 | 0.65 |
| 2 友人が多い | **0.7** | 0.2 | 0.53 |
| 3 パーティー好き | **0.6** | 0.0 | 0.36 |
| 4 計画的 | 0.1 | **0.7** | 0.50 |
| 5 約束を守る | 0.2 | **0.8** | 0.68 |
| 6 きれい好き | 0.0 | **0.5** | 0.25 |

- **共通性**：行の負荷量の2乗和 $h_j^2 = \\lambda_{j1}^2 + \\lambda_{j2}^2$。質問1なら $0.8^2 + 0.1^2 = 0.65$ で、分散1のうち65%を2つの因子で説明できる
- **独自分散**：残りの $\\psi_j = 1 - h_j^2$。質問6は0.75が独自分散で、因子ではあまり説明できない
- **名前を付ける**：列を縦に見て、絶対値がおよそ0.4以上の質問の共通点を探す。因子1は1〜3なので「外向性」、因子2は4〜6なので「誠実性」。2つの因子に0.4以上で負荷する質問（クロスローディング）は、どちらとも言えないので見直す

因子の数の決め方は[主成分分析](/stats-pre1/2.2-pca/)と同じで、固有値が1以上の数だけ残すのが**カイザー基準**、大きい順に並べた折れ線が平らになる手前までを残すのが**スクリープロット**です。

---

### 3. 因子回転：軸を回して名前を付けやすくする

推定した直後の負荷量（初期解）は、ふつう名前を付けにくい形をしています。表の6つの質問を、初期解の負荷量を座標とする点で描くと次のようになります（表の値は、回転後の点線の軸で測った座標です）。

[[f-factor-rotation]]

因子分析の解は1つに決まりません。点はそのままで軸だけを回しても、各点の原点からの距離（共通性）も、モデルが表す相関も変わらないからです。そこで、各質問がどれか1つの軸の近くに乗る向き（**単純構造**）を選びます。これが**因子回転**です。

- **直交回転（バリマックスなど）**：2本の軸を直角のまま回す。因子どうしの相関は0のままで、負荷量はそのまま変数と因子の相関として読める
- **斜交回転（プロマックスなど）**：軸どうしの角度も変えて、それぞれの点の集まりに合わせる。因子どうしの相関を許す。外向性と誠実性のように、現実の性格は互いに相関することが多いので、性格などを測る心理尺度ではこちらがよく使われる

---

### 4. 主成分分析との違い

主成分分析も、相関する変数を少数にまとめる手法でした。何が違うのか、第1節の矢印の図に主成分分析を並べます。

[[f-factor-vs-pca]]

主成分分析には独自因子 $u_j$ が無いので、各変数の分散を全部（標準化なら分散1を全部）説明しようとします。因子分析は共通性の部分だけを説明し、残りは独自因子に任せます。

| 観点 | 主成分分析 | 因子分析 |
|---|---|---|
| 矢印の向き | 変数 → 主成分 | 因子 → 変数 |
| 説明する分散 | 全部 | 共通性の部分だけ |
| 独自因子 $u_j$ | 置かない | 置く |
| 回転 | ふつうしない | 名前を付けるためにする |
| 目的 | 変数をまとめて減らす | 裏にある概念を見つける |

「変数を減らして指標を作りたい」なら主成分分析、「回答の裏にある概念を見つけたい」なら因子分析を使います。`,keyFormulas:[{label:`因子モデル`,formula:`x_j = \\lambda_{j1}F_1 + \\cdots + \\lambda_{jm}F_m + u_j`},{label:`共通性と独自分散`,formula:`h_j^2 = \\lambda_{j1}^2 + \\cdots + \\lambda_{jm}^2,\\quad \\psi_j = 1 - h_j^2`},{label:`モデルが表す相関`,formula:`r_{ij} = \\lambda_{i1}\\lambda_{j1} + \\cdots + \\lambda_{im}\\lambda_{jm}`}],quiz:[{id:`f1-1`,question:`因子が2つのモデルで、ある質問の因子負荷量が因子1に 0.6、因子2に 0.3 でした。この質問の共通性は？`,options:[`0.90`,`0.45`,`0.36`,`0.09`],correctAnswer:1,explanation:`共通性は負荷量の2乗和で、$0.6^2 + 0.3^2 = 0.36 + 0.09 = 0.45$ です。標準化した回答の分散1のうち45%を2つの因子で説明でき、残りの $1 - 0.45 = 0.55$ が独自分散です。0.90 は2乗せずに足した値です。`},{id:`f1-2`,question:`変数を標準化し、直交回転をしたとき、因子負荷量 $\\lambda_{jk}$ は何と一致するか？`,options:[`因子 $k$ が持つ固有値の大きさ`,`変数 $j$ の観測値の平均`,`変数 $j$ と因子 $k$ の相関`,`変数 $j$ だけに固有の分散`],correctAnswer:2,explanation:`$x_j = \\lambda_{j1}F_1 + \\cdots + u_j$ で、因子の分散が1、因子どうしと独自因子が無相関なら、$x_j$ と $F_k$ の共分散は $\\lambda_{jk}$ だけが残り、それが相関になります。だから負荷量はおよそ $-1$ から $1$ の値をとり、2乗すると因子 $k$ で説明できる割合になります。斜交回転では因子どうしが相関するので、この一致は崩れます。`},{id:`f1-3`,question:`ある質問の共通性が 0.25 でした。独自分散はいくらか？`,options:[`0.25`,`0.50`,`0.75`,`0.0625`],correctAnswer:2,explanation:`標準化した変数の分散1は、共通性 $h_j^2$ と独自分散 $\\psi_j$ に分かれます。$\\psi_j = 1 - 0.25 = 0.75$ です。独自分散が大きい質問は、因子ではあまり説明できず、その質問だけのばらつき（測定の誤差を含む）が大きいことを表します。`},{id:`f1-4`,question:`因子が1つのモデルで、2つの質問の因子負荷量が 0.8 と 0.7 でした。モデルが表す2つの質問の相関は？`,options:[`0.15`,`0.56`,`0.75`,`1.50`],correctAnswer:1,explanation:`$x_1 = 0.8F + u_1$、$x_2 = 0.7F + u_2$ で、$F$ の分散が1、$u_1, u_2$ が $F$ とも互いとも無相関なら、共分散は $0.8 \\times 0.7 \\times 1 = 0.56$ です。標準化しているので、これがそのまま相関です。2つの質問が相関するのは、同じ因子から矢印を受けているからです。`},{id:`f1-5`,question:`バリマックス回転の説明として正しいものは？`,options:[`軸の角度も変えて、因子どうしの相関を許す`,`共通性ができるだけ大きくなる向きに回す`,`固有値が1以上の因子だけを残して回す`,`軸を直角のまま回し、単純構造に近づける`],correctAnswer:3,explanation:`バリマックス回転は直交回転の代表で、各質問がどれか1つの因子に大きく、ほかの因子には0に近く負荷する形（単純構造）を目指します。軸は直角のままなので因子どうしの相関は0です。軸の角度を変えるのは斜交回転です。回転では点が動かないので、共通性は変わりません。`},{id:`f1-6`,question:`因子回転をしても変わらないものは？`,options:[`各質問の共通性`,`各質問の因子負荷量`,`因子の名前の付けやすさ`,`各質問の負荷量の符号`],correctAnswer:0,explanation:`負荷量を座標とする点で描くと、回転は点を動かさずに軸だけを回す操作です。各点の座標（負荷量）は変わりますが、原点からの距離の2乗である共通性は変わりません。モデルが表す相関も同じなので、回転は「データの説明力を保ったまま、読みやすい軸を選ぶ」操作です。`},{id:`f1-7`,question:`プロマックス回転がバリマックス回転と違う点は？`,options:[`共通性を1にそろえる`,`固有値の大きさを変える`,`因子の数を自動で決める`,`因子どうしの相関を許す`],correctAnswer:3,explanation:`プロマックス回転は斜交回転で、軸どうしの角度も変えて点の集まりに合わせ、因子どうしの相関を許します。外向性と誠実性のように現実の性格は互いに相関することが多いので、心理尺度ではよく使われます。因子が相関するので、負荷量を変数と因子の相関としてそのまま読むことはできなくなります。`},{id:`f1-8`,question:`因子分析と主成分分析の違いとして正しいものは？`,options:[`因子分析は変数の数が観測の数より多いときにだけ使う手法である`,`因子分析は独自因子を置き、共通性の部分だけを説明する`,`因子分析は相関ではなく、グループの平均の差を分析する`,`因子分析は回転をしないので、解が1つに決まる`],correctAnswer:1,explanation:`主成分分析は変数を合成して主成分を作るので、独自因子を置かず、各変数の分散を全部説明しようとします。因子分析は因子から変数へ矢印が向くモデルで、各変数の分散を共通性と独自分散に分け、共通性の部分だけを因子で説明します。因子分析の解は回転で変わるので、1つには決まりません。`},{id:`f1-9`,question:`相関行列の固有値が1以上の数だけ因子を残す基準を何と呼ぶか？`,options:[`バリマックス基準`,`AIC 基準`,`カイザー基準`,`エルボー基準`],correctAnswer:2,explanation:`カイザー基準は、標準化した変数1つの分散が1なので、固有値（その向きの主成分が受け持つ分散）が1に満たない向きは変数1つ分にも及ばない、という考えに立ちます。固有値を大きい順に並べた折れ線（スクリープロット）が平らになる手前までを残す方法と合わせて、最後は因子に名前が付けられるかで決めます。`},{id:`f1-10`,question:`因子分析が主に使われる目的は？`,options:[`複数のグループの平均の差をまとめて検定する`,`目的変数を説明変数から予測する式を作る`,`時系列データから将来の値を予測する`,`観測変数の裏にある共通の原因（因子）を見つける`],correctAnswer:3,explanation:`因子分析は、変数どうしの相関を少数の共通因子で説明し、アンケートやテストの裏にある概念（外向性・誠実性など）を見つけるために使います。想定した因子の構造がデータに合うかを確かめる使い方（確認的因子分析）は、[共分散構造分析](/stats-pre1/2.7b-cca-sem/)の測定の部分として扱います。`}]},{id:`2.7-multivariate`,updatedAt:`2026-11-25`,title:`多次元尺度法と対応分析`,chapter:13,description:`距離の表から配置を求める多次元尺度法と、分割表を1枚の図にする対応分析（全慣性・寄与率）を、都市の距離と年代×飲み物の数値例で学びます。数量化 I〜IV 類との対応も整理します。`,content:`💡 **このモジュールで学ぶこと**

「都市どうしの距離の表から、地図を描き直せるか？」「年代と好きな飲み物の分割表を、1枚の図で見たい」[主成分分析](/stats-pre1/2.2-pca/)が変数の値から軸を作るのに対し、このモジュールの2つの手法は、対象どうしの距離や分割表の度数から、対象やカテゴリを平面に配置します。読み終えると、次の3つができるようになります。

1. 多次元尺度法が距離の表から配置を求める手法だと説明でき、メトリックとノンメトリックを区別できる
2. 分割表の行プロフィールと全慣性を計算し、対応分析の図を読める
3. 数量化 I〜IV 類が、どの多変量解析に対応するかを言える

2組の変数の関連を測る正準相関分析と、直接測れない概念を含むモデルを扱う共分散構造分析は、[正準相関分析と共分散構造分析](/stats-pre1/2.7b-cca-sem/)で扱います。
---

### 1. 多次元尺度法

「東京・名古屋・大阪・福岡の間の距離だけから、地図上の位置関係を再現できるか？」に答えるのが**多次元尺度法**（MDS: Multidimensional Scaling）です。入力は対象どうしの**非類似度**（距離のように、似ていないほど大きい数）の表で、その距離をなるべく保つ低次元（通常2次元）の座標を出力します。

入力にするのは、次の6個の距離（km、球面上の最短距離）だけです。

| | 名古屋 | 大阪 | 福岡 |
|---|---|---|---|
| 東京 | 258 | 396 | 881 |
| 名古屋 | | 140 | 623 |
| 大阪 | | | 485 |

[[f-mds]]

距離だけから座標が出るのは、次の3段の計算によります。距離が平面上の点どうしの距離なら、元の配置を回転と反転を除いてそのまま取り戻せます。

[[f-mds-steps]]

この計算（古典的MDS）のように距離を数値として使うのが**メトリックMDS**です。似ている度合いを人に評定してもらったデータのように、数値の間隔は当てにならないが大小は信頼できるときは、**ノンメトリックMDS**を使います。「$i$ と $j$ は $i$ と $k$ より近い」という大小の順序だけを保つ配置を探し、順序の崩れを**ストレス**という値で測って、それが小さくなるように点を動かします。

分割表には距離の表がありませんが、年代ごとの割合の違いを距離とみなせば、同じように平面に配置できます。それが対応分析です。

---

### 2. 対応分析

**対応分析**（Correspondence Analysis）は、分割表の行のカテゴリ（年代）と列のカテゴリ（飲み物）を同じ平面に置き、どの年代にどの飲み物が多いかを1枚の図で見せます。主成分分析のカテゴリデータ版です。

**数値例**：240人に年代と好きな飲み物を聞いた架空のデータです。各年代80人ずつで、次の分割表になりました。

| | コーヒー | 紅茶 | 緑茶 | ジュース |
| --- | --- | --- | --- | --- |
| 20代 | 30 | 10 | 5 | 35 |
| 40代 | 25 | 25 | 20 | 10 |
| 60代 | 10 | 20 | 45 | 5 |

人数のままでは傾向が読みにくいので、各年代の中での割合（**行プロフィール**）を帯にします。

[[f-ca-profile]]

この破線からのずれ（プロフィールの違い）を、人数に直して測ります。独立なら入るはずの人数（期待度数 $E$）は、20代のコーヒーなら、コーヒーを選んだ65人を年代の人数の比で分けた $80 \\times 65/240 \\approx 21.7$ 人です。

実際の人数 $O$ との差を、[検定の実践：相関と適合度](/stats-pre1/1.20-testing-applied/)の適合度検定と同じ式 $\\chi^2 = \\sum (O-E)^2/E$ で12マス分足すと、$\\chi^2 = 82.4$ です（これで独立かどうかを確かめる方法は[分割表の解析](/stats-pre1/3.4-contingency/)で学びます）。

これを人数 $n=240$ で割った $0.343$ を**全慣性**と呼び、人数によらず「独立からどれだけずれているか」を表します。対応分析は、この全慣性を軸ごとに振り分ける手法です。3つの年代の点は1枚の平面に乗り（4つの飲み物の点なら3次元）、少ない方で決まるので、軸の数は $\\min(3,4)-1=2$ 本までで、第1軸が $0.307$（**寄与率** 89.6%）、第2軸が $0.036$（10.4%）を受け持ちます。

[[f-ca]]

図の読み方は次のとおりです。

- 第1軸は左の「20代・ジュース」から右の「60代・緑茶」への並びです。20代はジュースとコーヒー、60代は緑茶と同じ方向にあります
- 第2軸は、40代と紅茶を、両端の年代から切り離す方向です。40代は第1軸の両端（20代・60代）のどちらにも寄らず、紅茶と同じ方向に出ます
- 年代（四角）どうし、飲み物（丸）どうしの距離は、行や列のプロフィールの似かたを表します。四角と丸の距離そのものは厳密には比べられないので、「原点から見てどちらの方向にあるか」で読みます

---

### 3. 数量化 I〜IV 類

アンケートの「はい・いいえ」や選んだ選択肢のように、データがカテゴリだけだと、数値を前提にした回帰や判別はそのままでは使えません。**数量化法**は林知己夫が考案した日本発の手法群で、カテゴリに数値を割り当て（数量化し）、量的なデータと同じ多変量解析を行います。データの形で4つに分かれます。

| 類 | 使うデータ | 対応する手法 |
|---|---|---|
| I | 量的な目的変数と、カテゴリの説明変数 | 重回帰分析 |
| II | グループ（カテゴリ）の目的変数と、カテゴリの説明変数 | 判別分析（グループを分ける規則を作る。[判別分析](/stats-pre1/2.3-discriminant/)） |
| III | 目的変数のない、カテゴリの回答パターン（人×選択肢の0と1の表を分割表とみなす） | 対応分析 |
| IV | 対象どうしの似ている度合い（親近性）の表 | 多次元尺度法 |

🎯 **つまずきやすい点**：IV類は、似たもの同士をグループに分ける[クラスター分析](/stats-pre1/2.5-clustering/)ではなく、多次元尺度法に対応します。どちらも似ている度合いを使いますが、IV類はグループに分けず、第1節の地図のように平面上の位置を求めます。
`,keyFormulas:[{label:`全慣性`,formula:`\\text{全慣性} = \\dfrac{\\chi^2}{n}`},{label:`対応分析の軸の数（r 行 c 列）`,formula:`\\min(r,\\, c) - 1`}],quiz:[{id:`mv1-1`,question:`多次元尺度法（MDS）の入力と出力を正しく説明したものはどれか？`,options:[`対象間の非類似度（距離）行列を入力し、低次元の座標を出力する`,`ラベル付きデータを入力し分類規則を出力する`,`時系列データを入力し将来の値の予測を出力する`,`変数の共分散行列を入力し因子を出力する`],correctAnswer:0,explanation:`MDSは対象間の非類似度（距離）行列を入力とし、距離関係を保ちながら低次元（通常2次元）の座標を出力します。主成分分析が「変数をまとめて軸を減らす」のに対し、MDSは「対象間の距離を保って軸を減らす」手法です。`},{id:`mv1-3`,question:`対応分析（Correspondence Analysis）が主に使われるデータの種類はどれか？`,options:[`二値目的変数のデータ`,`連続変数の相関行列`,`カテゴリ変数の分割表`,`時系列データ`],correctAnswer:2,explanation:`対応分析は2元分割表（行・列がカテゴリ）のデータを低次元空間に可視化する手法です。「どの行カテゴリとどの列カテゴリが関連しているか」を散布図のように表示します。`},{id:`mv1-6`,question:`ノンメトリックMDSが入力として使う情報はどれか？`,options:[`対象間の距離の数値そのもの`,`対象間の距離の大小関係（順位）だけ`,`各対象の変数の値の平均`,`対象を分けるグループのラベル`],correctAnswer:1,explanation:`ノンメトリックMDSは「$i$ と $j$ の距離は $i$ と $k$ の距離より小さい」といった順序情報だけを使い、その順序を保つ配置を探します。距離の数値を使うのがメトリックMDSです。アンケートの類似度評定のように、数値の間隔に自信がないデータで使われます。`},{id:`mv1-8`,question:`数量化I類が対応する分析はどれか？`,options:[`分割表の可視化`,`クラスター分析`,`カテゴリ変数をもつ判別分析`,`カテゴリ変数をもつ重回帰分析`],correctAnswer:3,explanation:`数量化I類は、量的な目的変数をカテゴリの説明変数で予測する、重回帰分析に対応します。II類は判別分析、III類は対応分析、IV類は多次元尺度法に対応します。`},{id:`mv1-10`,question:`「年代（5区分）と好きな飲料（6種類）の分割表を、1枚の散布図で見たい」ときに最も適した手法はどれか？`,options:[`共分散構造分析`,`正準相関分析`,`対応分析`,`ロジスティック回帰`],correctAnswer:2,explanation:`行も列もカテゴリの分割表を、行と列を同じ平面に置いて「原点から見て同じ方向の行と列は関連が強い」と読むのが対応分析です。正準相関分析は量的変数の2群、共分散構造分析は直接測れない概念を含む因果モデルの検証が目的で、どちらも分割表の可視化には向きません。`},{id:`mv1-11`,question:`主成分分析と比べたときの、多次元尺度法の特徴として正しいものはどれか？`,options:[`変数の値の分散が最大になる方向を探し、その方向を新しい軸として選んで並べる`,`変数の値を使わず、対象どうしの距離（非類似度）だけから配置を求める`,`ラベルの付いたデータから、グループを分ける規則を作る`,`観測できない因子を仮定して、変数の相関を説明する`],correctAnswer:1,explanation:`主成分分析は変数の値から、分散が最大になる軸を作ります。多次元尺度法の入力は対象どうしの距離の表だけで、その距離をなるべく保つように対象を平面に配置します。グループを分ける規則を作るのは判別分析、因子を仮定するのは因子分析です。`},{id:`mv1-12`,question:`本文の年代×飲み物の分割表（240人）で、独立性の $\\chi^2$ は 82.4 だった。全慣性はいくつか？`,options:[`82.4`,`0.307`,`0.896`,`0.343`],correctAnswer:3,explanation:`全慣性は $\\chi^2$ を人数で割った値で、$82.4 / 240 = 0.343$ です。人数によらず、独立からどれだけずれているかを表します。0.307 は第1軸が受け持つ分で、$0.3074 / 0.3432 = 89.6\\%$（丸める前の値）が第1軸の寄与率です。`},{id:`mv1-13`,question:`4行×6列の分割表に対応分析を当てはめると、軸は最大で何本とれるか？`,options:[`3本`,`4本`,`6本`,`23本`],correctAnswer:0,explanation:`軸の数は $\\min(\\text{行の数}, \\text{列の数}) - 1$ で、$\\min(4, 6) - 1 = 3$ 本です。本文の3行×4列の表では $\\min(3, 4) - 1 = 2$ 本でした。`},{id:`mv1-14`,question:`対応分析の図で、行カテゴリ（四角）と列カテゴリ（丸）の位置関係はどう読むか？`,options:[`四角と丸の距離をそのまま比べ、近いほど度数が多いと読む`,`原点から見て同じ方向にある四角と丸は、関連が強いと読む`,`四角どうしの距離だけが意味を持ち、丸の位置は読まない`,`四角と丸が重なったときだけ、関連があると読む`],correctAnswer:1,explanation:`四角どうし、丸どうしの距離は、プロフィールの似かたを表します。四角と丸の距離そのものは厳密には比べられないので、原点から見てどちらの方向にあるかで関連を読みます。本文の図で、20代がジュースとコーヒーの方向、60代が緑茶の方向にあるのがその例です。`},{id:`mv1-15`,question:`数量化 IV 類が対応する多変量解析はどれか？`,options:[`クラスター分析`,`判別分析`,`多次元尺度法`,`対応分析`],correctAnswer:2,explanation:`IV 類は、対象どうしの似ている度合い（親近性）の表から、似たものが近くに来るように対象を平面に配置します。距離の表から配置を求める多次元尺度法と同じ考え方です。似ている度合いを使う点はクラスター分析と同じですが、グループには分けません。I 類は重回帰分析、II 類は判別分析、III 類は対応分析に対応します。`}]},{id:`2.7b-cca-sem`,updatedAt:`2026-11-14`,title:`正準相関分析と共分散構造分析`,chapter:13,description:`2組の変数の関連を最大にする正準相関分析と、潜在変数を含む因果モデルを検証する共分散構造分析を学び、対応分析を含めた3つの手法の使い分けを整理します。`,content:`💡 **このモジュールで学ぶこと**

「理系科目の成績と文系科目の成績は、全体としてどれくらい関連しているか？」「学力という見えない概念を、複数のテスト得点で測るモデルを作りたい」このモジュールでは、2組の変数の関連を測る正準相関分析と、直接測れない概念（潜在変数）を含む関係をモデル化する共分散構造分析を学びます。読み終えると、次の3つができるようになります。

1. 対称な例で正準相関係数を求め、正準変数の意味を読める
2. 共分散構造分析の測定モデル・構造モデル・パス図・適合度指標を説明できる
3. 正準相関分析・対応分析・共分散構造分析を、データの型と目的で使い分けられる
---

### 1. 正準相関分析

「数学・理科の成績（変数セット$X$）と国語・英語の成績（変数セット$Y$）は全体としてどれだけ関連しているか？」これを答えるのが**正準相関分析**（Canonical Correlation Analysis）です。

2組の変数セット $\\mathbf{X}$（$p$ 変数）と $\\mathbf{Y}$（$q$ 変数）に対して、**正準変数**の組 $(U_k, V_k)$ を：

$$U_k = \\mathbf{a}_k^\\top \\mathbf{X}, \\quad V_k = \\mathbf{b}_k^\\top \\mathbf{Y}$$

$U_k$ と $V_k$ の相関（**正準相関係数** $\\rho_k^*$）が最大になるように $\\mathbf{a}_k, \\mathbf{b}_k$ を選びます。

$\\min(p, q)$ 組の正準変数の組が求まり、各組の正準変数は前の組の正準変数と無相関になります。

**数値例**：数学・理科（$X_1, X_2$）と国語・英語（$Y_1, Y_2$）の得点を標準化し、相関が次のとおりだったとします（架空の値です）。

| 組 | 相関 |
| --- | --- |
| 数学と理科 | $0.6$ |
| 国語と英語 | $0.5$ |
| 数学と国語、理科と英語 | $0.4$ |
| 数学と英語、理科と国語 | $0.3$ |

$X$ と $Y$ の間の相関は、どの科目の対を取っても最大 $0.4$ です。この表は数学と理科、国語と英語を入れ替えても同じ形です。このように対称な例では、相関が最大になるのは各組の合計点どうし（$U_1\\propto X_1+X_2$、$V_1\\propto Y_1+Y_2$）で、相関は $\\rho_1^* = \\dfrac{0.4+0.3}{\\sqrt{(1+0.6)(1+0.5)}} \\approx 0.45$ に上がります。理系の総合力と文系の総合力のあいだの関連を、個々の科目よりよく捉えているわけです。第2の組は、差の得点（$U_2\\propto X_1-X_2$、$V_2\\propto Y_1-Y_2$）で、$\\rho_2^* = \\dfrac{0.4-0.3}{\\sqrt{(1-0.6)(1-0.5)}} \\approx 0.22$ です。意味は「数学寄りか理科寄りか」と「国語寄りか英語寄りか」の対応で、第1の組と無相関になります。$\\min(p,q)=2$ なので、組はここまでです。

⚠️ **よくある誤解**：「正準相関分析は重回帰分析の多変量版で、$X$ から $Y$ を予測する手法」と思いがちですが、誤りです。**正準相関分析は $X$ と $Y$ について対称な手法**で、「$X$ から $Y$ を予測する」のではなく「$X$ と $Y$ の間でもっとも相関が高い線形結合のペア $(U_k, V_k)$ を探す」分析です。$X$ と $Y$ を入れ替えても同じ正準相関係数 $\\rho_k^*$ が得られます。一方、重回帰では「説明変数 → 目的変数」の方向が固定されているため、変数の役割を入れ替えると結果が変わります。

正準相関分析は、測った変数どうししか扱えません。次は、直接測れない概念（学力など）を含む関係を扱う手法です。

---

### 2. 共分散構造分析（SEM）

「学力（潜在変数）は語彙力・読解力・計算力（観測変数）で測られる」このような「観測できない概念（潜在変数）」を含む因果関係をモデル化するのが**共分散構造分析**（SEM: Structural Equation Modeling）です。

SEM は2つの部分からなります。潜在変数とそれを測る観測変数を結ぶ**測定モデル**（[因子分析](/stats-pre1/2.4-factor/)と同じ形）と、潜在変数どうしを結ぶ**構造モデル**（回帰のつながり）です。観測変数を四角、潜在変数を楕円で描き、矢印で結んだ図を**パス図**と呼びます。

[[f-sem-path]]

矢印の横の数字は**パス係数**（変数を標準化した値）で、原因が1標準偏差増えたとき結果が何標準偏差増えるかを表します。矢印に沿って掛けると、2つの観測変数の相関がモデルから決まります（因子分析の $r_{ij}=\\lambda_i\\lambda_j$ と同じ考え方）。

名前の「共分散構造」はここから来ます。モデルが表す共分散（相関）の表をデータの共分散の表と比べ、ずれが小さいほどモデルがデータに合うと判断します。ずれの測り方が適合度指標で、$\\chi^2$ 検定（帰無仮説は「モデルが正しい」なので、P値が大きいほど良い）、CFI（比較適合指標。1に近いほど良く、0.95以上が目安）、RMSEA（二乗平均平方根近似誤差。0に近いほど良く、0.05以下が目安）などを使います。

🎯 **つまずきやすい点**：SEMでは「因果」は理論から来ます。矢印の向きはデータから決まるのではなく、研究者の理論的仮説を反映します。

---

### 3. 3手法の使い分け（正準相関・対応分析・SEM）

正準相関分析・共分散構造分析と、[多次元尺度法と対応分析](/stats-pre1/2.7-multivariate/)で扱った対応分析の3つは「多くの変数の関係を要約する」という共通点がありますが、扱うデータ型と目的が異なります。

🎯 **押さえどころ：3手法の比較表**

|  | CCA | 対応分析 | SEM |
|---|---|---|---|
| データ型 | 量的変数（2セット） | カテゴリ変数（分割表） | 量的変数（潜在変数を含む） |
| 目的 | 2組の変数の間で相関が最大の組を探す | カテゴリ間の関連を可視化 | 因果モデル全体の検証 |
| 例 | 理系科目と文系科目 | 年代と好きな飲み物 | 学習意欲から学力へ |
| 出力 | 正準変数ペアと正準相関係数 | 行と列を同じ平面に置いた散布図 | パス係数・適合度指標（CFI・RMSEA 等） |
| 進め方 | 構造を探す | 構造を探す | 主に仮説を確かめる |

💡 **判断の目安**：データが量的か質的かでまず CCA・SEM と対応分析を分け、量的の場合「単に関連の強さを見たい」なら CCA、「因果構造を検証したい」なら SEM と進むと迷いません。
`,keyFormulas:[{label:`正準相関変数`,formula:`U_k = \\mathbf{a}_k^\\top \\mathbf{X},\\quad V_k = \\mathbf{b}_k^\\top \\mathbf{Y}`},{label:`正準変数の組の数`,formula:`\\min(p,\\, q)`}],quiz:[{id:`mv1-2`,question:`正準相関分析が答える問いはどれか？`,options:[`1組の変数セットの内部の主成分を見つける`,`2組の変数セット間の最大相関を見つける`,`変数をカテゴリに分類する`,`1変数を複数変数で予測する`],correctAnswer:1,explanation:`正準相関分析は2組の変数セット（$\\mathbf{X}$ と $\\mathbf{Y}$）の間の関係を、相関が最大になる線形結合（正準変数 $U, V$）のペアとして見つけます。「両セットが全体としてどれほど関連するか」を捉えます。`},{id:`mv1-4`,question:`共分散構造分析（SEM）の「潜在変数」とは何か？`,options:[`欠測している変数`,`カテゴリ変数を数値化したもの`,`観測されるが誤差を含む変数`,`直接観測できない理論的概念（観測変数で測定される）`],correctAnswer:3,explanation:`潜在変数（latent variable）は「学力」「知能」「満足度」のように直接測れない理論的概念です。複数の観測変数（テスト得点など）を通じて間接的に測定されます。因子分析の因子も潜在変数の一種です。`},{id:`mv1-5`,question:`SEMのパス図において楕円で表されるのはどれか？`,options:[`潜在変数`,`適合度指標`,`共分散の矢印`,`観測変数`],correctAnswer:0,explanation:`SEMのパス図では四角が観測変数（直接測定可能）、楕円が潜在変数（観測不可）、矢印が因果・回帰の方向、両頭矢印が共分散・相関を表します。`},{id:`mv1-7`,question:`正準相関分析で、$\\mathbf{X}$ と $\\mathbf{Y}$ の役割を入れ替えたときの結果として正しいものはどれか？`,options:[`正準相関係数は変わらない`,`正準相関係数は逆数になる`,`$\\mathbf{Y}$ を目的変数とみなすため係数が変わる`,`第1正準相関だけが変わる`],correctAnswer:0,explanation:`正準相関分析は $\\mathbf{X}$ と $\\mathbf{Y}$ について対称な手法で、どちらを先に置いても同じ正準相関係数 $\\rho_k^*$ が得られます（重みベクトル $\\mathbf{a}_k, \\mathbf{b}_k$ の役割が入れ替わるだけです）。「$\\mathbf{X}$ から $\\mathbf{Y}$ を予測する」重回帰とはここが違います。`},{id:`mv1-9`,question:`SEMにおいて「モデルの適合度」を評価する指標として誤っているものはどれか？`,options:[`AUC（1に近いほど良い）`,`$\\chi^2$ 値（小さいほど良い）`,`CFI（比較適合指標、1に近いほど良い）`,`RMSEA（小さいほど良い、0.05以下が目安）`],correctAnswer:0,explanation:`AUCは分類モデル（ROC曲線）の評価指標でSEMには使いません。SEMでは、モデルが表す共分散とデータの共分散のずれを測る $\\chi^2$ 検定（帰無仮説は「モデルが正しい」）、CFI（$0.95$ 以上が目安）、RMSEA（$0.05$ 以下が良好）などを使います。`},{id:`mv1-16`,question:`本文の例で、数学と理科の相関が 0.6、国語と英語が 0.5、理系と文系の科目の相関が 0.4 と 0.3 のとき、合計点どうしの第1正準相関 $\\rho_1^* = (0.4+0.3)/\\sqrt{(1+0.6)(1+0.5)}$ はおよそいくつか？`,options:[`0.40`,`0.70`,`0.45`,`0.22`],correctAnswer:2,explanation:`$0.7 / \\sqrt{1.6 \\times 1.5} = 0.7 / 1.55 \\approx 0.45$ です。どの1組の科目の相関（最大 0.4）よりも大きくなります。0.22 は差の得点どうしの第2正準相関です。`},{id:`mv1-17`,question:`変数セット $\\mathbf{X}$ が3変数、$\\mathbf{Y}$ が5変数のとき、正準変数の組は最大でいくつ求まるか？`,options:[`15組`,`5組`,`3組`,`8組`],correctAnswer:2,explanation:`正準変数の組は $\\min(p, q)$ 組まで求まり、$\\min(3, 5) = 3$ 組です。各組は前の組と無相関になるように選ばれます。`},{id:`mv1-18`,question:`共分散構造分析の「測定モデル」が表すものはどれか？`,options:[`潜在変数どうしの因果関係`,`潜在変数と、それを測る観測変数の関係`,`モデルがデータにどれだけ合うかの指標`,`観測変数どうしの相関係数の表`],correctAnswer:1,explanation:`測定モデルは因子分析の部分で、「学力」のような潜在変数が、語彙力・読解力などの観測変数にどう表れるかを表します。潜在変数どうしの因果関係は構造モデル（潜在変数どうしの回帰の部分）です。`},{id:`mv1-19`,question:`共分散構造分析のパス図で、矢印の向きは何によって決まるか？`,options:[`データの相関が大きい方から小さい方へ、自動的に決まる`,`観測変数から潜在変数へ、いつも同じ向きに決まる`,`適合度が最も良くなる向きを、ソフトウェアが選ぶ`,`研究者が理論にもとづいて仮説として決める`],correctAnswer:3,explanation:`矢印の向き（因果の方向）はデータから決まるのではなく、研究者の理論的な仮説を表します。共分散構造分析は、その仮説のモデルがデータと矛盾しないかを、適合度で確かめる確認的な手法です。`},{id:`mv1-21`,question:`パス図で、学習意欲から自習時間へ 0.8、学習意欲から学力へ 0.5、学力から語彙へ 0.8 の矢印があるとき、モデルが表す自習時間と語彙の相関は？`,options:[`0.32`,`2.1`,`0.5`,`0.64`],correctAnswer:0,explanation:`自習時間と語彙は、学習意欲→学力の矢印を通ってつながるので、経路の係数を掛けて $0.8 \\times 0.5 \\times 0.8 = 0.32$ です。共分散構造分析は、こうしてモデルから決まる相関をデータの相関と比べて、当てはまりを確かめます。2.1 は足した値、0.64 は 0.5 の矢印を飛ばした値です。`}]},{id:`2.3-discriminant`,updatedAt:`2026-11-25`,title:`判別分析：マハラノビス距離と判別の評価`,chapter:14,description:`グループの分かったデータからフィッシャーの線形判別で規則を作り、マハラノビス距離で振り分け、混同行列と ROC 曲線で評価します。`,content:`💡 **このモジュールでできるようになること**

「このメールはスパムか？」「この患者はどの病気か？」のように、グループの分かっているデータから規則を作り、新しいデータがどのグループに属するかを決めるのが**判別分析**です。読み終えると、次の3つができるようになります。

1. 2群を最もよく分ける向き（フィッシャーの線形判別）を求め、新しいデータを振り分けられる
2. 相関のあるデータで、マハラノビス距離を使って新しい点をより近い群に振り分けられる
3. 混同行列から再現率と適合率を求め、ROC 曲線と AUC で判別の良さを評価できる

---

### 1. 線形判別分析（LDA）の仕組み

メールを「無料」の出現回数とリンク数の2つで表したとします。2つの値を重みを付けて足し、1つの得点（判別得点）にして、閾値より大きければスパムと判定したい。どんな重み（向き）で足せば、2群の得点がいちばん重ならないでしょうか。

[[f-lda]]

フィッシャーの答えは、各点を向き $w$ の軸に落とした得点 $z = w^{\\top}x$（$^{\\top}$ は転置。縦の並びを横にする）について、「2群の平均の差 ÷ 群の中のばらつき」が最大になる $w$ を選ぶことです（**フィッシャーの線形判別規準**）。答えは次の式になります。

$$w = S_W^{-1}(\\mu_1 - \\mu_2)$$

- $\\mu_1, \\mu_2$：各グループの平均ベクトル。$\\mu_1 - \\mu_2$ だけを向きにすると、図の灰の破線に垂直な向き
- $S_W$：グループ内の分散共分散行列（両群に共通の広がり）。逆行列 $S_W^{-1}$（行列の「割り算」）をかけると、ばらつきの小さい向きの差が重く見られ、向きが図の赤の境界に垂直な向きへ回る
- 新しいデータは得点 $z$ を、2つの平均の得点の中点（閾値）と比べて振り分ける

相関を動かして、境界の傾きがどう変わるかを確かめてください。
[[interactive:outlier]]

---

### 2. マハラノビス距離で振り分ける

第1節の境界を「どちらの群に近いか」で言い直します。第1節の楕円の中では、平均から同じだけ離れた点でも、長い向きにずれた点はよくある位置で、短い向きにずれた点はめったに無い位置です。この違いを測るのが、[多変量正規分布](/stats-pre1/1.9-multivariate/)で学んだ**マハラノビス距離**です。行列で書くと次の式です。

$$D^2(\\mathbf{x}) = (\\mathbf{x} - \\boldsymbol{\\mu})^{\\top} \\Sigma^{-1} (\\mathbf{x} - \\boldsymbol{\\mu})$$

- $\\Sigma$：分散共分散行列（第1節の $S_W$。標準偏差 $\\sigma$ とは別）
- $\\Sigma$ が単位行列（相関0・分散1）なら、ふつうの直線距離（ユークリッド距離）の2乗と同じ

判別では、新しい点をマハラノビス距離が小さい方の群に振り分けます。2群が同じ $\\Sigma$ をもつとき、2つの距離が等しくなる点は直線に並び、第1節の LDA の境界（赤）と一致します。第1節の図の楕円は、各群の平均からマハラノビス距離が等しい点を結んだ線です。

🎯 **押さえどころ：距離で振り分けてよい理由と、ロジスティック回帰との違い**
- **判別分析**：各群が共通の $\\Sigma$ の多変量正規分布に従い、2群の事前確率（全体に占める割合）が等しいなら、マハラノビス距離の小さい群＝密度の高い群で、この規則の誤りが最も少ない
- **[ロジスティック回帰](/stats-pre1/2.6-glm/)**：説明変数の分布を仮定せず、グループに属する確率を直接モデルにする

---

### 3. 判別モデルの評価

作った規則の良さは、正解の分かっているデータを振り分け、実際と判定の組み合わせを数えた**混同行列**で測ります。スパムを**陽性**、正常を**陰性**と呼びます。例として、スパム200通・正常800通を判定した結果です（説明のための数字）。

| 実際＼判定 | スパムと判定 | 正常と判定 |
|---|---|---|
| スパム 200通 | TP＝179 | FN＝21 |
| 正常 800通 | FP＝85 | TN＝715 |

T/F は判定が正しいか、P/N は陽性・陰性のどちらと判定したかです。FP は正常をスパムとする誤り（第1種の過誤）、FN はスパムの見逃し（第2種の過誤）にあたります。

- **再現率**（Recall）$= TP/(TP+FN) = 179/200 \\approx 0.90$：本物のスパムのうち見つけた割合。見逃しが困るとき（がん検診など）に重視
- **適合率**（Precision）$= TP/(TP+FP) = 179/264 \\approx 0.68$：スパムと判定したうち本物の割合。誤検知が困るとき（重要なメールを捨てたくないとき）に重視

正解率 894/1000 ≈ 0.89 は高くても、正常が4倍多いので、正常の約11%を誤るだけで、スパムと判定した中の約3分の1が誤りになります。どちらを優先するかは、見逃しと誤検知のどちらが高くつくかで決まります。

---

### 4. ROC曲線とAUC

第3節の数は、判別得点の閾値を1つ決めたときのものです。閾値を上げれば誤検知が減って見逃しが増え、下げれば逆になります。閾値を動かしたときの偽陽性率と真陽性率の動きを1枚に描いたのが **ROC曲線**（Receiver Operating Characteristic Curve）です。

[[f-roc]]

- 横軸 **偽陽性率** $= FP/(FP+TN)$：正常のうちスパムと誤った割合（第3節では $85/800 \\approx 0.11$）
- 縦軸 **真陽性率**（感度）$= TP/(TP+FN)$：再現率と同じ（第3節では約 0.90）

閾値によらず曲線全体を1つの数にしたのが、曲線の下の面積 **AUC**（Area Under the Curve）です。2群の得点が重ならなければ曲線は左上の角を通って AUC = 1、2群の得点の分布が同じなら対角線になって AUC = 0.5（でたらめに振り分けるのと同じ）です。

🎯 **押さえどころ**：AUC は「スパムと正常を1通ずつ無作為に選んだとき、スパムの得点の方が高い確率」に等しく、[順位和検定](/stats-pre1/1.20c-rank-tests/)の $U$（スパムが上回る組の数）を組の総数（スパム数×正常数）で割った値と一致します。`,keyFormulas:[{label:`フィッシャー線形判別`,formula:`w = S_W^{-1}(\\mu_1-\\mu_2)`},{label:`マハラノビス距離`,formula:`D^2(\\mathbf{x}) = (\\mathbf{x}-\\boldsymbol{\\mu})^{\\top}\\Sigma^{-1}(\\mathbf{x}-\\boldsymbol{\\mu})`},{label:`再現率・適合率`,formula:`\\begin{aligned} &\\text{再現率} = \\frac{TP}{TP+FN} \\\\ &\\text{適合率} = \\frac{TP}{TP+FP} \\end{aligned}`},{label:`ROC の AUC（解釈）`,formula:`\\begin{aligned} &AUC \\\\ &= P(\\text{陽性の得点} > \\text{陰性の得点}) \\end{aligned}`}],quiz:[{id:`disc1-1`,question:`スパム200通・正常800通を判定し、TP＝179、FN＝21、FP＝85、TN＝715 だった。適合率はいくらか？`,options:[`約 0.11（85/800）`,`約 0.90（179/200）`,`約 0.68（179/264）`,`約 0.89（894/1000）`],correctAnswer:2,explanation:`適合率は、スパムと判定した 179＋85＝264 通のうち本物のスパムの割合で、179/264 ≈ 0.68 です。179/200 ≈ 0.90 は再現率、85/800 ≈ 0.11 は偽陽性率、(179＋715)/1000 ≈ 0.89 は全体の正解率です。`},{id:`disc1-2`,question:`線形判別分析 (LDA) の基本戦略は？`,options:[`全体の分散が最大になる向きを探し、その向きを新しい軸にする`,`グループ内のばらつきが最大になる向きを探す`,`群の平均の差を大きく、群の中のばらつきを小さくする向きを探す`,`すべての変数の分散がそろうように、尺度を変えてから比べる`],correctAnswer:2,explanation:`フィッシャーの線形判別は、得点にしたときの「2群の平均の差 ÷ 群の中のばらつき」が最大になる向き $w = S_W^{-1}(\\mu_1-\\mu_2)$ を求めます。全体の分散が最大になる向きを探すのは主成分分析で、グループのラベルを使いません。`},{id:`disc1-3`,question:`共通の分散共分散行列をもつ2群がある。新しい点は、群1の平均にユークリッド距離では近いが、マハラノビス距離では群2の平均の方が近い。判別分析ではどう振り分けるか？`,options:[`ユークリッド距離が小さい群1に振り分ける`,`マハラノビス距離が小さい群2に振り分ける`,`2つの距離が食い違うので、どちらの群にも振り分けない`,`2つの距離の平均をとり、平均が小さい方の群に振り分ける`],correctAnswer:1,explanation:`判別分析では、群の広がりの形を考えたマハラノビス距離が小さい群に振り分けます。群1の平均に近く見えても、群1の楕円の短い向きにずれていれば、群1ではめったに無い位置です。共通の $\\Sigma$ なら、2つのマハラノビス距離が等しい点の集まりが LDA の境界（直線）になります。`},{id:`disc1-4`,question:`マハラノビス距離の公式 $D^2 = (x-\\mu)^{\\top} \\Sigma^{-1} (x-\\mu)$ において $\\Sigma$ が単位行列のとき、何と一致するか？`,options:[`ユークリッド距離の2乗`,`カルバック・ライブラー情報量`,`コサイン類似度から求めた距離`,`マンハッタン距離（各座標の差の絶対値の和）`],correctAnswer:0,explanation:`$\\Sigma = I$（単位行列）のとき $D^2 = (\\mathbf{x}-\\boldsymbol{\\mu})^\\top I (\\mathbf{x}-\\boldsymbol{\\mu}) = |\\mathbf{x}-\\boldsymbol{\\mu}|^2$ で、ユークリッド距離の2乗です。相関0・分散1なら、向きや尺度の補正が要らないためです。`},{id:`disc1-5`,question:`判別分析の前提として、各グループは何の分布に従うと仮定されるか？`,options:[`ポアソン分布（グループごとに平均が違う）`,`多変量正規分布`,`一様分布（グループごとに範囲が違う）`,`指数分布（グループごとに平均が違う）`],correctAnswer:1,explanation:`LDA は、各グループが多変量正規分布に従い、分散共分散行列 $\\Sigma$ が共通だと仮定します。このとき、マハラノビス距離が小さい群へ振り分ける規則の境界が直線になります。2値の変数が多いなど正規分布から大きく外れるときは、分布を仮定しないロジスティック回帰が使われます。`},{id:`disc1-7`,question:`ROC曲線のAUCが 0.5 に近いとき、判別の規則について何が言えるか？`,options:[`再現率が高い`,`偽陽性率が低い`,`2群の得点がまったく重ならず、どの組でも陽性の得点が高い`,`でたらめに振り分けるのと同じで、判別の力がほぼ無い`],correctAnswer:3,explanation:`AUC = 0.5 は ROC 曲線が対角線と重なる状態で、陽性と陰性の得点の分布が同じときに起きます。AUC = 1 は2群の得点がまったく重ならないときです。AUC は「陽性と陰性を1つずつ選んだとき、陽性の得点の方が高い確率」に等しくなります。`},{id:`disc1-8`,question:`ROC曲線において閾値を下げると何が起きるか？`,options:[`真陽性率（感度）が上がり、偽陽性率も上がる`,`適合率（Precision）が必ず上がる`,`AUC が上がり、曲線全体が左上へ動く`,`真陽性率（感度）が下がり、偽陽性率も同じだけ下がる`],correctAnswer:0,explanation:`閾値を下げると「スパムと判定する」範囲が広がるので、本物のスパムをより多く拾い（真陽性率↑）、正常も多く誤ります（偽陽性率↑）。点は ROC 曲線の上を右上へ動くだけで、曲線そのものと AUC は閾値によりません。`},{id:`disc1-10`,question:`判別分析とロジスティック回帰の大きな違いはどれか？`,options:[`判別分析は説明変数が2つまでで、ロジスティック回帰は3つ以上を扱える`,`判別分析は計算が速く、ロジスティック回帰は必ず計算が遅くなる`,`判別分析はグループの分かったデータが不要で、ロジスティック回帰は必要`,`判別分析だけが、群ごとに多変量正規分布を仮定する`],correctAnswer:3,explanation:`判別分析は「各グループが多変量正規分布に従い、分散共分散行列が共通」という仮定から境界を導きます。ロジスティック回帰は説明変数の分布を仮定せず、グループに属する確率を直接モデルにします。どちらもラベルの付いたデータから規則を作る方法です。`},{id:`disc1-11`,question:`陽性100件、陰性400件を判定し、TP＝80、FN＝20、FP＝40、TN＝360 だった。ROC 曲線の上でこの判定が表す点（偽陽性率、真陽性率）はどれか？`,options:[`偽陽性率 0.10、真陽性率 0.80`,`偽陽性率 0.33、真陽性率 0.80`,`偽陽性率 0.10、真陽性率 0.67`,`偽陽性率 0.20、真陽性率 0.90`],correctAnswer:0,explanation:`偽陽性率は陰性のうち陽性と誤った割合で、40/400＝0.10 です。真陽性率は陽性のうち見つけた割合（再現率）で、80/100＝0.80 です。40/120 ≈ 0.33 は陽性と判定したうちの誤りの割合、80/120 ≈ 0.67 は適合率で、どちらも ROC 曲線の軸ではありません。`},{id:`disc1-12`,question:`陽性4件と陰性5件の判別得点を比べると、陽性の得点が陰性の得点を上回る組が15組あった（同点は無い）。AUC はいくらか？`,options:[`0.60`,`0.75`,`0.50`,`0.83`],correctAnswer:1,explanation:`陽性と陰性の組は全部で 4×5＝20 組です。AUC は「陽性の得点の方が高い確率」なので、15/20＝0.75 です。これは順位和検定の $U$ を組の総数で割った値と同じです。`}]},{id:`2.3b-qda-canonical`,updatedAt:`2026-11-25`,title:`判別分析：2次判別と正準判別`,chapter:14,description:`群ごとに広がりが違うときの2次判別分析と SVM、3群以上を少ない本数の軸で見分ける正準判別分析を学びます。`,content:`💡 **このモジュールで学ぶこと**

[判別分析：マハラノビス距離と判別の評価](/stats-pre1/2.3-discriminant/)では、2群が同じ広がりをもつと考えて直線の境界を引き、その良さを混同行列や ROC 曲線で測れるようになりました。けれども、群ごとに楕円の向きや大きさが違うときや、群が3つ以上あるときには、1本の直線ではうまく分けられません。

ここでは、群ごとの広がりを生かした曲線の境界と、多くの群を少ない本数の軸で見分ける方法を扱います。読み終えると、次の3つができるようになります。

1. 群ごとに分散共分散行列が違うとき、2次判別分析（QDA）で曲線の境界を引ける
2. LDA と QDA の利点と欠点を比べ、SVM がマージンを最大にして境界を引くことを説明できる
3. 3群以上のデータで正準判別分析の軸を求め、群の分かれ方を少ない本数の軸で見られる

---

### 1. 2次判別分析（QDA）とSVM

**線形判別分析（LDA）**はグループ間で共通の分散共分散行列 $\\Sigma$ を仮定するため、境界線が直線（線形）になります。しかし各グループが異なる形（楕円の向き・大きさが違う）に分布するとき、直線の境界ではうまく分けられなくなります。

**2次判別分析（QDA: Quadratic Discriminant Analysis）**は、群ごとに別の $\\Sigma_k$ でマハラノビス距離を測って比べます（広い群ほど距離が小さく出るので、広さを表す $\\log|\\Sigma_k|$（$|\\Sigma_k|$ は行列式）を足して比べます）。$\\Sigma_k$ が群ごとに違うと、距離が等しくなる点は $\\mathbf{x}$ の2次式で表され、判別境界が曲線（楕円・放物線など）になります。

[[f-qda]]

- 利点：より柔軟な境界でグループの形状を正確に反映できる
- 欠点：各グループで $\\Sigma_k$ を推定するためパラメータが多く、データ数が少ないと推定が不安定

📖 **サポートベクターマシン（SVM）**：境界と、境界に最も近い各グループのデータ点（サポートベクター）との距離（マージン）が最大になるように境界を引く手法です。データを高い次元に写して平面で分ける関数（カーネル関数。多項式・ガウスなど）を使うと、元の平面では曲線の境界になります。

---

### 2. 3群以上を分ける：正準判別分析

[判別分析：マハラノビス距離と判別の評価](/stats-pre1/2.3-discriminant/)で求めたフィッシャーの判別方向 $w = S_W^{-1}(\\mu_1 - \\mu_2)$ は、2群のためのものでした。3群以上を、少ない本数の軸で見分けたいときに使うのが**正準判別分析**です。

例として、3つの品種の豆を15粒ずつ、長さと幅で見分けます（説明のための模擬データです）。大きい豆は長さも幅も大きいので、どの品種の中でも2つの値は一緒に増えます。

[[f-canonical-disc]]

軸の向きを $\\boldsymbol{a}$ とし、各データを $z = \\boldsymbol{a}^{\\top}\\boldsymbol{x}$（**正準得点**）に置き換えます。$z$ について、群の平均どうしのばらつき（群間平方和）と各群の中のばらつき（群内平方和）の比が最大になる $\\boldsymbol{a}$ を選びます。

$$\\max_{\\boldsymbol{a}}\\ \\frac{\\boldsymbol{a}^{\\top} B\\,\\boldsymbol{a}}{\\boldsymbol{a}^{\\top} W\\,\\boldsymbol{a}}$$

- $B$：群間平方和行列（群平均が全体平均からどれだけ散らばるか）、$W$：群内平方和行列
- 答えは $W^{-1}B$ の固有ベクトルで、固有値がそのときの比になる。固有値の大きい順に第1軸、第2軸と呼ぶ
- 軸は最大で「群の数 − 1」本と「変数の数」の少ない方まで。2群なら1本で、向きはフィッシャーの判別方向 $w$ と同じ

この例の第1軸は $z = 0.60 \\times \\text{長さ} - 0.80 \\times \\text{幅}$ で、幅の割に長いほど大きくなる「細長さ」です。群間と群内の平均平方の比（分散分析の F 値）で比べると、どの並べ方が品種をよく分けるかが分かります。

| 並べ方 | F 値 | 一番近い群平均に振り分けたときの誤り |
|---|---|---|
| 長さだけ | 24.9 | 45粒中18粒 |
| 幅だけ | 1.1 | 45粒中25粒 |
| 第1正準軸 | 81.7 | 45粒中7粒 |

この例では第2軸の固有値は第1軸の0.5%ほどで、品種の違いはほぼ第1軸1本に集まっています。変数が多いときも、上位の2本で散布図を描けば、群の分かれ方を平面で見られます。主成分分析が全体の散らばりの大きい向きを探すのに対し、正準判別は群の違いが大きい向きを探す点が違います。`,keyFormulas:[{label:`2次判別（QDA）の比べる量`,formula:`(\\mathbf{x}-\\boldsymbol{\\mu}_k)^{\\top}\\Sigma_k^{-1}(\\mathbf{x}-\\boldsymbol{\\mu}_k) + \\log|\\Sigma_k|`},{label:`正準判別の規準`,formula:`\\max_{\\boldsymbol{a}}\\ \\frac{\\boldsymbol{a}^{\\top} B\\,\\boldsymbol{a}}{\\boldsymbol{a}^{\\top} W\\,\\boldsymbol{a}}`}],quiz:[{id:`disc1-6`,question:`2グループの分散共分散行列が等しいと仮定する場合の判別関数の形状は？`,options:[`2次関数（楕円・放物線などの曲線）`,`指数関数（片側で急に曲がる曲線）`,`線形（一次）関数`,`対数関数（ゆるやかに曲がる曲線）`],correctAnswer:2,explanation:`2群の分散共分散行列が等しい（$\\Sigma_1 = \\Sigma_2 = \\Sigma$）とき、マハラノビス距離を比べる規則 $D^2(\\mathbf{x}, \\boldsymbol{\\mu}_1) < D^2(\\mathbf{x}, \\boldsymbol{\\mu}_2)$ は、両辺の $\\mathbf{x}^\\top \\Sigma^{-1} \\mathbf{x}$ が打ち消し合って $\\mathbf{a}^\\top \\mathbf{x} > c$ という1次式になります。行列が等しくなければ2次判別（QDA）になり、境界は曲線です。`},{id:`disc1-9`,question:`線形判別分析（LDA）と2次判別分析（QDA）の主な違いはどれか？`,options:[`LDA は2グループ専用で、QDA は3グループ以上のときにだけ使う方法である`,`LDA は共通の分散共分散行列で境界が直線、QDA は群ごとの行列で曲線`,`QDA はロジスティック回帰と同じモデルで、分布を何も仮定しない`,`LDA は距離を使わず、QDA だけがマハラノビス距離を使う`],correctAnswer:1,explanation:`LDA は全群に共通の分散共分散行列を仮定するので、判別境界が直線（変数が3つなら平面）になります。QDA は群ごとに異なる $\\Sigma_k$ を仮定するため、境界が楕円・放物線などの曲線になります。QDA は柔軟ですが、推定する値が多くなります。`},{id:`disc1-13`,question:`2次判別分析（QDA）の判別境界が直線ではなく曲線になる理由として正しいものはどれか？`,options:[`群ごとに別の $\\Sigma_k$ を使うと、2つの距離が等しい点が $\\mathbf{x}$ の2次式で表されるから`,`群の数が3つ以上になると、境界が自然に折れ曲がるから`,`マハラノビス距離の代わりに、ユークリッド距離で比べるから`,`得点の閾値を、群ごとに少しずつずらして決めるから`],correctAnswer:0,explanation:`LDA では両群に共通の $\\Sigma$ を使うので、$\\mathbf{x}^{\\top}\\Sigma^{-1}\\mathbf{x}$ の項が打ち消し合い、境界は1次式になります。QDA では群ごとに $\\Sigma_k$ が違うので、この項が残り、境界は楕円や放物線などの曲線になります。`},{id:`disc1-14`,question:`QDA で、群ごとのマハラノビス距離に $\\log|\\Sigma_k|$ を足して比べるのはなぜか？`,options:[`広い群ほど距離が小さく出るので、群の広さの分を補うため`,`距離を2乗から元の長さに戻し、ユークリッド距離と比べられるようにするため`,`群の事前確率をそろえるため`,`境界を必ず直線にするため`],correctAnswer:0,explanation:`広がりの大きい群では $\\Sigma_k^{-1}$ が小さくなり、同じだけ離れた点でも距離が小さく出ます。そのままでは広い群に振り分けられやすいので、広さを表す $\\log|\\Sigma_k|$（$|\\Sigma_k|$ は行列式）を足して比べます。`},{id:`disc1-15`,question:`変数が多く、各群のデータ数が少ないとき、LDA と QDA の使い分けとして適切なものはどれか？`,options:[`QDA は柔軟なので、データ数が少ないときほど QDA が向いている`,`推定する値が少ない LDA の方が、推定が安定しやすい`,`データ数が少ないと、どちらも境界を引けなくなる`,`LDA と QDA は同じ境界を与えるので、どちらでもよい`],correctAnswer:1,explanation:`QDA は群ごとに分散共分散行列 $\\Sigma_k$ を推定するので、推定する値が群の数だけ増えます。データ数が少ないとその推定が不安定になるため、共通の $\\Sigma$ を1つだけ推定する LDA の方が安定しやすくなります。`},{id:`disc1-16`,question:`サポートベクターマシン（SVM）が最大にしようとする「マージン」とは何か？`,options:[`2群の平均ベクトルどうしの距離`,`誤って振り分けたデータの個数`,`境界と、境界に最も近い各群のデータ点との距離`,`群の中のばらつきに対する、群の間のばらつきの比`],correctAnswer:2,explanation:`SVM は、境界に最も近いデータ点（サポートベクター）と境界との距離をマージンと呼び、これが最大になる境界を引きます。群の間と群の中のばらつきの比を最大にするのは、フィッシャーの線形判別や正準判別分析の考え方です。`},{id:`disc1-17`,question:`SVM でカーネル関数（多項式、ガウスなど）を使うと、どのような境界が引けるか？`,options:[`どんなデータでも、元の平面の上で必ず直線になる境界`,`群の平均どうしを結んだ線分に、必ず垂直な境界`,`群ごとの分散共分散行列から計算した2次式の境界`,`高い次元で平面として分け、元の平面では曲線になる境界`],correctAnswer:3,explanation:`カーネル関数は、データを高い次元に写してから平面で分けるはたらきをします。高い次元では平面の境界でも、元の平面に戻すと曲線の境界になります。群ごとの分散共分散行列から2次式の境界を作るのは QDA です。`},{id:`disc1-18`,question:`5つの群を、2つの変数で見分ける正準判別分析をします。正準判別の軸は最大で何本とれるか？`,options:[`4本`,`5本`,`1本`,`2本`],correctAnswer:3,explanation:`軸の本数は最大で「群の数 − 1」と「変数の数」の少ない方までです。群の数 − 1＝4、変数の数＝2 なので、少ない方の2本です。`},{id:`disc1-19`,question:`正準判別分析と主成分分析の違いとして正しいものはどれか？`,options:[`正準判別は群の違いが大きい向きを、主成分分析は全体の散らばりの大きい向きを探す`,`正準判別は群のラベルを使わず、主成分分析は群のラベルを使う`,`正準判別は2群専用で、主成分分析は3群以上で使う`,`どちらも $W^{-1}B$ の固有ベクトルを求めるので、同じ軸になる`],correctAnswer:0,explanation:`正準判別分析は群間平方和行列 $B$ と群内平方和行列 $W$ の比を最大にする向き、つまり群の違いが大きく出る向きを探します。主成分分析は群のラベルを使わず、全体の散らばりが大きい向きを探すので、一般に軸は一致しません。`},{id:`disc1-20`,question:`豆の例で、第1正準軸は $z = 0.60 \\times \\text{長さ} - 0.80 \\times \\text{幅}$ だった。長さ12、幅8の豆の正準得点はいくらか？`,options:[`13.6`,`1.6`,`0.4`,`0.8`],correctAnswer:3,explanation:`$z = 0.60 \\times 12 - 0.80 \\times 8 = 7.2 - 6.4 = 0.8$ です。13.6 は2つの項を足した値です。この軸は幅の割に長いほど大きくなる「細長さ」を表します。`}]},{id:`2.5-clustering`,updatedAt:`2026-11-24`,title:`クラスター分析`,chapter:14,description:`「似たもの同士をグループに分ける」自動分類の理論と手法を学びます。`,content:`💡 **このモジュールで学ぶこと**

「1000人の購買データから、自然なお客様のタイプ分けができるか？」グループの数も特徴も分からない状態で、データを似たもの同士のまとまり（クラスター）に分けるのが**クラスター分析**です。[判別分析](/stats-pre1/2.3-discriminant/)が既にあるグループへ振り分けるのに対し、クラスター分析はグループそのものを見つけます。正解のラベルを使わないので、教師なし学習と呼ばれます。

読み終えると、次の3つができるようになります。

- データに合った距離を選び、階層型の併合をデンドログラムで読める
- k-means 法の手順と、何を小さくしているかを言える
- エルボー法とシルエット係数でクラスターの数を決められる

---

### 1. 「似ている」を距離で測る

分けるには、まず2人がどれだけ似ているかを数にします。$i$ さんと $j$ さんの $k$ 番目の変数を $x_{ik}, x_{jk}$ とすると、よく使う測り方は次の4つです。

| 距離（測り方） | 向く場面 |
|---|---|
| **ユークリッド** $\\sqrt{\\sum_k (x_{ik}-x_{jk})^2}$ | 標準化した連続変数（ふつうの直線の長さ） |
| **マンハッタン** $\\sum_k \\lvert {x_{ik}-x_{jk}} \\rvert$ | 1つの変数の大きな差を2乗で強めたくないとき |
| **マハラノビス**（相関を考えて測り直す） | 変数どうしに強い相関があるとき |
| **コサイン類似度**（なす角の cos。大きいほど似る） | 文書の単語の数など、大きさより割合が大事なとき |

年齢（数十）と年収（数百万）をそのまま使うと、桁の大きい年収の差だけで距離が決まります。ユークリッド距離やマンハッタン距離の前に、各変数を標準化します。マハラノビス距離は[多変量分布](/stats-pre1/1.9-multivariate/)で学んだ、楕円の広がりに合わせた距離です。

---

### 2. 階層型：近い順にまとめてデンドログラムを描く

グループの数が分からないうちは、1人ずつを別々のクラスターとして始め、最も近い2つをまとめる作業を、全員が1つになるまでくり返します。これが**階層型クラスター分析**（凝集型）で、まとめた順番と距離を描いた樹形図が**デンドログラム**です。

[[f-dendrogram]]

1人どうしの距離は第1節で決まりますが、まとめた後の「群と群の距離」には測り方がいくつかあります。これを**リンク法**と呼びます。

[[f-linkage]]

- **単リンク法**（最短距離法）：最も近い組の距離。近い点を次々にたどってつなぐので、細長いくさり状のクラスターができやすい
- **完全リンク法**（最長距離法）：最も遠い組の距離。群の端から端までを短く保つので、まとまった形になりやすい。そのぶん、離れた1点に引っ張られやすい
- **群平均法**：すべての組の距離の平均
- **ウォード法**：まとめたときに群の中の平方和（第3節の $W$）が最も少なく増える組をまとめる。大きさのそろった、まとまりのよい群ができやすく、よく使われる

---

### 3. k-means 法：重心への割り当てをくり返す

10,000人の顧客を3タイプに分けたいとき、階層型は全員の組の距離（約5,000万組）を計算するので重くなります。グループの数 $k$ を先に決めて分けるのが **k-means 法**で、次の量（クラスター内平方和）を小さくします。

$$W = \\sum_{c=1}^k \\sum_{i \\in C_c} \\lVert\\mathbf{x}_i - \\bar{\\mathbf{x}}_c\\rVert^2$$

$C_c$ は $c$ 番目のクラスターに入った人の集まり、$\\bar{\\mathbf{x}}_c$ はその平均（重心）で、$W$ は各点から自分の重心までの距離の2乗の合計です。近い方の重心に割り当てる、重心を群の平均へ移す、の2つを、割り当てが変わらなくなるまでくり返します。

[[f-kmeans-steps]]

$W$ はどちらの段でも増えず、割り当て方は有限通りなので必ず止まります。ただし止まった所が最小とは限らず、初めの重心によって結果が変わります（初期値依存）。そこで初めの重心を変えて何回か実行し、$W$ が最も小さい結果を使います。

⚠️ **よくある誤解**：k-means はどんな形のまとまりでも見つけられるわけではありません。重心からの距離で割り当てるので、丸くて大きさの近いまとまりを前提にしています。三日月のように細長いまとまりや、大きさが大きく違うまとまりは、うまく分けられません。

---

### 4. クラスターの数 $k$ を決める

k-means は $k$ を先に決める必要があり、階層型もデンドログラムをどの高さで切るかを決める必要があります。目安は2つあり、肘があいまいなときはシルエット係数で確かめます。

**エルボー法**：$k$ を増やすと $W$ は減っていき、$k$ が人数に等しいとき0になります。そこで、減り方が急に緩くなる $k$（肘）を選びます。

**シルエット係数**：点 $i$ について、自分のクラスターの他の点までの平均距離を $a(i)$、最も近い別のクラスターの点までの平均距離を $b(i)$ として、次の値を計算します。

$$s(i) = \\frac{b(i) - a(i)}{\\max(a(i), b(i))}$$

$s(i)$ は $-1$ から $1$ の値で、1に近いほど点 $i$ が自分の群によくはまり、負なら隣の群に入る方が自然です。全員の平均が最も大きい $k$ を選びます。平均が 0.5 を超えればまとまりがはっきりしている、0.25 以下ならほとんど構造が無い、というのが目安です。

[[f-elbow]]

---

### 5. 階層型と k-means、どちらを使うか

|  | k-means | 階層型 |
|---|---|---|
| 規模 | 大きいデータ（1回の計算量が人数に比例） | 数千人まで（全組の距離が人数の2乗に比例） |
| $k$ | 先に決める | デンドログラムを見て後から決める |
| 結果 | 初めの重心で変わることがある | 同じデータなら同じ |
| 形 | 丸く大きさの近いもの | リンク法で変わる |

---

### 6. 多変量解析の手法の選び方

回帰の章（第11章、第12章）と多変量解析の章（第13章、第14章）の手法は、まず当てたい値（目的変数）があるかで分かれます。無いときは、何を見たいかで分かれます。

[[f-mv-choose]]`,keyFormulas:[{label:`ユークリッド距離`,formula:`d(i,j) = \\sqrt{\\sum_k (x_{ik}-x_{jk})^2}`},{label:`k-means 目的関数`,formula:`\\min \\sum_{c=1}^k \\sum_{i \\in C_c} \\|\\mathbf{x}_i - \\bar{\\mathbf{x}}_c\\|^2`},{label:`シルエット係数`,formula:`s(i) = \\dfrac{b(i)-a(i)}{\\max(a(i),b(i))}`}],quiz:[{id:`cl1-1`,question:`k-means 法で、割り当てと重心の更新をくり返すと必ず止まる理由はどれか？`,options:[`データが標準化されていて、どの変数も分散が1だから`,`どちらの段でもクラスター内平方和 $W$ が増えないから`,`重心が必ずデータ点のどれかと一致するから`,`くり返しの回数を、先にクラスターの数 $k$ と同じ回数に決めているから`],correctAnswer:1,explanation:`近い方の重心へ割り当て直すと各点の距離は短くなるか変わらず、重心を群の平均へ移すと群の中の平方和は最小になります。$W$ は増えず、割り当ての仕方は有限通りなので、どこかで割り当てが変わらなくなって止まります。ただし止まった所が最小とは限りません。`},{id:`cl1-2`,question:`ウォード法は、どの2つのクラスターを次にまとめるか？`,options:[`群どうしで最も近い組の距離が、最も小さい2つ`,`最も遠い組の距離が最も小さい2つ`,`まとめたときの群の中の平方和の増え方が最も小さい2つ`,`群どうしのすべての組の距離の平均が、最も小さい2つ`],correctAnswer:2,explanation:`ウォード法は距離そのものではなく、2つをまとめたときにクラスター内平方和がどれだけ増えるかで比べます。最も近い組は単リンク法、最も遠い組は完全リンク法、平均は群平均法です。`},{id:`cl1-3`,question:`k-means 法で必要な事前指定はどれか？`,options:[`デンドログラムのカット位置`,`リンク法の種類`,`クラスター数 $k$`,`距離行列`],correctAnswer:2,explanation:`k-means では分析前にクラスター数 $k$ を指定する必要があります（階層型と異なる大きな違い）。適切な $k$ を決めるためにエルボー法やシルエット係数を使います。`},{id:`cl1-4`,question:`k-means 法がくり返しの中で小さくしていく量はどれか？`,options:[`全変数の分散の和`,`距離行列の行列式`,`クラスター間平方和`,`クラスター内平方和`],correctAnswer:3,explanation:`k-means はクラスター内平方和（各点からその重心までの距離の二乗の合計）を最小化します。この値が小さいほど「点が重心の近くに集まった」クラスターが形成されています。`},{id:`cl1-5`,question:`ある点で、自分のクラスターの他の点までの平均距離が $a=2$、最も近い別のクラスターの点までの平均距離が $b=5$ だった。シルエット係数はいくらか？`,options:[`$-0.6$`,`$0.4$`,`$0.6$`,`$2.5$`],correctAnswer:2,explanation:`$s = (b-a)/\\max(a,b) = (5-2)/5 = 0.6$ です。$b$ が $a$ より大きいので正で、自分の群によくはまっています。$a/b = 0.4$ や $b/a = 2.5$ は式が違い、$-0.6$ は $a$ と $b$ を入れ替えたときの値です。`},{id:`cl1-6`,question:`単リンク法（最短距離法）の欠点として知られるものはどれか？`,options:[`外れ値に弱く球状クラスターしか作れない`,`くさり状（チェーン）現象が起きやすい`,`k を事前指定する必要がある`,`計算量が多すぎる`],correctAnswer:1,explanation:`単リンク法（最小距離で定義）では、細長くつながったくさり状のクラスターができやすい（chaining effect）という欠点があります。完全リンク法やウォード法のほうが「コンパクトなかたまり」を作ります。`},{id:`cl1-7`,question:`k-means 法でクラスタリングの前に標準化が推奨される理由はどれか？`,options:[`初めの重心による結果の違いを、完全になくすため`,`収束を速くするため`,`数値の大きい変数だけで距離が決まるのを防ぐため`,`クラスターの数をエルボー法で決めるのに必要なため`],correctAnswer:2,explanation:`k-means はユークリッド距離を使うため、ばらつき（単位）の大きい変数の差だけで距離が決まります。例：年齢（0〜100）と年収（0〜1000万）を同時に使うと年収の影響が圧倒的になります。標準化（平均0・分散1）で各変数を同等に扱います。`},{id:`cl1-8`,question:`階層型と k-means の違いとして正しいのはどれか？`,options:[`k-means は $k$ を先に決め、階層型は樹形図を見て後から決められる`,`階層型は大きなデータほど速く計算でき、k-means は小さなデータに向く`,`k-means は同じデータなら、初めの重心によらず必ず同じ結果になる`,`階層型は距離を使わず、k-means だけが距離を使う`],correctAnswer:0,explanation:`k-means は $k$ を先に決めて重心への割り当てをくり返します。階層型はデンドログラムを描いてから切る高さを決めます。全組の距離を計算する階層型は大きなデータに向かず、k-means は初めの重心で結果が変わることがあります。`},{id:`cl1-9`,question:`デンドログラムを切る高さを下げると、クラスターの数はどうなるか？`,options:[`減る`,`増える`,`変わらない`,`データの数によって増えることも減ることもある`],correctAnswer:1,explanation:`縦軸は併合したときの距離です。低い高さで切ると、それより上でまとめられた枝が切り離されるので、クラスターの数は増えます。一番下で切れば1人ずつ、一番上の併合より上で切れば全員で1つです。`},{id:`mv1-20`,question:`顧客の購買データにグループのラベルが無く、似た顧客どうしをまとめたい。第6節の図で選ぶ手法はどれか？`,options:[`判別分析`,`ロジスティック回帰`,`共分散構造分析`,`クラスター分析`],correctAnswer:3,explanation:`グループのラベルが無いときにまとめるのは、教師なしのクラスター分析です。判別分析とロジスティック回帰は、ラベルの付いたデータから分ける規則を作る教師ありの手法です。`}]},{id:`3.1-bayes`,updatedAt:`2026-11-14`,title:`ベイズ推定とMCMC`,chapter:15,description:`「今の確信」を「新しいデータ」でアップデートし続ける、進化する統計学。`,content:`💡 **このモジュールで学ぶこと**

[全確率の定理とベイズの定理](/stats-pre1/1.3-total-prob/)では、検査で陽性と出た人が病気である確率を、ベイズの定理で更新しました。ベイズ統計は、同じ更新を母数 $\\theta$（コインの表の確率など）に当てはめます。$\\theta$ がどのあたりにありそうかを確率分布で表し、データを見るたびにその分布を描き直します。

読み終えると、次のことができるようになります。

1. 事前分布と尤度から事後分布を求められる
2. 共役事前分布で事後分布を足し算で求め、事後平均と MAP 推定を計算できる
3. 事後分布が式で求まらないときに MCMC が何をするか、階層ベイズで推定値がどう寄るかを言える

---

### 1. ベイズの定理：事前分布を事後分布へ更新する

迷惑メールのフィルターで考えます。$\\theta$ は「スパムか、正常か」の2通りです。

- **事前分布**：データを見る前の $\\theta$ の分布。メールの30%がスパム
- **尤度**：その $\\theta$ のもとで、見たデータが出る確率。「無料」「当選」の2語は、スパムに80%、正常メールに5%の割合で出る
- **事後分布**：データを見た後の $\\theta$ の分布

[[f-bayes-spam]]

2語を含むメールがスパムである確率は $0.24/0.275\\approx0.87$ です。事前の30%から87%まで上がりました。式で書くと次のとおりです。

$$P(\\theta \\mid \\text{data}) = \\frac{P(\\text{data} \\mid \\theta)\\,P(\\theta)}{\\int P(\\text{data} \\mid \\theta)\\,P(\\theta)\\,d\\theta}$$

分母は、図の②で残った部分をすべての $\\theta$ について足した値です（$\\theta$ が連続なら積分）。事後分布の合計を1にするための定数で、$\\theta$ によらないので、省いて「比例する」を表す $\\propto$ で書くことがよくあります。

$$P(\\theta \\mid \\text{data}) \\propto P(\\text{data} \\mid \\theta) \\times P(\\theta)$$

---

### 2. 共役事前分布：足し算で事後分布が求まる

$\\propto$ のままでは、平均や確率を計算できません。合計を1にする分母の積分が要ります。事前分布をうまく選ぶと、この積分を解かずに済みます。コインを10回投げて7回表が出たとします。表の確率 $p$ の事前分布に[ベータ分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/) $\\text{Beta}(\\alpha,\\beta)$ を置くと、尤度との積は指数が足されるだけです（係数は $p$ によらないので省きます）。

$$\\begin{aligned} &p^{\\alpha-1}(1-p)^{\\beta-1}\\times p^{7}(1-p)^{3} \\\\ &= p^{\\alpha+7-1}(1-p)^{\\beta+3-1} \\end{aligned}$$

事後分布もベータ分布 $\\text{Beta}(\\alpha+7,\\ \\beta+3)$ の形になります。ベータ分布は合計を1にする係数が分かっているので、分母の積分は要りません。このように事後分布が事前分布と同じ種類になる事前分布を**共役事前分布**と呼びます。代表的な組み合わせは次の3つです。

- **二項分布の $p$**（$n$ 回中 $k$ 回成功）：$\\text{Beta}(\\alpha,\\beta)$ → $\\text{Beta}(\\alpha+k,\\ \\beta+n-k)$
- **ポアソン分布の $\\lambda$**：$\\text{Ga}(\\alpha,\\beta)$ → $\\text{Ga}(\\alpha+\\sum x_i,\\ \\beta+n)$（平均が $\\alpha/\\beta$ になる書き方）
- **正規分布の平均 $\\mu$**（データの分散 $\\sigma^2$ は既知）：$N(\\mu_0,\\tau^2)$ → 正規分布。分散の逆数が足し算になり、事後分布の分散の逆数は $1/\\tau^2 + n/\\sigma^2$。事後平均は、$\\mu_0$ とデータの平均を $1/\\tau^2$ と $n/\\sigma^2$ の比で混ぜた値

事後分布から値を1つ選ぶ方法は2つあります。**事後平均**（EAP）は事後分布の平均、**MAP 推定**は事後分布の最頻値（山の頂上）です。$\\text{Beta}(a,b)$ の平均は $\\dfrac{a}{a+b}$、最頻値は $\\dfrac{a-1}{a+b-2}$ です。

[[f-conjugate-coin]]

一様な $\\text{Beta}(1,1)$ から始めると、事後分布は $\\text{Beta}(8,4)$ で、事後平均 $8/12\\approx0.67$、MAP 推定 $7/10=0.70$ です。事前分布が平らなので、MAP 推定は最尤推定と一致します。「コインは偏っていないはずだ」を $\\text{Beta}(5,5)$ で表すと、事後分布は $\\text{Beta}(12,8)$ で、事後平均 $0.60$、MAP 推定 $11/18\\approx0.61$ です。

データが100回中70回に増えると、$\\text{Beta}(5,5)$ から始めても $\\text{Beta}(75,35)$ で事後平均は約 $0.68$ になり、事前分布の影響は小さくなります。下の操作図は正規分布の平均 $\\mu$ の場合で、事前分布 $N(0,1)$（点線）に、平均 $1.5$・標準偏差 $0.5$ のデータを $n$ 個加えた事後分布を塗りで描いています。

[[interactive:update]]

$n$ を増やすと、事後分布は $1.5$ のまわりで細く高くなり、事前分布の中心 $0$ から離れていきます。

---

### 3. 無情報事前分布とジェフリーズ事前分布

事前知識が無いとき、「どの値も同じくらいもっともらしい」として一様分布を事前分布に使う考え方を**無情報事前分布**と呼びます。事後分布の形は尤度と同じになり、MAP 推定は最尤推定と一致します（前節の $\\text{Beta}(1,1)$ の例）。

ただし一様分布は**変数変換に対して不変でない**という問題があります。$p$ に一様分布を置いても、$\\log(p/(1-p))$ は一様分布になりません。どの尺度で「平ら」にするかで答えが変わります。**ジェフリーズ事前分布**は、[フィッシャー情報量](/stats-pre1/1.22-asymptotic/) $I(\\theta)$ を使って $\\pi(\\theta) \\propto \\sqrt{I(\\theta)}$ と定め、どの尺度で書いても同じ事前分布になります。二項分布の $p$ なら $I(p)\\propto 1/\\{p(1-p)\\}$ なので、その平方根 $p^{-1/2}(1-p)^{-1/2}$、つまり $\\text{Beta}(1/2,\\ 1/2)$ です。

---

### 4. MCMC：事後分布からサンプルを作る

共役でない組み合わせでは、分母の積分が式で解けません。母数が10個、100個あれば、10次元・100次元の空間での積分です。そこで使うのが **MCMC（マルコフ連鎖モンテカルロ法）**です。事後分布の式を求める代わりに、事後分布に従う値（サンプル）を大量に作り、そのヒストグラムで形をつかみます。多くの方法は、いまの値と候補の値を比べ、事後確率が高い方へ移りやすくします。2つの値の事後確率の比をとるので、分母は打ち消し合って要りません。

- **マルコフ連鎖**：次の値を1つ前の値だけから確率的に決める列。長く続けると値の分布が一定の分布に落ち着くので、その落ち着き先が事後分布になるような連鎖を使います。連鎖の性質は次の[マルコフ連鎖と確率過程の基礎](/stats-pre1/3.3-markov/)で学びます
- **ギブスサンプリング**：母数が複数あるとき、他を固定して1つずつ、その条件付き分布から順番に値を引く方法（手順は[MCMC の手順](/stats-pre1/3.3b-mcmc/)で扱います）
- **周辺化**：母数が $\\theta_1, \\theta_2$ の2つあり、$\\theta_1$ だけを知りたいときは、$\\theta_2$ について積分して消した分布 $P(\\theta_1 \\mid \\text{data}) = \\int P(\\theta_1, \\theta_2 \\mid \\text{data})\\,d\\theta_2$ を見ます。MCMC のサンプルなら、$\\theta_1$ の値だけを取り出してヒストグラムにすれば済みます

[[interactive:mcmc]]

---

### 5. 階層ベイズモデル

複数のグループ（たとえば複数の学校の平均点）を分析するとき、各グループの母数 $\\theta_j$ を別々に推定すると、データの少ないグループは推定が不安定になります。**階層ベイズモデル**では、各 $\\theta_j$ に共通の事前分布 $\\theta_j \\sim N(\\mu, \\tau^2)$ を置き、その $\\mu$ や $\\tau^2$ にもさらに事前分布（**超事前分布**）を置きます。

事前分布の中の母数もデータから学ぶ、という二段構えが「階層」という名前の由来です。グループどうしの似かたもデータから推定され、データの少ないグループの推定値は全体の平均へ引き寄せられます（**縮小**）。

[[f-shrinkage]]

事後分布は複雑になるため、計算には MCMC を使うのが一般的です。`,keyFormulas:[{label:`ベイズの定理`,formula:`P(\\theta|\\text{data}) \\propto P(\\text{data}|\\theta) \\times P(\\theta)`},{label:`MAP 推定`,formula:`\\hat{\\theta}_{\\text{MAP}} = \\arg\\max_\\theta P(\\theta|\\text{data})`}],interactiveType:`update`,quiz:[{id:`b1-1`,question:`ベイズ推定において、データを得る前に設定する母数の確率分布を何と呼ぶ？`,options:[`尤度関数`,`標本分布`,`事後分布`,`事前分布`],correctAnswer:3,explanation:`事前分布（Prior Distribution）はデータを見る前に「母数 $\\theta$ がどのあたりにありそうか」という研究者の信念を確率分布で表したものです。例えば「コインが公正（$p = 0.5$）に近いと思う」という信念を $\\text{Beta}(5,5)$ で表現します。データを得た後、この事前分布が尤度で更新されて事後分布になります。`},{id:`b1-2`,question:`表の確率 $p$ の事前分布を $\\text{Beta}(2,2)$ とし、コインを10回投げて6回表が出た。事後平均はいくらか？`,options:[`$0.50$`,`$0.57$`,`$0.58$`,`$0.60$`],correctAnswer:1,explanation:`事後分布は $\\text{Beta}(2+6,\\ 2+4)=\\text{Beta}(8,6)$ で、事後平均は $8/(8+6)\\approx0.57$ です。$0.58$ は最頻値 $(8-1)/(8+6-2)=7/12$ で MAP 推定、$0.60$ は最尤推定 $6/10$、$0.50$ は事前分布の平均です。事前分布の分だけ、最尤推定より $0.5$ の側に寄ります。`},{id:`b1-3`,question:`事前分布と事後分布が同じ種類の分布（関数形）になるような、計算上便利な事前分布は？`,options:[`超事前分布`,`共役事前分布`,`階層事前分布`,`無情報事前分布`],correctAnswer:1,explanation:`共役事前分布を使うと、複雑な積分計算をせずに「足し算のような簡単な計算」だけで事後分布が求められます。例えば「二項分布＋ベータ事前分布→ベータ事後分布」のように、形が変わらないので計算が劇的に楽になります。`},{id:`b1-4`,question:`MCMC法において、一つ前の状態のみに依存して次の状態が決まる過程を何と呼ぶ？`,options:[`ベルヌーイ過程`,`ガウス過程`,`マルコフ連鎖`,`ポアソン過程`],correctAnswer:2,explanation:`マルコフ連鎖（Markov Chain）は「次の状態が現在の状態だけで決まり、それ以前の履歴は関係ない」という性質（マルコフ性）を持つ確率過程です。MCMCでは「長く続けると事後分布に落ち着くマルコフ連鎖」を設計して長時間走らせることで、複雑な事後分布からのサンプリングを実現しています。`},{id:`b1-5`,question:`各パラメータを、他のパラメータを固定した条件付き分布から順番にサンプリングするMCMCの手法は？`,options:[`ハミルトニアン`,`逐次モンテカルロ`,`メトロポリス法`,`ギブスサンプリング`],correctAnswer:3,explanation:`ギブスサンプリングは「パラメータが $\\theta_1, \\theta_2, \\theta_3$ と複数あるとき、他を固定して1つずつ順番に更新する」手法です。例えば身長と体重の同時分布から「体重を固定して身長を、身長を固定して体重を」と交互にサンプリングします。条件付き分布から直接引けるので候補を断りませんが、相関が強いと少しずつしか動けず遅くなります（[MCMC の手順](/stats-pre1/3.3b-mcmc/)）。`},{id:`b1-6`,question:`特定のパラメータに興味がある時、他の不要なパラメータを積分して消去する操作を何と呼ぶ？`,options:[`周辺化`,`標準化`,`正則化`,`正規化`],correctAnswer:0,explanation:`周辺化（Marginalization）は「興味のないパラメータを積分で消去して、注目するパラメータだけの分布を取り出す」操作です。例えば $P(\\theta_1, \\theta_2 \\mid \\text{data})$ から $\\theta_1$ だけに注目したいとき、$P(\\theta_1 \\mid \\text{data}) = \\int P(\\theta_1, \\theta_2 \\mid \\text{data})\\,d\\theta_2$ として $\\theta_2$ を消します。本文のとおり、MCMC で得たサンプルなら、$\\theta_1$ の値だけを取り出してヒストグラムにすれば、この積分をしたことになります。`},{id:`b1-7`,question:`事後分布の「平均値」ではなく「最頻値（最も高いところ）」を採用する推定法は？`,options:[`MLE`,`MAP推定`,`最小二乗法`,`モーメント法`],correctAnswer:1,explanation:`MAP推定（Maximum A Posteriori）は「事後分布のピーク（最も確率が高い点）をパラメータ推定値とする」方法です。最尤法（MLE）と比べると、MLE は尤度だけを最大化しますが、MAP は「尤度 × 事前分布」を最大化します。つまり事前情報による「正則化」が加わった形です。事前分布が一様分布のとき MAP = MLE になります。`},{id:`b1-8`,question:`ポアソン分布のパラメータ $\\lambda$ に対する共役事前分布は？`,options:[`パレート分布`,`正規分布`,`ガンマ分布`,`ベータ分布`],correctAnswer:2,explanation:`ポアソン分布の尤度 $\\lambda^{\\sum x_i} e^{-n\\lambda}$ に対して、ガンマ事前分布 $\\text{Ga}(\\alpha, \\beta)$ を使うと事後分布も $\\text{Ga}(\\alpha + \\sum x_i,\\, \\beta + n)$ というガンマ分布になります。「観測されたカウントの合計を $\\alpha$ に足す」だけで更新できるので計算が非常に楽です。ガンマ分布が「ポアソン分布の共役事前分布」になる理由はこの数式の形の一致にあります。`},{id:`b1-9`,question:`ベルヌーイ分布（成功・失敗）の確率 $p$ に対する共役事前分布は？`,options:[`指数分布`,`正規分布`,`ガンマ分布`,`ベータ分布`],correctAnswer:3,explanation:`ベータ分布 $\\text{Beta}(\\alpha, \\beta)$ は $[0,1]$ 上の確率変数（確率 $p$ そのもの）を記述するため、確率パラメータの事前分布として自然です。$n$ 回試行して $k$ 回成功したとき、事後分布は $\\text{Beta}(\\alpha+k, \\beta+n-k)$ になります。「成功数を $\\alpha$ に足し、失敗数を $\\beta$ に足す」だけで更新でき、MCMCなしで計算できます。`},{id:`b1-10`,question:`特定の情報を持っていない時に、全範囲に平らな確率を割り当てる事前分布は？`,options:[`強い事前分布`,`無情報事前分布`,`経験事前分布`,`階層事前分布`],correctAnswer:1,explanation:`無情報事前分布（Uninformative Prior）は「どの値も同じくらいもっともらしい」という状態を表し、一様分布がその代表例です。これを使うと事後分布は尤度だけで決まるため、最尤法に近い推定になります。ただし一様分布は変数変換に対して不変でないので、どの尺度で書いても同じになるジェフリーズ事前分布を使うこともあります。`}]},{id:`3.3-markov`,updatedAt:`2026-11-04`,title:`マルコフ連鎖と確率過程の基礎`,chapter:15,description:`「次の状態は現在だけで決まる」確率過程の理論と、ランダムウォーク・ポアソン過程を学びます。`,content:`💡 **このモジュールで学ぶこと**

「明日の天気は今日の天気だけで決まり、昨日以前は関係ない」とみなすモデルが**マルコフ連鎖**です。[ベイズ推定とMCMC](/stats-pre1/3.1-bayes/)の MCMC は、この連鎖を長く動かして事後分布のサンプルを作りました。このモジュールでは次の3つができるようになります。

1. 推移確率行列から、2日後・3日後の確率を計算できる
2. 定常分布を求め、どんな連鎖ならそこへ近づくかを言える
3. ランダムウォークやポアソン過程で、時間 $t$ 後の位置や件数の分布を言える

時刻ごとの確率変数の列 $\\{X_t, t = 0, 1, 2, \\ldots\\}$ を**確率過程**（Stochastic Process）と呼びます。マルコフ連鎖はその1つです。

---

### 1. マルコフ性と推移確率行列

**マルコフ性**（Markov Property）：

$$P(X_{t+1} = j \\mid X_t = i, X_{t-1}, \\ldots, X_0) = P(X_{t+1} = j \\mid X_t = i)$$

過去すべてを知っても今の状態だけを知っても、次の確率は同じという意味です。

1時刻先への確率 $p_{ij} = P(X_{t+1} = j \\mid X_t = i)$ を**推移確率**、それを並べた行列 $P = (p_{ij})$ を**推移確率行列**と呼びます。行が今の状態、列が次の状態で、各行の和は1です。

**数値例**：天気を「晴れ・雨」の2状態とし、晴れの翌日が晴れである確率を $0.8$、雨の翌日が晴れである確率を $0.4$ とします。

$$P = \\begin{pmatrix} 0.8 & 0.2 \\\\ 0.4 & 0.6 \\end{pmatrix}$$

[[markov-chain]]

今日が晴れなら、明後日に晴れである確率は、「晴れ→晴れ→晴れ」と「晴れ→雨→晴れ」の2経路を足して $0.8\\times0.8+0.2\\times0.4=0.72$ です。行列の積 $P^2$ はこの経路の足し算をすべての組についてまとめて行う計算で、1行1列目が 0.72 になります。$t$ 日後の確率は $P^t$ で得られます。

---

### 2. 定常分布

何日も先の天気の確率は、今日の天気でどう変わるでしょうか。

[[f-markov-converge]]

何日も先の天気の確率が近づいていく先の分布を**定常分布**（Stationary Distribution）$\\boldsymbol{\\pi} = (\\pi_1, \\pi_2, \\ldots)$ と呼びます。

$$\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}, \\quad \\sum_i \\pi_i = 1$$

$\\boldsymbol{\\pi}P$ は「今日の分布が $\\boldsymbol{\\pi}$ のときの明日の分布」です。それが $\\boldsymbol{\\pi}$ のままなので、一度この分布になると動きません。

天気の例では、$\\boldsymbol{\\pi}P=\\boldsymbol{\\pi}$ の1列目から $0.8\\pi_1+0.4\\pi_2=\\pi_1$、つまり $0.4\\pi_2=0.2\\pi_1$ です。$\\pi_1+\\pi_2=1$ と合わせると $\\boldsymbol{\\pi}=(2/3,\\ 1/3)$ になります。長い目で見ると、晴れの日が $2/3$、雨の日が $1/3$ の割合です。

---

### 3. いつでも定常分布に近づくか

何日も先の確率が定常分布に近づかない連鎖もあります。

[[f-markov-fail]]

- **既約**（Irreducible）：どの状態からどの状態へも、何歩かで行けること。図の左は A と B の間を行き来できないので既約ではありません
- **周期**（Period）：状態 $i$ に戻れる歩数がすべて $d$ の倍数になるとき、周期 $d$ と言います。図の右は2歩ごとにしか A に戻れないので周期2です。$d = 1$ を**非周期的**と呼びます
- **再帰的**（Recurrent）：出発した状態にいつか必ず戻ってくること。有限個の状態で既約なら、すべての状態が再帰的です

状態が有限個で、既約かつ非周期的な連鎖を**エルゴード的**と呼びます。このとき定常分布はただ1つで、どこから出発しても $t$ 日後の確率がそこへ近づきます。天気の例は、晴れと雨を行き来でき、晴れから1日で晴れに戻れるので、エルゴード的です。

MCMC は、目標の分布を定常分布に持つエルゴード的な連鎖を作り、長く動かして状態を集めます。連鎖の作り方は[MCMC の手順](/stats-pre1/3.3b-mcmc/)で扱います。

---

### 4. ランダムウォーク

「コインを投げるたびに1歩右か左に動く人は、100歩後にどこにいるか？」を考えるのが**ランダムウォーク**（Random Walk）です。株価の日々の変動や粒子の拡散の基礎モデルです。

$X_0 = 0$ から、各ステップで確率 $p$ で $+1$、確率 $1-p$ で $-1$ 動きます：$X_t = X_{t-1} + Z_t$（$Z_t = \\pm 1$）。次の位置は今の位置だけで決まるので、マルコフ連鎖の1つです。

$p = 1/2$ の**対称ランダムウォーク**では、$E[X_t] = 0$、$\\text{Var}(X_t) = t$ です（$Z_t$ の分散1を $t$ 個足す）。

[[f-random-walk]]

$t$ 歩後の位置の標準偏差は、歩数 $t$ ではなく $\\sqrt{t}$ に比例して広がります。

1次元と2次元の対称ランダムウォークは再帰的で、いつか必ず原点に戻ります。3次元以上では、戻らずに遠ざかる確率が正になります。

---

### 5. ポアソン過程とブラウン運動

**ポアソン過程**（Poisson Process）は、出来事が平均 $\\lambda$ 件/単位時間で起きる連続時間の確率過程です。[ポアソン分布](/stats-pre1/1.7-poisson/)（件数）と[指数分布](/stats-pre1/1.8-continuous/)（待ち時間）は、同じ過程を2つの見方で見たものです。

- 長さ $t$ の区間の件数は $\\text{Po}(\\lambda t)$ に従う
- 重ならない区間の件数は独立
- 出来事の間の時間は指数分布に従う

たとえば窓口に客が平均 $\\lambda=3$ 人/時間で来るなら、2時間の来客数は $\\text{Po}(6)$ で平均6人です。30分間に1人も来ない確率は、$\\text{Po}(1.5)$ の0人の確率 $e^{-1.5}\\approx0.22$ です。次の客までの待ち時間は平均 $1/\\lambda=20$ 分です。

**ブラウン運動**（Brownian Motion）$\\{B_t, t \\geq 0\\}$ は、第4節のランダムウォークの1歩の時間と歩幅を細かくしていった極限で、時間も位置も連続になります。

- $B_0 = 0$
- $B_t - B_s \\sim N(0, t-s)$：動いた量は正規分布で、分散は経過時間に比例する
- 重ならない区間の動きは独立で、道筋は途中で飛ばずにつながる

🎯 **押さえどころ**：マルコフ連鎖では、定常分布 $\\boldsymbol{\\pi}P = \\boldsymbol{\\pi}$ が長い目で見た割合を与えます。ランダムウォークとブラウン運動の位置の標準偏差は $\\sqrt{t}$ で広がり、ポアソン過程の件数は $\\text{Po}(\\lambda t)$ に従います。`,keyFormulas:[{label:`マルコフ性`,formula:`\\begin{aligned} &P(X_{t+1}=j \\mid X_t=i, X_{t-1},\\ldots) \\\\ &= P(X_{t+1}=j \\mid X_t=i) \\end{aligned}`},{label:`定常分布`,formula:`\\boldsymbol{\\pi} P = \\boldsymbol{\\pi},\\quad \\sum_i \\pi_i = 1`},{label:`ポアソン過程のカウント`,formula:`N(t) \\sim \\text{Po}(\\lambda t)`},{label:`ブラウン運動の増分`,formula:`B_t - B_s \\sim N(0,\\, t-s)`}],quiz:[{id:`mc1-1`,question:`マルコフ性の正しい説明はどれか？`,options:[`未来は過去だけで決まり、現在の状態には関係しない`,`過去・現在・未来の状態が、互いにすべて独立である`,`未来は過去と現在の両方の状態によって決まる`,`未来は現在の状態だけで決まり、過去は関係ない`],correctAnswer:3,explanation:`マルコフ性は「$X_{t+1}$ の条件付き分布が $X_t$ だけで決まり、$X_{t-1}, X_{t-2},\\ldots$ には依存しない」性質です。過去と未来が無関係なのではなく、今の状態を知れば、それ以前の過去は未来の予測に何も足さないという意味です。`},{id:`mc1-2`,question:`定常分布 $\\boldsymbol{\\pi}$ の方程式 $\\boldsymbol{\\pi} P = \\boldsymbol{\\pi}$ は何を意味するか？`,options:[`この分布から出発すると、次の時刻も同じ分布のままになる`,`すべての状態の確率が等しく、どの状態にも同じ割合でいる`,`どの状態から出発しても、1回の推移で必ずこの分布になる`,`推移確率行列の対角成分が、すべて1に等しくなっている`],correctAnswer:0,explanation:`$\\boldsymbol{\\pi}P$ は「今日の分布が $\\boldsymbol{\\pi}$ のときの明日の分布」で、それが $\\boldsymbol{\\pi}$ に等しいので、一度この分布になると動きません。天気の例の $(2/3, 1/3)$ のように、状態ごとの確率は等しいとは限りません。1回で近づくのではなく、エルゴード的な連鎖が時間をかけて近づきます。`},{id:`mc1-3`,question:`A から B へ確率1、B から A へ確率1で移る連鎖を、A から出発させる。A にいる確率 $P(X_t = \\text{A})$ は $t$ とともにどうなるか？`,options:[`定常分布 $(1/2,\\,1/2)$ があるので、$t$ とともに $1/2$ に近づく`,`A から出発したので、ずっと 1 のまま変わらない`,`1 と 0 を交互にくり返し、どの値にも近づかない`,`いつか B にとどまって戻らなくなるので、0 に近づく`],correctAnswer:2,explanation:`必ず交互に移るので $1, 0, 1, 0, \\ldots$ と揺れ続けます。2歩ごとにしか A に戻れない周期2の連鎖で、非周期的でないため定常分布 $(1/2, 1/2)$ に近づきません。ただし長い期間で数えた A にいる日の割合は $1/2$ です。`},{id:`mc1-4`,question:`ポアソン過程で時間 $[0, t]$ に起きるイベント数はどの分布に従うか？`,options:[`指数分布`,`$N(\\lambda t, \\lambda t)$`,`$\\text{Po}(\\lambda t)$`,`$B(t, \\lambda)$`],correctAnswer:2,explanation:`$N(t) \\sim \\text{Po}(\\lambda t)$ で、期待値・分散ともに $\\lambda t$ です。区間の長さに比例して期待件数が増えます。指数分布は件数ではなく、出来事の間の時間の分布です。`},{id:`mc1-5`,question:`ブラウン運動 $B_t$ の増分 $B_t - B_s$（$t > s$）が従う分布はどれか？`,options:[`$N(s, t)$`,`$\\text{Exp}(1/(t-s))$`,`$N(0, 1)$`,`$N(0, t-s)$`],correctAnswer:3,explanation:`ブラウン運動の増分は $B_t - B_s \\sim N(0, t-s)$ で、分散は経過時間 $t-s$ に比例します。ランダムウォークで $t$ 歩後の分散が $t$ になるのと同じです。`},{id:`mc1-6`,question:`MCMC でマルコフ連鎖の定常分布を使う方法として正しいものはどれか？`,options:[`目標の分布を定常分布に持つ連鎖を作り、長く動かして状態を集める`,`推移確率行列から定常分布を式で解いてから、そこから直接サンプルを引く`,`推移確率行列の固有値を使って、事後分布の分母の積分を計算する`,`連鎖は使わず、独立な乱数を目標の分布から直接たくさん引く`],correctAnswer:0,explanation:`MCMC は、目標の分布（事後分布）を定常分布に持つエルゴード的な連鎖を作り、長く動かします。どこから出発しても定常分布に近づくので、十分に動かした後の状態は目標の分布からのサンプルとみなせます。定常分布を式で解けるなら MCMC は要りません。`},{id:`mc1-7`,question:`1次元の対称ランダムウォーク（$p=1/2$）について、原点に戻ることに関する正しい説明はどれか？`,options:[`確率 $1/2$ で原点に戻り、確率 $1/2$ で戻らない`,`確率1でいつか原点に戻る（再帰的）`,`原点に戻らないまま遠ざかる確率が正である`,`決まった歩数のうちに、必ず原点に戻る`],correctAnswer:1,explanation:`1次元と2次元の対称ランダムウォークは再帰的で、確率1でいつか原点に戻ります。戻らずに遠ざかる確率が正になるのは3次元以上です。いつか戻るといっても、何歩までに戻ると決まった歩数はありません。`},{id:`mc1-8`,question:`状態が有限個で、既約かつ非周期的な（エルゴード的な）マルコフ連鎖の性質として正しいものはどれか？`,options:[`推移確率行列が必ず対称になり、定常分布は一様になる`,`定常分布が存在せず、状態の割合はいつまでも揺れ続ける`,`どの状態から出発しても、時刻とともに定常分布に近づく`,`有限の歩数のうちに、ちょうど定常分布に到達して止まる`],correctAnswer:2,explanation:`エルゴード的な連鎖では定常分布がただ1つで、どこから出発してもそこへ近づきます。天気の例では晴れの確率と $2/3$ の差が1日ごとに 0.4 倍に縮み、限りなく近づきますが、有限の日数でちょうど一致するわけではありません。`},{id:`mc1-9`,question:`本文の天気の例（晴れ→晴れ 0.8、雨→晴れ 0.4）で、今日が雨のとき、明後日が晴れである確率はいくらか？`,options:[`$0.40$`,`$0.56$`,`$0.60$`,`$0.67$`],correctAnswer:1,explanation:`「雨→晴れ→晴れ」が $0.4 \\times 0.8 = 0.32$、「雨→雨→晴れ」が $0.6 \\times 0.4 = 0.24$ で、足して $0.56$ です（$P^2$ の2行1列目）。$0.40$ は明日が晴れの確率、$0.67$ は長い目で見た晴れの割合 $2/3$ です。`},{id:`mc1-10`,question:`晴れの翌日が晴れである確率が 0.9、雨の翌日が晴れである確率が 0.3 の連鎖で、長い目で見た晴れの日の割合（定常分布の晴れの値）はいくらか？`,options:[`$0.50$`,`$0.70$`,`$0.75$`,`$0.90$`],correctAnswer:2,explanation:`晴れ→雨が $0.1$、雨→晴れが $0.3$ です。定常分布では行き来がつり合い $0.1\\,\\pi_1 = 0.3\\,\\pi_2$ なので $\\pi_1 = 3\\pi_2$、$\\pi_1 + \\pi_2 = 1$ から $\\pi_1 = 0.75$ です。$0.90$ は晴れの翌日が晴れの確率で、定常分布ではありません。`}]},{id:`3.3b-mcmc`,updatedAt:`2026-11-30`,title:`MCMC の手順：メトロポリス・ヘイスティングス法とギブスサンプリング`,chapter:15,description:`答えの分かる2変量正規分布を事後分布に見立てて、メトロポリス法の受け入れ確率、詳細つり合いで事後分布が定常分布になる理由、ヘイスティングスの補正、ギブスサンプリング、バーンインと歩幅の選び方を学びます。`,content:`💡 **このモジュールで学ぶこと**

[ベイズ推定とMCMC](/stats-pre1/3.1-bayes/)では、事後分布の式が求まらないときに、事後分布に従うサンプルを作る MCMC を紹介しました。では、分母の積分が求まらず、式の分からない分布に従う値を、どうやって作るのでしょうか。また、作った値の列が本当に事後分布に従うと言えるのはなぜでしょうか。

ここでは、答えが分かっている事後分布で手順を確かめます。2つの母数 $\\theta_1, \\theta_2$ の事後分布が、平均0、分散1、相関0.8の[2変量正規分布](/stats-pre1/1.9-multivariate/)になったとします。

読み終えると、次のことができるようになります。

- メトロポリス法で、候補を受け入れる確率を計算できる
- 事後分布が連鎖の定常分布になる理由を、詳細つり合いで説明できる
- 候補の出し方が対称でないとき、受け入れる確率を補正できる
- ギブスサンプリングで、条件付き分布から1つずつ値を引ける
- 初めの部分を捨てる理由と、歩幅や相関が効率にどう効くかを説明できる

---

### 1. メトロポリス法：候補を出して、受け入れるか決める

いまの点 $x = (\\theta_1, \\theta_2)$ から、少しずらした候補 $y$ を出します。ここでは $\\theta_1, \\theta_2$ それぞれに、平均0、標準偏差0.5の正規分布に従う乱数を足します。この標準偏差を**歩幅**と呼びます。

候補を受け入れる確率は、事後分布の密度 $\\pi$ の比で決めます。

$$\\alpha(x, y) = \\min\\left(1,\\ \\frac{\\pi(y)}{\\pi(x)}\\right)$$

受け入れたら候補へ移り、受け入れなければ、いまの点にもう一度とどまります。とどまった回も、密度の高い点に長くいる重みとして1つ数えます。この手順を**メトロポリス法**と呼びます。

比をとるので、事後分布の分母の積分は打ち消し合って要りません。尤度と事前分布の積 $P(\\text{data} \\mid \\theta)\\,P(\\theta)$ が計算できれば足ります。この例の密度は、次の式に比例します。

$$\\pi(\\theta_1, \\theta_2) \\propto \\exp\\left(-\\frac{\\theta_1^2 - 2 \\times 0.8\\,\\theta_1\\theta_2 + \\theta_2^2}{2(1 - 0.8^2)}\\right)$$

いまの点 $(0, 0)$ では指数の中が0なので、比は候補で計算した $\\exp$ の値そのものです（分母は $0.72$）。候補 $(0.6, 0.4)$ なら $e^{-0.189} = 0.828$、候補 $(0.6, -0.4)$ なら $e^{-1.256} = 0.285$ です。

2つの候補は $(0, 0)$ から同じ距離ですが、2つの母数が同じ向きにずれた方が受け入れやすくなります。相関が正だからです。

[[think:候補の密度がいまの点より高いときは、どうなるでしょうか。]]比が1を超えるので、$\\alpha = 1$ で必ず受け入れます。密度の高い方へは必ず移り、低い方へもときどき移るので、山の頂上にとどまらず、分布全体を回ります。[[/think]]

次の図は、わざと分布の外れ $(-2, 2)$ から、歩幅0.5で60歩動かした経路です。$(-2, 2)$ の密度は、中心の $e^{-20}$ 倍（約5億分の1）しかありません。

[[f-mh-path]]

---

### 2. なぜ事後分布に従うのか：詳細つり合い

この手順は、次の点を1つ前の点だけから決めるので、[マルコフ連鎖](/stats-pre1/3.3-markov/)です。事後分布 $\\pi$ がこの連鎖の定常分布になっていれば、長く動かした後の点は $\\pi$ に従います。

$x$ から $y$ へ移る確率（連続なら密度）を $P(x \\to y)$ と書きます。次の**詳細つり合い**が成り立てば、$\\pi$ は定常分布です。

$$\\pi(x)\\,P(x \\to y) = \\pi(y)\\,P(y \\to x)$$

左辺は「$x$ にいて $y$ へ移る」流れ、右辺は「$y$ にいて $x$ へ移る」流れです。どの2点の間でも、行きと帰りの流れが等しいという条件です。

点が $\\pi$ に従って散らばっているとき、両辺を $x$ について足します（連続なら積分します）。

$$\\begin{aligned} \\sum_x \\pi(x)\\,P(x \\to y) &= \\pi(y) \\sum_x P(y \\to x) \\\\ &= \\pi(y) \\end{aligned}$$

左辺は1歩後に $y$ にいる確率です。$y$ からどこかへ移る確率の合計は1なので、右辺は $\\pi(y)$ です。これは[マルコフ連鎖](/stats-pre1/3.3-markov/)の $\\boldsymbol{\\pi}P = \\boldsymbol{\\pi}$ を点ごとに書いたもので、1歩動かしても散らばり方は変わりません。

メトロポリス法では、$x$ から $y$ を候補に出す確率と、$y$ から $x$ を候補に出す確率が等しく、これを $q$ と書きます。$x \\neq y$ なら、移る確率は「候補に出す」と「受け入れる」の積 $P(x \\to y) = q\\,\\alpha(x, y)$ です。

$$\\pi(x)\\, q\\, \\min\\left(1, \\frac{\\pi(y)}{\\pi(x)}\\right) = q\\, \\min\\bigl(\\pi(x),\\ \\pi(y)\\bigr)$$

右辺は $x$ と $y$ を入れ替えても同じなので、詳細つり合いが成り立ちます。

さらに、候補が正規分布なので、連鎖はどの範囲へも1歩で移る確率があり、周期もありません。そのため[エルゴード的](/stats-pre1/3.3-markov/)な連鎖と同じく、どこから出発しても $\\pi$ に近づきます。

---

### 3. 候補の出し方が対称でないとき：ヘイスティングスの補正

第2節の計算は、行きと帰りで候補の出しやすさ $q$ が等しいことを使いました。けれども、いまの点によらず決まった分布から候補を出すときのように、行きと帰りで違う場合もあります。このとき $x$ から $y$ を出す確率 $q(y \\mid x)$ と、逆向きの $q(x \\mid y)$ は等しくありません。

そこで、受け入れる確率に、候補の出しやすさの比を掛けて補正します。

$$\\alpha(x, y) = \\min\\left(1,\\ \\frac{\\pi(y)\\, q(x \\mid y)}{\\pi(x)\\, q(y \\mid x)}\\right)$$

出しやすい候補ほど受け入れる確率を下げて、行き来のつり合いを取り直すのです。この一般形を**メトロポリス・ヘイスティングス法**と呼び、$q$ が対称なら第1節の式に戻ります。

---

### 4. ギブスサンプリング：1つずつ条件付き分布から引く

条件付き分布が分かれば、歩幅を決めず、候補を断らずに済みます。母数が複数あるとき、ほかを固定して1つずつ、その[条件付き分布](/stats-pre1/1.9-multivariate/)から値を引く方法が**ギブスサンプリング**です。

2変量正規分布の条件付き分布は、平均が相関×もう一方の値、分散が $1 - 0.8^2 = 0.36$ の正規分布です。

$$\\begin{aligned} \\theta_1 \\mid \\theta_2 &\\sim N(0.8\\,\\theta_2,\\ 0.36) \\\\ \\theta_2 \\mid \\theta_1 &\\sim N(0.8\\,\\theta_1,\\ 0.36) \\end{aligned}$$

出発点 $(-2, 2)$ では、まず $\\theta_1$ を $N(1.6,\\ 0.36)$ から引きます。引いた値が1.21なら、次に $\\theta_2$ を $N(0.968,\\ 0.36)$ から引き、0.86を得ます。この2回で1巡です。

[[f-gibbs-path]]

候補の出し方 $q$ を条件付き分布にすると、$\\theta_2$ を止めて $\\theta_1$ だけ動かすとき、第3節の比の分子と分母はどちらも $\\pi(\\theta_2)\\,\\pi(\\theta_1 \\mid \\theta_2)\\,\\pi(\\theta_1' \\mid \\theta_2)$ になります。比がちょうど1なので、候補を断ることがありません。ギブスサンプリングは、候補をいつも受け入れるメトロポリス・ヘイスティングス法の特別な場合です。

横か縦にしか動けないので、相関が強いと1巡で進める距離が短くなります。新しい $\\theta_1$ は $0.8 \\times$（直前の $\\theta_2$）に、その $\\theta_2$ は $0.8 \\times$（1巡前の $\\theta_1$）に誤差を足したものです。合わせて $0.8 \\times 0.8 \\times$（1巡前の $\\theta_1$）に誤差を足した形なので、1巡前の値との相関（**自己相関**）は $0.8^2 = 0.64$ です。

相関が0.99なら自己相関は0.98になり、分布の端から端へ行くのに長くかかります。

---

### 5. 実際に使うとき

$\\pi$ に従うのは長く動かした後です。出発点の影響が残る初めの部分を**バーンイン**と呼び、捨てます。メトロポリス法の図では、外れから95%の楕円に入るまでの初めの15歩ほどです。

続く点どうしは似ているので、点の数ほどの情報はありません。何歩かおきに残す（間引く）こともあります。歩幅を変えて、メトロポリス法を20万歩ずつ動かしました。

| 歩幅 | 受け入れ | $\\theta_1$ の自己相関 |
|---|---|---|
| 0.1 | 92% | 0.996 |
| 0.5 | 64% | 0.94 |
| 1.0 | 40% | 0.89 |
| 5.0 | 4% | 0.95 |

歩幅が小さいと、ほとんど受け入れても少ししか動きません。大きいと、遠くへ跳ぶ候補を断ってばかりで、同じ点にとどまります。どちらの端でも自己相関は高く、その間で低くなります。受け入れる割合が2〜5割程度になるように歩幅を選ぶのが目安です。20万歩の点の平均は0.02、相関は0.80で、正解の0と0.8に合いました。

落ち着いたかどうかは、別々の出発点から複数の連鎖を動かし、同じ分布になるかを比べて確かめます。

最初の問いに戻ります。式の分からない事後分布でも、密度の比さえ計算できれば、メトロポリス・ヘイスティングス法で候補を受け入れるか決められます。条件付き分布から引けるならギブスサンプリングも使えます。詳細つり合いによって事後分布が連鎖の定常分布になるので、バーンインを捨てた後の点は事後分布に従います。ただし続く点は似ているので、その分多くの点が要ります。`,keyFormulas:[{label:`メトロポリス・ヘイスティングス法の受け入れ確率`,formula:`\\alpha(x, y) = \\min\\left(1,\\ \\dfrac{\\pi(y)\\,q(x \\mid y)}{\\pi(x)\\,q(y \\mid x)}\\right)`},{label:`詳細つり合い（成り立てば目標の分布が定常分布）`,formula:`\\pi(x)\\,P(x \\to y) = \\pi(y)\\,P(y \\to x)`},{label:`ギブスサンプリング（2つの母数）`,formula:`\\theta_1 \\sim \\pi(\\theta_1 \\mid \\theta_2),\\quad \\theta_2 \\sim \\pi(\\theta_2 \\mid \\theta_1)\\ \\text{を交互に}`}],quiz:[{id:`mcmc1-1`,question:`メトロポリス法で、いまの点の事後密度が0.20、候補の事後密度が0.05でした（候補の出し方は対称）。候補を受け入れる確率はいくつですか。`,options:[`$0.25$`,`$4$`,`$0.05$`,`$1$`],correctAnswer:0,explanation:`$\\alpha = \\min(1,\\ 0.05/0.20) = 0.25$ です。4は比を逆にとった値で、確率は1を超えません。0.05は候補の密度そのもの、1は密度が高い候補のときの値です。`},{id:`mcmc1-2`,question:`メトロポリス法の受け入れ確率の計算に、事後分布の分母（データの周辺確率）が要らない理由はどれですか。`,options:[`分母は事前分布の積分と等しく、事前分布から別に求められるから`,`MCMC では事前分布を使わず、尤度だけで受け入れを決めるから`,`2つの点の事後密度の比をとるので、分母が打ち消し合うから`,`分母はデータの数によらず、いつも1になるように決めてあるから`],correctAnswer:2,explanation:`受け入れ確率は $\\pi(y)/\\pi(x)$ の比だけで決まり、どちらの密度にも同じ分母がかかるので打ち消し合います。尤度と事前分布の積が計算できれば足ります。`},{id:`mcmc1-3`,question:`メトロポリス法で、候補を受け入れなかった回はどう扱いますか。`,options:[`その回は数えずに捨てて、同じ点から別の候補をもう一度出す`,`いまの点にとどまり、その点をもう一度サンプルとして数える`,`断った候補の点も、そのままサンプルとして1つ数える`,`断ったところで連鎖を止め、出発点から動かし直す`],correctAnswer:1,explanation:`断った回は、いまの点にもう一度とどまったものとして数えます。断った回を捨てると、密度の高い点に長くとどまるという重みが失われ、事後分布に従わなくなります。`},{id:`mcmc1-4`,question:`事後分布 $\\pi$ がマルコフ連鎖の定常分布になるための十分条件として、メトロポリス法で確かめる式はどれですか。`,options:[`$\\pi(x) = \\pi(y)$`,`$P(x \\to y) = P(y \\to x)$`,`$\\pi(x)\\,P(y \\to x) = \\pi(y)\\,P(x \\to y)$`,`$\\pi(x)\\,P(x \\to y) = \\pi(y)\\,P(y \\to x)$`],correctAnswer:3,explanation:`詳細つり合い $\\pi(x)P(x \\to y) = \\pi(y)P(y \\to x)$ です。点が $\\pi$ に従っているとき、両辺を $x$ について足すと、1歩後も $\\pi$ に従うことが分かります。移る確率そのものが対称である必要はありません。`},{id:`mcmc1-5`,question:`候補を、いまの点によらない分布 $q$ から出すとき（対称でない出し方）、受け入れ確率はどうなりますか。`,options:[`$\\min\\left(1,\\ \\dfrac{\\pi(y)\\,q(x)}{\\pi(x)\\,q(y)}\\right)$`,`$\\min\\left(1,\\ \\dfrac{\\pi(y)\\,q(y)}{\\pi(x)\\,q(x)}\\right)$`,`$\\min\\left(1,\\ \\dfrac{\\pi(y)}{\\pi(x)}\\right)$ のまま`,`$\\min\\left(1,\\ \\dfrac{q(x)}{q(y)}\\right)$`],correctAnswer:0,explanation:`ヘイスティングスの補正では、密度の比に、逆向きと順向きの出しやすさの比 $q(x \\mid y)/q(y \\mid x)$ を掛けます。いまの点によらない出し方なら $q(x)/q(y)$ です。出しやすい候補ほど受け入れる確率が下がり、つり合いが取れます。`},{id:`mcmc1-6`,question:`平均0、分散1、相関0.5の2変量正規分布でギブスサンプリングをします。$\\theta_2 = 2$ のとき、$\\theta_1$ を引く分布はどれですか。`,options:[`$N(2,\\ 1)$`,`$N(1,\\ 0.75)$`,`$N(1,\\ 0.5)$`,`$N(0,\\ 1)$`],correctAnswer:1,explanation:`条件付き分布は平均 $\\rho\\theta_2 = 0.5 \\times 2 = 1$、分散 $1 - \\rho^2 = 0.75$ の正規分布です。$N(0,\\ 1)$ は $\\theta_2$ を無視した周辺分布、$N(1,\\ 0.5)$ は分散を $1-\\rho$ とした誤りです。`},{id:`mcmc1-7`,question:`ギブスサンプリングについて、正しいものはどれですか。`,options:[`候補を断ることが多いので、同じ歩数ならメトロポリス法よりいつも遅く進む`,`条件付き分布が分からなくても、同時分布の密度の比だけで使える`,`母数が1つのときに、その母数の周辺分布から直接引く方法である`,`候補をいつも受け入れる、メトロポリス・ヘイスティングス法の特別な場合`],correctAnswer:3,explanation:`ギブスサンプリングは、条件付き分布そのものを候補の出し方にするので、受け入れ確率がいつも1になります。条件付き分布から引けることが前提で、母数が複数のときに使います。`},{id:`mcmc1-8`,question:`相関の強い2つの母数にギブスサンプリングを使うと、どうなりますか。`,options:[`横と縦にしか動けず1巡の動きが小さいので、自己相関が高くなる`,`斜めに長い分布に沿って動けるので、相関が強いほど速く全体を回る`,`相関が強いと詳細つり合いが崩れ、事後分布が定常分布でなくなる`,`条件付き分布から直接引くので、相関の強さは効率に関係しない`],correctAnswer:0,explanation:`ギブスサンプリングは1つずつ直角に動くので、斜めに細長い分布では1巡の動きが小さくなります。2変量正規分布では1巡ごとの自己相関が $\\rho^2$ で、$\\rho = 0.99$ なら0.98です。それでも事後分布は定常分布のままで、時間をかければ正しい分布に近づきます。`},{id:`mcmc1-9`,question:`メトロポリス法の歩幅（候補をずらす標準偏差）をとても小さくすると、どうなりますか。`,options:[`密度の比が小さくなるのでほとんど断り、同じ点にとどまり続ける`,`ほとんど受け入れるが少ししか動かず、点どうしの自己相関が高くなる`,`小さな歩幅では詳細つり合いが崩れ、事後分布と違う分布に近づく`,`出発点から少しずつしか離れないので、バーンインがまったく要らなくなる`],correctAnswer:1,explanation:`候補がいまの点のすぐ近くなので、密度の比がほぼ1で、ほとんど受け入れます。けれども1歩が小さいので、分布全体を回るのに長くかかります。本文の例では歩幅0.1で受け入れ92%、1歩ごとの自己相関0.996でした。`},{id:`mcmc1-10`,question:`MCMC の初めの部分（バーンイン）を捨てる理由はどれですか。`,options:[`初めの部分は受け入れ確率が低く、サンプルの数が足りないから`,`初めの部分は乱数の質が悪く、密度の比の計算が不正確だから`,`出発点の影響が残っていて、まだ事後分布に従っていないから`,`初めの部分は自己相関が0で、点どうしの似方が後と違うから`],correctAnswer:2,explanation:`連鎖は長く動かした後に定常分布へ近づきます。密度の低い出発点から始めると、初めの点は中心へ向かう途中にあり、事後分布のサンプルとしては偏っています。`}]},{id:`3.2-timeseries`,updatedAt:`2026-12-04`,title:`時系列解析`,chapter:15,description:`アイス店の月次売上を例に、成分分解・定常性と差分・自己相関と偏自己相関から、AR・MA・ARIMA の見分け方と予測、状態空間モデルとスペクトル解析を学びます。`,content:`💡 **このモジュールで学ぶこと**

アイスクリーム店の月次売上のように、順に並んだデータを**時系列**と呼びます。過去の値が次の値の手がかりになる点が、これまでの独立なデータとの違いです。読み終えると、次のことができるようになります。

1. 系列をトレンド・季節変動・不規則変動に分け、差分で定常な系列に直せる
2. 自己相関と偏自己相関の形から、AR か MA かを見分けられる
3. AR(1) で次の期を予測し、ARIMA$(p,d,q)$ の3つの数の意味と、状態空間モデル・スペクトルが何を見るものかを言える

[[f-timeseries]]

---

### 1. 成分分解：系列を3つに分ける

何が売上を動かしているかを見分けるために、系列を3つに分けます。図の売上には、年々の伸び（**トレンド**）、12か月ごとの山と谷（**季節変動**）、それ以外の不規則な揺れ（**不規則変動**）が重なっています。時点 $t$ の値を

$$y_t = T_t + S_t + I_t$$

と足し算で分けるのが加法モデルです。売上が伸びるにつれて夏と冬の差も広がるときは、掛け算 $y_t = T_t \\times S_t \\times I_t$ の乗法モデルを使います（対数をとれば足し算に戻ります）。

---

### 2. 定常性と差分：予測の土台をそろえる

過去から未来を予測するには、平均とばらつき、$k$ 期離れた値どうしの共分散が、時点 $t$ によらず一定である必要があります。これを**定常**と呼びます。トレンドのある売上は平均が上がり続けるので、定常ではありません。

定常でない代表が**ランダムウォーク** $y_t = y_{t-1} + \\varepsilon_t$ です（[マルコフ連鎖と確率過程の基礎](/stats-pre1/3.3-markov/)の酔歩と同じ形）。$\\varepsilon_t$ は毎期新しく加わる誤差です。隣どうしの差をとると、$y_t - y_{t-1} = \\varepsilon_t$ だけが残ります。

[[f-ts-diff]]

売上が $100,\\ 103,\\ 106,\\ 109$ と一定に伸びるなら、差は $3,\\ 3,\\ 3$ で右上がりが消えます。これが1回の差分です。曲がりが残れば、もう一度差をとります。季節の波は、12か月前との差をとると消えます。

ランダムウォークの $y_{t-1}$ の係数が1であることを、**単位根**があるといいます（係数の絶対値が1未満なら定常です）。**ADF検定**は「単位根がある（定常でない）」を帰無仮説にした検定で、棄却されれば、その系列を差分をとらずにそのまま使います。

---

### 3. 自己相関と偏自己相関：過去とのつながりを測る

過去の何期前が手がかりになるかを測るために、定常な系列で、今の値と $k$ 期前の値の相関を**自己相関係数**と呼びます。

$$r_k = \\frac{\\sum_{t=1}^{n-k}(y_t-\\bar{y})(y_{t+k}-\\bar{y})}{\\sum_{t=1}^{n}(y_t-\\bar{y})^2}$$

分子は $k$ 期ずらした2つの偏差の積、分母は全体のばらつきです。$k$ を横軸に $r_k$ を並べた図を**コレログラム**と呼びます。平均0・分散一定で自己相関の無い系列（**ホワイトノイズ**）なら、$r_k$ はほとんどのラグで $\\pm 2/\\sqrt{n}$ の帯（$n=100$ なら $\\pm0.2$）に収まります。

$y_t$ と $y_{t-2}$ が相関していても、$y_{t-1}$ を通じたつながりだけかもしれません。間の $y_{t-1}, \\ldots, y_{t-k+1}$ の影響を取り除いた $y_t$ と $y_{t-k}$ の相関を**偏自己相関**と呼びます。

---

### 4. AR・MA・ARIMA：次の期を予測する

予測の手がかりは、過去の値か、過去の誤差のどちらかです。過去の値を使うのが **AR($p$)**（自己回帰）で、過去 $p$ 期の自分の値で今を表します。平均からのずれが $y_t = 0.8\\,y_{t-1}+\\varepsilon_t$ に従い、今期が $+10$ なら、次の期の予測は $+8$、その次は $+6.4$ です。1期前を通じて2期前ともつながるので、自己相関はゆっくり減り、偏自己相関は $p$ 期（この例では1期）より先で0になります（下の図の左）。

過去の誤差を使うのが **MA($q$)**（移動平均）で、過去 $q$ 期の誤差（ショック）が今に残るモデルです。$y_t = \\varepsilon_t + 0.8\\,\\varepsilon_{t-1}$ では、1期前のショックは今の値に効きますが2期前は効かないので、自己相関が $q$ 期（この例では1期）より先で0になります（図の右）。

[[f-ts-acf]]

**ARIMA$(p,d,q)$** は、$d$ 回差分をとって定常にした系列に、AR($p$) と MA($q$) を当てはめたモデルです。候補の $(p,d,q)$ は、コレログラムで目星をつけ、[AIC](/stats-pre1/1.23-model-selection/) で比べて選びます。残差がホワイトノイズになれば、取り出せるつながりは取り出せています。

---

### 5. 状態空間モデル：見えない水準を追う

AR や MA は観測値をそのまま使いました。観測値に測定の誤差が乗っていて、本当の水準を知りたいときは、別の形が要ります。もっとも簡単な形は、第2節のランダムウォークで動く見えない水準 $\\mu_t$ と、それに誤差が乗った観測値 $y_t$ の2段です。

$$\\begin{aligned} \\mu_t &= \\mu_{t-1} + w_t &&\\text{（状態方程式）} \\\\ y_t &= \\mu_t + v_t &&\\text{（観測方程式）} \\end{aligned}$$

[[f-state-space]]

新しい $y_t$ が来るたびに、前の期からの予測と観測を混ぜて $\\mu_t$ を更新する計算が**カルマンフィルタ**です。ARIMA もこの形に書き直せます。

---

### 6. スペクトル解析：どの周期が強いか

成分分解は系列を伸び・季節・揺れに分けました。どの周期の波が強いかを知りたいときは、周期ごとに分けます。系列を周期の違う波の足し合わせとみなし、各周期の波の強さを並べたものを**スペクトル**と呼びます。月次のアイス売上なら、12か月の周期に大きな山が立ちます。

スペクトルをデータから推定する基本の道具が**ペリオドグラム**です。長さ $n$ の系列で、$n$ 期の間に $k$ 回くり返す波（周期 $n/k$）ごとに、系列がその波とどれだけ重なるかを cos と sin の両方で測り、2乗して足します。

$$\\begin{aligned} I(f_k) = \\frac{1}{n}\\Big\\{ &\\Big(\\sum_{t=1}^{n} y_t \\cos 2\\pi f_k t\\Big)^2 \\\\ &+ \\Big(\\sum_{t=1}^{n} y_t \\sin 2\\pi f_k t\\Big)^2 \\Big\\} \\end{aligned}$$

$f_k = k/n$ で、$k = 1, \\ldots, n/2$ を調べます。たとえば48か月の系列 $y_t = 3\\cos(2\\pi t/12) + 1.5\\cos(2\\pi t/6)$ では、$k = 4$（周期12か月）で $I = (3 \\times 48/2)^2/48 = 108$、$k = 8$（周期6か月）で $27$、ほかの $k$ では0になります。

[[f-periodogram]]

実際のデータには不規則変動があるので、ほかの周期にも小さな棒が散らばります。また、ペリオドグラムは $n$ を増やしても各周期の値の揺れが小さくならないので、隣り合う周期どうしで平均して滑らかにしてから読みます。`,keyFormulas:[{label:`AR(p) モデル`,formula:`y_t = \\phi_1 y_{t-1} + \\cdots + \\phi_p y_{t-p} + \\varepsilon_t`},{label:`MA(q) モデル`,formula:`y_t = \\varepsilon_t + \\theta_1\\varepsilon_{t-1} + \\cdots + \\theta_q\\varepsilon_{t-q}`},{label:`自己相関係数`,formula:`\\rho_k = \\frac{\\text{Cov}(y_t,\\,y_{t-k})}{\\text{Var}(y_t)}`},{label:`AR(1) の自己相関（係数 0.8 なら 0.8、0.64、0.51）`,formula:`\\rho_k = \\phi^k`},{label:`状態空間モデル（ローカルレベル）`,formula:`\\begin{aligned} \\mu_t &= \\mu_{t-1} + w_t \\\\ y_t &= \\mu_t + v_t \\end{aligned}`}],quiz:[{id:`t1-1`,question:`時系列の平均・分散・$k$ 期離れた値どうしの共分散が、時点 $t$ によらず一定である性質を何と呼ぶ？`,options:[`線形性`,`定常性`,`周期性`,`収束性`],correctAnswer:1,explanation:`定常性です。トレンドのある売上は平均が上がり続けるので定常ではありません。AR や MA は定常な系列を前提にするので、定常でない系列は差分をとってから当てはめます（その回数が ARIMA の $d$ です）。`},{id:`t1-2`,question:`平均からのずれが $y_t = 0.8\\,y_{t-1} + \\varepsilon_t$ に従う。今期のずれが $+10$ のとき、2期先のずれの予測は？`,options:[`$+6.4$`,`$+8$`,`$+1.6$`,`$+10$`],correctAnswer:0,explanation:`誤差の平均は0なので、1期先は $0.8 \\times 10 = 8$、2期先は $0.8 \\times 8 = 6.4$ です。$+8$ は1期先、$+1.6$ は $0.8 \\times 2$ と掛け算を取り違えた値、$+10$ はランダムウォーク（係数1）のときの予測です。`},{id:`t1-3`,question:`状態空間モデル $\\mu_t = \\mu_{t-1} + w_t$、$y_t = \\mu_t + v_t$ で、観測できるものはどれか？`,options:[`水準 $\\mu_t$ だけ`,`揺らぎ $w_t$ と誤差 $v_t$`,`水準 $\\mu_t$ と観測値 $y_t$ の両方`,`観測値 $y_t$ だけ`],correctAnswer:3,explanation:`見えるのは $y_t$ だけで、水準 $\\mu_t$ は見えない状態です。状態方程式が $\\mu_t$ の動き方、観測方程式が $\\mu_t$ に誤差 $v_t$ が乗って $y_t$ になることを表します。見えない $\\mu_t$ を $y_t$ から1期ずつ更新して推定するのがカルマンフィルタです。`},{id:`t1-4`,question:`ある定常な系列のコレログラムで、自己相関はラグ1だけ帯の外に出て2以降は帯の中、偏自己相関は符号を変えながらゆっくり小さくなった。当てはまりそうなモデルは？`,options:[`AR(1)`,`ランダムウォーク`,`MA(1)`,`ホワイトノイズ`],correctAnswer:2,explanation:`MA(1) では1期前のショックだけが今に残るので、自己相関が1期で途切れ、偏自己相関はゆっくり減ります。AR(1) はその逆で、自己相関がゆっくり減り、偏自己相関が1期で途切れます。ホワイトノイズならどのラグも帯の中です。`},{id:`t1-5`,question:`ARIMA$(p,d,q)$ の $d$ が表すものは？`,options:[`AR で何期前まで見るか`,`差分をとる回数`,`MA で何期前の誤差まで見るか`,`季節の周期の長さ`],correctAnswer:1,explanation:`$d$ は差分の回数です。$100, 103, 106, 109$ のように一定に伸びる系列は1回の差分で $3, 3, 3$ と平らになり、$d = 1$ です。$p$ は AR の次数、$q$ は MA の次数です。`},{id:`t1-6`,question:`ホワイトノイズの説明として正しいものは？`,options:[`平均が時間とともに増える系列`,`1期前の値の0.8倍に誤差を足した系列`,`平均0・分散一定で、どのラグでも自己相関が0の系列`,`12か月ごとに同じ値をくり返す系列`],correctAnswer:2,explanation:`ホワイトノイズは過去の値から次の値を予測する手がかりが無い系列です。モデルを当てはめた残差がホワイトノイズになれば、取り出せるつながりは取り出せています。1期前の0.8倍に誤差を足した系列は AR(1) で、自己相関があります。`},{id:`t1-7`,question:`売上が伸びるにつれて、夏と冬の差も大きくなっていく。成分分解で使うべきモデルは？`,options:[`加法モデル`,`ランダムウォーク`,`MA モデル`,`乗法モデル`],correctAnswer:3,explanation:`季節の振れ幅が水準に比例して広がるときは、$y_t = T_t \\times S_t \\times I_t$ の乗法モデルを使います。対数をとると足し算になり、加法モデルとして扱えます。振れ幅が水準によらず一定なら加法モデルです。`},{id:`t1-8`,question:`ADF 検定の帰無仮説は？`,options:[`単位根がある（定常でない）`,`系列は定常である`,`自己相関がすべて0である`,`季節変動が無い`],correctAnswer:0,explanation:`ADF 検定は「単位根がある」を帰無仮説にします。棄却されれば、差分をとらずに定常な系列として扱えます。棄却されなければ、差分をとってからもう一度確かめます。`},{id:`t1-9`,question:`$n = 100$ の系列のコレログラムで、ホワイトノイズならほぼ $r_k$ が収まる帯は？`,options:[`$\\pm 0.02$`,`$\\pm 0.1$`,`$\\pm 0.2$`,`$\\pm 0.4$`],correctAnswer:2,explanation:`帯は $\\pm 2/\\sqrt{n}$ で、$n = 100$ なら $\\pm 2/10 = \\pm 0.2$ です。$\\pm 0.02$ は $2/n$、$\\pm 0.1$ は $1/\\sqrt{n}$ と取り違えた値です。帯の外に出たラグがあれば、そのラグにつながりが残っています。`},{id:`t1-10`,question:`夏に高く冬に低い月次のアイス売上のスペクトルで、大きな山が立つと考えられる周期は？`,options:[`1か月`,`6か月`,`24か月`,`12か月`],correctAnswer:3,explanation:`夏に高く冬に低い波は12か月でひと回りするので、12か月の周期に大きな山が立ちます。スペクトル解析は、系列を周期の違う波の足し合わせとみなし、どの周期の波が強いかを調べます。`}]},{id:`3.4-contingency`,updatedAt:`2026-12-04`,title:`分割表の解析`,chapter:16,description:`2つのカテゴリ変数を数えた表から、独立かどうか（カイ二乗検定・正確検定）、関連の強さ（オッズ比）、第3の変数で分けたときの条件付き独立を学びます。`,content:`💡 **このモジュールで学ぶこと**

「喫煙と肺がんに関連はあるか、あるならどのくらい強いか」。2つのカテゴリ変数を数えた表からこれに答えるのが、分割表の解析です。読み終えると、次の3つができるようになります。

1. 独立なら入るはずの人数（期待度数）を作って $\\chi^2$ 検定ができ、度数が少ないときはフィッシャーの正確検定に切り替えられる
2. オッズ比を計算し、信頼区間とともに関連の強さを読める
3. 第3の変数で分けると関連が消える（条件付き独立）ことを確かめ、対数線形モデルの項と結びつけられる

---

### 1. 独立かどうか：期待度数と $\\chi^2$ 検定

2つのカテゴリ変数の組み合わせごとに人数を数えた表を**分割表**と呼びます。20人の調査（説明のための数字）で、喫煙と肺がんの有無を数えました。括弧の中は期待度数です。

| | 肺がん有 | 肺がん無 | 計 |
| --- | --- | --- | --- |
| 喫煙者 | $a=8$（5.5） | $b=2$（4.5） | 10 |
| 非喫煙者 | $c=3$（5.5） | $d=7$（4.5） | 10 |
| 計 | 11 | 9 | 20 |

喫煙と肺がんが無関係なら、喫煙者10人の中でも肺がん有の割合は全体と同じ $11/20$ のはずです。そこで $10 \\times 11/20 = 5.5$ 人が左上のセルの**期待度数**です。一般に $E_{ij} = (\\text{行計} \\times \\text{列計})/n$ です。観測度数 $O_{ij}$ とのずれを1つの数にまとめます。

$$\\chi^2 = \\sum_{i,j} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}$$

2乗は正負のずれを打ち消させないため、$E_{ij}$ で割るのは期待度数の大きいセルのずれを割り引くためです。どのセルもずれは2.5なので、$\\chi^2 = 2.5^2 \\times (2/5.5 + 2/4.5) \\approx 5.05$ です。

$k$ 行 $l$ 列の表では、独立のもとで $\\chi^2$ は近似的に自由度 $(k-1)(l-1)$ の [$\\chi^2$ 分布](/stats-pre1/1.12-sampling/)に従います。行計と列計が決まっていれば、2×2表は1つのセルを決めると残りが決まるので、自由度は1です。$5.05$ の $p$ 値は約0.025で、5%で有意です。

$\\chi^2$ が大きいと分かっても、どのセルが独立から外れているのかは分かりません。そこで、セルごとのずれを標準化した**調整済み残差**を見ます。

$$d_{ij} = \\frac{O_{ij} - E_{ij}}{\\sqrt{E_{ij}\\,(1 - \\text{行計}/n)(1 - \\text{列計}/n)}}$$

独立のもとで近似的に標準正規分布に従うので、絶対値が1.96を超えるセルは、5%の水準で独立から外れていると読めます。左上のセルは $2.5/\\sqrt{5.5 \\times (1 - 10/20)(1 - 11/20)} \\approx 2.25$ です。2×2表では4つのセルの絶対値がどれも同じで、その2乗が $\\chi^2$ になります（$2.5^2/1.2375 \\approx 5.05$）。ただし、この表は度数が少なく、次の項で見るとおり正規分布の近似はあやしいので、目安として読みます。

分母の $(1 - \\text{行計}/n)(1 - \\text{列計}/n)$ を省いた $(O_{ij} - E_{ij})/\\sqrt{E_{ij}}$ を**ピアソン残差**と呼びます（左上は1.07）。こちらの分散は $(1 - \\text{行計}/n)(1 - \\text{列計}/n)$（左上は0.225）で1より小さいので、1.96と比べると外れを見逃しやすくなります。

#### 度数が少ないとき：イエーツの補正とフィッシャーの正確検定

上の表の期待度数4.5は、$\\chi^2$ 近似を使う目安「期待度数5以上」を下回ります。統計量は整数の度数からとびとびの値をとるのに、比べる $\\chi^2$ 分布は連続なので、度数が少ないと $p$ 値が小さく出がちです。

- **イエーツの連続性補正**：2×2表で、各セルのずれ $|O_{ij} - E_{ij}|$ から0.5を引いてから2乗する
- **フィッシャーの正確検定**：行計（10, 10）と列計（11, 9）を変えずに人を並べ替えたときの $a$ の確率（[超幾何分布](/stats-pre1/1.6-binomial/)）を、近似なしで足す

[[f-fisher-exact]]

| | 統計量 | $p$ 値 |
| --- | --- | --- |
| 補正なし | 5.05 | 0.025 |
| イエーツの補正 | 3.23 | 0.072 |
| フィッシャー | — | 0.070 |

補正なしだけが5%で有意です。度数の少ない2×2表では、フィッシャーの正確検定を使うのが素直です。2×2表の $\\chi^2$ は下の式でも計算でき、補正するときは分子の $(ad-bc)^2$ を $(|ad-bc| - n/2)^2$ に置き換えます。

$$\\chi^2 = \\frac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$$

---

### 2. どのくらい強いか：オッズ比

$\\chi^2$ は人数を10倍にすると10倍になるので、関連の強さそのものではありません。強さを測る代表が**オッズ比**です。**オッズ**は「有」が「無」の何倍か（[ロジスティック回帰と一般化線形モデル](/stats-pre1/2.6-glm/)でも使いました）で、それを2つの行で比べます。

| | 有：無 | オッズ |
| --- | --- | --- |
| 喫煙者 | 8：2 | 4 |
| 非喫煙者 | 3：7 | 0.43 |

$$\\text{OR} = \\frac{a/b}{c/d} = \\frac{ad}{bc} = \\frac{8 \\times 7}{2 \\times 3} \\approx 9.3$$

$\\text{OR} = 1$ なら2つの行のオッズが同じ（独立）で、1より大きければ喫煙者のほうが肺がん有に偏ります。

オッズ比の分布は右に長く伸びるので、対数をとって正規分布で近似し、信頼区間を作ります。

$$\\begin{aligned} \\text{SE}(\\log \\text{OR}) &= \\sqrt{\\tfrac{1}{a} + \\tfrac{1}{b} + \\tfrac{1}{c} + \\tfrac{1}{d}} \\\\ &= \\sqrt{\\tfrac{1}{8} + \\tfrac{1}{2} + \\tfrac{1}{3} + \\tfrac{1}{7}} \\approx 1.05 \\end{aligned}$$

$\\log 9.33 \\approx 2.23$ なので、95%信頼区間は $2.23 \\pm 1.96 \\times 1.05 = (0.18,\\ 4.29)$、指数に戻すと**約1.2から73**です。この区間が1を含まないのは補正なしの検定と同じく正規近似に頼るためで、正確検定では有意になりませんでした。区間の幅も広く、オッズ比の「9倍」はあてになりません。

**ファイ係数**は2×2表の相関係数にあたり、$-1$ から $1$ の値をとります。

$$\\phi = \\frac{ad-bc}{\\sqrt{(a+b)(c+d)(a+c)(b+d)}}$$

この例では $\\phi = 50/\\sqrt{9900} \\approx 0.50$ で、$n\\phi^2 \\approx 5.05$ は第1節の $\\chi^2$ と一致します。$k \\times l$ の表では**クラメールのV**を使い、0（独立）から1の値をとります（2×2表では $V = |\\phi|$）。

$$V = \\sqrt{\\frac{\\chi^2}{n\\,(\\min(k,l)-1)}}$$

---

### 3. 3つの変数：条件付き独立と対数線形モデル

2つの変数の関連が、第3の変数で分けると消えることがあります。夏の80日で、アイスがよく売れた日か、水難事故があった日かを数え、暑い日と涼しい日に分けました。

[[f-cond-indep]]

気温 $C$ を固定すると、アイス $A$ と事故 $B$ が独立になります。これを**条件付き独立**と呼び、$A \\perp B \\mid C$ と書きます。分けたときと合わせたときで関連の向きまで逆転する例が、[統計的因果推論](/stats-pre1/3.7-causal/)のシンプソンのパラドックスです。図の下のように、変数を頂点にし、条件付き独立でない組を辺で結んだものが**グラフィカルモデル**です。辺の無い組は、他の変数を固定すると独立です。

**対数線形モデル**は、独立や関連を各セルの期待度数 $m_{ij}$ の式で表します。独立なら $m_{ij} = n \\times (\\text{行の割合}) \\times (\\text{列の割合})$ の掛け算なので、対数をとると足し算になります。

$$\\log m_{ij} = \\mu + \\lambda_i^A + \\lambda_j^B$$

関連があるときは交互作用項 $\\lambda_{ij}^{AB}$ を足します。3変数では、$AC$ と $BC$ の交互作用を入れて $AB$ を入れないモデルが $A \\perp B \\mid C$ で、上のグラフにあたります。$\\lambda^{AB}$ を入れるなら $\\lambda^{A}$ と $\\lambda^{B}$ も必ず入れる形を**階層モデル**と呼びます。

変数が連続で、まとめて[多変量正規分布](/stats-pre1/1.9-multivariate/)に従うときも、同じようにグラフを描けます。このとき「他の変数をすべて固定すると独立」は、他のすべての変数を固定した[偏相関係数](/stats-pre1/1.5b-correlation/)が0であることと同じです。偏相関は分散共分散行列の逆行列 $\\Omega = \\Sigma^{-1} = (\\omega_{ij})$（**精度行列**と呼びます）から $-\\omega_{ij}/\\sqrt{\\omega_{ii}\\,\\omega_{jj}}$ で求まるので、$\\omega_{ij} = 0$ の組には辺を引きません。これを**ガウシアングラフィカルモデル**と呼びます。

たとえば、正規分布で近似できる量として、アイスの売上 $A$・事故の数 $B$・気温 $C$ の相関が $r_{AC} = 0.8$、$r_{BC} = 0.6$、$r_{AB} = 0.48$ だったとします。気温を固定した偏相関は次のとおり0です。

$$\\begin{aligned} r_{AB \\cdot C} &= \\frac{0.48 - 0.8 \\times 0.6}{\\sqrt{(1 - 0.64)(1 - 0.36)}} \\\\ &= 0 \\end{aligned}$$

相関行列の逆行列を使っても偏相関は同じ値になり、その $(A, B)$ 成分も0です。$A$ と $B$ の間に辺は無く、アイスと事故の図のグラフと同じ形になります。`,keyFormulas:[{label:`独立モデルの期待度数`,formula:`E_{ij} = \\dfrac{n_{i\\cdot}\\, n_{\\cdot j}}{n}`},{label:`独立性検定のカイ二乗統計量`,formula:`\\begin{aligned} \\chi^2 &= \\sum_{i,j}\\dfrac{(O_{ij}-E_{ij})^2}{E_{ij}} \\\\ &\\sim \\chi^2((k-1)(l-1)) \\end{aligned}`},{label:`オッズ比`,formula:`\\text{OR} = \\dfrac{ad}{bc}`},{label:`対数オッズ比の標準誤差`,formula:`\\text{SE}(\\log \\text{OR}) = \\sqrt{\\tfrac{1}{a}+\\tfrac{1}{b}+\\tfrac{1}{c}+\\tfrac{1}{d}}`},{label:`ファイ係数`,formula:`\\phi = \\dfrac{ad-bc}{\\sqrt{(a+b)(c+d)(a+c)(b+d)}}`}],quiz:[{id:`ct1-1`,question:`総数120の分割表で、行計40の行と列計30の列が交わるセルの期待度数（独立なら入るはずの度数）は？`,options:[`$1/4$`,`$10$`,`$30$`,`$40$`],correctAnswer:1,explanation:`$E = 40 \\times 30/120 = 10$ です。独立なら、その行の40人の中でも列の割合 $30/120 = 1/4$ が入るはずだからです。$1/4$ は割合のまま人数に直していない値、$30$ と $40$ は列計・行計そのものです。`},{id:`ct1-2`,question:`2×2分割表で $a=40, b=10, c=20, d=30$ のときオッズ比はいくらか？`,options:[`$3$`,`$6$`,`$4$`,`$2$`],correctAnswer:1,explanation:`$\\text{OR} = ad/bc = 40 \\times 30 / (10 \\times 20) = 1200/200 = 6$。第1グループのオッズは第2グループの6倍です。`},{id:`ct1-3`,question:`3×4分割表の独立性検定の自由度はいくらか？`,options:[`$12$`,`$11$`,`$6$`,`$7$`],correctAnswer:2,explanation:`$(k-1)(l-1) = (3-1)(4-1) = 2 \\times 3 = 6$。一般に $k \\times l$ 分割表の自由度は $(k-1)(l-1)$ です。`},{id:`ct1-4`,question:`分割表の独立性検定でフィッシャーの正確検定を使うべき状況はどれか？`,options:[`3変数以上の関連をまとめて調べたいとき`,`連続変数とカテゴリ変数の関連を調べるとき`,`標本が大きく、どのセルも度数が多いとき`,`期待度数が5未満のセルがあるとき`],correctAnswer:3,explanation:`$\\chi^2$ 分布による近似は度数が少ないと悪くなり、$p$ 値が小さく出がちです。期待度数が5未満のセルがあるとき（特に2×2表）は、行計と列計を固定した超幾何分布で確率を足すフィッシャーの正確検定を使います。「5」は目安です。`},{id:`ct1-5`,question:`対数線形モデル $\\log m_{ij} = \\mu + \\lambda_i^A + \\lambda_j^B$ が表すのはどの仮定か？`,options:[`$A$ と $B$ が独立（交互作用なし）`,`$A$ と $B$ の交互作用がある`,`全セルの度数が等しい`,`$A$ と $B$ が完全に依存している`],correctAnswer:0,explanation:`独立なら期待度数が $n \\times$ 行の割合 $\\times$ 列の割合 の掛け算になるので、対数をとると $\\mu + \\lambda_i^A + \\lambda_j^B$ の足し算になります。関連があるときは交互作用項 $\\lambda_{ij}^{AB}$ を足します。`},{id:`ct1-6`,question:`条件付き独立性 $A \\perp B \\mid C$ の意味はどれか？`,options:[`$A$ と $B$ が周辺独立`,`$C$ を固定すると $A$ と $B$ が独立`,`$C$ が $A$ の原因であり $B$ の原因でもある`,`$A$, $B$, $C$ がすべて互いに独立`],correctAnswer:1,explanation:`$C$ の値を固定したとき（$C$ で分けた表のそれぞれで）$A$ と $B$ が独立、という意味です。本文のアイスと事故のように、分けずに合わせると関連が見えていても、$C$ で分けると消えることがあります。`},{id:`ct1-7`,question:`2×2分割表のあるセルで、観測度数 $O = 30$、期待度数 $E = 20$、そのセルの行計50・列計40、総数 $n = 100$ でした。調整済み残差はおよそいくらですか。`,options:[`約4.08`,`約2.24`,`約0.50`,`約10.0`],correctAnswer:0,explanation:`分母は $\\sqrt{20 \\times (1 - 50/100)(1 - 40/100)} = \\sqrt{6} \\approx 2.45$ で、$10/2.45 \\approx 4.08$ です。1.96 を超えるので、このセルは5%の水準で独立から外れています。2.24 は分母の $(1-\\text{行計}/n)(1-\\text{列計}/n)$ を省いたピアソン残差、0.50 はずれを期待度数で割っただけの値、10.0 はずれそのものです。`},{id:`ct1-8`,question:`対数線形モデルの「階層モデル」とはどういうモデルか？`,options:[`AICで選ばれたモデル`,`サンプルサイズが大きいモデル`,`交互作用項をすべて含むモデルから、AICで項を段階的に減らしたモデル`,`高次の交互作用を含むなら低次の主効果も必ず含めるモデル`],correctAnswer:3,explanation:`階層モデルは「$AB$ の交互作用 $\\lambda_{ij}^{AB}$ を含むなら $\\lambda_i^A$ と $\\lambda_j^B$ も必ず含む」という条件を課したモデルです。統計的に自然な解釈ができ、実用上ほとんどの対数線形モデルはこの形をとります。`},{id:`ct1-9`,question:`3×4分割表（$n = 200$）で $\\chi^2 = 12$ だった。クラメールのV はおよそいくらか？`,options:[`$0.06$`,`$0.24$`,`$0.17$`,`$0.03$`],correctAnswer:2,explanation:`$\\min(3,4) - 1 = 2$ なので $V = \\sqrt{12/(200 \\times 2)} = \\sqrt{0.03} \\approx 0.17$ です。$0.24$ は $\\min(k,l)-1$ で割り忘れた値、$0.06$ と $0.03$ は平方根をとり忘れた値です。`},{id:`ct1-10`,question:`グラフィカルモデルで「辺のないペアの変数」が意味することはどれか？`,options:[`他のすべての変数を与えたとき条件付き独立`,`その2変数は同一分布`,`他の変数との辺の数が最大`,`その2変数は、どの変数を固定しても相関係数が必ず1になる`],correctAnswer:0,explanation:`グラフィカルモデルでは辺の欠落が「条件付き独立性」を表します。辺がない $A-B$ ペアは「他の変数を与えたとき $A \\perp B$」です。これにより複雑な多変数の依存構造をグラフの形で直感的に理解できます。`}]},{id:`3.5-survival`,updatedAt:`2026-12-04`,title:`生存時間解析：カプラン・マイヤーとCox比例ハザード`,chapter:16,description:`打ち切りデータの扱い方・カプラン・マイヤー推定・Cox比例ハザードモデルを学びます。`,content:`💡 **このモジュールで学ぶこと**

「新薬を投与した患者が再発するまでの時間を追ったが、調査が終わった時点でまだ再発していない患者がいる」。このように、イベントがまだ起きていない人（**打ち切り**）を含むデータを、捨てずに使うのが**生存時間解析**です。読み終えると、次のことができるようになります。

1. 打ち切りを含むデータから、カプラン・マイヤー推定量で生存曲線を計算できる
2. ハザード関数の形と生存関数の下がり方を結びつけられる
3. Cox 比例ハザードモデルの係数をハザード比として読み、比例ハザード仮定を確かめる方法を言える
4. 2つの群の生存曲線の差を、ログランク検定で調べられる

---

### 1. 打ち切りと生存関数

100人の患者を5年間追跡し、40人が死亡、60人は5年後も生存していたとします。60人の生存時間は「少なくとも5年」としか分かりません。60人を5年で死んだと扱っても、60人を除いて40人だけで平均しても、生存時間を短く見積もります。

そこで平均の代わりに、イベントまでの時間を $T$ として、時刻 $t$ を過ぎてもまだイベントが起きていない割合を推定します。これが**生存関数** $S(t) = P(T > t)$ です。$S(0) = 1$ から始まり、時間とともに下がります。

調査の終了や転居で追跡が途切れ、「少なくとも $t$ までは生存」とだけ分かることを**右打ち切り**と呼びます。以下では、打ち切りがイベントの起きやすさと無関係（**無情報な打ち切り**）であることを前提にします。

---

### 2. カプラン・マイヤー推定量

$S(t)$ を打ち切りのあるデータから推定するのが**カプラン・マイヤー推定量**です。死亡が起きた時刻ごとに「そこを生き延びた割合」を掛けていきます。

$$\\hat{S}(t) = \\prod_{t_i \\leq t} \\left(1 - \\frac{d_i}{n_i}\\right)$$

$t_i$ は死亡が起きた時刻、$d_i$ はその時刻の死亡数、$n_i$ はその直前にまだ観察中の人数（**リスク集合**）です。

**数値例**：10人を追跡し、死亡が2か月・5か月・8か月（2人）、打ち切りが3か月と6か月にあったとします。

| 時刻 $t_i$ | 直前のリスク集合 $n_i$ | 死亡数 $d_i$ | $1-d_i/n_i$ | $\\hat{S}(t_i)$ |
| --- | --- | --- | --- | --- |
| 2 | 10 | 1 | $9/10$ | $0.900$ |
| 3（打ち切り） | 9 | 0 | $1$ | $0.900$ |
| 5 | 8 | 1 | $7/8$ | $0.788$ |
| 6（打ち切り） | 7 | 0 | $1$ | $0.788$ |
| 8 | 6 | 2 | $4/6$ | $0.525$ |

[[f-km]]

5か月の $n_i=8$ は、10人から「2か月の死亡1人」と「3か月の打ち切り1人」が抜けた人数です。打ち切られた人は、その時刻までは分母 $n_i$ に数え、死亡には数えません。仮に3か月の人を死亡と数えると、$\\hat{S}$ が $0.900$ から $0.800$ に下がり、生存割合を低く見積もってしまいます。

---

### 3. ハザード関数：その時点の危険度

次の節の Cox モデルは、$S(t)$ ではなく「その時点まで生きていた人が、すぐ後に死亡する危険度」をモデルにします。これが**ハザード関数**です。

$$h(t) = \\lim_{\\Delta t \\to 0} \\frac{P(t \\leq T < t + \\Delta t \\mid T \\geq t)}{\\Delta t}$$

分子は「$t$ まで生きた人が、次の短い時間 $\\Delta t$ の間に死亡する確率」で、それを時間の長さで割った率です。年齢でいえば、$h(80)$ はおよそ「80歳の人が81歳になる前に死亡する割合」です。

ハザードを0から $t$ まで積み上げた $H(t)=\\int_0^t h(u)\\,du$（**累積ハザード**）から、生存関数が決まります。

$$S(t) = \\exp\\!\\left(-\\int_0^t h(u)\\,du\\right)$$

[[f-hazard-shapes]]

ハザードが一定 $\\lambda$ なら $S(t) = e^{-\\lambda t}$ で、生存時間は[指数分布](/stats-pre1/1.8-continuous/)に従います。

---

### 4. Cox比例ハザードモデル

年齢や治療法（**共変量** $\\mathbf{x}$）でハザードがどれだけ変わるかを推定するのが **Cox比例ハザードモデル**です。

$$h(t \\mid \\mathbf{x}) = h_0(t) \\cdot \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})$$

$h_0(t)$ は共変量がすべて0の人のハザード（**ベースラインハザード**）で、形を決めません。$\\exp(\\boldsymbol{\\beta}^\\top\\mathbf{x})$ がそれを何倍にするかを表し、$x_j$ が1増えるとハザードは $e^{\\beta_j}$ 倍（**ハザード比**）です。この倍率が時間によらず一定、というのが**比例ハザード仮定**です。

**数値例**：新薬群を $x=1$、従来薬群を $x=0$ として $\\hat\\beta=-0.5$ と推定されたとします。ハザード比は $e^{-0.5}\\approx0.61$ です。生存関数では $S_1(t)=S_0(t)^{0.61}$ となるので、従来薬群の5年生存割合が $0.50$ なら、新薬群は $0.50^{0.61}\\approx0.66$ です。

[[f-cox-ph]]

$h_0(t)$ の形を決めず（指数分布のように形を決めるのはパラメトリックモデル）、$\\boldsymbol{\\beta}$ だけを母数として推定するので、**セミパラメトリック**なモデルと呼びます。$\\boldsymbol{\\beta}$ は、$h_0(t)$ が式から消える**部分尤度**を最大にして推定します。

---

### 5. 比例ハザード仮定の確かめ方

$S_1(t)=S_0(t)^{e^{\\beta}}$ の両辺で $\\log(-\\log\\,\\cdot\\,)$ をとると、次の式になります。

$$\\log(-\\log S_1(t)) = \\log(-\\log S_0(t)) + \\beta$$

そこで、群ごとのカプラン・マイヤー曲線から $\\log(-\\log \\hat{S}(t))$ を描きます（横軸はふつう $\\log t$）。仮定が成り立てば、2本は縦に $\\beta$ だけ離れた平行な線になります（上の例なら $0.5$）。交差すれば仮定が崩れています。

他に、時間と共変量の交互作用 $\\gamma_j\\, x_j\\, t$ をモデルに足して $\\gamma_j$ が有意かを検定する方法や、Schoenfeld 残差（死亡時点ごとの共変量のずれ）が時間とともに傾いていないかを見る方法があります。仮定が崩れたら、その変数で層に分けて $h_0(t)$ を層ごとに変える、時間で変わる共変量を入れる、などで対処します。

---

### 6. カプラン・マイヤーと Cox の使い分け

| 項目 | カプラン・マイヤー | Cox 比例ハザード |
|------|-----------------|------------------|
| 推定するもの | 生存曲線 $\\hat{S}(t)$ | ハザード比 $e^{\\hat{\\beta}_j}$ |
| 共変量 | 群に分けて曲線を比べるだけ | 連続・カテゴリを同時に調整できる |
| 仮定 | 無情報な打ち切り | 比例ハザード＋無情報な打ち切り |
| 群の比較 | ログランク検定 | 係数の検定 |

#### ログランク検定

**ログランク検定**は、2つの群の生存曲線に差があるかを調べます。死亡が起きた時刻ごとに、差が無いときの期待数を求めます。その時刻の死亡数を、直前に残っている人数の比で2群に分けた数です。それを実際の死亡数と比べます。

**数値例**：新薬の群Aと従来の群Bを5人ずつ追跡し、Bは2・4・5・8か月、Aは6・9か月に1人ずつ死亡しました。残りの人は10か月で打ち切りです。

| 月 | 直前に残る人（A, B） | Aの死亡 | Aの期待数 |
| --- | --- | --- | --- |
| 2 | 5, 5 | 0 | $5/10 = 0.500$ |
| 4 | 5, 4 | 0 | $5/9 = 0.556$ |
| 5 | 5, 3 | 0 | $5/8 = 0.625$ |
| 6 | 5, 2 | 1 | $5/7 = 0.714$ |
| 8 | 4, 2 | 0 | $4/6 = 0.667$ |
| 9 | 4, 1 | 1 | $4/5 = 0.800$ |

Aの死亡は合計 $O_A = 2$、期待数は合計 $E_A \\approx 3.86$ で、Aの方が死亡が少なめです。この差が偶然の範囲かを、期待数のばらつき（分散）で測ります。時刻 $i$ の分散は次の式です（$n_{Ai}, n_{Bi}$ は各群の残っている人数、$n_i$ はその合計、$d_i$ は両群合わせた死亡数）。

$$V_i = \\frac{d_i\\, n_{Ai}\\, n_{Bi}\\, (n_i - d_i)}{n_i^2\\, (n_i - 1)}$$

この例では各時刻の死亡が1人なので $V_i = n_{Ai} n_{Bi}/n_i^2$（2か月なら $25/100 = 0.25$）で、6つを足すと $V \\approx 1.32$ です。

$$\\chi^2 = \\frac{(O_A - E_A)^2}{V} = \\frac{(2 - 3.86)^2}{1.32} \\approx 2.6$$

差が無いとき、この量は近似的に自由度1のカイ二乗分布に従います。P値は約0.10で、5人ずつでは差があるとは言えません。$E_A$ は、各時刻を「群×死亡したか」の2×2の表とみたときの、Aで死亡のセルの期待度数（[分割表の解析](/stats-pre1/3.4-contingency/)）を、時刻ごとに足し合わせたものです。`,keyFormulas:[{label:`カプラン・マイヤー推定量`,formula:`\\hat{S}(t) = \\prod_{t_i \\leq t}\\left(1 - \\dfrac{d_i}{n_i}\\right)`},{label:`Cox比例ハザードモデル`,formula:`h(t\\mid\\mathbf{x}) = h_0(t)\\cdot\\exp(\\boldsymbol{\\beta}^\\top\\mathbf{x})`},{label:`生存関数とハザード`,formula:`S(t) = \\exp\\!\\left(-\\int_0^t h(u)\\,du\\right)`}],quiz:[{id:`sur1-1`,question:`生存時間解析で「打ち切り」データを除外して解析するとどうなるか？`,options:[`推定の精度が上がり、標準誤差も小さくなる`,`長く生存した人が抜け、生存時間を短く見積もる`,`打ち切りは少数なので、結果はほとんど変わらない`,`生存時間を長く見積もる方向に偏りが生じる`],correctAnswer:1,explanation:`打ち切り観測を除外すると「長く生存した人」を除くことになり、生存時間を過小推定するバイアスが生じます。カプラン・マイヤー法は打ち切り情報を正しく利用することでバイアスのない推定を実現します。`},{id:`sur1-2`,question:`8人を追跡し、1か月に1人が死亡、2か月に1人が打ち切り、4か月に2人が死亡しました。4か月時点のカプラン・マイヤー推定値 $\\hat{S}(4)$ はおよそいくらか？`,options:[`$0.625$`,`$0.583$`,`$0.571$`,`$0.450$`],correctAnswer:1,explanation:`1か月は $n=8$ で $1-1/8=7/8$、打ち切りの後の4か月は $n=6$ で $1-2/6=4/6$ なので、$\\hat{S}(4)=7/8\\times4/6\\approx0.583$ です。$0.625$ は8人中3人が死亡として $5/8$ とした値、$0.571$ は打ち切りの人を最初から除いて7人で計算した値、$0.450$ は打ち切りを死亡と数えた値です。`},{id:`sur1-3`,question:`Cox比例ハザードモデルが「セミパラメトリック」と呼ばれる理由はどれか？`,options:[`分布の仮定を、半分の時間だけ置くから`,`共変量に連続とカテゴリの両方を含めるから`,`中程度の標本の大きさのときだけ使えるから`,`共変量の効果は母数で、$h_0(t)$ は形を決めない`],correctAnswer:3,explanation:`Coxモデルは共変量の効果 $\\boldsymbol{\\beta}$（パラメトリック）を推定しますが、ベースラインハザード $h_0(t)$（ノンパラメトリック）の形を指定しません。この「半分だけパラメータ」な構造からセミパラメトリックと呼ばれます。`},{id:`sur1-4`,question:`Cox モデルの係数 $\\beta_j = 0.7$ の解釈として正しいものはどれか？`,options:[`$x_j$ が1増えるとハザードが $e^{0.7}$ 倍`,`$x_j$ が1増えると生存確率が70%上がる`,`$x_j$ が1増えると生存時間の期待値が0.7年だけ延びる`,`$x_j$ が1増えるとハザードが0.7だけ増える`],correctAnswer:0,explanation:`Cox モデルの係数はハザード比の対数なので、$x_j$ が1増えるとハザードが $e^{\\beta_j}$ 倍になります。$e^{0.7} \\approx 2.0$ 倍なので「$x_j$ が1増えるとリスクが約2倍になる」と解釈します。`},{id:`sur1-7`,question:`ハザード関数 $h(t)$ と生存関数 $S(t)$ の関係として正しいものはどれか？`,options:[`$h(t) = S'(t)$ が、どの時刻でも成り立つ`,`$S(t) = 1/h(t)$ が、どの時刻でも成り立つ`,`$S(t) = h(t)$ が、どの時刻でも成り立つ`,`$S(t) = \\exp(-\\int_0^t h(u)du)$`],correctAnswer:3,explanation:`$S(t) = \\exp(-H(t))$（$H(t) = \\int_0^t h(u)du$ は累積ハザード）という関係があります。ハザードが大きいほど生存関数が急激に減少します。この関係はパラメトリックモデル（指数・ワイブル分布など）でも使われます。`},{id:`sur1-9`,question:`Cox比例ハザードモデルの「比例ハザード仮定」の検証に使われる手法はどれか？`,options:[`ダービン・ワトソン比を計算する`,`$\\log(-\\log \\hat{S}(t))$ を群ごとに描く`,`残差が正規分布に従うかを検定する`,`Q-Q プロットで残差の分布を比べる`],correctAnswer:1,explanation:`比例ハザード仮定が成立するとき、カプラン・マイヤー曲線から求めた $\\log(-\\log \\hat{S}(t))$ を $\\log t$ に対してプロットすると、グループ間で曲線が平行（等間隔）になります。交差するようであれば仮定の違反を示します。`},{id:`sur1-11`,question:`ログランク検定で、ある死亡時刻の直前に群Aが6人、群Bが4人残っていて、その時刻に2人が死亡しました。この時刻の、差が無いときの群Aの死亡の期待数はいくつですか。`,options:[`1.2`,`0.8`,`1.0`,`0.6`],correctAnswer:0,explanation:`差が無ければ、死亡した2人は残っている10人のどこからでも同じように出るので、群Aの期待数は $2 \\times 6/10 = 1.2$ です。0.8 は群Bの期待数、1.0 は人数を見ずに半分ずつ分けた値、0.6 は死亡数を掛け忘れた $6/10$ です。`},{id:`sur1-12`,question:`カプラン・マイヤー推定量 $\\hat{S}(t) = \\prod_{t_i \\leq t}(1 - d_i/n_i)$ において $n_i$ が表すものはどれか？`,options:[`時刻 $t_i$ にちょうど死亡した人の数`,`時刻 $t_i$ の直前に観察中の人数`,`時刻 $t_i$ に打ち切られた人の数`,`時刻 $t_i$ までの累積ハザードの値`],correctAnswer:1,explanation:`$n_i$ は時刻 $t_i$ の直前において「まだイベントを経験していない・打ち切られていない」観察対象の人数（リスク集合）です。$d_i/n_i$ は「その時刻でのリスク集合の中で実際に死亡した割合」であり、条件付き死亡確率の推定値です。`},{id:`sur1-13`,question:`生存関数 $S(t)$ の性質として正しくないものはどれか？`,options:[`$S(\\infty) = 0$`,`単調非増加`,`必ず連続関数`,`$S(0) = 1$`],correctAnswer:2,explanation:`生存関数は $S(0)=1$（初期は全員生存）、$S(\\infty)=0$（いずれは全員イベント）、単調非増加（時間とともに確率が下がる）の性質を持ちますが、カプラン・マイヤー推定量のように連続でない（段階関数）ことがあります。`},{id:`sur1-14`,question:`Cox比例ハザードモデルの「比例ハザード仮定」が意味することはどれか？`,options:[`ベースラインハザード $h_0(t)$ が時間によらず定数`,`ハザード関数が時間とともに必ず増えていく`,`すべての群のハザードが等しく、差が無い`,`2つの群のハザードの比が時間によらず一定`],correctAnswer:3,explanation:`比例ハザード仮定とは「2群のハザード比 $h_1(t)/h_2(t) = \\exp(\\beta^\\top(x_1-x_2))$ が時間 $t$ によらず一定」という仮定です。これが成立しないとき（群間でハザードが交差するとき）はCoxモデルの適用が問題になります。`}]},{id:`2.8-sampling`,updatedAt:`2026-11-25`,title:`標本調査法：有限母集団と単純無作為抽出`,chapter:16,description:`有限母集団から非復元で抜き出すときの有限修正係数と、単純無作為抽出と系統抽出の手順や注意点を、数値例で整理します。`,content:`💡 **このモジュールでできるようになること**

世論調査や品質検査では、母集団の全員を調べず、一部を抜き出して全体を推測します。母集団の人数が限られていると、抜き出す割合によって標本平均のばらつきが変わります。

- 有限修正係数を使って、非復元抽出での標本平均の分散と標準誤差を計算できる
- 有限修正を省いてよいかを、母集団に占める標本の割合 $n/N$ で判断できる
- 単純無作為抽出と系統抽出の手順を説明し、系統抽出で標本が偏る場合を見分けられる

---

### 1. 有限母集団の補正：標本の割合が大きいときの分散

[標本分布](/stats-pre1/1.12-sampling/)で学んだ標準誤差の式 $\\sigma/\\sqrt{n}$ は、母集団が非常に大きい（または復元抽出）という前提で成り立ちます。母集団が $N$ 人しかいない有限母集団から**非復元**で $n$ 人を抜き出すと、一度選ばれた人は二度と選ばれないので、標本平均のばらつきは前提の式より小さくなります。

母分散を $\\sigma^2$（$N$ で割った分散）とすると、非復元の単純無作為抽出での標本平均の分散は次のとおりです。

$$\\text{Var}(\\bar{X}) = \\frac{\\sigma^2}{n} \\cdot \\frac{N-n}{N-1}$$

後ろの $\\dfrac{N-n}{N-1}$ が**有限修正係数**です。$N$ に対して $n$ が小さければほぼ1になり、補正は不要です。

補正を省ける目安は $n/N$ が5%未満のときで、全国の有権者を数千人で調べる世論調査では補正を気にしなくてかまいません。逆に、クラス40人のうち30人を調べるような場合は係数が約0.26となり、標準誤差は大きく縮みます。全員を調べれば $n=N$ で係数は0、つまり誤差が消えます。

⚠️ **よくある取り違え**：有限修正は「標本が大きいと精度が上がる」という話の言い換えではありません。$n$ を増やす効果（$1/n$）とは別に、**母集団に占める割合 $n/N$** が効く補正です。

この式は、どの個体も同じ確率で選ばれる抜き出し方を前提にしています。次は、実際に使われる抜き出し方の種類を見ます。

---

### 2. 単純無作為抽出と系統抽出

**単純無作為抽出**は、母集団のどの個体も、どの組み合わせも、同じ確率で選ばれる抽出です。理論の基準になる方法で、前節の式もこれを前提にしています。ただし、母集団の名簿が全員分そろっていて、乱数で選んだ人に実際に会いにいける必要があります。

**系統抽出**は、名簿から最初の1人を乱数で決め、あとは一定の間隔で拾う方法です。間隔は $k = N/n$ で決めます。名簿が100,000人で1,000人を選ぶなら、$k=100$ で、最初に乱数で37番を引けば 37, 137, 237, … と選びます。乱数表を何度も引かずに済むので作業が楽です。

⚠️ **系統抽出の落とし穴**：名簿の並びに間隔 $k$ と同じ周期があると、偏った標本になります。たとえば世帯名簿が「各ブロックの1番目が世帯主・以後は家族」の順で、$k$ がブロックの大きさと一致すると、世帯主ばかりを拾います。並びに周期性がないかを確かめるのが条件です。`,keyFormulas:[{label:`有限修正係数`,formula:`\\text{Var}(\\bar{X}) = \\dfrac{\\sigma^2}{n} \\cdot \\dfrac{N-n}{N-1}`}],quiz:[{id:`sp1-1`,question:`有限修正係数が必要になるのはどの状況か？`,options:[`母集団の分布が正規分布だと仮定できないとき`,`$n/N$ が無視できない大きさのとき`,`学校などのクラスターを選んで全員を調べるとき`,`測定のたびに出る誤差が大きいと分かっているとき`],correctAnswer:1,explanation:`非復元抽出では、選ばれた個体が再び選ばれないぶん、標本平均のばらつきが小さくなります。係数 $(N-n)/(N-1)$ は $n/N$ が小さければほぼ1で無視できますが、$n/N$ が5%を超えるあたりから修正が必要です。`},{id:`sp1-2`,question:`$N=1000$ から非復元で $n=100$ を単純無作為抽出するとき、有限修正係数 $(N-n)/(N-1)$ に最も近い値はどれか？`,options:[`約0.50`,`約0.90`,`約0.10`,`約1.10`],correctAnswer:1,explanation:`$(1000-100)/(1000-1)=900/999\\approx 0.90$ です。有限修正により標本平均の分散は約90%、標準誤差は $\\sqrt{0.90}\\approx 0.95$ 倍になります。$n$ が $N$ の10%なので、係数は1より少し小さい程度です。`},{id:`sp1-6`,question:`名簿から $k=50$ おきに抽出する系統抽出で、特に注意すべき点はどれか？`,options:[`名簿の並びに間隔 $k$ の周期があると偏る`,`最初の1人を選ぶときも含め、乱数を一切使ってはいけない`,`標本サイズが必ず $N/k$ より大きくなってしまう`,`どんな名簿でも層化抽出より必ず精度が低くなる`],correctAnswer:0,explanation:`系統抽出は最初の1人だけ乱数で決め、あとは一定間隔で拾います。名簿の並びに間隔と同じ周期があると、特定の位置（たとえば世帯主）ばかりを拾い、標本が偏ります。並びがランダムなら単純無作為抽出と同程度の精度になります。`},{id:`sp1-11`,question:`クラス40人のうち30人を非復元で単純無作為抽出するとき、有限修正係数 $(N-n)/(N-1)$ に最も近い値はどれか？`,options:[`約0.75`,`約0.50`,`約1.00`,`約0.26`],correctAnswer:3,explanation:`$(40-30)/(40-1) = 10/39 \\approx 0.26$ です。標本平均の分散は補正なしの約26%、標準誤差は $\\sqrt{0.26} \\approx 0.51$ 倍になります。0.75 は標本の割合 $n/N$ で、係数とは別のものです。`},{id:`sp1-12`,question:`母集団 $N=500$、母標準偏差 $\\sigma=20$ から非復元で $n=100$ を単純無作為抽出します。有限修正を入れた標本平均の標準誤差に最も近いものはどれか？`,options:[`$2.00$`,`$1.60$`,`$1.79$`,`$3.21$`],correctAnswer:2,explanation:`$\\sigma^2/n = 400/100 = 4$ に係数 $400/499 \\approx 0.80$ を掛けて、分散は約3.21です。標準誤差はその平方根で約1.79になります。2.00 は補正をしない値、3.21 は分散のままの値です。`},{id:`sp1-13`,question:`母集団の全員を調べる（$n=N$）とき、有限修正係数と標本平均の分散はどうなるか？`,options:[`係数は1で、分散は $\\sigma^2/N$ のまま`,`係数は0で、分散も0になる`,`係数は $1/N$ で、分散は $\\sigma^2/N^2$ になる`,`係数は $N/(N-1)$ で、分散は少し大きくなる`],correctAnswer:1,explanation:`$(N-N)/(N-1) = 0$ なので、分散は0です。全員を調べれば標本平均は母平均そのものになり、抽出による誤差は残りません。`},{id:`sp1-14`,question:`有限修正を省いてよい目安（$n/N$ が5%未満）に当てはまるのはどれか？`,options:[`$N=100000$ から $n=2000$`,`$N=200$ から $n=50$`,`$N=1000$ から $n=300$`,`$N=500$ から $n=100$`],correctAnswer:0,explanation:`$n/N$ は順に2%、25%、30%、20%です。2%の場合だけ係数が $98000/99999 \\approx 0.98$ とほぼ1になり、補正を省けます。`},{id:`sp1-15`,question:`名簿が12,000人で300人を系統抽出します。最初に乱数で17番を引いたとき、3人目に選ばれるのは何番か？`,options:[`57番`,`137番`,`97番`,`120番`],correctAnswer:2,explanation:`間隔は $k = N/n = 12000/300 = 40$ です。17番から40ずつ足して17、57、97と進むので、3人目は97番です。`},{id:`sp1-16`,question:`単純無作為抽出の説明として正しいものはどれか？`,options:[`名簿の最初の1人だけを乱数で決め、あとは一定の間隔で拾う`,`母集団をいくつかの層に分け、層ごとに抜き出す`,`まとまりを選び、選んだまとまりの全員を調べる`,`どの個体もどの組み合わせも、同じ確率で選ばれる`],correctAnswer:3,explanation:`単純無作為抽出は、個体だけでなく組み合わせについても、選ばれる確率が等しい抽出です。ほかの選択肢は、順に系統抽出、層化抽出、クラスター抽出の説明です。`},{id:`sp1-17`,question:`$N=1000$ の母集団から非復元で単純無作為抽出します。標本数を $n=100$ から $n=400$ に増やすと、有限修正を入れた標準誤差はおよそ何倍になるか？`,options:[`約0.41倍`,`約0.50倍`,`約0.25倍`,`約0.71倍`],correctAnswer:0,explanation:`分散は $\\frac{\\sigma^2}{n}\\cdot\\frac{N-n}{N-1}$ なので、$N-1$ と $\\sigma^2$ を除くと $\\frac{900}{100}=9$ から $\\frac{600}{400}=1.5$ に変わります。標準誤差の比は $\\sqrt{1.5/9} \\approx 0.41$ で、補正なしの0.50倍より小さくなります。`}]},{id:`2.8b-stratified-cluster`,updatedAt:`2026-12-04`,title:`標本調査法：層化抽出とクラスター抽出`,chapter:16,description:`層化抽出の比例配分とネイマン配分、クラスター抽出のデザイン効果、多段抽出を、分散の式と数値例で比べ、使い分けを整理します。補助変数を使う比推定と回帰推定も扱います。`,content:`💡 **このモジュールで学ぶこと**

[標本調査法：有限母集団と単純無作為抽出](/stats-pre1/2.8-sampling/)では、名簿から等しい確率で抜き出し、標本平均の分散を有限修正つきで求められるようになりました。けれども、全員の名簿をそろえて一人ずつ訪ねるのは費用がかかり、同じ人数でも抜き出し方しだいで精度を上げる余地があります。

そこで、母集団をあらかじめいくつかの集まりに分けてから抜き出す方法を考えます。どう分けてどう抜くかで、精度と費用のどちらを優先するかが決まります。

読み終えると、次のことができるようになります。

- 層化抽出の推定量と分散を計算し、比例配分とネイマン配分を比べられる
- クラスター抽出で精度がどれだけ落ちるかを、デザイン効果 $1+(m-1)\\rho$ で見積もれる
- 母集団で分かっている別の量を使う比推定と回帰推定で、推定値を計算できる
- 調査の目的と条件から、層化、クラスター、多段などの抽出法を選べる

---

### 1. 層化抽出：先に分けてから抜く

母集団を、調べたい量が似た者どうしの**層**に分け、各層から別々に無作為抽出する方法です。男女・年代・都道府県のように、事前にわかっている属性で分けます。

層 $h$ の大きさを $N_h$、標本数を $n_h$ とすると、母平均の推定量は層ごとの標本平均を層の重み $W_h = N_h/N$ で足し合わせたものです。

$$\\bar{x}_{st} = \\sum_h W_h \\bar{x}_h$$

その分散には、層の中のばらつき（層 $h$ の中の分散 $S_h^2$）だけが入ります。

$$\\text{Var}(\\bar{x}_{st}) = \\sum_h W_h^2 \\cdot \\frac{S_h^2}{n_h}\\left(1-\\frac{n_h}{N_h}\\right)$$

層の間の差は分散に入らないので、**層を「中は似ていて、層どうしは違う」ように切る**ほど、単純無作為抽出より精度が上がります。層の切り方が悪い（層内がばらばら）と、層化で精度が上がる効果はほとんどありません。

層ごとに標本数をどう配分するかには2つの考え方があります。

- **比例配分**：$n_h = n \\cdot N_h/N$。母集団の構成比と標本の構成比が一致します。
- **ネイマン配分**：$n_h \\propto N_h S_h$。大きい層、ばらつきの大きい層に多く割り当てると、同じ総数で分散が最小になります。

**数値例**：母集団 $N=1000$ 人を、層A（800人・平均50・標準偏差10）と層B（200人・平均70・標準偏差40）に分け、$n=100$ 人を抜きます。有限修正は省いて、標本平均の分散を比べます。

| 抜き方 | A, B の人数 | 分散 | 標準誤差 |
| --- | --- | --- | --- |
| 単純無作為 | 分けない | $4.64$ | $2.15$ |
| 比例配分 | $80,\\ 20$ | $4.00$ | $2.00$ |
| ネイマン配分 | $50,\\ 50$ | $2.56$ | $1.60$ |

$$\\begin{aligned}\\text{無作為}&:\\ 464/100 = 4.64\\\\ \\text{比例}&:\\ 0.8^2\\times\\frac{10^2}{80}+0.2^2\\times\\frac{40^2}{20} = 4.00\\\\ \\text{ネイマン}&:\\ 0.8^2\\times\\frac{10^2}{50}+0.2^2\\times\\frac{40^2}{50} = 2.56\\end{aligned}$$

単純無作為の $464$ は、母集団全体の分散です。層の中のばらつきの平均 $0.8\\times100+0.2\\times1600=400$ に、層の平均の違いによるぶん $0.8\\times16+0.2\\times256=64$ が加わっています。比例配分は、この層間の $64$ を分散から除けるので、$4.64-4.00=64/100$ だけ小さくなります。

ネイマン配分は、$N_hS_h$ が両層とも $8000$ で等しいため、層Bの人数を20人から50人に増やします。ばらつきの大きい層に多くの人数を割り当てるほうが、全体の精度が上がります。

🎯 **押さえどころ**：「層化抽出は、層内の分散が小さいほど効果が大きい」「ネイマン配分は $N_h S_h$ に比例」の2点です。

---

### 2. クラスター抽出と多段抽出

**クラスター抽出**（集落抽出）は、個人を直接選ばず、学校・町丁・事業所のようなまとまり（クラスター）を無作為に選び、選ばれたクラスターの全員を調べる方法です。名簿が個人単位でなくても、移動や訪問の手間が小さくなるので、費用が安く済みます。

その代わり、同じクラスターの人は似通っているのがふつうです。同じ学校の生徒は、学力も生活環境も近いので、同じ人数でも情報量は少なくなります。クラスター内の個体どうしの相関を $\\rho$、クラスターの大きさを $m$ とすると、単純無作為抽出に比べて分散が何倍になるかを表す**デザイン効果**は、おおよそ次の式です。

$$\\text{deff} \\approx 1 + (m-1)\\rho$$

$\\rho>0$ なら1を超え、精度が落ちます。クラスターの人数 $m$ が大きいほど deff が大きくなり、精度は悪化します。たとえば $m=20$、$\\rho=0.05$ なら $\\text{deff}\\approx 1+19\\times0.05=1.95$ で、同じ精度を得るのに、単純無作為抽出のほぼ2倍の人数が要ります。クラスター内の似かたはわずか（$\\rho=0.05$）でも、クラスターが大きいと効いてきます。

層化抽出とクラスター抽出は、切り方の理想が正反対です。同じ8個を選ぶ場合を並べます。

[[f-strata-cluster]]

**多段抽出**は、「市区町村を選ぶ → その中の地点を選ぶ → その地点の住民を選ぶ」のように、段階を踏んで絞る方法です。最終段で全員を調べず一部だけ抜くので、クラスター抽出より調査の手間と偏りのバランスを調整できます。全国規模の世論調査は、ほとんどが多段抽出を基本にしています。

---

### 3. 分かっている量を使う：比推定と回帰推定

抜き出し方とは別に、調べたい量 $y$ と関係の強い量 $x$（**補助変数**）の母平均 $\\mu_x$ が分かっていれば、推定の精度を上げられます。

ある地域の500軒の農家から25軒を抜き出し、今年の収穫量 $y$ を測ります。去年の収穫量 $x$ は全農家の記録があり、母平均は $\\mu_x = 40$ t です。標本では $\\bar{y} = 46$、$\\bar{x} = 42$ でした。標本には、去年の収穫が平均より多い農家がたまたま多く入っています。

**比推定**は、$y$ が $x$ にほぼ比例するとみて、標本の比 $\\bar{y}/\\bar{x}$ を $\\mu_x$ に掛けます。

$$\\hat{\\mu}_R = \\frac{\\bar{y}}{\\bar{x}}\\,\\mu_x = \\frac{46}{42} \\times 40 \\approx 43.8$$

$\\bar{x}$ が母平均より大きく出た分を、比で割り引いています。

**回帰推定**は、比例ではなく直線 $y = a + bx$ の関係を使い、標本から求めた傾き $b$ で $x$ のずれの分だけ直します。

$$\\hat{\\mu}_{reg} = \\bar{y} + b\\,(\\mu_x - \\bar{x})$$

標本の25軒から最小二乗法で求めた傾きが $b = 0.9$ だったとすると、$46 + 0.9 \\times (40 - 42) = 44.2$ です。$b = \\bar{y}/\\bar{x}$ とおくと比推定と同じ値になります。

回帰推定は、標本が大きければ、相関 $r$ が0でない限り分散が $\\bar{y}$ のおよそ $(1 - r^2)$ 倍に小さくなります。比推定は、$y$ が $x$ にほぼ比例して相関が強いときに分散が小さくなり、相関が弱いとかえって大きくなることがあります。どちらも推定量に比や推定した傾きを含むので小さな偏りがありますが、標本が大きければ無視できます。

---

### 4. 抽出法の使い分け

| 方法 | 長所 | 短所 |
|---|---|---|
| 単純無作為 | 理論が単純・基準になる | 全員の名簿が必要・調査費がかさむ |
| 系統 | 作業が楽 | 並びに周期があると偏る |
| 層化 | 層内が均質なら高精度 | 層の情報が事前に必要 |
| クラスター | 費用が安い | 内部が似ると精度低下 |
| 多段 | 名簿なしで大規模調査 | 推定量の式が複雑 |

💡 **判断の目安**：精度を優先するなら層化、費用を優先するならクラスターか多段、名簿が整っていて作業を簡単にしたいなら系統、と考えると整理しやすくなります。実際の調査はこれらを組み合わせます（例：層化多段抽出）。`,keyFormulas:[{label:`層化抽出の標本平均`,formula:`\\bar{x}_{st} = \\sum_h W_h \\bar{x}_h,\\quad W_h = N_h/N`},{label:`デザイン効果（クラスター抽出）`,formula:`\\text{deff} \\approx 1 + (m-1)\\rho`},{label:`比推定と回帰推定（x の母平均が分かるとき）`,formula:`\\begin{aligned} \\hat{\\mu}_R &= \\dfrac{\\bar{y}}{\\bar{x}}\\,\\mu_x \\\\ \\hat{\\mu}_{reg} &= \\bar{y} + b\\,(\\mu_x - \\bar{x}) \\end{aligned}`}],quiz:[{id:`sp1-3`,question:`層化抽出法（Stratified Sampling）の主な利点はどれか？`,options:[`選んだクラスターの全員をまとめて調べられる`,`名簿が無くても調査の費用を最も安く抑えられる`,`層ごとに必ず標本が入り、精度が上がりやすい`,`5つの抽出法の中で、選び方のランダム性が最も高い`],correctAnswer:2,explanation:`層化抽出では性別・地域などの層ごとに独立した無作為抽出を行います。各層が必ず代表されるため、層内分散が小さいほど単純無作為より分散が小さくなり推定精度が上がります。`},{id:`sp1-4`,question:`層化抽出で標本平均の分散が小さくなるのは、層をどのように分けたときか？`,options:[`層の数をできるだけ少なくしたとき`,`層内の個体がばらばらで、層どうしが似ているとき`,`すべての層に同じ人数を割り当てたとき`,`層内の個体が似ていて、層どうしが異なるとき`],correctAnswer:3,explanation:`層化抽出の分散には層内のばらつき $S_h^2$ だけが入り、層間の差は入りません。そのため、層内を均質に（層内分散を小さく）切るほど効果が大きくなります。層内がばらばらなら、単純無作為抽出と変わりません。`},{id:`sp1-5`,question:`層化抽出で、同じ総標本数のもとで標本平均の分散を最小にする配分はどれか？`,options:[`各層に同数を配分する`,`$n_h \\propto N_h$ の比例配分`,`$n_h \\propto N_h S_h$ のネイマン配分`,`$n_h \\propto S_h$ のみに比例させる配分`],correctAnswer:2,explanation:`層の大きさ $N_h$ と層内の標準偏差 $S_h$ の積に比例して割り当てるネイマン配分が、分散最小の配分です。大きい層、ばらつきの大きい層ほど多く抜く、という直感と一致します。層内の標準偏差が全層で等しければ、比例配分と一致します。`},{id:`sp1-7`,question:`補助変数 $x$ の母平均が $\\mu_x = 50$ と分かっています。標本では $\\bar{y} = 30$、$\\bar{x} = 60$ でした。比推定による $y$ の母平均の推定値はいくつですか。`,options:[`25`,`36`,`30`,`20`],correctAnswer:0,explanation:`比推定は $(\\bar{y}/\\bar{x})\\,\\mu_x = (30/60) \\times 50 = 25$ です。標本の $\\bar{x}$ が母平均より大きく出た分、$\\bar{y}$ を割り引きます。36 は比を逆に掛けた $30 \\times 60/50$、30 は補助変数を使わない $\\bar{y}$ そのもの、20 は傾き1の回帰推定 $30 + (50 - 60)$ です。`},{id:`sp1-8`,question:`クラスターの大きさが $m=20$、クラスター内相関が $\\rho=0.05$ のとき、デザイン効果 $1+(m-1)\\rho$ はいくつか？`,options:[`0.95`,`1.00`,`1.95`,`2.00`],correctAnswer:2,explanation:`$1+(20-1)\\times 0.05 = 1+0.95 = 1.95$ です。単純無作為抽出と同じ精度を得るには、約2倍の標本数が要ることを意味します。$\\rho$ が小さく見えても、$m$ が大きいと効いてきます。`},{id:`sp1-9`,question:`名簿のない広い地域で全国調査をするとき、費用を抑えながら実施できる抽出法として最も適切なものはどれか？`,options:[`単純無作為抽出`,`系統抽出`,`全数調査`,`多段抽出`],correctAnswer:3,explanation:`全国の全員の名簿がない場合、まず市区町村、次に調査地点、最後に住民、と段階を踏んで抽出する多段抽出が現実的です。各段階で必要な名簿だけを用意すればよく、移動の範囲も絞れます。`},{id:`sp1-10`,question:`層化抽出とクラスター抽出について、集団の切り方の理想として正しい組み合わせはどれか？`,options:[`層化は層内が似ているほどよく、クラスターは内部が母集団の縮図に近いほどよい`,`層化もクラスターも内部が似ているほどよい`,`層化は層内がばらばらなほどよく、クラスターは内部が似ているほどよい`,`層化もクラスターも内部のばらつきは無関係`],correctAnswer:0,explanation:`層化は「層内は均質、層間は異質」に切るほど分散が小さくなります。クラスター抽出は逆で、クラスターが母集団の縮図（内部がばらばら）ほどデザイン効果が小さく、内部が似ていると精度が落ちます。切り方の理想が正反対な点は、取り違えやすいところです。`},{id:`sp1-18`,question:`母集団が層A（構成比60%、標本平均40）と層B（構成比40%、標本平均55）に分かれるとき、層化抽出による母平均の推定値はいくつか？`,options:[`$47.5$`,`$95$`,`$49$`,`$46$`],correctAnswer:3,explanation:`$\\bar{x}_{st} = \\sum_h W_h \\bar{x}_h = 0.6\\times40 + 0.4\\times55 = 24 + 22 = 46$ です。47.5 は重みを考えずに2つを平均した値、49 は重みを逆にした値です。`},{id:`sp1-19`,question:`層1（$N_1=600$、$S_1=5$）と層2（$N_2=400$、$S_2=15$）から、合計 $n=90$ 人をネイマン配分で抜くとき、各層の人数はどれか？`,options:[`層1が54人、層2が36人`,`層1が30人、層2が60人`,`層1が45人、層2が45人`,`層1が60人、層2が30人`],correctAnswer:1,explanation:`$N_hS_h$ は層1が3000、層2が6000で、比は1対2です。90人を1対2に分けて30人と60人になります。54人と36人は比例配分の人数です。`},{id:`sp1-20`,question:`単純無作為抽出なら400人で足りる精度を、大きさ $m=11$、クラスター内相関 $\\rho=0.1$ のクラスター抽出で得るには、およそ何人を調べればよいか？`,options:[`400人`,`800人`,`440人`,`4400人`],correctAnswer:1,explanation:`デザイン効果は $1+(11-1)\\times0.1 = 2$ で、分散が単純無作為の2倍になります。同じ精度には2倍の $400\\times2 = 800$ 人が要り、クラスターの数で言えば約73個です。`}]},{id:`3.6-simulation`,updatedAt:`2026-11-23`,title:`シミュレーション手法：モンテカルロ法・乱数生成・ブートストラップ法`,chapter:17,description:`円周率を点で求めるモンテカルロ法、逆関数法と棄却法による乱数の作り方、5個のデータで標準誤差を見積もるブートストラップ法とジャックナイフ法を学びます。`,content:`💡 **このモジュールで学ぶこと**

円周率 $\\pi$ や、中央値の標準誤差のように、式では求めにくい値があります。そんなときは、乱数で何度も試したり、手元のデータから標本を作り直したりして近似します。読み終えると、次の3つができるようになります。

1. モンテカルロ法で確率を近似し、点の数を何倍にすれば誤差が半分になるかを言える
2. 逆関数法と棄却法で、一様乱数から望みの分布に従う乱数を作れる
3. ブートストラップ法とジャックナイフ法で、手元の5個のデータから標準誤差を見積もれる

データの一部が欠けているときの扱い方と EM アルゴリズムは、[欠測値の扱い：削除法・多重代入法・EMアルゴリズム](/stats-pre1/3.6b-missing-em/)で学びます。

---

### 1. モンテカルロ法

円周率 $\\pi$ を、乱数だけで求めてみます。一辺1の正方形にでたらめに点を打ち、半径1の四分円の内側に落ちた割合を数えます。

[[f-montecarlo]]

この 500 個では $\\pi$ の推定値が 3.176 でした。内側に入る割合 $\\hat{p}$ の標準誤差は $\\sqrt{0.785\\times0.215/500}\\approx0.018$ なので、$4\\hat{p}$ の誤差は約 $0.07$ で、3.176 は $\\pi$ から $\\pm0.07$ の範囲に収まっています。誤差は点の数の平方根に反比例するので、半分にするには点を4倍、1/10 にするには100倍に増やします。

このように、乱数で何度も試して期待値や確率を近似する方法を**モンテカルロ法**（Monte Carlo Method）と呼びます。一般には、$E_f[g(X)]$ を求めたいとき、$f$ に従う $X_1,\\ldots,X_N$ を作って

$$\\hat{\\mu} = \\frac{1}{N}\\sum_{i=1}^{N} g(X_i)$$

で近似します（[大数の法則と中心極限定理](/stats-pre1/1.11-lln-clt/)により $N\\to\\infty$ で正しい値に近づきます）。円の例では、$f$ が正方形の上の一様分布、$g$ が「内側なら1、外側なら0」です。

---

### 2. 乱数の作り方

モンテカルロ法には、$f$ に従う乱数が要ります。コンピュータがまず作るのは0〜1の**一様乱数**です（線形合同法などの式で作る疑似乱数）。これを望みの分布に変える方法を2つ見ます。

#### 逆関数法

$U$ が0〜1の一様分布に従うとき、$X = F^{-1}(U)$ は累積分布関数 $F$ の分布に従います。[指数分布](/stats-pre1/1.8-continuous/) $F(x)=1-e^{-\\lambda x}$ なら、$u = F(x)$ を $x$ について解いて $F^{-1}(u)=-\\ln(1-u)/\\lambda$ です。$\\lambda=2$ で描くと次のようになります。

[[f-inverse-cdf]]

$u=0.5$ は中央値 $\\ln2/2\\approx0.35$ に、$u=0.9$ は $\\ln10/2\\approx1.15$ に写ります。曲線の傾きが急な所（0の近く）ほど、同じ幅の $u$ が狭い $x$ に集まります。

#### 棄却法（採択・棄却法）

$F^{-1}$ が式で書けない分布には**棄却法**（Rejection Sampling）を使います。作りやすい分布 $g$ と、$Mg(x)\\ge f(x)$ となる定数 $M$ を用意し、次を繰り返します。

1. $g$ から $x$ を作り、0〜$Mg(x)$ の一様乱数で高さ $y$ を作る
2. $y \\le f(x)$ なら $x$ を採択し、そうでなければ捨てる

[[f-rejection]]

図では $f$ が[ベータ分布](/stats-pre1/1.8b-ratio-lognormal-cauchy/) $f(x)=6x(1-x)$、$g$ が一様分布、$M=1.5$ です。採択される割合は $1/M$ なので、$Mg$ が $f$ にぴったり沿うほど無駄が減ります。

ほかに、重みをつけて平均する重点サンプリングや、[ベイズ推定とMCMC](/stats-pre1/3.1-bayes/) の MCMC があります。

---

### 3. ブートストラップ法

標準誤差の式が無い推定量（中央値や、2つの推定値の比など）や、正規分布を仮定しにくい小さな標本では、標準誤差をどう求めるでしょうか。手元のデータから標本を作り直して、推定量のばらつきを直接見るのが**ブートストラップ法**（Bootstrap Method）です。データ 3, 5, 6, 8, 13 の平均で試します。

1. 5個から**復元抽出**で5個を選ぶ（同じ値を何度選んでもよい）
2. 選んだ5個で平均 $\\hat{\\theta}^*$ を計算する
3. これを $B$ 回（ここでは1000回）繰り返す

[[f-bootstrap]]

1000個の $\\hat{\\theta}^*$ の標準偏差 1.51 が標準誤差の推定値です。小さい順に並べた25番目（4.4）と975番目（10.2）を両端にとると95%信頼区間になります（パーセンタイル法）。$B\\to\\infty$ ではこの標準偏差は $\\sqrt{11.6/5}\\approx1.52$ に近づきます（11.6 は $n$ で割った分散）。

#### 1個ずつ除く：ジャックナイフ法

ブートストラップより前からある、計算の軽い方法が**ジャックナイフ法**です。何千回も作り直す代わりに、データを1個ずつ除いた $n$ 通りの標本で推定量を計算します。同じ5個で、残り4個の平均 $\\hat{\\theta}_{(i)}$ は 8, 7.5, 7.25, 6.75, 5.5、その平均は $\\bar{\\theta}_{(\\cdot)} = 7$ です。

[[f-jackknife]]

$$\\begin{aligned} \\widehat{\\text{SE}}_{\\text{jack}} &= \\sqrt{\\frac{n-1}{n}\\sum_{i=1}^{n}\\left(\\hat{\\theta}_{(i)} - \\bar{\\theta}_{(\\cdot)}\\right)^2} \\\\ &= \\sqrt{\\frac{4}{5} \\times 3.625} = 1.70 \\end{aligned}$$

- 1個除いた標本どうしは4個を共有していて互いに似ているので、$\\hat{\\theta}_{(i)}$ のばらつきは小さく出ます。係数 $(n-1)/n$ は、ばらつきの平均（和を $n$ で割ったもの）を $n-1$ 倍して、小さく出た分を戻すためのものです
- 平均なら公式 $s/\\sqrt{n} = 3.81/\\sqrt{5} = 1.70$ と一致します。ブートストラップの 1.52 との違いは、$n-1$ で割るか $n$ で割るかの差です
- 中央値のように、1個除いても値がほとんど動かないか、急に跳ぶ推定量ではジャックナイフの標準誤差は当てになりません。その場合はブートストラップを使います

ジャックナイフ法は**偏り**の補正にも使えます。偏りを $(n-1)(\\bar{\\theta}_{(\\cdot)} - \\hat{\\theta})$ と見積もり、補正した推定量を $n\\hat{\\theta} - (n-1)\\bar{\\theta}_{(\\cdot)}$ とします。同じ5個で、$n$ で割る分散 11.6 を補正すると 14.5 になり、$n-1$ で割る不偏分散（[推定量の性質](/stats-pre1/1.15-estimator-props/)）とちょうど一致します。`,keyFormulas:[{label:`モンテカルロ法の近似`,formula:`\\hat{\\mu} = \\dfrac{1}{N}\\sum_{i=1}^N g(X_i),\\quad X_i \\sim f`},{label:`逆関数法`,formula:`X = F^{-1}(U),\\quad U \\sim \\text{Uniform}(0,1)`},{label:`ジャックナイフ標準誤差`,formula:`\\widehat{\\text{SE}}_{\\text{jack}} = \\sqrt{\\dfrac{n-1}{n}\\sum_{i=1}^{n}\\left(\\hat{\\theta}_{(i)} - \\bar{\\theta}_{(\\cdot)}\\right)^2}`}],quiz:[{id:`sim1-1`,question:`正方形に点を500個打つモンテカルロ法で $\\pi$ を推定したところ、誤差はおよそ0.07だった。誤差をおよそ半分の0.035にするには、点を何個にすればよいか？`,options:[`1000個`,`2000個`,`5000個`,`250000個`],correctAnswer:1,explanation:`誤差（標準誤差）は点の数 $N$ の平方根に反比例します。半分にするには $\\sqrt{N}$ を2倍、つまり $N$ を4倍の2000個にします。2倍の1000個では誤差は $1/\\sqrt{2}\\approx0.71$ 倍にしかなりません。`},{id:`sim1-2`,question:`ブートストラップ法で、標準誤差を見積もるための標本の作り方はどれか？`,options:[`元のデータから非復元抽出で $n$ 個を選び直す`,`元のデータを1個ずつ除いて $n$ 通りの標本を作る`,`元の平均と分散を持つ正規分布から $n$ 個を作る`,`元のデータから復元抽出で $n$ 個を選び直す`],correctAnswer:3,explanation:`同じ値を何度選んでもよい復元抽出だから、標本ごとに平均が変わり、そのばらつきから標準誤差が分かります。非復元で $n$ 個選ぶと元のデータの並べ替えになり、平均は毎回同じです。1個ずつ除くのはジャックナイフ法です。`},{id:`sim1-7`,question:`棄却法で $f(x)=6x(1-x)$（$0\\le x\\le1$）から乱数を作る。$g$ を0〜1の一様分布、$M=1.5$ とするとき、採択される割合はおよそいくつか？`,options:[`約0.75`,`約0.67`,`約0.50`,`約0.33`],correctAnswer:1,explanation:`採択される割合は、山 $f$ の下の面積1と、箱 $Mg$ の面積1.5の比で $1/M=1/1.5\\approx0.67$ です。$M$ が大きいほど捨てる点が増えます。`},{id:`sim1-8`,question:`3個のデータ 2, 4, 9 の平均について、ジャックナイフ法で標準誤差を求めるといくつか？`,options:[`3.61`,`2.55`,`2.08`,`1.47`],correctAnswer:2,explanation:`1個ずつ除いた平均は 6.5, 5.5, 3 で、その平均は5です。偏差の2乗の和は $1.5^2+0.5^2+2^2=6.5$ なので、$\\sqrt{(2/3)\\times6.5}\\approx2.08$ です。平均の公式 $s/\\sqrt{n}=\\sqrt{13}/\\sqrt{3}\\approx2.08$ と一致します。1.47 は係数を $1/n$、2.55 は係数を1にした値、3.61 は標準偏差 $s$ です。`},{id:`sim1-9`,question:`逆関数法で、0〜1の一様乱数 $u$ から指数分布 $F(x)=1-e^{-\\lambda x}$ に従う値を作る式はどれか？`,options:[`$-\\frac{1}{\\lambda}\\log(1+u)$`,`$\\frac{1}{\\lambda}\\log(1-u)$`,`$1-e^{-\\lambda u}$`,`$-\\frac{1}{\\lambda}\\log(1-u)$`],correctAnswer:3,explanation:`$u=1-e^{-\\lambda x}$ を $x$ について解くと $x=-\\frac{1}{\\lambda}\\log(1-u)$ です。$\\lambda=2$、$u=0.5$ なら $\\ln2/2\\approx0.35$ になります。$1-e^{-\\lambda u}$ は $F$ そのもので、逆関数ではありません。`},{id:`em1-1`,question:`データから復元抽出で作った標本で平均を $B=1000$ 回計算し、小さい順に並べた。パーセンタイル法で95%信頼区間の両端にとるのは何番目の値か？`,options:[`25番目と975番目`,`50番目と950番目`,`5番目と995番目`,`250番目と750番目`],correctAnswer:0,explanation:`95%区間では、両側に2.5%ずつを残すので、1000個の2.5%にあたる25番目と、97.5%にあたる975番目をとります。50番目と950番目は両側に5%ずつ残す90%区間です。`},{id:`em1-2`,question:`正方形に点を10000個打つモンテカルロ法で $\\pi$ を $4\\hat{p}$ と推定します。内側に入る確率を $0.785$ とすると、$4\\hat{p}$ の標準誤差はおよそいくつか？`,options:[`約0.016`,`約0.004`,`約0.066`,`約0.0002`],correctAnswer:0,explanation:`$\\hat{p}$ の標準誤差は $\\sqrt{0.785\\times0.215/10000}\\approx0.0041$ で、これを4倍して約0.016です。0.004 は4倍し忘れた値、0.066 は4倍を2回かけた値です。`},{id:`em1-3`,question:`逆関数法で、0〜1の一様乱数 $u=0.75$ から指数分布 $F(x)=1-e^{-2x}$ に従う値を作る。得られる $x$ はおよそいくつか？`,options:[`約0.14`,`約1.39`,`約0.69`,`約-0.69`],correctAnswer:2,explanation:`$F^{-1}(u)=-\\ln(1-u)/2$ に $u=0.75$ を入れると $-\\ln0.25/2=\\ln4/2\\approx0.69$ です。0.14 は $1-u$ でなく $u$ を入れた値、1.39 は $\\lambda=2$ で割り忘れた値、-0.69 は前のマイナスを落とした値です。`},{id:`em1-4`,question:`3個のデータ 2, 4, 9 で、$n$ で割る分散 $\\hat{\\theta}=26/3\\approx8.67$ をジャックナイフ法で補正します。1個ずつ除いた分散（それぞれ2個の $n$ で割る分散）の平均は $\\bar{\\theta}_{(\\cdot)}=6.5$ です。補正した推定量はいくつか？`,options:[`8.67`,`6.5`,`13`,`-4.33`],correctAnswer:2,explanation:`補正した推定量は $n\\hat{\\theta}-(n-1)\\bar{\\theta}_{(\\cdot)}=3\\times26/3-2\\times6.5=13$ で、$n-1$ で割る不偏分散 $26/2$ と一致します。8.67 は補正前の値、6.5 は1個除いた分散の平均そのもの、-4.33 は偏りの見積もり $(n-1)(\\bar{\\theta}_{(\\cdot)}-\\hat{\\theta})$ です。`},{id:`em1-5`,question:`棄却法で、採択される割合を高くするにはどうすればよいか？`,options:[`$M$ をできるだけ大きな値にとる`,`$Mg$ を $f$ にぴったり沿わせる`,`高さ $y$ を0〜$f(x)$ の一様乱数で作る`,`採択されなかった $x$ も半分は残す`],correctAnswer:1,explanation:`採択される割合は $1/M$ なので、$Mg\\ge f$ を保ったまま $M$ を小さく、つまり $Mg$ を $f$ にぴったり沿わせるほど無駄が減ります。$M$ を大きくすると捨てる点が増えます。高さを0〜$f(x)$ でとると全部採択されて、$g$ の分布のままになります。`}]},{id:`3.6b-missing-em`,updatedAt:`2026-11-23`,title:`欠測値の扱い：削除法・多重代入法・EMアルゴリズム`,chapter:17,description:`欠測の3つの型と削除法・多重代入法を10人の年収の例で、どの群かというラベルが欠けたときの EM アルゴリズムを男女の身長の例で学びます。`,content:`💡 **このモジュールで学ぶこと**

[シミュレーション手法：モンテカルロ法・乱数生成・ブートストラップ法](/stats-pre1/3.6-simulation/)では、データがすべてそろっている前提で、標本を作り直して標準誤差を見積もりました。けれども調査では、答えない人がいて値が欠けることがあります。欠けた行を除いて平均を出してよいのでしょうか。どの群かというラベルが欠けているとき、群ごとの平均はどう推定するのでしょうか。読み終えると、次の3つができるようになります。

1. 欠測の3つの型（MCAR・MAR・MNAR）を見分け、削除法で偏る場合を言える
2. 観測できている変数で合わせる方法と、多重代入法の考え方を説明できる
3. EM アルゴリズムで、負担率と群の平均を計算できる

---

### 1. 欠測のメカニズム・削除法・多重代入法

調査では、答えない人がいるなどして、データの一部が欠けることがあります。欠けた行を除いて、残った行だけで分析する方法を**削除法**（リストワイズ削除、完全ケース分析）と呼びます。偏るかどうかは欠け方で決まり、欠け方は3つに分けられます（Rubin, 1976）。

- **MCAR**（Missing Completely At Random）：欠けるかどうかが、どの値とも無関係。例：機器の偶発的な故障
- **MAR**（Missing At Random）：観測できている変数（年齢など）で欠けやすさが決まり、その変数をそろえれば欠けた値そのものとは無関係
- **MNAR**（Missing Not At Random）：欠けた値そのものが欠けやすさを決める。例：収入が高い人ほど収入を答えない

10人の年収（万円）で比べます。若い5人は 300, 350, 400, 450, 500、高齢の5人は 550, 600, 700, 800, 1000 で、本当の平均は 565 です。3人が答えなかったとき、残り7人の平均と、年齢層ごとの平均を半々で合わせた値は次のとおりです。

| 欠け方（答えなかった3人） | 残り7人の平均 | 年齢層で合わせる |
|---|---|---|
| MCAR（若400、高600、高800） | 550 | 575 |
| MAR（高齢の 550、600、1000） | 500 | 575 |
| MNAR（上位の 700、800、1000） | 450 | 488 |

MCAR では、残り7人の平均と 565 のずれは偶然の範囲です。MAR では残り7人の平均は低く出ますが、年齢という観測できている変数で合わせると戻ります（575 と 565 の差 10 は偶然のずれ）。MNAR では、観測できている変数で合わせても戻りません。欠け方のモデルを別に立てる必要があり、最も扱いにくい型です。

平均以外の分析にも使えるよう、欠けた所に値を入れる方法を**補完法**（代入法）と呼びます。欠けた所すべてに同じ平均値を入れるだけでは、ばらつきを小さく見せてしまいます。**多重代入法**（Multiple Imputation）は、もっともらしい値を何通りも入れた完全なデータを作り、それぞれで分析して結果を合わせます。入れ方による結果の違いが「分からなさ」として標準誤差に加わるので、ばらつきを小さく見せずに済みます。

---

### 2. EMアルゴリズム

欠けているのが値ではなく「どの群か」というラベルの場合もあります。男女が混ざった身長データで、それぞれの性別が分からないとき、男女の平均身長をどう推定するでしょうか。ラベルが分かれば平均が、平均が分かればラベルが推測できるので、2つを交互に更新します。これが **EMアルゴリズム**（Expectation-Maximization Algorithm）です。

**数値例**：男性が $N(170, 10^2)$、女性が $N(150, 10^2)$、割合は半々という値から始めます（平均は男性170・女性150を初期値とし、標準偏差10と割合半々は固定）。

[[f-em]]

- **Eステップ**：今の推定値で、各人が女性である確率（**負担率**）を計算します。155cmの人なら、女性の山の高さ $e^{-5^2/200}\\approx0.88$ と男性の山の高さ $e^{-15^2/200}\\approx0.32$ からベイズの定理で $0.88/(0.88+0.32)\\approx0.73$ です
- **Mステップ**：負担率を重みにして、男女の平均を重み付き平均で更新します。155cmの人は、女性側に0.73人ぶん、男性側に0.27人ぶん加わります

式で書くと、観測できた部分を $\\mathbf{Y}_\\text{obs}$、欠けた部分を $\\mathbf{Y}_\\text{mis}$ として、Eステップで、ラベルが分かった場合の対数尤度を負担率で重み付けした平均

$$\\begin{aligned} &Q(\\theta \\mid \\theta^{(t)}) \\\\ &= E\\left[\\log L(\\theta; \\mathbf{Y}_\\text{obs}, \\mathbf{Y}_\\text{mis}) \\mid \\mathbf{Y}_\\text{obs}, \\theta^{(t)}\\right] \\end{aligned}$$

を作り、Mステップで $Q$ を最大にする $\\theta^{(t+1)}$ を選びます。繰り返すたびに観測できたデータの対数尤度は減らない（増えるか同じ）ことが保証されますが、たどり着くのが対数尤度の一番高い頂上でなく低い頂上（局所最大）の場合があるので、初期値を変えて何度か試します。混合正規分布、欠測のある[因子分析](/stats-pre1/2.4-factor/)の推定に使われます。`,keyFormulas:[{label:`EMアルゴリズムの Q 関数（Eステップ）`,formula:`Q(\\theta \\mid \\theta^{(t)}) = E\\left[\\log L(\\theta; \\mathbf{Y}_\\text{obs}, \\mathbf{Y}_\\text{mis}) \\mid \\mathbf{Y}_\\text{obs}, \\theta^{(t)}\\right]`},{label:`負担率を重みにした平均の更新（Mステップ）`,formula:`\\hat{\\mu}_\\text{女} = \\dfrac{\\sum_i r_i x_i}{\\sum_i r_i},\\quad r_i：x_i \\text{ が女性である確率}`}],quiz:[{id:`sim1-3`,question:`欠測の型 MCAR の説明として正しいものはどれか？`,options:[`欠けるかどうかが、観測値とも欠けた値とも無関係`,`欠けるかどうかが、観測できている変数で決まる`,`欠けるかどうかが、欠けた値そのものの大きさで決まる`,`欠けた理由が記録されておらず、誰にも分からない`],correctAnswer:0,explanation:`MCAR は、欠け方がどの値とも無関係な場合です。このときは欠けた行を除く削除法でも偏りません（人数が減るぶん標準誤差は大きくなります）。2つ目は MAR、3つ目は MNAR の説明です。`},{id:`sim1-4`,question:`収入が高い人ほど収入を答えない（MNAR）とき、年齢層ごとに平均して合わせても、平均の偏りが残る理由はどれか？`,options:[`削除法で人数が減り、標準誤差が大きくなるから`,`年齢層ごとの人数が違い、重みが半々にならないから`,`欠けやすさが、欠けた収入そのもので決まるから`,`年齢と収入の相関が弱く、合わせる効果が小さいから`],correctAnswer:2,explanation:`本文の10人の例では、上位3人が答えないと残り7人の平均は450、年齢層で合わせても488で、本当の565に戻りません。欠けやすさが観測できている年齢ではなく、欠けた収入そのもので決まるからです。人数が減ることは、ばらつきの問題で偏りの原因ではありません。`},{id:`sim1-5`,question:`男女のラベルが分からない身長データに EM アルゴリズムを使うとき、Eステップで行うことはどれか？`,options:[`負担率を重みにして、男女の平均を更新する`,`対数尤度が増えなくなったかを確かめる`,`各人が女性である確率（負担率）を計算する`,`男女の平均の初期値をでたらめに決める`],correctAnswer:2,explanation:`Eステップでは、今の平均の推定値を使って、各人がそれぞれの群に属する確率（負担率）を計算します。1つ目はMステップです。`},{id:`sim1-6`,question:`男性が $N(170,10^2)$、女性が $N(150,10^2)$、割合は半々と置く。身長160cmの人が女性である確率（負担率）はどれか？`,options:[`0.27`,`0.50`,`0.73`,`0.88`],correctAnswer:1,explanation:`160cm は両方の平均からちょうど10cm離れているので、2つの山の高さはどちらも $e^{-10^2/200}\\approx0.61$ で等しく、負担率は $0.61/(0.61+0.61)=0.50$ です。0.73 は155cmの人の値です。`},{id:`sim1-10`,question:`EMアルゴリズムの注意点として正しいものはどれか？`,options:[`初期値によっては局所最大に止まることがある`,`反復のたびに対数尤度が下がることがある`,`Mステップで負担率が必ず0か1になる`,`群の数が2つのモデルにしか使えない`],correctAnswer:0,explanation:`EMアルゴリズムでは対数尤度は反復のたびに減りません（増えるか同じ）。ただし、たどり着くのが一番高い山とは限らないので、初期値を変えて何度か試します。`},{id:`em1-6`,question:`本文の10人の年収で、高齢の5人のうち 600 と 800 の2人だけが答えなかった（MAR）。若い層と高齢層それぞれの観測できた平均を、半々で合わせた値はいくつか？`,options:[`531.25`,`750`,`565`,`575`],correctAnswer:3,explanation:`若い層の平均は400、高齢層で答えた 550, 700, 1000 の平均は750なので、$(400+750)/2=575$ です。531.25 は答えた8人をそのまま平均した値で、高齢層が少ないぶん低く出ます。565 は本当の平均で、欠けた値が分からないと計算できません。`},{id:`em1-7`,question:`5人のうち2人の値が欠け、残る3人は 2, 4, 9 だった。欠けた2人に3人の平均5を入れ、5人で $n$ で割る分散を計算するといくつか？`,options:[`8.67`,`6.5`,`13`,`5.2`],correctAnswer:3,explanation:`入れた2つの値は平均からの偏差が0なので、偏差の2乗の和は3人ぶんの26のままで、$26/5=5.2$ です。3人だけで $n$ で割ると8.67なので、同じ平均値を入れるとばらつきが小さく見えます。6.5 は26を $n-1=4$ で、13 は26を欠けた人数2で割った値です。`},{id:`em1-8`,question:`男性 $N(170,10^2)$、女性 $N(150,10^2)$、割合は半々と置く。3人の身長 150, 155, 170 cm の女性である確率（負担率）は 0.88, 0.73, 0.12 になった。Mステップで更新した女性の平均身長はおよそいくつか？`,options:[`約158`,`約153`,`152.5`,`約165`],correctAnswer:1,explanation:`負担率を重みにした平均で $(0.88\\times150+0.73\\times155+0.12\\times170)/(0.88+0.73+0.12)\\approx153$ です。158 は重みをつけない3人の平均、152.5 は負担率が0.5を超える2人だけの平均、165 は $1-$ 負担率を重みにした男性の平均です。`},{id:`em1-9`,question:`全員の年齢は分かっているアンケートで、収入の欠け方が MAR にあたる例はどれか？`,options:[`収入が高い人ほど収入を答えない`,`機器の偶発的な故障で記録が抜ける`,`体重が重い人ほど収入を答えない`,`年齢が高い人ほど収入を答えない`],correctAnswer:3,explanation:`MAR は、観測できている変数（ここでは年齢）で欠けやすさが決まる場合です。1つ目は欠けた値そのもので決まる MNAR、2つ目はどの値とも無関係な MCAR です。体重は観測されていないので、年齢でそろえても欠け方の偏りは残ります。`},{id:`em1-10`,question:`多重代入法の説明として正しいものはどれか？`,options:[`欠けた所すべてに観測値の平均を1回入れて分析する`,`欠けた行を除き、残った行だけで分析する`,`何通りも値を入れて分析し、結果を合わせる`,`欠けた値は大きいと見て、観測値の最大値を入れて分析する`],correctAnswer:2,explanation:`多重代入法は、もっともらしい値を何通りも入れた完全なデータを作り、それぞれで分析して結果を合わせる方法で、MAR のもとで妥当な推測ができます。1つ目の平均値を入れる方法は、ばらつきを小さく見せます。2つ目は削除法です。`}]},{id:`3.7-causal`,updatedAt:`2026-11-14`,title:`統計的因果推論：DAG とバックドア基準`,chapter:17,description:`潜在結果と平均処置効果、因果グラフ（DAG）と有向分離、バックドア基準と調整公式を、シンプソンのパラドックスの数値例で学びます。`,content:`💡 **このモジュールで学ぶこと**

「アイスの売上と水難事故は同時に増える。アイスを禁止すれば事故は減るのか？」相関から因果を読むには、データだけでなく**どんな原因の構造を仮定するか**が要ります。読み終えると、次の3つができるようになります。

1. 潜在結果と平均処置効果の考え方で、観察データの単純な差が因果効果にならない理由を言える
2. 因果グラフ（DAG）で、交絡・媒介・合流点の経路が条件づけで開くか閉じるかを判定できる
3. バックドア基準を満たす変数を選び、調整公式で因果効果を計算できる

交絡を測れないときの方法（フロントドア基準・操作変数）と、効果を直接効果と間接効果に分ける考え方は、[フロントドア基準・直接効果と間接効果・操作変数](/stats-pre1/3.7b-causal-advanced/)で扱います。
---

### 1. 因果効果とは：観測できない「もしも」との差

薬 $X$（飲む＝1、飲まない＝0）の効果を考えます。同じ人について、飲んだ場合の結果 $Y(1)$ と飲まなかった場合の結果 $Y(0)$ を**潜在結果**と呼びます。その人にとっての効果は $Y(1)-Y(0)$ ですが、実際に起きるのはどちらか一方だけで、もう一方は永久に観測できません。4人で書くと、表の「？」は永久に埋まりません。これが**因果推論の根本問題**です。

| 人 | 飲んだか $X$ | $Y(1)$ 飲んだら回復 | $Y(0)$ 飲まなければ回復 |
| --- | --- | --- | --- |
| 1 | 1 | 1 | ？ |
| 2 | 1 | 0 | ？ |
| 3 | 0 | ？ | 1 |
| 4 | 0 | ？ | 0 |

そこで集団で平均をとった**平均処置効果**（ATE）を目標にします。

$$\\text{ATE} = E[Y(1)-Y(0)]$$

観測できるのは、飲んだ人の平均 $E[Y\\mid X=1]$ と飲まなかった人の平均 $E[Y\\mid X=0]$ の差ですが、これが ATE に一致する保証はありません。薬を飲む人と飲まない人では、もともとの状態が違うかもしれないからです。

**無作為割り付け**をすると、飲む人と飲まない人が（平均的に）同じ集団になるので、単純な差がそのまま ATE になります。観察データでは割り付けを選べないので、どの変数で分けて比べれば同じことができるかを、次の2つの節で決めます。

---

### 2. 因果グラフ（DAG）：矢印で原因の構造を描く

どの変数で分けて比べればよいかは、データの数字だけでは決まらず、原因の構造を図に描いて決めます。

変数を点、「原因→結果」を矢印で結び、矢印をたどって元の変数に戻る輪（循環）が無いグラフを**DAG**（有向非巡回グラフ）と呼びます。2変数のあいだの経路は、途中の矢印の向きで3つの基本形に分けて考えます。冒頭のアイスと水難事故は、気温が共通原因の①で、気温ごとに比べれば関連は消えます。

[[f-dag-basic]]

| 形 | 経路 | 何もしないとき | 途中の変数で条件づけると |
| --- | --- | --- | --- |
| 交絡（分岐） | $X \\leftarrow Z \\rightarrow Y$ | 経路は開いている（見かけの関連） | 経路が閉じる（$Z$ ごとに比べる） |
| 媒介（連鎖） | $X \\rightarrow M \\rightarrow Y$ | 経路は開いている（本物の効果） | 経路が閉じる（効果の通り道を塞ぐ） |
| 合流点 | $X \\rightarrow C \\leftarrow Y$ | 経路は閉じている | 経路が**開く**（見かけの関連が生まれる） |

表の「条件づける」は、途中の変数の値ごとに分けて見ることです。合流点だけ、条件づけの効果が逆なのが落とし穴です。「俳優は演技力と容姿の少なくとも一方が優れている」とします。$X$＝演技力、$Y$＝容姿、$C$＝俳優になれたか、です。一般の人では演技力と容姿に関係がなくても、俳優だけを集めると「演技力が低い人ほど容姿が良い」という負の関連が現れます。$C$ やその子孫（$C$ から矢印をたどって行き着く変数）で絞り込むと、こうした見かけの関連が作られます。

**有向分離**（d-分離）は、この開閉のルールを経路全体に当てはめたものです。変数の集合 $S$ で条件づけたとき、$X$ と $Y$ を結ぶすべての経路が閉じていれば、$X$ と $Y$ は $S$ で**有向分離される**といい、グラフが正しければ、$S$ を与えたとき $X$ と $Y$ は条件付き独立になります。次のどちらかが成り立てば、その経路は閉じます。

- 経路上に連鎖か分岐の中間変数があり、それが $S$ に入っている
- 経路上に合流点があり、その合流点もその子孫も $S$ に入っていない

**練習**：$A \\rightarrow B \\rightarrow C \\leftarrow D$ で、$A$ と $D$ を結ぶ経路は1本だけで、$C$ が合流点です。条件 $S$ を4通りに変えると、次のようになります。

[[f-dsep-practice]]

---

### 3. バックドア基準：交絡を調整で消す

第2節の開閉の規則を、薬の効果の測定に使います。薬 $X$ を飲んだか、重症度 $Z$、回復 $Y$ の1000人のデータです。重症の人ほど薬を飲みやすい状況です。

| | 治療群 回復／人数 | 非治療群 回復／人数 |
| --- | --- | --- |
| 軽症（500人） | 90 ／ 100（0.90） | 340 ／ 400（0.85） |
| 重症（500人） | 240 ／ 400（0.60） | 50 ／ 100（0.50） |
| 全体 | 330 ／ 500（0.66） | 390 ／ 500（0.78） |

全体では治療群が $0.66$、非治療群が $0.78$ で、薬を飲んだほうが $0.12$ **悪い**ように見えます。ところが軽症・重症のどちらの層でも、治療群のほうが回復率が高い。治療群500人のうち400人が、もともと回復しにくい重症者だからです。

[[f-simpson]]

図の DAG で、$X$ と $Y$ を結ぶ経路は2本です。$X \\rightarrow Y$ が薬の効果、$X \\leftarrow Z \\rightarrow Y$ のように $X$ に**入る矢印から始まる経路**を**バックドア経路**と呼びます。全体の差には、この経路を通る因果でない関連が混ざっています。

変数の集合 $Z$ が次の2つを満たすとき、**バックドア基準**を満たすといいます。

1. $Z$ に $X$ の子孫が含まれない
2. $Z$ が、$X$ に入る矢印で始まるすべての経路を閉じている

このとき、$Z$ の層ごとの回復率を層の割合 $P(z)$ で重みづけて平均する**調整公式**で、因果効果 $P(y \\mid do(x))$ が求まります。$do(x)$ は「$X$ を外から $x$ に固定する」介入を表し、$P(y\\mid x)$（見ているだけ）とは区別します。

$$P(y \\mid do(x)) = \\sum_{z} P(y \\mid x, z)\\, P(z)$$

条件1が要るのは、$X$ の結果である変数を調整すると、効果の一部（媒介）を消したり、合流点を開いたりするからです。

例では重症度 $Z$ が基準を満たし、$P(Z=\\text{軽症})=P(Z=\\text{重症})=0.5$ なので：

$$\\begin{aligned} \\text{治療}: \\ & 0.5 \\times 0.90 + 0.5 \\times 0.60 = 0.75 \\\\ \\text{非治療}: \\ & 0.5 \\times 0.85 + 0.5 \\times 0.50 = 0.675 \\end{aligned}$$

この差 $+0.075$ が第1節の ATE で、層ごとに見た「治療群のほうが回復率が高い」向きと一致します。全体の差と調整後の差で符号が逆転する現象が**シンプソンのパラドックス**で、どちらを採るかはデータでなく因果グラフで決まります。$Z$ が薬を飲んだ後に決まる変数なら、条件1により調整しません。

無作為割り付けでは $X$ が乱数だけで決まるので、$Z \\rightarrow X$ の矢印が無くなり、バックドア経路そのものが消えます。調整しなくても単純な差がそのまま ATE になるのは、このためです。
`,keyFormulas:[{label:`平均処置効果`,formula:`\\text{ATE} = E[Y(1)-Y(0)]`},{label:`調整公式（バックドア）`,formula:`P(y \\mid do(x)) = \\sum_{z} P(y \\mid x, z)\\, P(z)`}],quiz:[{id:`ca-1`,question:`潜在結果の考え方で、個人の因果効果 $Y(1)-Y(0)$ を直接求められない理由はどれか？`,options:[`$Y(1)$ と $Y(0)$ の分散が等しくないので、差をとっても意味のある値にならないから`,`平均をとると必ず0になるから`,`同じ人について、実際に観測できるのは $Y(1)$ か $Y(0)$ の一方だけだから`,`$Y(1)$ と $Y(0)$ が常に独立だから`],correctAnswer:2,explanation:`ある人が薬を飲めば $Y(1)$ だけが観測され、飲まなければ $Y(0)$ だけが観測されます。もう一方は起きなかった「もしも」なので、個人の差は観測できません。これが因果推論の根本問題で、集団の平均（ATE）を目標にする理由です。`},{id:`ca-2`,question:`重症度 $Z$（軽症・重症が各50%）で層別した結果、治療群の回復率が軽症で $0.90$・重症で $0.60$、非治療群が軽症で $0.85$・重症で $0.50$ だった。調整公式による治療の平均効果（回復率の差）はいくらか？`,options:[`$-0.12$`,`$+0.075$`,`$+0.12$`,`$+0.15$`],correctAnswer:1,explanation:`治療は $0.5\\times0.90+0.5\\times0.60=0.75$、非治療は $0.5\\times0.85+0.5\\times0.50=0.675$ で、差は $+0.075$ です。全体で比べた単純な差（治療群のほうが低く見える）と符号が逆になるのは、重症者が治療群に集まっているためで、シンプソンのパラドックスと呼ばれます。`},{id:`ca-3`,question:`$X \\leftarrow Z \\rightarrow Y$ という交絡の経路を閉じるには、どうすればよいか？`,options:[`$Z$ で条件づける（層別・調整する）`,`$X$ と $Y$ を標準化する`,`$Z$ は無視して、データの数をできるだけ増やす`,`$Y$ の子孫で条件づける`],correctAnswer:0,explanation:`分岐の中間変数 $Z$ で条件づけると、$X$ と $Y$ を結ぶこの経路が閉じ、$Z$ が共通原因として作っていた見かけの関連が除かれます。データを増やすだけでは、交絡による偏りは消えません。`},{id:`ca-4`,question:`$X \\rightarrow C \\leftarrow Y$ の合流点 $C$ で条件づける（たとえば $C$ の値で絞り込む）と、何が起きるか？`,options:[`$X$ と $Y$ の関連が必ず消える`,`$X$ と $Y$ の間に見かけの関連が生まれることがある`,`$C$ が $X$ の原因になる`,`$X$ から $Y$ への因果効果が、偏りなく正しく求まるようになる`],correctAnswer:1,explanation:`合流点は何もしなければ経路が閉じていて、$X$ と $Y$ は独立です。ところが $C$（またはその子孫）で条件づけると経路が開き、もともと無関係の $X$ と $Y$ に関連が現れます。俳優だけを集めると演技力と容姿が負の相関を示すのが典型例です。`},{id:`ca-6`,question:`バックドア基準で、調整に使う変数の集合 $Z$ が満たすべき条件として正しいものはどれか？`,options:[`$Z$ に $X$ の子孫が含まれないこと`,`$Z$ が $Y$ の子孫であること`,`$Z$ に、経路上のすべての合流点を含めること`,`$Z$ が $X$ と無相関であること`],correctAnswer:0,explanation:`$X$ の子孫（結果として決まる変数）を調整すると、効果の通り道を塞いだり合流点を開いたりします。バックドア基準は、①$Z$ に $X$ の子孫を含めない、②$X$ に入る矢印で始まる経路をすべて閉じる、の2条件です。`},{id:`ca-9`,question:`DAG で、変数の集合 $S$ によって $X$ と $Y$ が有向分離されているとき、グラフが正しければ何が言えるか？`,options:[`$S$ を与えなくても、$X$ と $Y$ は無条件に独立である`,`$X$ は $Y$ の原因である`,`$S$ を与えたとき、$X$ と $Y$ は条件付き独立である`,`$X$ と $Y$ の相関係数は必ず1になる`],correctAnswer:2,explanation:`有向分離は、経路が $S$ によってすべて閉じられている状態です。グラフが正しければ、$S$ を与えたとき $X$ と $Y$ は条件付き独立になります。無条件に独立とは限らず、$S$ で条件づけて初めて成り立つ点に注意します。`},{id:`ca-10`,question:`無作為割り付けをすると、観察データで問題になる交絡が除かれるのはなぜか？`,options:[`サンプルサイズが必ず大きくなるから`,`割り付けが乱数で決まり、$X$ に入る矢印がなくなって、バックドア経路が消えるから`,`$Y$ の分散が小さくなるから`,`媒介変数を自動的に調整してくれるから`],correctAnswer:1,explanation:`無作為割り付けでは、$X$ の値はコイン投げのような乱数だけで決まるので、$Z$ のような共通原因から $X$ への矢印が消えます。バックドア経路が存在しなくなるため、調整しなくても $E[Y\\mid X=1]-E[Y\\mid X=0]$ がそのまま ATE になります。`},{id:`ca-11`,question:`薬 $X$ と回復 $Y$ のほかに、$X \\leftarrow Z \\rightarrow Y$（$Z$：重症度）、$X \\rightarrow M \\rightarrow Y$（$M$：薬で下がる血圧）、$X \\rightarrow C \\leftarrow Y$（$C$：退院したか）の3つの経路がある。$X$ から $Y$ への因果効果を調整公式で求めるとき、調整する変数はどれか？`,options:[`$Z$ と $M$`,`$Z$・$M$・$C$ の全部`,`$Z$ と $C$`,`$Z$ だけ`],correctAnswer:3,explanation:`$X$ に入る矢印で始まるバックドア経路は $X \\leftarrow Z \\rightarrow Y$ だけなので、$Z$ で調整すれば閉じます。$M$ と $C$ は $X$ の子孫なので、バックドア基準の条件1により調整しません。媒介の $M$ で調整すると薬の効果の通り道を塞ぎ、合流点の $C$ で調整すると閉じていた経路が開いて見かけの関連が混ざります。`},{id:`ca-12`,question:`$A \\rightarrow B \\rightarrow C \\leftarrow D$ という4変数の鎖で、$A$ と $D$ が独立でなくなる条件づけはどれか？`,options:[`何も条件づけない`,`$B$ だけで条件づける`,`$C$ だけで条件づける`,`$B$ と $C$ の両方で条件づける`],correctAnswer:2,explanation:`$C$ は合流点なので、何もしなければ経路は閉じています。$C$ で条件づけると合流点が開き、$A$ と $D$ は独立でなくなります。$B$ と $C$ の両方で条件づけると、連鎖の中間変数 $B$ で経路が閉じるので、条件付き独立に戻ります。`},{id:`ca-13`,question:`$P(y \\mid do(x))$ と $P(y \\mid x)$ の違いとして正しいものはどれか？`,options:[`どちらも同じ確率で、書き方が違うだけ`,`$P(y \\mid x)$ は $X$ を外から固定した介入の結果で、$P(y \\mid do(x))$ は $X = x$ だった人を見ているだけの観察の結果`,`$P(y \\mid do(x))$ は $x$ が起きる確率で、$P(y \\mid x)$ は $y$ が起きる確率`,`$P(y \\mid do(x))$ は $X$ を外から $x$ に固定したときの確率で、$P(y \\mid x)$ は $X = x$ だった人を見ているだけの確率`],correctAnswer:3,explanation:`$do(x)$ は、$X$ を外から $x$ に固定する介入です。$P(y \\mid x)$ は $X = x$ だった人たちを見ているだけなので、$X$ を選んだ理由（交絡）の影響が混ざります。バックドア基準を満たす $Z$ があれば、調整公式で $P(y \\mid do(x))$ を観察データから求められます。`}]},{id:`3.7b-causal-advanced`,updatedAt:`2026-11-06`,title:`フロントドア基準・直接効果と間接効果・操作変数`,chapter:17,description:`交絡を測れないときのフロントドア基準と操作変数法（2段階最小二乗法）、効果を直接効果と間接効果に分ける考え方を、数値例で学びます。`,content:`💡 **このモジュールで学ぶこと**

[統計的因果推論：DAG とバックドア基準](/stats-pre1/3.7-causal/)では、交絡を測れれば、それで層別して因果効果が求まることを見ました。では、交絡を測れないときはどうするか。このモジュールでは、その場合に使う2つの方法と、効果を通り道ごとに分ける考え方を学びます。読み終えると、次の3つができるようになります。

1. フロントドア基準の3条件を確かめ、媒介変数を使って効果を2段階で求める考え方を言える
2. 線形モデルで、総合効果を直接効果と間接効果に分けられる
3. 操作変数の3条件を言え、差の比で効果を推定できる
---

### 1. フロントドア基準：交絡を測れないとき

交絡 $U$ が観測できないと、バックドア基準は使えません。それでも、$X$ から $Y$ への影響がすべて**媒介変数 $M$ を通る**と仮定でき、$M$ が観測できるなら、別の求め方があります。

[[f-dag-front]]

次の3条件を満たす $M$ を使うのが**フロントドア基準**です。

1. $X$ から $Y$ へ矢印の向きどおりにたどる道（有向経路）が、すべて $M$ を通る
2. $X$ から $M$ へのバックドア経路がない
3. $M$ から $Y$ へのバックドア経路は、すべて $X$ で閉じられる

このとき、効果を2段階に分けて求めます。$g(m)$ は「$M$ を $m$ に固定したときの $Y$ の確率」を $X$ で調整して求めた値です。

$$\\begin{aligned} P(y \\mid do(x)) &= \\sum_{m} P(m \\mid x)\\, g(m) \\\\ g(m) &= \\sum_{x'} P(y \\mid m, x')\\, P(x') \\end{aligned}$$

1段目 $P(m\\mid x)$ は「$X$ が $M$ をどう変えるか」で、$U$ の影響を受けません（$X\\to M$ に交絡がないため）。2段目は「$M$ が $Y$ をどう変えるか」を、$X$ で調整して求めます（$M\\leftarrow X\\leftarrow U\\to Y$ という裏道を $X$ で閉じる）。1段目を横幅、2段目を高さにすると、$P(y\\mid do(x))$ は塗った面積になります。

[[f-frontdoor-calc]]

---

### 2. 直接効果と間接効果

フロントドア基準では、$X$ の効果がすべて $M$ を通ると仮定しました。実際には $M$ を通らない道もあり、そのうちどれだけが $M$ を通るかを知りたい場面があります。$M$ を経由しない分を**直接効果**、経由する分を**間接効果**と呼びます。

線形で、交互作用がなく、未観測の交絡もない場合に限って、直接効果と間接効果を矢印の係数から計算できます。$X\\to M$ の係数を $a$、$M\\to Y$ を $b$、$X\\to Y$ を $c$ とおくと、直接効果は $c$、間接効果は $ab$ です。

$$\\text{総合効果} = c + ab$$

[[f-mediation]]

$X$ の総合効果を知りたいときは $M$ を調整してはいけません。一般の（非線形な）モデルでは、直接効果・間接効果を「$M$ を固定した効果」「$M$ だけを変えた効果」として潜在結果で定義し直します。

---

### 3. 操作変数：交絡を測れず、媒介変数も無いとき

学習アプリの利用時間 $X$ が、試験の点数 $Y$ をどれだけ上げるかを知りたいとします。やる気 $U$ のある人ほど長く使い、点数も高いので、利用時間と点数を単純に比べると効果を大きく見積もります。$U$ は測れず、フロントドア基準に使える媒介変数もありません。

そこで、利用時間を動かすけれど、点数には利用時間を通してしか影響しない変数 $Z$ を探します。たとえば、アプリの割引クーポンを、くじで選んだ半数の人に配ったとします。

[[f-dag-iv]]

次の3条件を満たす $Z$ を**操作変数**と呼びます。

1. $Z$ は $X$ を動かす（クーポンをもらうと利用時間が増える）
2. $Z$ は $U$ と無関係（くじで配ったので、やる気と関係しない）
3. $Z$ から $Y$ への経路は、$X$ を通るものだけ（クーポン自体は点数を変えない）

クーポンをもらった群ともらわない群を比べます（説明のための模擬の数字）。

| | 平均利用時間 | 平均点 |
|---|---|---|
| クーポンあり | 10時間 | 68.0点 |
| クーポンなし | 6時間 | 66.0点 |
| 差 | 4時間 | 2.0点 |

クーポンは利用時間を4時間増やし、点数を2.0点上げました。点数の差は利用時間の差を通してしか生じないので、1時間あたりの効果は差の比で求まります。

$$\\begin{aligned} \\hat{\\beta}_{IV} &= \\frac{\\text{点数の差}}{\\text{利用時間の差}} \\\\ &= \\frac{2.0}{4} = 0.5\\ \\text{点／時間} \\end{aligned}$$

一般には共分散の比 $\\hat{\\beta}_{IV} = \\mathrm{Cov}(Z, Y)/\\mathrm{Cov}(Z, X)$ で、$Z$ が2値のときは上の差の比と一致します。同じデータで点数を目的変数、利用時間を説明変数として単純に回帰すると、傾きは1時間あたり1.5点になります。やる気の影響が混ざり、効果を3倍に見積もっていたことになります。

- 条件2と3はデータから確かめられず、「クーポンは点数を直接変えない」は場面の知識で主張するしかない
- $Z$ が $X$ をほとんど動かさない**弱い操作変数**では、分母が0に近くなり、推定値が大きくぶれる
- 効果が人によって違うときに求まるのは、クーポンで利用時間が変わった人たちにとっての効果。クーポンがあっても使い方を変えない人の効果は含まれない
- 変数が多いときは**2段階最小二乗法**を使う。1段目で $Z$ から $X$ を予測し、2段目でその予測値を説明変数にして $Y$ を回帰する方法で、$Z$ が1つなら上の比と同じ推定値になる

#### 3つの方法の使い分け

| 測れるもの | 方法 | 求め方 |
|---|---|---|
| 交絡 | バックドア基準 | 交絡で層別して重みづけ平均 |
| 媒介変数（交絡は測れない） | フロントドア基準 | $X\\to M$ と $M\\to Y$ の2段階 |
| 操作変数（交絡も媒介も使えない） | 操作変数法 | 差の比（共分散の比） |`,keyFormulas:[{label:`フロントドア調整`,formula:`\\begin{aligned} P(y \\mid do(x)) &= \\sum_{m} P(m \\mid x)\\, g(m) \\\\ g(m) &= \\sum_{x'} P(y \\mid m, x')\\, P(x') \\end{aligned}`},{label:`線形モデルの総合効果`,formula:`\\text{総合効果} = c + ab`},{label:`操作変数推定量`,formula:`\\hat{\\beta}_{IV} = \\dfrac{\\mathrm{Cov}(Z, Y)}{\\mathrm{Cov}(Z, X)}`}],quiz:[{id:`ca-5`,question:`$X \\rightarrow M \\rightarrow Y$ の媒介構造で、$M$ を回帰モデルに加えて調整すると、$X$ の係数は何を表すか？`,options:[`$X$ の総合効果（直接効果と間接効果の和）`,`$M$ の間接効果`,`$X$ の直接効果（$M$ を通らない分）`,`$X$ と $M$ の相関`],correctAnswer:2,explanation:`$M$ で条件づけると $X\\to M\\to Y$ の通り道が閉じるので、残るのは $M$ を経由しない直接効果です。総合効果を知りたいときは $M$ を調整してはいけません。「とりあえず変数を全部入れる」が危うい理由の一つです。`},{id:`ca-7`,question:`フロントドア基準が役に立つのはどの状況か？`,options:[`交絡 $U$ が観測できないが、$X$ の効果がすべて通る媒介変数 $M$ が観測できるとき`,`$X$ と $Y$ に共通原因がまったく無く、単純な比較で効果が求まるとき`,`$Y$ が2値でないとき`,`サンプルサイズが小さく、バックドア調整では層ごとの人数が足りなくなってしまうとき`],correctAnswer:0,explanation:`交絡 $U$ を測れないとバックドア調整はできません。それでも、$X$ から $Y$ へのすべての有向経路が $M$ を通り、$X\\to M$ に交絡が無いなどの条件を満たせば、$X\\to M$ と $M\\to Y$ を2段階で求めて効果を出せます。`},{id:`ca-8`,question:`線形モデルで $X\\to M$ の係数が $a=0.5$、$M\\to Y$ が $b=0.8$、$X\\to Y$ の直接の係数が $c=0.3$ のとき、$X$ の総合効果はいくらか？`,options:[`$0.4$`,`$0.8$`,`$1.6$`,`$0.7$`],correctAnswer:3,explanation:`間接効果は係数の積 $ab=0.5\\times0.8=0.4$、総合効果は直接効果と間接効果の和 $c+ab=0.3+0.4=0.7$ です。この足し算が成り立つのは、線形で交互作用が無く、未観測の交絡が無いときに限られます。`},{id:`ca-14`,question:`フロントドア基準で、1段目の $P(m \\mid x)$ が測れない交絡 $U$ の影響を受けないのはなぜか？`,options:[`$U$ が $Y$ にしか影響しないと仮定しているから`,`$X$ から $M$ へのバックドア経路が無く、$X \\to M$ に交絡が無いから`,`$M$ を $X$ で調整しているから`,`$P(m \\mid x)$ は確率なので、どんな交絡があってもその影響を受けないから`],correctAnswer:1,explanation:`フロントドア基準の条件2は「$X$ から $M$ へのバックドア経路が無い」です。$X$ と $M$ の間に交絡が無いので、$P(m \\mid x)$ はそのまま「$X$ が $M$ をどう変えるか」を表します。$U$ は $X$ と $Y$ に影響しますが、$M$ には直接入りません。`},{id:`ca-15`,question:`フロントドア基準の2段目 $g(m) = \\sum_{x'} P(y \\mid m, x')P(x')$ で、$X$ で調整するのはなぜか？`,options:[`$X$ が $M$ の結果だから`,`$M \\leftarrow X \\leftarrow U \\rightarrow Y$ という裏道を、$X$ で閉じるため`,`$X$ と $Y$ の直接の経路を、効果として足すため`,`測れない $U$ をデータから推定して、その推定値を式に代入するため`],correctAnswer:1,explanation:`$M$ から $Y$ への効果を求めたいのに、$M \\leftarrow X \\leftarrow U \\rightarrow Y$ という経路が見かけの関連を作ります。この経路は $X$ を通るので、$X$ で調整すれば閉じられます。$U$ そのものを測る必要はありません。`},{id:`ca-16`,question:`操作変数の3条件のうち、データから確かめられず、場面の知識で主張するしかないものはどれか？`,options:[`「操作変数は交絡と無関係」と「操作変数から結果への経路は処置を通るものだけ」の2つ`,`「操作変数は処置を動かす」だけ`,`3つとも、データから確かめられる`,`3つとも測れないものについての主張なので、どれもデータからは確かめられず、場面の知識だけで主張する`],correctAnswer:0,explanation:`「操作変数が処置を動かす」は、クーポンありとなしで利用時間を比べれば確かめられます。「やる気と無関係」と「クーポン自体は点数を変えない」は、測れないものについての主張なので、くじで配った、などの場面の知識で支えます。`},{id:`ca-17`,question:`くじで配ったクーポンで、学習アプリの利用時間が平均5時間、点数が平均1.5点上がった。操作変数法で推定した、利用時間1時間あたりの効果はいくつか？`,options:[`1.5点`,`7.5点`,`0.3点`,`3.3点`],correctAnswer:2,explanation:`点数の差を利用時間の差で割り、$\\hat{\\beta}_{IV} = 1.5 / 5 = 0.3$ 点／時間です。点数の差は利用時間の差を通してしか生じない、という条件があるので、差の比が1時間あたりの効果になります。`},{id:`ca-18`,question:`「弱い操作変数」で起きる問題はどれか？`,options:[`操作変数が交絡と関係してしまい、条件2が自動的に崩れてしまう`,`推定値が必ず0になる`,`処置の効果を2倍に見積もる`,`操作変数が処置をほとんど動かさず、比の分母が0に近くなって推定値が大きくぶれる`],correctAnswer:3,explanation:`$\\hat{\\beta}_{IV} = \\mathrm{Cov}(Z, Y)/\\mathrm{Cov}(Z, X)$ の分母は、操作変数が処置をどれだけ動かすかです。ほとんど動かさないと分母が0に近くなり、わずかな偶然のずれで推定値が大きく変わります。`},{id:`ca-19`,question:`2段階最小二乗法の手順として正しいものはどれか？`,options:[`1段目で操作変数から処置を予測し、2段目でその予測値を説明変数にして結果を回帰する`,`1段目で結果から処置を予測し、2段目で操作変数を回帰する`,`処置と操作変数を両方とも説明変数に入れて、1回の重回帰で推定し、処置の係数を効果とする`,`交絡を推定してから、その値で層別して平均をとる`],correctAnswer:0,explanation:`1段目で操作変数から処置（利用時間）を予測すると、その予測値は操作変数で動いた分だけを含み、やる気の影響を含みません。2段目でその予測値に結果を回帰します。操作変数が1つなら、差の比と同じ推定値になります。`},{id:`ca-20`,question:`線形モデルで $X \\to M$ の係数が $a = 0.6$、$M \\to Y$ が $b = 0.5$、$X \\to Y$ の直接の係数が $c = 0.1$ のとき、間接効果はいくつか？`,options:[`0.3`,`1.1`,`0.4`,`0.1`],correctAnswer:0,explanation:`間接効果は係数の積で $ab = 0.6 \\times 0.5 = 0.3$ です。直接効果は $c = 0.1$、総合効果は $c + ab = 0.4$ になります。足し算が成り立つのは、線形で交互作用が無く、未観測の交絡が無いときです。`}]}],zi={1:`確率論の基礎`,2:`確率分布と特性値`,3:`いろいろな確率分布`,4:`正規分布と分布の変換`,5:`標本分布と極限定理`,6:`点推定`,7:`区間推定と漸近理論`,8:`仮説検定の考え方`,9:`検定の実践とノンパラメトリック検定`,10:`分散分析と実験計画法`,11:`回帰分析`,12:`一般化線形モデルとモデル選択`,13:`多変量解析：次元の縮約`,14:`多変量解析：判別と分類`,15:`ベイズ統計と確率過程`,16:`分割表・生存時間・標本調査`,17:`シミュレーションと因果推論`},Bi={1:{bg:`#e0e7ff`,text:`#3730a3`,accent:`#4338ca`,light:`#eef2ff`},2:{bg:`#dbeafe`,text:`#1e40af`,accent:`#2563eb`,light:`#eff6ff`},3:{bg:`#cffafe`,text:`#155e75`,accent:`#0891b2`,light:`#ecfeff`},4:{bg:`#d1fae5`,text:`#065f46`,accent:`#059669`,light:`#ecfdf5`},5:{bg:`#ecfccb`,text:`#3f6212`,accent:`#65a30d`,light:`#f7fee7`},6:{bg:`#fef3c7`,text:`#92400e`,accent:`#d97706`,light:`#fffbeb`},7:{bg:`#fef9c3`,text:`#854d0e`,accent:`#ca8a04`,light:`#fefce8`},8:{bg:`#ffedd5`,text:`#9a3412`,accent:`#ea580c`,light:`#fff7ed`},9:{bg:`#fee2e2`,text:`#991b1b`,accent:`#dc2626`,light:`#fef2f2`},10:{bg:`#ffe4e6`,text:`#9f1239`,accent:`#e11d48`,light:`#fff1f2`},11:{bg:`#ede9fe`,text:`#5b21b6`,accent:`#7c3aed`,light:`#f5f3ff`},12:{bg:`#f3e8ff`,text:`#6b21a8`,accent:`#9333ea`,light:`#faf5ff`},13:{bg:`#fae8ff`,text:`#86198f`,accent:`#c026d3`,light:`#fdf4ff`},14:{bg:`#fce7f3`,text:`#9d174d`,accent:`#db2777`,light:`#fdf2f8`},15:{bg:`#e0f2fe`,text:`#075985`,accent:`#0284c7`,light:`#f0f9ff`},16:{bg:`#ccfbf1`,text:`#115e59`,accent:`#0f766e`,light:`#f0fdfa`},17:{bg:`#dcfce7`,text:`#166534`,accent:`#16a34a`,light:`#f0fdf4`}},Vi={population:{id:`population`,term:`母集団 (Population)`,explanation:`あなたが「本当に知りたい」対象の全容。例えば、スープの味見における「鍋全体のスープ」にあたります。全数調査が困難なため、一部（標本）からその性質（母数）を推測します。`,level:`基礎`,relatedTerms:[`sample`,`mle`]},sample:{id:`sample`,term:`標本 (Sample)`,explanation:`母集団から取り出された「手元にあるデータ」。スープの味見における「スプーン一杯」のこと。標本の平均などは、偶然の偏り（サンプリング誤差）を含むため、慎重に扱う必要があります。`,level:`基礎`,relatedTerms:[`population`,`central-limit`]},mean:{id:`mean`,term:`平均 (Mean)`,explanation:`すべてのデータを足して個数で割った値。データの「重心」にあたります。外れ値の影響を受けやすいため、歪んだ分布では中央値（メジアン）と合わせて確認することが重要です。`,formula:`\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i`,level:`基礎`,relatedTerms:[`variance`,`median`]},median:{id:`median`,term:`中央値 (Median)`,explanation:`データを小さい順に並べたときの「真ん中の値」。外れ値の影響を受けにくい（ロバスト）ため、年収や不動産価格など歪みの大きいデータの代表値として適しています。`,level:`基礎`,relatedTerms:[`mean`,`skewness`]},variance:{id:`variance`,term:`分散 (Variance)`,explanation:`各データが平均からどれだけ離れているかを表す指標。偏差（平均との差）を二乗して平均したものです。標本から母集団の分散を推定するときは、n ではなく n−1 で割った不偏分散（上の式）を使います。単位が元のデータの二乗になるため、元の単位に戻した「標準偏差」と合わせてよく使われます。`,formula:`s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2`,level:`基礎`,relatedTerms:[`mean`,`std-dev`]},"std-dev":{id:`std-dev`,term:`標準偏差 (Standard Deviation)`,explanation:`分散の正の平方根。分散と異なり元のデータと同じ単位なので直感的に解釈しやすいです。正規分布では平均±1σに約68%、±2σに約95%のデータが収まります。`,formula:`s = \\sqrt{\\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2}`,level:`基礎`,relatedTerms:[`variance`,`normal-dist`]},"normal-dist":{id:`normal-dist`,term:`正規分布 (Normal Distribution)`,explanation:`平均μと分散σ²によって決まる釣り鐘型の対称な分布。自然界・社会データに広く現れ、中心極限定理によって標本平均の分布として現れることから、統計学の中心的な分布です。`,formula:`f(x) = \\frac{1}{\\sqrt{2\\pi}\\sigma}\\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)`,level:`基礎`,relatedTerms:[`central-limit`,`t-dist`,`std-dev`]},parameter:{id:`parameter`,term:`母数 / パラメータ (Parameter)`,explanation:`母集団の特性を表す固定値（例：母平均μ、母分散σ²）。真の値は不明であり、標本から推定します。これに対し、標本から計算した値を「統計量」（例：標本平均）と呼びます。`,level:`基礎`,relatedTerms:[`population`,`mle`]},unbiasedness:{id:`unbiasedness`,term:`不偏性 (Unbiasedness)`,explanation:`推定量の期待値が真のパラメータと一致する性質（E[θ̂]=θ）。「平均的に正しい」推定量です。標本分散を n ではなく n−1 で割る理由はこの不偏性を保証するためです。`,level:`基礎`,relatedTerms:[`consistency`,`mle`]},"confidence-interval":{id:`confidence-interval`,term:`信頼区間 (Confidence Interval)`,explanation:`「95%信頼区間」とは、同じ手順を繰り返したとき95%の確率で真の値を含む区間のことです。「この区間に真の値が95%の確率でいる」という解釈は誤りで、手順の信頼性を表す概念です。`,level:`基礎`,relatedTerms:[`pvalue`,`alpha`]},"hypothesis-test":{id:`hypothesis-test`,term:`仮説検定 (Hypothesis Test)`,explanation:`帰無仮説H₀（「差がない」などの主張）を前提として、観測データがどのくらい「ありえないか」を確率で評価し、H₀を棄却するか判断する手順。医学・心理学・品質管理で広く使われます。`,level:`基礎`,relatedTerms:[`pvalue`,`alpha`,`power`]},"null-hypothesis":{id:`null-hypothesis`,term:`帰無仮説 / 対立仮説`,explanation:`帰無仮説（H₀）は「差がない・効果がない」という保守的な仮説。対立仮説（H₁）は「差がある・効果がある」という主張。検定では帰無仮説のもとでデータがどのくらい珍しいかを評価します。`,level:`基礎`,relatedTerms:[`hypothesis-test`,`pvalue`]},correlation:{id:`correlation`,term:`相関係数 (Correlation Coefficient)`,explanation:`2変数の線形関係の強さを−1〜+1で表す指標。+1に近いほど正の相関、−1に近いほど負の相関、0は線形無相関（ただし非線形関係の可能性は残る）。相関は因果関係を意味しません。`,formula:`r = \\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^2\\sum(y_i-\\bar{y})^2}}`,level:`基礎`,relatedTerms:[`regression`,`partial-corr`]},regression:{id:`regression`,term:`回帰分析 (Regression Analysis)`,explanation:`1つ以上の説明変数から目的変数を予測するモデル。単回帰は y=β₀+β₁x+ε、重回帰は y=β₀+β₁x₁+…+βₚxₚ+ε。係数は最小二乗法（OLS）で推定します。`,level:`基礎`,relatedTerms:[`correlation`,`multico`,`anova`]},pvalue:{id:`pvalue`,term:`P値 (P-value)`,explanation:`「差がない」という帰無仮説のもとで、観測値以上に極端な結果が偶然生じる確率。P値<α（有意水準）のとき帰無仮説を棄却します。「P値が小さい＝効果が大きい」は誤解で、サンプルサイズにも依存します。`,level:`中級`,relatedTerms:[`alpha`,`power`]},alpha:{id:`alpha`,term:`有意水準 / 第1種の過誤 ($\\alpha$)`,explanation:`「本当は差がないのに、誤って差があると言ってしまう」間違いの許容ライン。裁判で例えると「無実の人を有罪にしてしまう」冤罪のリスク設定です。通常0.05（5%）が使われます。`,level:`中級`,relatedTerms:[`pvalue`,`beta`]},beta:{id:`beta`,term:`第2種の過誤 ($\\beta$)`,explanation:`「本当は差があるのに、それを見逃してしまう」間違い。病気を見逃すリスクに相当します。これを小さく抑えることが、分析の「見逃し防止能力」を高めます。`,level:`中級`,relatedTerms:[`alpha`,`power`]},power:{id:`power`,term:`検出力 (Statistical Power)`,explanation:`「実際に差があるときに、正しく差があると言える能力（1−β）」。この数値が高いほど、意味のある変化を鋭敏に捉えられます。サンプルサイズを増やすと検出力は上がります。`,level:`中級`,relatedTerms:[`beta`]},"central-limit":{id:`central-limit`,term:`中心極限定理 (CLT)`,explanation:`「分散が有限な分布なら、n が十分大きいとき、標本平均の分布は正規分布に近づく」という定理。元のデータが歪んでいても、大きなサンプルでは正規分布の公式を使えます。`,level:`中級`,relatedTerms:[`sample`,`normal-dist`,`lln`]},lln:{id:`lln`,term:`大数の法則 (Law of Large Numbers)`,explanation:`標本サイズnを増やすと、標本平均が真の期待値μに確率収束する定理。「コインを十分回投げれば表の割合は1/2に近づく」という日常的な経験の数学的根拠です。`,level:`中級`,relatedTerms:[`central-limit`]},"t-dist":{id:`t-dist`,term:`t分布 (t-distribution)`,explanation:`母分散が未知で小標本のとき、標本平均の分布として使うつり鐘型の分布。自由度νが大きくなるほど正規分布に近づきます。t検定・回帰係数の検定に使われます。`,level:`中級`,relatedTerms:[`normal-dist`,`chi-sq`]},"chi-sq":{id:`chi-sq`,term:`カイ二乗分布 (Chi-squared Distribution)`,explanation:`k個の独立な標準正規変数の二乗和が従う分布（自由度k）。分散の推定・適合度検定・独立性検定で使われます。期待値=k、分散=2k。`,level:`中級`,relatedTerms:[`t-dist`,`f-dist`]},"f-dist":{id:`f-dist`,term:`F分布 (F-distribution)`,explanation:`2つの独立なカイ二乗分布の比が従う分布。分散分析（ANOVA）のF検定・回帰分析の有意性検定で使われます。2つの自由度（m,n）でその形が決まります。`,level:`中級`,relatedTerms:[`chi-sq`,`anova`]},binomial:{id:`binomial`,term:`二項分布 (Binomial Distribution)`,explanation:`n回のベルヌーイ試行（成功確率p）で成功回数kが従う分布。P(X=k)=ₙCₖ·p^k(1-p)^(n-k)。期待値np、分散np(1-p)。サンプルサイズが大きいと正規近似できます。`,level:`中級`,relatedTerms:[`poisson`,`normal-dist`]},poisson:{id:`poisson`,term:`ポアソン分布 (Poisson Distribution)`,explanation:`単位時間・面積あたりの稀な事象の発生件数が従う分布。期待値=分散=λ。コールセンターへの着信数・欠陥品の個数などのモデル。二項分布のn→∞、p→0、np=λの極限です。`,formula:`P(X=k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}`,level:`中級`,relatedTerms:[`binomial`]},exponential:{id:`exponential`,term:`指数分布 (Exponential Distribution)`,explanation:`ポアソン過程の待ち時間が従う分布（レートパラメータλ）。期待値1/λ、無記憶性（P(X>s+t|X>s)=P(X>t)）を持つ唯一の連続分布。故障までの時間のモデルに使われます。`,level:`中級`,relatedTerms:[`poisson`,`gamma-dist`]},"gamma-dist":{id:`gamma-dist`,term:`ガンマ分布 (Gamma Distribution)`,explanation:`形状パラメータαとレートパラメータβで決まる正の実数上の分布。指数分布（α=1）とカイ二乗分布（α=k/2、β=1/2）の一般化。ベイズ統計でポアソン分布の共役事前分布として使われます。`,level:`中級`,relatedTerms:[`exponential`,`beta-dist`,`chi-sq`]},"beta-dist":{id:`beta-dist`,term:`ベータ分布 (Beta Distribution)`,explanation:`[0,1]区間上の分布でパラメータα、β。期待値α/(α+β)。ベルヌーイ・二項分布の共役事前分布として、成功確率の事前分布に使われます。α=β=1のとき一様分布になります。`,level:`中級`,relatedTerms:[`gamma-dist`]},consistency:{id:`consistency`,term:`一致性 (Consistency)`,explanation:`サンプルサイズnを増やすと推定量が真のパラメータに確率収束する性質。「データを増やせば正確になる」という保証。不偏性（E[θ̂]=θ）とは別の性質で、一致性があっても有偏推定量はあります。`,level:`中級`,relatedTerms:[`unbiasedness`,`mle`]},likelihood:{id:`likelihood`,term:`尤度 (Likelihood)`,explanation:`「ある仮説（母数θ）の下で、今あるデータが観察される確率（連続分布の場合は確率密度）」。これを最大にする仮説を選ぶのが最尤推定法（MLE）です。`,level:`中級`,relatedTerms:[`mle`,`aic`]},"partial-corr":{id:`partial-corr`,term:`偏相関係数 (Partial Correlation)`,explanation:`第3の変数Zの影響を取り除いたうえでのXとYの相関。「身長と成績の相関」が実は「年齢」の影響だったという交絡を排除して純粋な関係を測ります。`,formula:`r_{XY \\cdot Z} = \\frac{r_{XY} - r_{XZ}r_{YZ}}{\\sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)}}`,level:`中級`,relatedTerms:[`correlation`,`confounding`]},odds:{id:`odds`,term:`オッズ比 (Odds Ratio)`,explanation:`オッズは「起こる確率 ÷ 起こらない確率」、オッズ比は2つのグループのオッズの比です（例：喫煙者のオッズ ÷ 非喫煙者のオッズ）。1なら関連なし、1より大きければ前者のほうが起こりやすいことを表します。ロジスティック回帰の係数は、説明変数が1増えたときのオッズ比の対数です。疫学でリスク要因の強さを表すのによく使われます。`,level:`中級`,relatedTerms:[`logistic`]},interaction:{id:`interaction`,term:`交互作用 (Interaction)`,explanation:`「薬Aの効果が、薬Bを同時に飲むかどうかで変わる」といった、一方の因子の効果が他方の因子の水準に依存する現象。分散分析・回帰分析で交互作用項を追加して検討します。`,level:`中級`,relatedTerms:[`anova`]},mahalanobis:{id:`mahalanobis`,term:`マハラノビス距離`,explanation:`データのばらつき（共分散構造）を考慮した距離。単なるユークリッド距離と異なり、変数間の相関を補正します。判別分析・外れ値検出で使われます。`,formula:`D^2 = (\\mathbf{x}-\\mu)^T \\Sigma^{-1} (\\mathbf{x}-\\mu)`,level:`中級`,relatedTerms:[`eigen`,`lda`]},multico:{id:`multico`,term:`多重共線性 (Multicollinearity)`,explanation:`説明変数間に強い線形相関がある状態。回帰係数の推定が不安定になり、係数の符号が逆転するなど解釈が困難になります。VIF（分散拡大因子）≥10が診断の目安。`,level:`中級`,relatedTerms:[`regularization`,`regression`]},"cross-validation":{id:`cross-validation`,term:`交差妥当化 (Cross-Validation)`,explanation:`データを学習用とテスト用に分けて入れ替えながら繰り返すモデル評価法。k分割交差検証（k-fold CV）が代表的で、過学習を検出し汎化性能を客観的に評価します。`,level:`中級`,relatedTerms:[`bootstrap`,`overfitting`]},"non-parametric":{id:`non-parametric`,term:`ノンパラメトリック手法`,explanation:`正規分布など特定の分布を仮定しない手法。多くはデータの値の代わりに「順位」を使うので、外れ値に強い（ロバスト）。ウィルコクソン順位和検定（マン・ホイットニーのU検定と同じもの）、符号付き順位検定、クラスカル・ウォリス検定が代表例。`,level:`中級`,relatedTerms:[`hypothesis-test`]},anova:{id:`anova`,term:`分散分析 (ANOVA)`,explanation:`3つ以上のグループ間で平均に差があるかを一度に検定する手法。全変動=群間変動+群内変動に分解し、F=群間分散/群内分散で判定します。複数t検定の多重比較問題を回避します。`,level:`中級`,relatedTerms:[`interaction`,`f-dist`]},confounding:{id:`confounding`,term:`交絡 (Confounding)`,explanation:`「コーヒーを飲む人はガンになりやすい？」という調査で、「コーヒー好きはタバコも吸う人が多い」という隠れた要因（タバコ）が結果を歪めてしまうような現象。ランダム化比較試験（RCT）で排除できます。`,level:`中級`,relatedTerms:[`partial-corr`]},"cluster-analysis":{id:`cluster-analysis`,term:`クラスター分析`,explanation:`似た者同士を自動的にグループ分けする教師なし学習の手法。k平均法（距離でグループ化）と階層型クラスタリング（デンドログラムで可視化）が代表的。`,level:`中級`,relatedTerms:[`pca`]},stationary:{id:`stationary`,term:`定常性 (Stationarity)`,explanation:`時間の経過によらず、平均・分散・自己共分散が一定な時系列の性質（弱定常性）。ARIMAモデルの前提条件。非定常な場合は差分を取ることで定常化します（I(d)部分）。`,level:`中級`,relatedTerms:[`arima`]},arima:{id:`arima`,term:`ARIMAモデル`,explanation:`ARIMA(p,d,q)：d回差分で定常化した後にAR(p)+MA(q)を当てはめる時系列モデル。株価・気温など非定常データの予測に使われます。ACF・PACFでp,qを選びます。`,level:`中級`,relatedTerms:[`stationary`]},censoring:{id:`censoring`,term:`打ち切り (Censoring)`,explanation:`生存時間分析で「まだ生きていて、いつイベントが起きるかわからない」不完全なデータ。この「終わっていない」という情報自体をカプラン・マイヤー法などで活かします。`,level:`中級`,relatedTerms:[`survival`]},overfitting:{id:`overfitting`,term:`過学習 (Overfitting)`,explanation:`手元のデータのノイズまで完璧に学習してしまい、新しいデータに対して予測が当たらなくなる現象。「過去問の答えを丸暗記して本番で応用が効かない」状態。正則化・交差検証で対策します。`,level:`中級`,relatedTerms:[`aic`,`regularization`,`cross-validation`]},"factor-analysis":{id:`factor-analysis`,term:`因子分析`,explanation:`目に見えない共通因子（例：知能・性格）を、観測データ（テスト得点・アンケート回答）から抽出する手法。因子負荷行列の推定後、バリマックス回転（直交）で解釈を簡単にします。`,level:`中級`,relatedTerms:[`pca`,`eigen`]},mle:{id:`mle`,term:`最尤推定法 (MLE)`,explanation:`「今のデータが観察された確率（尤度）を最大にするパラメータ」を推定値とする手法。正則条件下で一致性・漸近有効性を持ち、漸近的にクラーメル・ラオの下界を達成します。`,formula:`L(\\theta) = \\prod_{i=1}^n f(x_i | \\theta)`,level:`上級`,relatedTerms:[`likelihood`,`aic`,`fisher-info`,`cr-inequality`]},"fisher-info":{id:`fisher-info`,term:`フィッシャー情報量`,explanation:`データがパラメータθについて持つ情報の量を表す指標。対数尤度の曲率の大きさ。情報量が多いほど推定の分散（ブレ）が小さくなり、クラーメル・ラオの下界はこの逆数として表されます。`,formula:`I(\\theta) = E \\left[ \\left( \\frac{\\partial}{\\partial \\theta} \\log f(X|\\theta) \\right)^2 \\right]`,level:`上級`,relatedTerms:[`mle`,`cr-inequality`]},"cr-inequality":{id:`cr-inequality`,term:`クラーメル・ラオの下界 (CR Inequality)`,explanation:`不偏推定量の分散はフィッシャー情報量の逆数以上（Var(θ̂)≥1/(nI(θ))、I(θ)は1個のデータあたりのフィッシャー情報量）という下限。この下界を達成する推定量を「有効推定量」と呼び、MLEは漸近的にこれを達成します。`,level:`上級`,relatedTerms:[`fisher-info`,`mle`,`unbiasedness`]},aic:{id:`aic`,term:`赤池情報量規準 (AIC)`,explanation:`「予測精度」と「モデルの複雑さ」のバランスを測る指標。AIC=−2logL+2k（kはパラメータ数）。値が小さいほど良いモデル。BIC=−2logL+k·logn は大標本でペナルティが強く一致的なモデル選択を行います。`,formula:`\\text{AIC} = -2\\log L + 2k`,level:`上級`,relatedTerms:[`mle`,`overfitting`,`bic`]},bic:{id:`bic`,term:`ベイズ情報量規準 (BIC)`,explanation:`BIC=−2logL+k·logn。AICより強いパラメータペナルティで、大標本では真のモデルを一致的に選択します。AICは予測精度重視、BICはモデル同定重視と使い分けます。`,formula:`\\text{BIC} = -2\\log L + k\\log n`,level:`上級`,relatedTerms:[`aic`,`mle`]},logistic:{id:`logistic`,term:`ロジスティック回帰`,explanation:`二値アウトカム（0/1）の確率をシグモイド関数でモデル化する手法。係数βⱼはオッズ比の対数（log-odds）を表し、xⱼが1増えるとオッズがe^βⱼ倍になります。最尤法で推定します。`,formula:`P(y=1|\\mathbf{x}) = \\frac{1}{1 + \\exp(-(\\beta_0 + \\mathbf{\\beta}^T\\mathbf{x}))}`,level:`上級`,relatedTerms:[`odds`,`glm`]},glm:{id:`glm`,term:`一般化線形モデル (GLM)`,explanation:`正規分布以外の指数型分布族（二項・ポアソンなど）に対応した回帰モデル。線形予測子η=Xβと目的変数の期待値μをリンク関数g(μ)=ηで結びます。ロジスティック回帰・ポアソン回帰が特殊ケースです。`,level:`上級`,relatedTerms:[`logistic`,`mle`]},pca:{id:`pca`,term:`主成分分析 (PCA)`,explanation:`分散共分散行列（または相関行列）の固有ベクトルを主成分軸として次元削減する手法。第1主成分は分散最大方向。固有値=その主成分の分散、寄与率=固有値/固有値の総和。`,level:`上級`,relatedTerms:[`eigen`,`lda`,`factor-analysis`]},lda:{id:`lda`,term:`線形判別分析 (LDA)`,explanation:`グループ間分散/グループ内分散を最大化する判別関数を求める手法。等分散仮定で判別境界は線形（LDA）、グループ別分散では二次（QDA）。2群の分散共分散行列と事前確率が等しいときは、マハラノビス距離が近い群に分類する方法と同じ結果になります。`,level:`上級`,relatedTerms:[`pca`,`mahalanobis`]},eigen:{id:`eigen`,term:`固有値・固有ベクトル`,explanation:`行列Aに対しAv=λvを満たすλが固有値、vが固有ベクトル。分散共分散行列の固有ベクトルは主成分分析の主成分軸、固有値はその方向の分散を表します。`,level:`上級`,relatedTerms:[`pca`,`mahalanobis`]},regularization:{id:`regularization`,term:`正則化 (Regularization)`,explanation:`モデルの複雑さにペナルティを与えて過学習を防ぐ手法。Lasso（L1）はペナルティλΣ|βⱼ|で係数を完全にゼロにして変数選択を行います。Ridge（L2）はλΣβⱼ²で縮小しますが変数選択はしません。`,level:`上級`,relatedTerms:[`overfitting`,`multico`]},bootstrap:{id:`bootstrap`,term:`ブートストラップ法`,explanation:`手元のデータから復元抽出（同じデータを何度でも選べる再抽出）を繰り返すシミュレーション手法。解析的な公式が使えない統計量の信頼区間・標準誤差を数値的に求められます。`,level:`上級`,relatedTerms:[`cross-validation`]},"bayes-theorem":{id:`bayes-theorem`,term:`ベイズの定理（統計版）`,explanation:`事後分布∝尤度×事前分布。p(θ|x)∝p(x|θ)p(θ)。事前知識p(θ)をデータの尤度p(x|θ)で更新して事後分布p(θ|x)を得ます。共役事前分布を使うと解析的に事後分布を求められます。`,level:`上級`,relatedTerms:[`mcmc`,`conjugate`]},conjugate:{id:`conjugate`,term:`共役事前分布`,explanation:`尤度と組み合わせたとき事後分布が事前分布と同じ分布族になる事前分布。代表例：二項-ベータ、ポアソン-ガンマ、正規-正規（精度既知）。計算が大幅に簡単になります。`,level:`上級`,relatedTerms:[`bayes-theorem`,`beta-dist`,`gamma-dist`]},mcmc:{id:`mcmc`,term:`マルコフ連鎖モンテカルロ (MCMC)`,explanation:`目標分布を定常分布とするマルコフ連鎖を設計してサンプルを得る手法。ギブスサンプリング（条件付き分布から順に更新）とメトロポリス・ヘイスティングス（提案分布から採否判定）が代表的。`,level:`上級`,relatedTerms:[`bayes-theorem`]},"markov-chain":{id:`markov-chain`,term:`マルコフ連鎖`,explanation:`現在の状態だけが次の状態を決めるマルコフ性をもつ確率過程。定常分布πはπP=πを満たします。状態が有限個で既約・非周期なら、一意な定常分布が存在し、任意の初期分布から収束します。`,level:`上級`,relatedTerms:[`mcmc`,`stationary`]},"delta-method":{id:`delta-method`,term:`デルタ法`,explanation:`√n(θ̂−θ)→N(0,σ²)のとき、√n(g(θ̂)−g(θ))→N(0,[g'(θ)]²σ²)という漸近分布を求める方法。変換後の推定量の信頼区間・検定に使われます。`,level:`上級`,relatedTerms:[`mle`,`central-limit`]},jacobian:{id:`jacobian`,term:`ヤコビアン (Jacobian)`,explanation:`変数変換において面積・体積がどれだけ伸び縮みするかを示す行列式。確率密度の変数変換公式：f_Y(y)=f_X(g⁻¹(y))·|J|。多変量の場合は偏微分行列の行列式になります。`,level:`上級`},mgf:{id:`mgf`,term:`モーメント母関数 (MGF)`,explanation:`M_X(t)=E[e^(tX)]。存在すればすべての積率（モーメント）を生成します（k次積率=M^(k)(0)）。独立な和のMGFは積になるため、和の分布を導出するのに便利です。`,level:`上級`,relatedTerms:[`central-limit`]},"characteristic-fn":{id:`characteristic-fn`,term:`特性関数 (Characteristic Function)`,explanation:`φ_X(t)=E[e^(itX)]。MGFと異なり常に存在し、分布を一意に決定します。特性関数の収束は分布収束と同値になる（レヴィの連続性定理）ため、中心極限定理の証明に使われます。`,level:`上級`,relatedTerms:[`mgf`]},"sufficient-stat":{id:`sufficient-stat`,term:`十分統計量`,explanation:`パラメータθに関する情報をすべて持つ統計量。例えば分散が既知の正規分布で平均を推定するなら、データの合計だけ分かれば十分です。フィッシャー・ネイマンの分解定理：T(X)が十分統計量⟺f(x;θ)=g(T(x),θ)h(x)と分解できます。十分統計量に集約することで情報を失いません。`,level:`上級`,relatedTerms:[`mle`,`unbiasedness`]},"np-lemma":{id:`np-lemma`,term:`ネイマン・ピアソン補題`,explanation:`単純仮説H₀:θ=θ₀ vs H₁:θ=θ₁の検定では、尤度比L(θ₁)/L(θ₀)>cの棄却域が最強力検定（同じ有意水準の検定の中で検出力が最大）を与えるという定理。`,level:`上級`,relatedTerms:[`likelihood`,`power`]},"likelihood-ratio":{id:`likelihood-ratio`,term:`尤度比検定統計量`,explanation:`−2log(L₀/L₁)→χ²(df)（dfは制約数、大標本）。複合仮説のより一般的な検定に使われます。ウォルド検定・スコア検定と漸近的に同値です。`,level:`上級`,relatedTerms:[`likelihood`,`np-lemma`,`chi-sq`]},asymptotic:{id:`asymptotic`,term:`漸近理論`,explanation:`サンプルサイズn→∞のときの統計量の挙動を研究する理論。MLE漸近正規性（√n(θ̂_MLE−θ)→N(0,I(θ)⁻¹)）やCLTがその代表。有限サンプルでは近似として使います。`,level:`上級`,relatedTerms:[`mle`,`central-limit`,`delta-method`]},survival:{id:`survival`,term:`生存時間解析`,explanation:`イベント（死亡・故障・回復）が起きるまでの時間を分析する分野。生存関数S(t)=P(T>t)、ハザード関数h(t)=f(t)/S(t)が基本概念。カプラン・マイヤー法（ノンパラ）、コックス比例ハザードモデル（回帰）が代表手法。`,level:`上級`,relatedTerms:[`censoring`]},contingency:{id:`contingency`,term:`分割表 (Contingency Table)`,explanation:`2つ以上のカテゴリ変数の頻度をまとめた表。独立性の検定（カイ二乗検定）・Fisher正確確率検定で関連を調べます。行と列の独立性：E_ij=R_i·C_j/Nとなるか確認します。`,level:`上級`,relatedTerms:[`chi-sq`]},"canonical-corr":{id:`canonical-corr`,term:`正準相関分析`,explanation:`2組の変数群間の関連を最大化する線形結合（正準変量）を求める多変量手法。u=a'X、v=b'Yの相関を最大化するa,bを固有値問題として求めます。`,level:`上級`,relatedTerms:[`pca`,`correlation`]},"em-algorithm":{id:`em-algorithm`,term:`EMアルゴリズム`,explanation:`欠測データや潜在変数がある場合の最尤推定のアルゴリズム。Eステップ（今のパラメータのもとで、完全データの対数尤度の条件付き期待値を計算）とMステップ（その期待値を最大にするパラメータに更新）を繰り返し収束させます。混合正規分布の推定などに使われます。`,level:`上級`,relatedTerms:[`mle`,`factor-analysis`]},skewness:{id:`skewness`,term:`歪度 (Skewness)`,explanation:`分布の左右非対称さを表す指標。E[(X−μ)³]/σ³。正値なら右裾が重い（正の歪み）、負値なら左裾が重い（負の歪み）、対称なら0。正規分布の歪度は0です。`,level:`中級`,relatedTerms:[`kurtosis`,`normal-dist`]},kurtosis:{id:`kurtosis`,term:`尖度 (Kurtosis)`,explanation:`分布の裾の重さを表す指標。超過尖度=E[(X−μ)⁴]/σ⁴−3（正規分布基準で0）。正値なら正規分布より裾が重い（レプトクルティック、ファットテール）。金融データは正の超過尖度を示すことが多いです。`,level:`中級`,relatedTerms:[`skewness`,`normal-dist`]},hypergeometric:{id:`hypergeometric`,term:`超幾何分布`,explanation:`N個中K個の当たりがある母集団からn個を非復元抽出したときの当たり数の分布。期待値nK/N、分散は有限修正係数(N−n)/(N−1)が付きます。復元抽出なら二項分布になります。`,level:`中級`,relatedTerms:[`binomial`]},geometric:{id:`geometric`,term:`幾何分布`,explanation:`ベルヌーイ試行で初めて成功するまでの試行回数の分布。P(X=k)=(1−p)^(k−1)p、期待値1/p。無記憶性（過去の失敗が次の成功確率に影響しない）を持ちます。`,level:`中級`,relatedTerms:[`binomial`,`exponential`]},"neg-binomial":{id:`neg-binomial`,term:`負の二項分布`,explanation:`ベルヌーイ試行でr回成功するまでの試行回数の分布。期待値r/p、分散r(1−p)/p²。幾何分布（r=1）の一般化。過分散データ（分散>平均）のカウントデータにもよく使われます。`,level:`中級`,relatedTerms:[`geometric`,`poisson`]},"total-probability":{id:`total-probability`,term:`全確率の定理`,explanation:`完全系{A₁,…,Aₖ}（互いに排反でその和が全体）に対してP(B)=ΣP(B|Aᵢ)P(Aᵢ)。ベイズの定理の分母の計算に使います。「経路の重みつき平均」とも解釈できます。`,level:`基礎`,relatedTerms:[`bayes-theorem`,`conditional-prob`]},"conditional-prob":{id:`conditional-prob`,term:`条件付き確率`,explanation:`P(B|A)=P(A∩B)/P(A)（P(A)>0）。「Aが起きたという情報のもとでBが起きる確率」。条件付けによって標本空間がAに縮小します。ベイズの定理・全確率の定理の基礎。`,level:`基礎`,relatedTerms:[`total-probability`,`bayes-theorem`]},"law-total-expectation":{id:`law-total-expectation`,term:`全期待値の法則 / 全分散の法則`,explanation:`全期待値の法則：E[X]=E[E[X|Y]]。全分散の法則：Var(X)=E[Var(X|Y)]+Var(E[X|Y])。階層モデル・ランダム効果モデルの分析に使います。`,level:`上級`,relatedTerms:[`conditional-prob`]},"multivariate-normal":{id:`multivariate-normal`,term:`多変量正規分布`,explanation:`p変量の正規分布。平均ベクトルμとp×p正定値行列Σ（分散共分散行列）で決まります。多変量正規分布に従う変数どうしでは、無相関（ρ=0）と独立が同値です（一般の分布では、無相関でも独立とは限りません）。`,formula:`f(\\mathbf{x}) = \\frac{1}{(2\\pi)^{p/2}|\\Sigma|^{1/2}} \\exp\\left(-\\frac{1}{2}(\\mathbf{x}-\\mu)^T\\Sigma^{-1}(\\mathbf{x}-\\mu)\\right)`,level:`上級`,relatedTerms:[`normal-dist`,`mahalanobis`]},"marginal-dist":{id:`marginal-dist`,term:`周辺分布 (Marginal Distribution)`,explanation:`いくつかの確率変数をまとめて扱う分布（同時分布）から、1つの変数だけを取り出して見た分布。離散なら他の変数について確率を足し合わせ、連続なら他の変数について積分して求めます。例えば多項分布の各成分の周辺分布は二項分布、多変量正規分布の各成分の周辺分布は正規分布です。`,level:`基礎`,relatedTerms:[`multinomial`,`multivariate-normal`]},multinomial:{id:`multinomial`,term:`多項分布`,explanation:`1回の結果がk種類（確率p₁,…,pₖ）ある試行をn回繰り返したときの、各結果の回数の同時分布。k=2なら二項分布。各成分の周辺分布は二項分布B(n,pᵢ)で、別々の結果の回数どうしは負の相関を持ちます（Cov(Xᵢ,Xⱼ)=−npᵢpⱼ）。`,level:`中級`,relatedTerms:[`binomial`,`marginal-dist`]},"inclusion-exclusion":{id:`inclusion-exclusion`,term:`包除原理`,explanation:`P(A∪B)=P(A)+P(B)−P(A∩B)。3事象ではP(A∪B∪C)=P(A)+P(B)+P(C)−P(A∩B)−P(B∩C)−P(A∩C)+P(A∩B∩C)。重複して数えた部分を引き戻す原理。`,level:`基礎`,relatedTerms:[`conditional-prob`]}};function Hi(e,t,n){return 1/(n*Math.sqrt(2*Math.PI))*Math.exp(-.5*((e-t)/n)**2)}function Ui(e,t){return Ki((t+1)/2)/(Math.sqrt(t*Math.PI)*Ki(t/2))*(1+e*e/t)**(-(t+1)/2)}function Wi(e,t){return e<=0?0:e**(t/2-1)*Math.exp(-e/2)/(2**(t/2)*Ki(t/2))}function Gi(e,t,n){if(e<=0)return 0;let r=(t*e)**+t*n**+n,i=(t*e+n)**+(t+n);return Ki((t+n)/2)/(Ki(t/2)*Ki(n/2))*Math.sqrt(r/i)/e}function Ki(e){let t=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,1.5056327351493116e-7];if(e<.5)return Math.PI/(Math.sin(Math.PI*e)*Ki(1-e));--e;let n=t[0];for(let r=1;r<9;r++)n+=t[r]/(e+r);let r=e+7+.5;return Math.sqrt(2*Math.PI)*r**+(e+.5)*Math.exp(-r)*n}var qi=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),Ji=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),Yi=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),Xi=e=>{let t=Yi(e);return t.charAt(0).toUpperCase()+t.slice(1)},Zi={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},Qi=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},$i=(0,b.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,b.createElement)(`svg`,{ref:c,...Zi,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:qi(`lucide`,i),...!a&&!Qi(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,b.createElement)(e,t)),...Array.isArray(a)?a:[a]])),X=(e,t)=>{let n=(0,b.forwardRef)(({className:n,...r},i)=>(0,b.createElement)($i,{ref:i,iconNode:t,className:qi(`lucide-${Ji(Xi(e))}`,`lucide-${e}`,n),...r}));return n.displayName=Xi(e),n},ea=X(`arrow-down`,[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]),ta=X(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),na=X(`book`,[[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}]]),ra=X(`chart-column`,[[`path`,{d:`M3 3v16a2 2 0 0 0 2 2h16`,key:`c24i48`}],[`path`,{d:`M18 17V9`,key:`2bz60n`}],[`path`,{d:`M13 17V5`,key:`1frdt8`}],[`path`,{d:`M8 17v-3`,key:`17ska0`}]]),ia=X(`chevron-left`,[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]),aa=X(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),oa=X(`chevron-up`,[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]),sa=X(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),ca=X(`circle-question-mark`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3`,key:`1u773s`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]]),la=X(`circle-x`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]]),ua=X(`dumbbell`,[[`path`,{d:`M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z`,key:`9m4mmf`}],[`path`,{d:`m2.5 21.5 1.4-1.4`,key:`17g3f0`}],[`path`,{d:`m20.1 3.9 1.4-1.4`,key:`1qn309`}],[`path`,{d:`M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z`,key:`1t2c92`}],[`path`,{d:`m9.6 14.4 4.8-4.8`,key:`6umqxw`}]]),da=X(`file-text`,[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]),fa=X(`layout-dashboard`,[[`rect`,{width:`7`,height:`9`,x:`3`,y:`3`,rx:`1`,key:`10lvy0`}],[`rect`,{width:`7`,height:`5`,x:`14`,y:`3`,rx:`1`,key:`16une8`}],[`rect`,{width:`7`,height:`9`,x:`14`,y:`12`,rx:`1`,key:`1hutg5`}],[`rect`,{width:`7`,height:`5`,x:`3`,y:`16`,rx:`1`,key:`ldoo1y`}]]),pa=X(`lightbulb`,[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]),ma=X(`link`,[[`path`,{d:`M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71`,key:`1cjeqo`}],[`path`,{d:`M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71`,key:`19qd67`}]]),ha=X(`list-ordered`,[[`path`,{d:`M11 5h10`,key:`1cz7ny`}],[`path`,{d:`M11 12h10`,key:`1438ji`}],[`path`,{d:`M11 19h10`,key:`11t30w`}],[`path`,{d:`M4 4h1v5`,key:`10yrso`}],[`path`,{d:`M4 9h2`,key:`r1h2o0`}],[`path`,{d:`M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02`,key:`xtkcd5`}]]),ga=X(`moon`,[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]),_a=X(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),va=X(`sigma`,[[`path`,{d:`M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2`,key:`wuwx1p`}]]),ya=X(`shuffle`,[[`path`,{d:`m18 14 4 4-4 4`,key:`10pe0f`}],[`path`,{d:`m18 2 4 4-4 4`,key:`pucp1d`}],[`path`,{d:`M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22`,key:`1ailkh`}],[`path`,{d:`M2 6h1.972a4 4 0 0 1 3.6 2.2`,key:`km57vx`}],[`path`,{d:`M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45`,key:`os18l9`}]]),ba=X(`sun`,[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]),xa=X(`target`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`6`,key:`1vlfrh`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]),Sa=X(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),Ca=X(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),Z=r(),wa={normal:`中心極限定理：正規分布への収束`,t:`t分布：自由度と裾の厚さ`,chi2:`χ²分布：自由度による形状の変化`,f:`F分布：2つの分散の比較`,pca:`主成分分析：情報の集約`,outlier:`判別分析：グループ境界の決まり方`,mcmc:`MCMC：サンプリングで分布を近似する`,update:`ベイズ更新：確信度の変化`,overfit:`過学習：モデルの複雑さと汎化性能`,multico:`多重共線性：不安定な係数`,skewkurt:`尖度：裾の重さを比べる`};function Ta(e){let t=e;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ea(e,t){let n=Ta(t),r=[];for(let t=0;t<e;t++){let e=Math.max(n(),1e-9),t=n(),i=Math.sqrt(-2*Math.log(e));r.push({z1:i*Math.cos(2*Math.PI*t),z2:i*Math.sin(2*Math.PI*t)})}return r}function Da(e){return .5*Hi(e,-2,.7)+.5*Hi(e,2,.7)}function Oa(e,t){let n=Ta(t),r=0,i=[];for(let t=0;t<e;t++){let e=Math.max(n(),1e-9),t=n(),a=Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t),o=r+a*1.2,s=Math.min(1,Da(o)/Math.max(Da(r),1e-12));n()<s&&(r=o),i.push(r)}return i}function ka(e){return Math.max(20,Math.ceil((e+4*Math.sqrt(2*e))/10)*10)}function Aa(e){return e<=20?5:e<=50?10:20}function ja(e){let t=0,n=15;for(let r=0;r<40;r++){let r=(t+n)/2;Ma(t=>Ui(t,e),0,r,400)<.475?t=r:n=r}return(t+n)/2}function Ma(e,t,n,r){let i=(n-t)/r,a=e(t)+e(n);for(let n=1;n<r;n++)a+=e(t+n*i)*(n%2?4:2);return a*i/3}var Na=({type:e})=>{let t=wa[e]||`統計シミュレーター`,[n,r]=(0,b.useState)(5),[a,o]=(0,b.useState)(e===`t`?9:5),[u,y]=(0,b.useState)(10),[ee,te]=(0,b.useState)(1),[x,S]=(0,b.useState)(.9),[ne,re]=(0,b.useState)(.8),[C,w]=(0,b.useState)(.8),[ie,ae]=(0,b.useState)(50),oe=(0,b.useMemo)(()=>Ea(60,42),[]),se=(0,b.useMemo)(()=>Oa(1500,123),[]),ce=(0,b.useMemo)(()=>({g1:Ea(30,7),g2:Ea(30,99)}),[]),T=(0,b.useMemo)(()=>{let t=[];if(e===`normal`){let e=Math.sqrt(n),r=(e,t)=>{if(e<=0)return 0;let n=0;for(let e=2;e<=t-1;e++)n+=Math.log(e);return Math.exp((t-1)*Math.log(e)-e-n)};for(let i=-80;i<=80;i++){let a=i/20,o=r(a*e+n,n)*e;t.push({x:a.toFixed(2),y:Math.max(0,o),ref:Hi(a,0,1)})}}else if(e===`t`){let e=ja(a);for(let n=-80;n<=80;n++){let r=n/20;t.push({x:r,y:Ui(r,a),normal:Hi(r,0,1),tail:Math.abs(r)>=e-1e-9?Ui(r,a):null})}}else if(e===`chi2`){let e=ka(a);for(let n=1;n<=160;n++){let r=e*n/160;t.push({x:r,y:Wi(r,a)})}}else if(e===`f`)for(let e=1;e<=200;e++){let n=e/40;t.push({x:n,y:Gi(n,a,u)})}else if(e===`update`){let e=.5,r=1/(1/1**2+n/e**2),i=r*(0/1**2+n*1.5/e**2),a=Math.sqrt(r);for(let e=-4;e<=4;e+=.1)t.push({x:Math.round(e*10)/10,prior:Hi(e,0,1),posterior:Hi(e,i,a)})}else if(e===`skewkurt`){let e=[],t=[],n=1/Math.SQRT2,r=e=>Math.exp(-e*e/2)/Math.sqrt(2*Math.PI),i=e=>Math.exp(-Math.abs(e)/n)/(2*n);for(let t=-5;t<=5;t+=.1)e.push({x:t.toFixed(1),normal:r(t),fat:i(t)});for(let e=2;e<=5;e+=.05)t.push({x:e.toFixed(2),normal:r(e),fat:i(e)});return{kurtData:e,kurtTail:t}}else if(e===`overfit`){let e=[{x:-3,y:-2},{x:-1,y:-.5},{x:0,y:.2},{x:1,y:.8},{x:3,y:2.5}],t=[];for(let e=-4;e<=4;e+=.2){let n=0;n=ee===1?.7*e:ee===2?.1*e*e+.7*e:.05*e**5-.1*e**3+.7*e+Math.sin(e*3)*.5,t.push({x:e,y:n})}return{line:t,dots:e}}else if(e===`pca`){let e=ne,t=oe.map(({z1:t,z2:n})=>({x:t,y:e*t+Math.sqrt(1-e*e)*n})),n={x:Math.SQRT1_2,y:Math.SQRT1_2},r=2.8;return{points:t,axis:[{x:-r*n.x,y:-r*n.y},{x:r*n.x,y:r*n.y}],axis2:[{x:-r*.5*n.x,y:r*.5*n.y},{x:r*.5*n.x,y:-r*.5*n.y}],contribution:(1+e)/2,rho:e}}else if(e===`outlier`){let e=C,t=1.4,n=(t,n,r)=>({x:r+t,y:e*t+Math.sqrt(1-e*e)*n}),r=ce.g1.map(({z1:e,z2:r})=>n(e,r,-t)),i=ce.g2.map(({z1:e,z2:r})=>n(e,r,t)),a=Math.sqrt(e*e+1);return{group1:r,group2:i,boundary:[{x:e/a*-5,y:1/a*-5},{x:e/a*5,y:1/a*5}],errLda:r.filter(t=>t.x-e*t.y>0).length+i.filter(t=>t.x-e*t.y<0).length,errMid:r.filter(e=>e.x>0).length+i.filter(e=>e.x<0).length}}else if(e===`mcmc`){let e=se.slice(0,ie),t=.5,n=Math.round(10/t),r=Array(n).fill(0);for(let i of e){let e=Math.min(n-1,Math.max(0,Math.floor((i- -5)/t)));r[e]++}return{hist:r.map((n,r)=>{let i=-5+(r+.5)*t;return{x:i,density:n/(e.length*t),target:Da(i)}})}}return t},[e,n,a,u,ee,ne,oe,C,ce,ie,se]);return(0,Z.jsxs)(`div`,{className:`card-simulator`,children:[(0,Z.jsx)(`div`,{className:`simulator-header`,children:(0,Z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`},children:[(0,Z.jsx)(`div`,{className:`simulator-icon`,children:(0,Z.jsx)(ra,{size:18,color:`var(--primary)`})}),(0,Z.jsx)(`h3`,{style:{margin:0,fontSize:`0.9rem`},children:t})]})}),(0,Z.jsx)(`div`,{className:`chart-area`,children:(()=>{if(e===`t`||e===`chi2`||e===`f`){let t=T,n=e===`t`?4:e===`chi2`?ka(a):5,r=e===`chi2`?Aa(n):1,i=e===`t`?[-4,-2,0,2,4]:Array.from({length:Math.floor(n/r)+1},(e,t)=>t*r),o=e===`t`?.42:Math.min(e===`chi2`?.5:1.6,Math.max(...t.map(e=>e.y))*1.15);return(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(l,{width:`100%`,height:190,children:(0,Z.jsxs)(_,{data:t,margin:{top:10,right:12,left:4,bottom:0},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`,vertical:!1}),(0,Z.jsx)(h,{type:`number`,dataKey:`x`,domain:[e===`t`?-4:0,n],ticks:i,interval:0,tick:{fontSize:11,fill:`#64748b`}}),(0,Z.jsx)(p,{hide:!0,domain:[0,o],allowDataOverflow:!0}),e===`t`&&(0,Z.jsx)(m,{type:`monotone`,dataKey:`tail`,fill:`#be123c`,fillOpacity:.4,stroke:`none`,connectNulls:!1,isAnimationActive:!1}),e===`t`&&(0,Z.jsx)(g,{type:`monotone`,dataKey:`normal`,stroke:`#94a3b8`,strokeDasharray:`5 5`,dot:!1,isAnimationActive:!1}),e===`chi2`&&(0,Z.jsx)(f,{x:a,stroke:`#dc2626`,strokeDasharray:`4 3`}),e===`f`&&(0,Z.jsx)(f,{x:1,stroke:`#dc2626`,strokeDasharray:`4 3`}),e===`t`?(0,Z.jsx)(g,{type:`monotone`,dataKey:`y`,stroke:`var(--primary)`,strokeWidth:2,dot:!1,isAnimationActive:!1}):(0,Z.jsx)(m,{type:`monotone`,dataKey:`y`,fill:`var(--primary)`,stroke:`var(--primary)`,fillOpacity:.3,dot:!1,isAnimationActive:!1})]})}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.8rem`,color:`#475569`,marginTop:2},children:e===`t`?`青：自由度 `+a+` の t 分布、点線：標準正規分布`:e===`chi2`?`赤い点線＝期待値 k。`:`赤い点線＝比が1（2つの標本分散が等しい）。`}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.8rem`,marginTop:4},children:e===`t`?(0,Z.jsxs)(Z.Fragment,{children:[`赤は左右2.5%ずつ。倍率（右側2.5%の点）：`,(0,Z.jsx)(`b`,{children:ja(a).toFixed(3)}),`（標準正規分布では 1.960）`]}):e===`chi2`?(0,Z.jsxs)(Z.Fragment,{children:[`自由度 k = `,a,`：期待値 `,a,`、分散 `,2*a]}):(0,Z.jsxs)(Z.Fragment,{children:[`F(`,a,`, `,u,`)：`,u>2?(0,Z.jsxs)(Z.Fragment,{children:[`期待値 `,u,`/(`,u,`−2) ≈ `,(u/(u-2)).toFixed(2)]}):(0,Z.jsx)(Z.Fragment,{children:`分母の自由度が2以下では期待値なし`})]})})]})}if(e===`overfit`){let{line:e,dots:t}=T,n=ee===1?45:ee===2?42:88;return(0,Z.jsxs)(`div`,{style:{position:`relative`},children:[(0,Z.jsxs)(`div`,{className:`stat-badge`,style:{position:`absolute`,top:-10,right:0,zIndex:10,background:n>50?`#ef4444`:`#22c55e`,color:`white`},children:[`AIC: `,n,` (`,n>50?`過学習`:`良好`,`)`]}),(0,Z.jsx)(l,{width:`100%`,height:200,children:(0,Z.jsxs)(_,{data:e,margin:{top:20,right:20,left:4,bottom:0},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`,vertical:!1}),(0,Z.jsx)(h,{dataKey:`x`,hide:!0}),(0,Z.jsx)(p,{domain:[-4,4],hide:!0}),(0,Z.jsx)(g,{type:`monotone`,dataKey:`y`,stroke:`var(--primary)`,strokeWidth:3,dot:!1,isAnimationActive:!1}),(0,Z.jsx)(d,{data:t,fill:`#1e293b`})]})})]})}if(e===`pca`){let{points:e,axis:t,axis2:n,contribution:r,rho:i}=T;return(0,Z.jsxs)(`div`,{style:{position:`relative`},children:[(0,Z.jsxs)(`div`,{className:`stat-badge`,style:{position:`absolute`,top:-10,right:0,zIndex:10,background:`var(--primary)`,color:`white`},children:[`赤線の向きの分散: `,(1+i).toFixed(2)]}),(0,Z.jsx)(l,{width:`100%`,height:260,children:(0,Z.jsxs)(_,{margin:{top:24,right:16,left:0,bottom:18},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`}),(0,Z.jsx)(h,{type:`number`,dataKey:`x`,domain:[-3,3],ticks:[-3,-2,-1,0,1,2,3],tick:{fontSize:11},label:{value:`数学（標準化）`,position:`insideBottom`,offset:-12,fontSize:11}}),(0,Z.jsx)(p,{type:`number`,dataKey:`y`,domain:[-3,3],ticks:[-3,-2,-1,0,1,2,3],tick:{fontSize:11},width:28,label:{value:`理科`,angle:-90,position:`insideLeft`,offset:2,fontSize:11}}),(0,Z.jsx)(d,{data:e,dataKey:`y`,fill:`var(--primary)`,fillOpacity:.55,isAnimationActive:!1}),(0,Z.jsx)(g,{data:t,dataKey:`y`,stroke:`#ef4444`,strokeWidth:2.5,dot:!1,isAnimationActive:!1}),(0,Z.jsx)(g,{data:n,dataKey:`y`,stroke:`#64748b`,strokeWidth:2,strokeDasharray:`5 4`,dot:!1,isAnimationActive:!1})]})}),(0,Z.jsxs)(`div`,{style:{textAlign:`center`,fontSize:`0.75rem`,color:`var(--text-secondary, #64748b)`,marginTop:2},children:[`固有値 λ₁ = 1 + `,i.toFixed(2),` = `,(1+i).toFixed(2),`、λ₂ = 1 − `,i.toFixed(2),` = `,(1-i).toFixed(2)]}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.72rem`,color:`#94a3b8`,marginTop:2},children:`赤線: 第1主成分、灰色の破線: 第2主成分。相関を強めるとデータが赤線上に集中します。`})]})}if(e===`outlier`){let{group1:e,group2:t,boundary:n,errLda:r,errMid:i}=T;return(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(l,{width:`100%`,height:250,children:(0,Z.jsxs)(_,{margin:{top:10,right:16,left:0,bottom:18},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`}),(0,Z.jsx)(h,{type:`number`,dataKey:`x`,domain:[-4,4],ticks:[-4,-2,0,2,4],allowDataOverflow:!0,tick:{fontSize:11},label:{value:`横軸 変数1・縦軸 変数2`,position:`insideBottom`,offset:-12,fontSize:11}}),(0,Z.jsx)(p,{type:`number`,dataKey:`y`,domain:[-3,3],ticks:[-3,-2,-1,0,1,2,3],allowDataOverflow:!0,tick:{fontSize:11},width:28}),(0,Z.jsx)(d,{data:e,dataKey:`y`,fill:`#3b82f6`,fillOpacity:.6,isAnimationActive:!1}),(0,Z.jsx)(d,{data:t,dataKey:`y`,fill:`#f59e0b`,fillOpacity:.6,isAnimationActive:!1}),(0,Z.jsx)(g,{data:[{x:0,y:-3},{x:0,y:3}],dataKey:`y`,stroke:`#64748b`,strokeWidth:2,strokeDasharray:`5 4`,dot:!1,isAnimationActive:!1}),(0,Z.jsx)(g,{data:n,dataKey:`y`,stroke:`#be123c`,strokeWidth:2.5,dot:!1,isAnimationActive:!1})]})}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.72rem`,color:`#94a3b8`,marginTop:2},children:`赤: LDA の境界、灰の破線: 中点で垂直に切る境界。相関が強いほど赤が大きく傾き、誤りがはっきり減ります。`}),(0,Z.jsxs)(`div`,{style:{textAlign:`center`,fontSize:`0.75rem`,color:`var(--text-secondary, #64748b)`,marginTop:2},children:[`誤って振り分けた点（`,e.length+t.length,`点中）：LDA の境界 `,r,`点／灰の破線 `,i,`点`]})]})}if(e===`mcmc`){let{hist:e}=T;return(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(l,{width:`100%`,height:200,children:(0,Z.jsxs)(_,{data:e,margin:{top:10,right:10,left:4,bottom:0},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`,vertical:!1}),(0,Z.jsx)(h,{dataKey:`x`,type:`number`,domain:[-5,5],ticks:[-4,-2,0,2,4],tick:{fontSize:11,fill:`#64748b`}}),(0,Z.jsx)(p,{hide:!0}),(0,Z.jsx)(s,{dataKey:`density`,fill:`var(--primary)`,fillOpacity:.5,isAnimationActive:!1}),(0,Z.jsx)(g,{dataKey:`target`,stroke:`#ef4444`,strokeWidth:2,dot:!1,isAnimationActive:!1})]})}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.72rem`,color:`#64748b`,marginTop:2},children:`横軸：母数の値。赤線：目標の分布（山が2つ）。棒：これまでに作ったサンプルのヒストグラム。サンプル数を増やすと棒が赤線に近づきます。`})]})}if(e===`multico`){let e=x>.95?(x-.95)*100:0;return(0,Z.jsxs)(`div`,{style:{height:180,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,background:`var(--bg-warm)`,borderRadius:`12px`},children:[(0,Z.jsxs)(`div`,{className:`stat-badge`,style:{marginBottom:`1rem`,background:x>.9?`#ef4444`:`#22c55e`,color:`white`},children:[`VIF: `,(1/(1-x*x)).toFixed(1)]}),(0,Z.jsx)(i.div,{animate:{rotateX:45,rotateZ:e*10},style:{width:80,height:80,background:`var(--primary)`,opacity:.6,borderRadius:8,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`white`,fontSize:`0.8rem`,fontWeight:800},children:`回帰平面`}),(0,Z.jsx)(`div`,{style:{fontSize:`0.75rem`,marginTop:`1rem`,color:`#64748b`},children:`相関が高いと推定量が不安定になります`})]})}if(e===`normal`)return(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(l,{width:`100%`,height:190,children:(0,Z.jsxs)(_,{data:T,margin:{top:10,right:10,left:4,bottom:0},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`,vertical:!1}),(0,Z.jsx)(h,{dataKey:`x`,ticks:[`-3.00`,`-2.00`,`-1.00`,`0.00`,`1.00`,`2.00`,`3.00`],tickFormatter:e=>String(parseFloat(e)),tick:{fontSize:11},interval:0}),(0,Z.jsx)(p,{hide:!0}),(0,Z.jsx)(m,{type:`monotone`,dataKey:`y`,fill:`var(--primary)`,stroke:`var(--primary)`,fillOpacity:.3,dot:!1,isAnimationActive:!1}),(0,Z.jsx)(g,{type:`monotone`,dataKey:`ref`,stroke:`#94a3b8`,strokeDasharray:`5 5`,dot:!1,isAnimationActive:!1})]})}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.68rem`,color:`#94a3b8`,marginTop:2},children:`元の分布＝指数分布（右に歪み、歪度2）。点線: N(0,1)。横軸は標準化した平均。`}),(0,Z.jsxs)(`div`,{style:{textAlign:`center`,fontSize:`0.8rem`,marginTop:4},children:[`n = `,n,` のとき、標準化した平均の歪度 2/√n ≈ `,(2/Math.sqrt(n)).toFixed(2),`（元の歪度2 ÷ √n。0 で左右対称）`]})]});if(e===`skewkurt`){let{kurtData:e,kurtTail:t}=T,n=[{key:`normal`,label:`正規分布（尖度3・基準）`,example:`身長・測定誤差など`,color:`#94a3b8`},{key:`fat`,label:`ラプラス分布（尖度6・高尖度）`,example:`株価の日次変動など`,color:`var(--primary)`}];return(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`div`,{style:{fontSize:`0.72rem`,fontWeight:700,color:`#64748b`,margin:`10px 0 2px`},children:`正規分布とラプラス分布（どちらも平均0・標準偏差1に揃えてあります）`}),(0,Z.jsx)(`div`,{style:{display:`flex`,gap:10,flexWrap:`wrap`,marginBottom:2},children:n.map(e=>(0,Z.jsxs)(`span`,{style:{fontSize:`0.68rem`,fontWeight:600,color:e.color},children:[(0,Z.jsx)(`span`,{style:{display:`inline-block`,width:9,height:9,background:e.color,borderRadius:2,marginRight:4}}),e.label,` `,(0,Z.jsxs)(`span`,{style:{color:`#94a3b8`,fontWeight:400},children:[`— `,e.example]})]},e.key))}),(0,Z.jsx)(l,{width:`100%`,height:116,children:(0,Z.jsxs)(_,{data:e,margin:{top:4,right:4,left:4,bottom:0},children:[(0,Z.jsx)(p,{hide:!0,domain:[0,.78]}),n.map(e=>(0,Z.jsx)(m,{type:`monotone`,dataKey:e.key,fill:e.color,fillOpacity:.18,stroke:e.color,strokeWidth:2,dot:!1,isAnimationActive:!1},e.key))]})}),(0,Z.jsxs)(`div`,{style:{fontSize:`0.64rem`,color:`#64748b`,margin:`0 0 8px`,lineHeight:1.5},children:[`中心（|x|<0.5）はラプラスが`,(0,Z.jsx)(`strong`,{children:`約1.8倍高い`}),`＝山が尖る。肩（0.5〜2.3）では`,(0,Z.jsx)(`strong`,{children:`正規の方が上`}),`。 そして外側で`,(0,Z.jsx)(`strong`,{children:`再び逆転`}),`する。この`,(0,Z.jsx)(`strong`,{children:`2回の交差`}),`が高尖度の形です。`]}),(0,Z.jsxs)(`div`,{style:{fontSize:`0.68rem`,fontWeight:700,color:`#64748b`,margin:`4px 0 2px`},children:[`裾だけを拡大（x = 2 〜 5・`,(0,Z.jsx)(`span`,{style:{color:`var(--primary)`},children:`縦軸は対数目盛`}),`）`]}),(0,Z.jsx)(l,{width:`100%`,height:118,children:(0,Z.jsxs)(_,{data:t,margin:{top:6,right:6,left:0,bottom:0},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`,vertical:!1}),(0,Z.jsx)(p,{scale:`log`,domain:[1e-6,.1],ticks:[1e-5,.001,.1],tickFormatter:e=>e>=.1?`0.1`:e>=.001?`0.001`:`0.00001`,tick:{fontSize:9,fill:`#94a3b8`},width:46}),n.map(e=>(0,Z.jsx)(g,{type:`monotone`,dataKey:e.key,stroke:e.color,strokeWidth:2,dot:!1,isAnimationActive:!1},e.key))]})}),(0,Z.jsxs)(`div`,{style:{fontSize:`0.64rem`,color:`#64748b`,lineHeight:1.5},children:[`正規（グレー）は右へ行くほど`,(0,Z.jsx)(`strong`,{children:`急降下`}),`し、ラプラス（紫）は`,(0,Z.jsx)(`strong`,{children:`ほぼ直線`}),`のまま下がります。 この`,(0,Z.jsx)(`strong`,{children:`落ち方そのものの違い`}),`が裾の重さです。x=5 では高さが`,(0,Z.jsx)(`strong`,{children:`約400倍`}),`も開きます。 数で言うと、`,(0,Z.jsx)(`strong`,{children:`±3σ の外に出る確率は 正規 0.27%（1000回に約3回）に対し、ラプラスは 1.44%（約14回）＝5.3倍`}),`。 これが「裾が厚い＝外れ値が出やすい」の中身です。`]})]})}return(0,Z.jsx)(l,{width:`100%`,height:200,children:(0,Z.jsxs)(_,{data:T,margin:{top:10,right:10,left:0,bottom:0},children:[(0,Z.jsx)(c,{strokeDasharray:`3 3`,vertical:!1}),(0,Z.jsx)(h,{dataKey:`x`,...e===`update`?{type:`number`,domain:[-4,4],ticks:[-4,-2,0,1.5,4]}:{},tick:{fontSize:11,fill:`#64748b`},interval:`preserveStartEnd`,minTickGap:28,tickFormatter:e=>typeof e==`number`?String(Math.round(e*100)/100):e}),(0,Z.jsx)(p,{width:38,tick:{fontSize:11,fill:`#64748b`},tickFormatter:e=>typeof e==`number`?String(Math.round(e*100)/100):e}),(0,Z.jsx)(v,{}),e===`update`?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(g,{type:`monotone`,dataKey:`prior`,stroke:`#94a3b8`,strokeDasharray:`5 5`,dot:!1,name:`事前分布`}),(0,Z.jsx)(m,{type:`monotone`,dataKey:`posterior`,fill:`var(--primary)`,stroke:`var(--primary)`,fillOpacity:.3,name:`事後分布`})]}):(0,Z.jsx)(m,{type:`monotone`,dataKey:`y`,fill:`var(--primary)`,stroke:`var(--primary)`,fillOpacity:.3,dot:!1})]})})})()}),(0,Z.jsxs)(`div`,{className:`controls`,children:[e===`normal`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`サンプルサイズ n`}),` `,(0,Z.jsx)(`span`,{children:n})]}),(0,Z.jsx)(`input`,{type:`range`,min:`1`,max:`50`,step:`1`,value:n,onChange:e=>r(parseInt(e.target.value))})]}),(e===`t`||e===`chi2`||e===`f`)&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:e===`f`?`分子の自由度 k₁`:e===`chi2`?`自由度 k`:`自由度`}),` `,(0,Z.jsx)(`span`,{children:a})]}),(0,Z.jsx)(`input`,{type:`range`,min:`1`,max:`50`,step:`1`,value:a,onChange:e=>o(parseInt(e.target.value)),"aria-label":e===`f`?`分子の自由度`:`自由度`})]}),e===`f`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`分母の自由度 k₂`}),` `,(0,Z.jsx)(`span`,{children:u})]}),(0,Z.jsx)(`input`,{type:`range`,min:`1`,max:`50`,step:`1`,value:u,onChange:e=>y(parseInt(e.target.value)),"aria-label":`分母の自由度`})]}),e===`update`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`観測データ数 n`}),` `,(0,Z.jsx)(`span`,{children:n})]}),(0,Z.jsx)(`input`,{type:`range`,min:`1`,max:`50`,step:`1`,value:n,onChange:e=>r(parseInt(e.target.value))})]}),e===`overfit`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsx)(`div`,{className:`slider-label`,children:(0,Z.jsx)(`span`,{children:`モデルの複雑さ`})}),(0,Z.jsx)(`div`,{className:`btn-group`,children:[1,2,5].map(e=>(0,Z.jsx)(`button`,{className:`btn-sm ${ee===e?`active`:``}`,onClick:()=>te(e),children:e===1?`直線`:e===2?`曲線`:`複雑`},e))})]}),e===`pca`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`2変数の相関`}),` `,(0,Z.jsx)(`span`,{children:ne.toFixed(2)})]}),(0,Z.jsx)(`input`,{type:`range`,min:`0`,max:`0.95`,step:`0.05`,value:ne,onChange:e=>re(parseFloat(e.target.value))})]}),e===`outlier`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`2変数の相関（両群共通）`}),` `,(0,Z.jsx)(`span`,{children:C.toFixed(2)})]}),(0,Z.jsx)(`input`,{type:`range`,min:`-0.9`,max:`0.9`,step:`0.1`,value:C,onChange:e=>w(parseFloat(e.target.value))})]}),e===`mcmc`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`サンプル数`}),` `,(0,Z.jsx)(`span`,{children:ie})]}),(0,Z.jsx)(`input`,{type:`range`,min:`20`,max:`1500`,step:`20`,value:ie,onChange:e=>ae(parseInt(e.target.value))})]}),e===`multico`&&(0,Z.jsxs)(`div`,{className:`slider-container`,children:[(0,Z.jsxs)(`div`,{className:`slider-label`,children:[(0,Z.jsx)(`span`,{children:`説明変数間の相関`}),` `,(0,Z.jsx)(`span`,{children:x.toFixed(2)})]}),(0,Z.jsx)(`input`,{type:`range`,min:`0`,max:`0.99`,step:`0.01`,value:x,onChange:e=>S(parseFloat(e.target.value))})]})]})]})},Pa=4,Fa=6,Ia=20,La={90:1.645,95:1.96,99:2.576},Ra=`#4338ca`,za=`#be123c`,Ba=`#64748b`;function Va(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ha(e){return Array.from({length:Ia},()=>{let t=Math.max(e(),1e-12),n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)})}function Ua(){let[e,t]=(0,b.useState)(95),[n,r]=(0,b.useState)(10),[i,a]=(0,b.useState)(()=>Ha(Va(1047))),[o,s]=(0,b.useState)({n:0,hit:0}),c=Fa/Math.sqrt(n),l=(0,b.useMemo)(()=>i.map(e=>Pa+c*e),[i,c]),u=La[e]*c,d=(0,b.useMemo)(()=>l.filter(e=>Math.abs(e-Pa)<=u).length,[l,u]),f=o.n+Ia,p=o.hit+d,m=()=>{s({n:f,hit:p}),a(Ha(Math.random))},h=e=>{t(e),s({n:0,hit:0})},g=e=>{r(e),s({n:0,hit:0})},_=e=>({padding:`6px 12px`,borderRadius:6,border:`1.5px solid ${Ra}`,background:e?Ra:`transparent`,color:e?`#fff`:Ra,fontWeight:700,fontSize:`0.9rem`}),v=e=>14+(e- -6)/20*312,y=30+Ia*8.4+8,ee=[-4,0,4,8,12];return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`div`,{role:`group`,"aria-label":`信頼係数`,style:{display:`flex`,gap:6,justifyContent:`center`,alignItems:`center`,marginBottom:6},children:[(0,Z.jsx)(`span`,{style:{fontSize:`0.85rem`,color:Ba,width:`4.2em`,whiteSpace:`nowrap`},children:`信頼係数`}),[90,95,99].map(t=>(0,Z.jsxs)(`button`,{type:`button`,onClick:()=>h(t),"aria-pressed":e===t,style:_(e===t),children:[t,`%`]},t))]}),(0,Z.jsxs)(`div`,{role:`group`,"aria-label":`1回に測る人数`,style:{display:`flex`,gap:6,justifyContent:`center`,alignItems:`center`,marginBottom:8},children:[(0,Z.jsx)(`span`,{style:{fontSize:`0.85rem`,color:Ba,width:`4.2em`,whiteSpace:`nowrap`},children:`人数`}),[10,40,160].map(e=>(0,Z.jsxs)(`button`,{type:`button`,onClick:()=>g(e),"aria-pressed":n===e,style:_(n===e),children:[e,`人`]},e))]}),(0,Z.jsxs)(`svg`,{viewBox:`0 0 340 ${y+50}`,className:`venn-svg`,role:`img`,"aria-label":`${n}人の${e}%信頼区間を20本作った模擬。${Ia}本中${d}本が真の平均を含む`,children:[(0,Z.jsx)(`line`,{x1:v(Pa),y1:22,x2:v(Pa),y2:y,stroke:za,strokeWidth:1.5,strokeDasharray:`4 3`}),(0,Z.jsxs)(`text`,{x:v(Pa),y:15,textAnchor:`middle`,fontSize:12.4,fontWeight:700,fill:za,children:[`本当の効果 μ ＝ `,Pa,`（動かない）`]}),l.map((e,t)=>{let n=36+t*8.4,r=Math.abs(e-Pa)>u,i=r?za:Ra;return(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`line`,{x1:Math.max(14,v(e-u)),y1:n,x2:Math.min(326,v(e+u)),y2:n,stroke:i,strokeWidth:r?2.6:2}),(0,Z.jsx)(`circle`,{cx:v(e),cy:n,r:2.2,fill:i})]},t)}),(0,Z.jsx)(`line`,{x1:14,y1:y,x2:326,y2:y,stroke:Ba}),ee.map(e=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`line`,{x1:v(e),y1:y,x2:v(e),y2:y+4,stroke:Ba}),(0,Z.jsx)(`text`,{x:v(e),y:y+16,textAnchor:`middle`,fontSize:12.4,fill:Ba,children:e})]},e)),(0,Z.jsx)(`text`,{x:340/2,y:y+31,textAnchor:`middle`,fontSize:12.4,fill:Ba,children:`横軸＝平均の下がり方（mmHg）`}),(0,Z.jsxs)(`text`,{x:340/2,y:y+47,textAnchor:`middle`,fontSize:12.4,fill:Ba,children:[`点＝その回の平均 x̄、横線＝x̄ ± `,u.toFixed(2)]})]}),(0,Z.jsxs)(`div`,{style:{textAlign:`center`,fontSize:`0.95rem`,marginTop:6,lineHeight:1.7},children:[`この20本：μ を含む `,(0,Z.jsxs)(`b`,{style:{color:Ra},children:[d,`本`]}),`、外す `,(0,Z.jsxs)(`b`,{style:{color:za},children:[Ia-d,`本`]}),(0,Z.jsx)(`br`,{}),e,`%・`,n,`人の設定でこれまでに作った区間：`,f,`本中 `,p,`本が μ を含む（`,(0,Z.jsxs)(`b`,{children:[(p/f*100).toFixed(1),`%`]}),`）`]}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,marginTop:8},children:(0,Z.jsxs)(`button`,{type:`button`,onClick:m,style:{padding:`8px 18px`,borderRadius:6,border:`none`,background:Ra,color:`#fff`,fontWeight:700,fontSize:`0.95rem`},children:[`別の`,n,`人で、もう20本作る`]})}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`青は μ を含んだ区間、赤は μ を外した区間です。`})]})}function Wa(e){return Array.from({length:Ia},()=>{let t=Array.from({length:10},()=>{let t=Math.max(e(),1e-12),n=e();return Pa+Fa*Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}),n=t.reduce((e,t)=>e+t,0)/10;return{m:n,s:Math.sqrt(t.reduce((e,t)=>e+(t-n)**2,0)/9)}})}function Ga(){let[e,t]=(0,b.useState)(1.96),[n,r]=(0,b.useState)(()=>Wa(Va(2047))),[i,a]=(0,b.useState)({n:0,hit:0}),o=e=>e/Math.sqrt(10),s=n.filter(t=>Math.abs(t.m-Pa)<=e*o(t.s)).length,c=i.n+Ia,l=i.hit+s,u=()=>{a({n:c,hit:l}),r(Wa(Math.random))},d=e=>{t(e),a({n:0,hit:0})},f=e=>({padding:`6px 12px`,borderRadius:6,border:`1.5px solid ${Ra}`,background:e?Ra:`transparent`,color:e?`#fff`:Ra,fontWeight:700,fontSize:`0.9rem`}),p=e=>14+(e- -6)/20*312,m=30+Ia*8.4+8,h=[-4,0,4,8,12];return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`div`,{role:`group`,"aria-label":`倍率`,style:{display:`flex`,gap:6,justifyContent:`center`,alignItems:`center`,marginBottom:8,flexWrap:`wrap`},children:[(0,Z.jsx)(`span`,{style:{fontSize:`0.85rem`,color:Ba,whiteSpace:`nowrap`},children:`倍率`}),(0,Z.jsx)(`button`,{type:`button`,onClick:()=>d(1.96),"aria-pressed":e===1.96,style:f(e===1.96),children:`1.96 のまま`}),(0,Z.jsx)(`button`,{type:`button`,onClick:()=>d(2.262),"aria-pressed":e===2.262,style:f(e===2.262),children:`2.262 に広げる`})]}),(0,Z.jsxs)(`svg`,{viewBox:`0 0 340 ${m+50}`,className:`venn-svg`,role:`img`,"aria-label":`10人のデータから標本標準偏差 s を使い、倍率${e}で区間を20本作った模擬。${Ia}本中${s}本が μ を含む`,children:[(0,Z.jsx)(`line`,{x1:p(Pa),y1:22,x2:p(Pa),y2:m,stroke:za,strokeWidth:1.5,strokeDasharray:`4 3`}),(0,Z.jsxs)(`text`,{x:p(Pa),y:15,textAnchor:`middle`,fontSize:12.4,fontWeight:700,fill:za,children:[`本当の効果 μ ＝ `,Pa,`（動かない）`]}),n.map((t,n)=>{let r=36+n*8.4,i=e*o(t.s),a=Math.abs(t.m-Pa)>i,s=a?za:Ra;return(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`line`,{x1:Math.max(14,p(t.m-i)),y1:r,x2:Math.min(326,p(t.m+i)),y2:r,stroke:s,strokeWidth:a?2.6:2}),(0,Z.jsx)(`circle`,{cx:p(t.m),cy:r,r:2.2,fill:s})]},n)}),(0,Z.jsx)(`line`,{x1:14,y1:m,x2:326,y2:m,stroke:Ba}),h.map(e=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`line`,{x1:p(e),y1:m,x2:p(e),y2:m+4,stroke:Ba}),(0,Z.jsx)(`text`,{x:p(e),y:m+16,textAnchor:`middle`,fontSize:12.4,fill:Ba,children:e})]},e)),(0,Z.jsx)(`text`,{x:340/2,y:m+31,textAnchor:`middle`,fontSize:12.4,fill:Ba,children:`横軸＝平均の下がり方（mmHg）`}),(0,Z.jsxs)(`text`,{x:340/2,y:m+47,textAnchor:`middle`,fontSize:12.4,fill:Ba,children:[`横線＝x̄ ± `,e,` × s/√10（s は回ごとに違う）`]})]}),(0,Z.jsxs)(`div`,{style:{textAlign:`center`,fontSize:`0.95rem`,marginTop:6,lineHeight:1.7},children:[`この20本：μ を含む `,(0,Z.jsxs)(`b`,{style:{color:Ra},children:[s,`本`]}),`、外す `,(0,Z.jsxs)(`b`,{style:{color:za},children:[Ia-s,`本`]}),(0,Z.jsx)(`br`,{}),`倍率 `,e,` でこれまでに作った区間：`,c,`本中 `,l,`本が μ を含む（`,(0,Z.jsxs)(`b`,{children:[(l/c*100).toFixed(1),`%`]}),`）`]}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,marginTop:8},children:(0,Z.jsx)(`button`,{type:`button`,onClick:u,style:{padding:`8px 18px`,borderRadius:6,border:`none`,background:Ra,color:`#fff`,fontWeight:700,fontSize:`0.95rem`},children:`別の10人で、もう20本作る`})}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`横線の長さが回ごとに違うのは、s が回ごとに違うからです。青は μ を含んだ区間、赤は μ を外した区間です。`})]})}var Ka=.62;function qa(e,t=!0){let n=(0,b.useRef)(null);return(0,b.useLayoutEffect)(()=>{let e=n.current;if(!e||!t)return;let r=!1,i=()=>{if(r)return;e.style.fontSize=``,e.classList.remove(`math-overflowing`);let t=e.clientWidth;if(!t){requestAnimationFrame(i);return}let n=e.querySelector(`.katex`),a=Math.max(n?n.scrollWidth:0,e.scrollWidth);if(a<=t+3)return;let o=Math.max(Ka,t/a);e.style.fontSize=`${(o*100).toFixed(1)}%`,Math.max(e.querySelector(`.katex`)?.scrollWidth??0,e.scrollWidth)>e.clientWidth+3&&e.classList.add(`math-overflowing`)};i(),requestAnimationFrame(i),typeof document<`u`&&document.fonts?.ready&&document.fonts.ready.then(i).catch(()=>{});let a=e.parentElement,o;return a&&typeof ResizeObserver<`u`&&(o=new ResizeObserver(i),o.observe(a)),()=>{r=!0,o?.disconnect()}},[e,t]),n}var Ja=({formula:e,block:t,wrap:n})=>{let r=(0,b.useMemo)(()=>{try{return o.renderToString(e,{displayMode:t,throwOnError:!1,output:`html`})}catch(t){return console.error(`KaTeX rendering error:`,t),e}},[e,t]),i=qa(r,!n);if(!t&&n){let t=e.replace(/\\(mathrm|text|operatorname|left|right|,|;|!|quad|qquad|dfrac|frac)/g,``).replace(/\\[a-zA-Z]+/g,`x`).replace(/[{}_^\s]/g,``).length;return(0,Z.jsx)(`span`,{className:t<=22?`katex-wrap katex-nobreak`:`katex-wrap`,dangerouslySetInnerHTML:{__html:r}})}return t?(0,Z.jsx)(`div`,{className:`math-block-container`,style:{margin:`1rem 0`},children:(0,Z.jsx)(`div`,{ref:i,className:`katex-display`,dangerouslySetInnerHTML:{__html:r}})}):(0,Z.jsx)(`span`,{ref:i,className:`katex-inline`,dangerouslySetInnerHTML:{__html:r}})},Ya=({questions:e,onComplete:t,renderContent:r,showModuleLabel:a})=>{let[o,s]=(0,b.useState)(0),[c,l]=(0,b.useState)(null),[d,f]=(0,b.useState)(null),[p,m]=(0,b.useState)(0),h=e[o],g=e=>{if(c!==null)return;l(e);let t=e===h.correctAnswer;f(t),t&&m(e=>e+1)},_=()=>{o+1<e.length?(s(o+1),l(null),f(null)):t(p,e.length)};if(!h)return null;let v=h.options.every(e=>e.length<15);return(0,Z.jsxs)(`div`,{className:`card`,style:{border:`1px solid var(--border)`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`1rem`},children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h3`,{style:{margin:0,fontSize:`1.1rem`},children:`理解度チェック`}),a&&(0,Z.jsx)(`span`,{style:{fontSize:`0.7rem`,color:`var(--text-muted)`,fontWeight:600},children:a})]}),(0,Z.jsxs)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`},children:[`質問 `,o+1,` / `,e.length]})]}),(0,Z.jsx)(`div`,{style:{marginBottom:`1.25rem`,fontSize:`1rem`,fontWeight:600,lineHeight:1.6},children:r(h.question)}),(0,Z.jsx)(`div`,{className:u(`quiz-options`,v&&`compact`),children:h.options.map((e,t)=>(0,Z.jsxs)(`button`,{className:`btn`,style:{background:c===t?t===h.correctAnswer?`#166534`:`#b91c1c`:`var(--card-bg)`,color:c===t?`white`:`var(--text)`,justifyContent:`space-between`,border:c===t?`none`:`1px solid var(--border)`,textAlign:`left`,padding:`0.75rem 1rem`,boxShadow:`none`,fontWeight:500,fontSize:`0.9rem`},onClick:()=>g(t),children:[(0,Z.jsx)(`div`,{style:{flex:1},children:r(e)}),c===t&&(t===h.correctAnswer?(0,Z.jsx)(sa,{size:18}):(0,Z.jsx)(la,{size:18}))]},`${o}-${t}`))}),(0,Z.jsx)(n,{children:c!==null&&(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},style:{marginTop:`1.5rem`,padding:`1rem`,background:`var(--bg-warm)`,borderRadius:`0.5rem`,border:`1px solid var(--border)`},children:[(0,Z.jsxs)(`p`,{style:{margin:0,fontSize:`0.85rem`,lineHeight:1.6},children:[(0,Z.jsx)(`strong`,{style:{color:d?`#166534`:`#b91c1c`},children:d?`正解！`:`不正解...`}),(0,Z.jsx)(`br`,{}),r(h.explanation)]}),(0,Z.jsxs)(`button`,{className:`btn`,style:{marginTop:`1rem`,width:`auto`,padding:`0.5rem 1rem`},onClick:_,children:[o+1<e.length?`次の問題へ`:`セクションを完了する`,(0,Z.jsx)(aa,{size:18})]})]})})]})};function Q(e){let t=typeof window<`u`&&window.location.pathname.startsWith(`/stats-pre1/`)?`/stats-pre1`:``;return e?`${t}/${e}/`:`${t}/`}function $(e){return t=>{t.defaultPrevented||t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),e())}}var Xa=({termId:e,children:t,onNavigate:r,renderMath:a})=>{let[o,s]=(0,b.useState)(!1),[c,l]=(0,b.useState)(e),u=Vi[c],d=(0,b.useCallback)(e=>{s(!1),r&&setTimeout(()=>r(e),50)},[r]),f=(0,b.useCallback)(e=>{l(e)},[]);if(!u)return(0,Z.jsx)(Z.Fragment,{children:t});let p={基礎:`#15803d`,中級:`#a16207`,上級:`#b91c1c`}[u.level],m=Y.filter(e=>e.content.includes(`[[term:${c}]]`));return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{onClick:t=>{t.stopPropagation(),l(e),s(!0)},className:`term-trigger`,style:{color:`var(--primary)`,textDecoration:`underline dotted`,cursor:`help`,fontWeight:600,display:`inline`},children:t}),(0,Z.jsx)(n,{children:o&&(0,Z.jsx)(`div`,{style:{position:`fixed`,inset:0,zIndex:1e3,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`1rem`,background:`rgba(0,0,0,0.5)`,backdropFilter:`blur(2px)`},onClick:()=>s(!1),children:(0,Z.jsxs)(i.div,{initial:{scale:.95,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.95,opacity:0},className:`card`,style:{maxWidth:`500px`,width:`100%`,position:`relative`,borderTop:`4px solid ${p}`,maxHeight:`80vh`,overflowY:`auto`,marginBottom:0},onClick:e=>e.stopPropagation(),children:[(0,Z.jsx)(`button`,{onClick:()=>s(!1),style:{position:`absolute`,right:`1rem`,top:`1rem`,background:`none`,border:`none`,color:`var(--text-muted)`,cursor:`pointer`},children:(0,Z.jsx)(Ca,{size:20})}),(0,Z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,marginBottom:`0.5rem`},children:[(0,Z.jsx)(`h3`,{style:{margin:0,fontSize:`1.2rem`},children:u.term}),(0,Z.jsx)(`span`,{style:{fontSize:`0.6rem`,padding:`0.1rem 0.4rem`,borderRadius:`4px`,background:`${p}22`,color:p,fontWeight:700},children:u.level})]}),(0,Z.jsx)(`div`,{style:{margin:`1rem 0`,fontSize:`0.9rem`,lineHeight:`1.6`,color:`var(--text)`},children:a?a(u.explanation):u.explanation}),u.formula&&(0,Z.jsx)(`div`,{style:{background:`var(--bg-warm)`,padding:`1rem`,borderRadius:`8px`,marginBottom:`1rem`,textAlign:`center`},children:(0,Z.jsx)(Ja,{formula:u.formula,block:!0})}),u.relatedTerms&&u.relatedTerms.length>0&&(0,Z.jsxs)(`div`,{style:{marginBottom:`1rem`},children:[(0,Z.jsxs)(`p`,{style:{fontSize:`0.7rem`,color:`var(--text-muted)`,fontWeight:700,marginBottom:`0.4rem`,display:`flex`,alignItems:`center`,gap:`4px`},children:[(0,Z.jsx)(ma,{size:12}),` 関連用語：`]}),(0,Z.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.4rem`},children:u.relatedTerms.map(e=>(0,Z.jsx)(`button`,{onClick:()=>f(e),style:{background:`var(--bg-warm)`,border:`none`,borderRadius:`4px`,padding:`0.2rem 0.4rem`,fontSize:`0.75rem`,color:`var(--primary)`,cursor:`pointer`},children:Vi[e]?.term||e},e))})]}),m.length>0&&r&&(0,Z.jsxs)(`div`,{style:{borderTop:`1px dashed #e2e8f0`,paddingTop:`1rem`},children:[(0,Z.jsx)(`p`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:600,margin:`0 0 0.5rem`},children:`解説ページで詳しく学ぶ：`}),(0,Z.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.4rem`},children:m.map(e=>(0,Z.jsxs)(`a`,{className:`btn-link`,style:{justifyContent:`space-between`,padding:`0.5rem`},href:Q(e.id),onClick:$(()=>d(e.id)),children:[e.title,` `,(0,Z.jsx)(ta,{size:14})]},e.id))})]})]})})})]})},Za={start:{id:`start`,text:`分析の目的は何ですか？`,options:[{label:`確率・事象の基礎を理解したい`,nextId:`probability`},{label:`平均値やグループ間の差を調べたい`,nextId:`mean`},{label:`情報の要約や予測モデルを作りたい`,nextId:`model`},{label:`時間の経過による変化を予測したい`,nextId:null,result:`3.2-timeseries`},{label:`知識をデータで更新（学習）させたい`,nextId:null,result:`3.1-bayes`}]},probability:{id:`probability`,text:`確率のどのテーマを学びたいですか？`,options:[{label:`確率の計算・独立・包除原理の基礎`,nextId:null,result:`1.1-probability`},{label:`ベイズの定理・全確率の定理`,nextId:null,result:`1.3-total-prob`}]},mean:{id:`mean`,text:`比較したいグループ（群）の数は？`,options:[{label:`1つ（またはサンプル数が非常に多い）`,nextId:`normalclt`},{label:`2つ（A/Bテストなど）`,nextId:null,result:`1.12-sampling`},{label:`3つ以上（複数の条件比較）`,nextId:null,result:`1.21-anova`},{label:`検定のP値・検出力・サンプルサイズを設計したい`,nextId:null,result:`1.18b-power`}]},normalclt:{id:`normalclt`,text:`何を学びたいですか？`,options:[{label:`正規分布の性質（PDF・歪度・尖度・MGF）`,nextId:null,result:`1.10-normal-dist`},{label:`大数の法則・中心極限定理・推定量の条件`,nextId:null,result:`1.11-lln-clt`},{label:`十分統計量・順序統計量`,nextId:null,result:`1.13-sufficient-stats`}]},model:{id:`model`,text:`どのようなアプローチを希望しますか？`,options:[{label:`要因から結果を予測したい（売上予測など）`,nextId:null,result:`2.1-regression`},{label:`たくさんの変数をギュッとまとめたい`,nextId:null,result:`2.2-pca`},{label:`データをグループに分類・判別したい`,nextId:null,result:`2.3-discriminant`},{label:`見えない共通因子を発見したい（アンケート分析など）`,nextId:null,result:`2.4-factor`}]}},Qa=({onSelect:e})=>{let[t,r]=(0,b.useState)(`start`),[a,o]=(0,b.useState)([]),s=(n,i)=>{i?e(i):n&&(o([...a,t]),r(n))},c=()=>{let e=a[a.length-1];e&&(r(e),o(a.slice(0,-1)))},l=Za[t];return(0,Z.jsxs)(`div`,{className:`card`,style:{background:`var(--primary)`,color:`white`,border:`none`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,marginBottom:`1rem`},children:[(0,Z.jsx)(_a,{size:20}),(0,Z.jsx)(`h3`,{style:{margin:0},children:`目的から探す（逆引き診断）`})]}),(0,Z.jsx)(n,{mode:`wait`,children:(0,Z.jsxs)(i.div,{initial:{opacity:0,x:10},animate:{opacity:1,x:0},exit:{opacity:0,x:-10},children:[(0,Z.jsx)(`p`,{style:{fontSize:`1.125rem`,fontWeight:600,marginBottom:`1.5rem`},children:l.text}),(0,Z.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:l.options.map((e,t)=>(0,Z.jsxs)(`button`,{className:`btn`,style:{background:`rgba(255,255,255,0.2)`,justifyContent:`space-between`,textAlign:`left`,border:`1px solid rgba(255,255,255,0.3)`},onClick:()=>s(e.nextId,e.result),children:[(0,Z.jsx)(`span`,{children:e.label}),(0,Z.jsx)(ta,{size:16})]},t))})]},t)}),a.length>0&&(0,Z.jsx)(`button`,{onClick:c,style:{marginTop:`1.5rem`,background:`none`,border:`none`,color:`rgba(255,255,255,0.7)`,fontSize:`0.875rem`,cursor:`pointer`,textDecoration:`underline`},children:`前の質問に戻る`}),(0,Z.jsxs)(`div`,{style:{marginTop:`1.5rem`,paddingTop:`1rem`,borderTop:`1px solid rgba(255,255,255,0.1)`,fontSize:`0.75rem`,display:`flex`,gap:`0.5rem`,color:`rgba(255,255,255,0.8)`},children:[(0,Z.jsx)(ca,{size:14}),(0,Z.jsx)(`span`,{children:`知りたい内容を選ぶだけで、適切な学習コンテンツへ導きます。`})]})]})},$a=({modules:e,activeId:t,activeTest:n,onSelect:r,onSelectTest:i,chapterNames:a,chapterColors:o})=>{let s=[...new Set(e.map(e=>e.chapter))].sort((e,t)=>e-t);return(0,Z.jsxs)(`nav`,{className:`module-nav-rail`,"aria-label":`学習モジュール一覧`,children:[(0,Z.jsx)(`div`,{className:`module-nav-rail-title`,children:`学習モジュール`}),s.map(s=>(0,Z.jsxs)(`div`,{className:`module-nav-chapter`,children:[(0,Z.jsxs)(`div`,{className:`module-nav-chapter-head`,children:[(0,Z.jsx)(`span`,{className:`module-nav-dot`,style:{background:o[s]?.accent}}),`第`,s,`章 `,a[s]]}),(0,Z.jsxs)(`ul`,{children:[e.filter(e=>e.chapter===s).map(e=>{let n=e.id===t;return(0,Z.jsx)(`li`,{children:(0,Z.jsx)(`a`,{className:`module-nav-link${n?` active`:``}`,style:n?{borderLeftColor:o[s]?.accent,color:o[s]?.accent}:void 0,href:Q(e.id),onClick:$(()=>r(e.id)),"aria-current":n?`page`:void 0,children:e.title})},e.id)}),i&&(0,Z.jsx)(`li`,{children:(0,Z.jsx)(`button`,{className:`module-nav-link module-nav-test${n===s?` active`:``}`,style:n===s?{borderLeftColor:o[s]?.accent,color:o[s]?.accent}:void 0,onClick:()=>i(s),"aria-current":n===s?`true`:void 0,children:`まとめテスト（10問）`})})]})]},s))]})},eo=`2026年10月12日`,to={top:`https://www.toukei-kentei.jp/`,grade:`https://www.toukei-kentei.jp/grade/grade_pre-1`,apply:`https://www.toukei-kentei.jp/info/other_grades_apply/`,range2027:`https://www.toukei-kentei.jp/hubfs/files/20.grade/grade_range/grade1semi_hani_20270101.pdf`,range2018:`https://www.toukei-kentei.jp/hubfs/files/grade_range/grade1semi_hani_190628_2.pdf`},no=[{label:`実施方式`,value:`CBT方式（試験会場のパソコンで受験）`},{label:`出題形式`,value:`5肢選択問題と数値入力問題`},{label:`問題数と試験時間`,value:`25〜30問・90分（1問あたり3分ほど）`},{label:`合格基準`,value:`100点満点で60点以上`},{label:`受験料（税込）`,value:`一般 8,000円、学割 6,000円`},{label:`電卓`,value:`四則演算・百分率・平方根が計算できる一般電卓か事務用電卓を1台まで（関数電卓・プログラム電卓などは不可）`},{label:`再受験`,value:`同じ級は、前回の受験から7日（168時間）以上あければ受けられます`}],ro=`90分で25〜30問を解くので、典型的な問題は考え込まずに解ける状態まで練習しておくと、難しい問題に時間を回せます。`,io=[`出題範囲表は、確率と確率変数、種々の確率分布、統計的推測（推定・検定）、マルコフ連鎖と確率過程、回帰分析、分散分析と実験計画法、標本調査法、多変量解析、時系列解析、分割表、不完全データ、モデル選択、ベイズ法、シミュレーションなどの大項目でできています。範囲表は出題の頻度や配点を示していないので、このサイトでは分野ごとの重みづけをしていません。`,`2027年1月1日の受験からは、新しい範囲表に変わります。いちばん大きな変更は、「統計的因果推論」（因果ダイアグラム、バックドア基準など）が大項目として加わったことです。ほかにも、スルツキーの補題、バイアス・バリアンス分解、Mallows の Cp 規準、Box-Cox 変換などの用語が加わりました。このサイトでは、統計的因果推論を「3.7 統計的因果推論」に、そのほかの用語も該当するモジュールに解説を加えています。`],ao=[`公式の目安は出ていません。代わりに、合格者が自分で書いた体験記8本の数字を並べます。`,`多くは200〜300時間です。統計検定2級の知識がある人で200時間前後、統計がほぼ初めての人は2級の範囲と合わせて300〜450時間かかっています。線形代数や微積分の学び直しが入ると、300〜400時間に増える例が目立ちます。`,`得点は61〜67点と、合格点（60点）すれすれの例が多いことにも注意してください。`],oo=[{hours:`約140時間`,who:`証券アナリストの学習で2級程度の統計を学んでいた。微積分と線形代数を学び直して63点`,href:`https://natsuchiyo.com/blog/jssc-pre1-result`,source:`natsuchiyo.com`},{hours:`180〜200時間（約7か月）`,who:`統計の知識ゼロから。高校で数学Ⅲを学んでいた。2回目で合格`,href:`https://note.com/serene_harte9023/n/n92e9f5e86e0e`,source:`note`},{hours:`約200時間（約8か月）`,who:`2級取得済み、理系の大学出身。67点`,href:`https://qiita.com/badorisu0555/items/76a854ca27ce6da5235b`,source:`Qiita`},{hours:`200時間強（2.5〜3か月）`,who:`2級取得済み。1回目58点、2回目62点で合格`,href:`https://zenn.dev/naaao9999/articles/a9ea2baf245c06`,source:`Zenn`},{hours:`約200時間（約3か月）`,who:`期待値・分散も分からない状態から始め、先に2級（約100時間）に合格。63点`,href:`https://qiita.com/kakl_kakler_kaklest/items/ab00d4dfed92d03076a0`,source:`Qiita`},{hours:`約300時間（3級・2級を含めると約450時間）`,who:`同じ年に3級・2級に合格してから。大学で線形代数・微積分は履修していない`,href:`https://tansan3.com/toukeikentei_jyun1kyu-how-to-study/`,source:`tansan3.com`},{hours:`300〜400時間（約4か月）`,who:`2級取得済み。線形代数・微積分も学び直し、1回目50点、2回目61点`,href:`https://note.com/light_whale2482/n/n05908bc2088a`,source:`note`},{hours:`300〜400時間（約1年）`,who:`2級取得済み。うち200時間ほどは数学の復習など。3回目61点`,href:`https://zenn.dev/ziyuu/articles/e37641a5d5ede8`,source:`Zenn`}],so=[{title:`全体を見渡す`,body:`『統計学実践ワークブック』を一通り読み、どんな手法があって、どうつながっているかをつかみます。細かい式の導出は、この段階では後回しにします。`},{title:`理解を深める`,body:`各章の式の導出を、自分の手で追います。行列（逆行列・固有値）と微積分の基礎を固めておくと、推定と多変量解析が読みやすくなります。`},{title:`問題で定着させる`,body:`ワークブックの問題を、解き方に迷わなくなるまで繰り返します。そのあと公式問題集で、本番の問われ方と時間配分に慣れます。`}],co=[{title:`統計学実践ワークブック（日本統計学会編、学術図書出版社）`,tag:`公式`,desc:`統計検定準1級対応の公式認定テキストです。範囲に沿った例題と問題がそろっています。2026年8月に「統計的因果推論」の章を加えた増補版が出ています。`},{title:`統計検定準1級 公式問題集（実務教育出版）`,tag:`公式`,desc:`過去の出題を収めた公式の問題集です。本番の問われ方と時間配分の確認に使います。`},{title:`統計学入門（東京大学出版会）`,tag:`補助`,desc:`通称「赤本」。確率分布と推測の基礎を、ワークブックより丁寧に読みたいときに。`},{title:`入門はじめての多変量解析（東京図書）`,tag:`補助`,desc:`多変量解析の入門書です。`},{title:`道具としてのベイズ統計（日本実業出版社）`,tag:`補助`,desc:`ベイズ統計の入門書です。`}],lo=[{name:`とけたろう`,type:`動画と学習サイト`,desc:`YouTube の動画と連動して統計学を学べるサイトです。`},{name:`Yuya Kawaguchi`,type:`動画講座`,desc:`『統計学実践ワークブック』の問題を1問ずつ解説する講座です。問題文は画面に出ないので、手元にワークブックが必要です。`},{name:`生成AI（ChatGPT など）`,type:`AI`,desc:`ワークブックの式変形を1行ずつ説明させると、行間を埋める助けになります。ただし誤りを含むことがあるので、答えはワークブックや公式問題集で確かめます。`}],uo=[{title:`時間配分`,body:`1問あたり3分ほどが目安です。手が止まった問題は後回しにして、解ける問題から確実に取ります。`},{title:`電卓`,body:`持ち込めるのは一般電卓か事務用電卓だけで、関数電卓は使えません。平方根やメモリ機能の操作に、本番で使う電卓で慣れておきます。`},{title:`範囲の広さ`,body:`出題範囲表の大項目すべてに一度は目を通し、苦手な分野ほど手厚く進めます。範囲表は配点を示していないので、特定の分野を捨てるのは危険です。`},{title:`数学の基礎`,body:`行列の積・逆行列・固有値は、回帰分析や主成分分析を理解する土台になります。`}],fo=`var(--text-muted)`,po=({title:e,children:t})=>(0,Z.jsxs)(`div`,{className:`card`,style:{marginBottom:`1.5rem`},children:[(0,Z.jsx)(`h3`,{style:{margin:`0 0 1rem`,fontSize:`1rem`,color:`var(--primary)`,borderBottom:`1px solid var(--border)`,paddingBottom:`0.5rem`},children:e}),t]}),mo=(e,t)=>(0,Z.jsx)(`a`,{href:e,target:`_blank`,rel:`noopener noreferrer`,style:{color:`var(--primary)`},children:t}),ho=()=>(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(`div`,{style:{marginBottom:`1.5rem`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,marginBottom:`0.4rem`},children:[(0,Z.jsx)(xa,{size:20,color:`var(--primary)`}),(0,Z.jsx)(`h2`,{style:{margin:0,fontSize:`1.1rem`},children:`試験ガイド`})]}),(0,Z.jsx)(`p`,{style:{margin:0,fontSize:`0.85rem`,color:fo},children:`統計検定準1級の試験の概要、出題範囲、学習の進め方をまとめています。`})]}),(0,Z.jsxs)(po,{title:`試験の概要`,children:[no.map(e=>(0,Z.jsxs)(`div`,{style:{padding:`0.5rem 0`,borderBottom:`1px solid var(--border)`},children:[(0,Z.jsx)(`div`,{style:{fontSize:`0.75rem`,color:fo},children:e.label}),(0,Z.jsx)(`div`,{style:{fontSize:`0.9rem`,fontWeight:600,lineHeight:1.6},children:e.value})]},e.label)),(0,Z.jsxs)(`div`,{style:{marginTop:`0.75rem`,padding:`0.6rem 0.8rem`,background:`var(--bg-warm)`,borderRadius:8,fontSize:`0.82rem`,lineHeight:1.6},children:[(0,Z.jsx)(pa,{size:13,style:{marginRight:4,verticalAlign:`middle`}}),ro]}),(0,Z.jsxs)(`div`,{style:{marginTop:`0.6rem`,fontSize:`0.75rem`,color:fo,lineHeight:1.6},children:[`※ `,eo,`に`,mo(to.apply,`統計検定公式サイトの試験要項`),`で確認した内容です。受験料や試験形式は変わることがあるので、申し込み前に公式サイトで確かめてください。`]})]}),(0,Z.jsxs)(po,{title:`出題範囲`,children:[io.map((e,t)=>(0,Z.jsx)(`p`,{style:{fontSize:`0.85rem`,lineHeight:1.7,margin:`0 0 0.75rem`},children:e},t)),(0,Z.jsxs)(`p`,{style:{fontSize:`0.8rem`,lineHeight:1.7,margin:0,color:fo},children:[`範囲表：`,mo(to.range2027,`2027年1月1日からの範囲表（PDF）`),`、`,mo(to.range2018,`2026年12月31日までの範囲表（PDF）`),`（どちらも`,mo(to.grade,`公式サイトの準1級のページ`),`から）`]})]}),(0,Z.jsxs)(po,{title:`学習時間の目安（合格者の体験記から）`,children:[ao.map((e,t)=>(0,Z.jsx)(`p`,{style:{fontSize:`0.85rem`,lineHeight:1.7,margin:`0 0 0.75rem`},children:e},t)),oo.map(e=>(0,Z.jsxs)(`div`,{style:{padding:`0.5rem 0`,borderTop:`1px solid var(--border)`},children:[(0,Z.jsx)(`div`,{style:{fontSize:`0.9rem`,fontWeight:700},children:e.hours}),(0,Z.jsxs)(`div`,{style:{fontSize:`0.8rem`,color:fo,lineHeight:1.6},children:[e.who,`（`,mo(e.href,e.source),`）`]})]},e.href))]}),(0,Z.jsx)(po,{title:`学習の進め方`,children:so.map((e,t)=>(0,Z.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,marginBottom:`1rem`},children:[(0,Z.jsx)(`div`,{style:{flexShrink:0,width:32,height:32,borderRadius:`50%`,background:`var(--primary)`,color:`white`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`0.8rem`,fontWeight:700},children:t+1}),(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`div`,{style:{fontWeight:700,fontSize:`0.9rem`,marginBottom:`0.25rem`},children:e.title}),(0,Z.jsx)(`div`,{style:{fontSize:`0.85rem`,lineHeight:1.7},children:e.body})]})]},e.title))}),(0,Z.jsx)(po,{title:`本`,children:co.map(e=>(0,Z.jsxs)(`div`,{style:{padding:`0.6rem 0`,borderBottom:`1px solid var(--border)`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,alignItems:`baseline`,gap:`0.5rem`,marginBottom:`0.25rem`},children:[(0,Z.jsx)(`span`,{className:`stat-badge`,style:{flexShrink:0,background:e.tag===`公式`?`var(--primary)`:`var(--bg-warm)`,color:e.tag===`公式`?`white`:`var(--text)`,fontSize:`0.65rem`},children:e.tag}),(0,Z.jsx)(`span`,{style:{fontSize:`0.88rem`,fontWeight:700},children:e.title})]}),(0,Z.jsx)(`div`,{style:{fontSize:`0.82rem`,color:fo,lineHeight:1.6},children:e.desc})]},e.title))}),(0,Z.jsx)(po,{title:`無料で使える学習の助け`,children:lo.map(e=>(0,Z.jsxs)(`div`,{style:{padding:`0.6rem 0`,borderBottom:`1px solid var(--border)`},children:[(0,Z.jsxs)(`div`,{style:{fontSize:`0.88rem`,fontWeight:700},children:[e.name,(0,Z.jsxs)(`span`,{style:{fontWeight:400,fontSize:`0.75rem`,color:fo},children:[`（`,e.type,`）`]})]}),(0,Z.jsx)(`div`,{style:{fontSize:`0.82rem`,color:fo,lineHeight:1.6,marginTop:`0.15rem`},children:e.desc})]},e.name))}),(0,Z.jsxs)(po,{title:`本番に向けて`,children:[uo.map(e=>(0,Z.jsxs)(`div`,{style:{padding:`0.5rem 0`,borderBottom:`1px solid var(--border)`},children:[(0,Z.jsx)(`div`,{style:{fontSize:`0.88rem`,fontWeight:700,marginBottom:`0.15rem`},children:e.title}),(0,Z.jsx)(`div`,{style:{fontSize:`0.85rem`,lineHeight:1.7},children:e.body})]},e.title)),(0,Z.jsxs)(`div`,{style:{marginTop:`0.75rem`,padding:`0.6rem 0.8rem`,background:`var(--bg-warm)`,borderRadius:8,fontSize:`0.82rem`,display:`flex`,gap:`0.5rem`,lineHeight:1.6},children:[(0,Z.jsx)(sa,{size:14,style:{flexShrink:0,marginTop:3}}),(0,Z.jsx)(`span`,{children:`このサイトのモジュールは出題範囲に沿って並んでいます。各モジュールのクイズと章のまとめテストで、理解を確かめながら進めてください。`})]})]})]}),go=({title:e,draw:t,renderContent:r,renderInline:a,onOpenModule:o,onFinish:s,best:c,accent:l})=>{let[u,d]=(0,b.useState)(t),[f,p]=(0,b.useState)(0),[m,h]=(0,b.useState)(null),[g,_]=(0,b.useState)([]),[v,y]=(0,b.useState)(!1),ee=(0,b.useRef)(null),[te,x]=(0,b.useState)(0);(0,b.useEffect)(()=>{if(te===0)return;let e=ee.current;if(!e)return;let t=e.getBoundingClientRect().top;(t<0||t>window.innerHeight*.4)&&window.scrollTo({top:window.scrollY+t-12,behavior:`instant`})},[te]);let S=()=>x(e=>e+1),ne=()=>{d(t()),p(0),h(null),_([]),y(!1),S()},re=()=>{let e=u[f],t=[...g,{moduleId:e.moduleId,moduleTitle:e.moduleTitle,correct:m===e.q.correctAnswer}];_(t),f+1<u.length?(p(f+1),h(null)):(y(!0),s?.(t.filter(e=>e.correct).length,t.length)),S()};if(v){let t=g.filter(e=>e.correct).length,n={};g.forEach(e=>{n[e.moduleId]||(n[e.moduleId]={title:e.moduleTitle,correct:0,total:0}),n[e.moduleId].total++,e.correct&&n[e.moduleId].correct++});let r=Object.entries(n).filter(([,e])=>e.correct<e.total);return(0,Z.jsxs)(`div`,{ref:ee,children:[(0,Z.jsxs)(`div`,{className:`card`,style:{textAlign:`center`},children:[(0,Z.jsxs)(`div`,{style:{fontSize:`2.5rem`,fontWeight:900,color:l??`var(--primary)`},children:[t,` `,(0,Z.jsxs)(`span`,{style:{fontSize:`1rem`,color:`var(--text-muted)`},children:[`/ `,g.length,` 問正解`]})]}),(0,Z.jsx)(`p`,{style:{color:`var(--text-muted)`,fontSize:`0.85rem`,margin:`0.25rem 0 0`},children:e}),c&&(0,Z.jsxs)(`p`,{style:{color:`var(--text-muted)`,fontSize:`0.8rem`,margin:`0.25rem 0 0`},children:[`これまでの最高：`,c.score,`/`,c.total]})]}),(0,Z.jsxs)(`div`,{className:`card`,children:[(0,Z.jsx)(`h3`,{style:{margin:`0 0 1rem`,fontSize:`1rem`},children:`モジュール別の結果`}),Object.entries(n).map(([e,t])=>(0,Z.jsxs)(`div`,{className:`rq-result-row`,children:[(0,Z.jsx)(`span`,{className:`rq-result-dot ${t.correct===t.total?`ok`:`ng`}`}),(0,Z.jsx)(`span`,{style:{flex:1,fontSize:`0.85rem`},children:a(t.title)}),(0,Z.jsxs)(`span`,{style:{fontSize:`0.8rem`,color:t.correct===t.total?`#16a34a`:`#dc2626`,fontWeight:700},children:[t.correct,`/`,t.total]})]},e)),r.length>0&&(0,Z.jsxs)(`div`,{style:{marginTop:`1.25rem`},children:[(0,Z.jsx)(`p`,{style:{fontSize:`0.8rem`,fontWeight:700,color:`var(--text-muted)`,margin:`0 0 0.5rem`},children:`間違えた問題のモジュールを読み直す：`}),(0,Z.jsx)(`div`,{className:`links-row`,children:r.map(([e,t])=>(0,Z.jsxs)(`button`,{className:`btn-link`,onClick:()=>o(e),children:[a(t.title),` `,(0,Z.jsx)(ta,{size:12})]},e))})]})]}),(0,Z.jsxs)(`button`,{className:`btn`,onClick:ne,style:{marginTop:`0.5rem`},children:[(0,Z.jsx)(ya,{size:16}),` 別の問題でもう一度`]})]})}let C=u[f];if(!C)return null;let w=m!==null&&m===C.q.correctAnswer;return(0,Z.jsxs)(`div`,{ref:ee,className:`card`,style:{border:`1px solid var(--border)`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`1rem`,gap:`0.5rem`},children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h3`,{style:{margin:0,fontSize:`1.1rem`},children:e}),(0,Z.jsx)(`span`,{style:{fontSize:`0.7rem`,color:`var(--text-muted)`,fontWeight:600},children:a(C.moduleTitle)})]}),(0,Z.jsxs)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,flex:`none`},children:[f+1,` / `,u.length]})]}),(0,Z.jsx)(`div`,{style:{marginBottom:`1.25rem`,fontSize:`1rem`,fontWeight:600,lineHeight:1.6},children:r(C.q.question)}),(0,Z.jsx)(`div`,{className:`quiz-options`,children:C.q.options.map((e,t)=>(0,Z.jsxs)(`button`,{className:`btn`,style:{background:m===t?t===C.q.correctAnswer?`#166534`:`#b91c1c`:`var(--card-bg)`,color:m===t?`white`:`var(--text)`,justifyContent:`space-between`,border:m===t?`none`:`1px solid var(--border)`,textAlign:`left`,padding:`0.75rem 1rem`,boxShadow:`none`,fontWeight:500,fontSize:`0.9rem`},onClick:()=>{m===null&&h(t)},children:[(0,Z.jsx)(`div`,{style:{flex:1},children:r(e)}),m===t&&(t===C.q.correctAnswer?(0,Z.jsx)(sa,{size:18}):(0,Z.jsx)(la,{size:18}))]},`mq-${f}-${t}`))}),(0,Z.jsx)(n,{children:m!==null&&(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},style:{marginTop:`1.5rem`,padding:`1rem`,background:`var(--bg-warm)`,borderRadius:`0.5rem`,border:`1px solid var(--border)`},children:[(0,Z.jsxs)(`div`,{style:{margin:0,fontSize:`0.85rem`,lineHeight:1.6},children:[(0,Z.jsx)(`strong`,{style:{color:w?`#166534`:`#b91c1c`},children:w?`正解！`:`不正解...`}),(0,Z.jsx)(`br`,{}),r(C.q.explanation)]}),(0,Z.jsxs)(`button`,{className:`btn`,style:{marginTop:`1rem`,width:`auto`,padding:`0.5rem 1rem`},onClick:re,children:[f+1<u.length?`次の問題へ`:`結果を見る`,` `,(0,Z.jsx)(ta,{size:16})]})]})})]})};function _o(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var vo=[{title:`1. 確率分布の選び方`,lead:`「どんな現象か」から、当てはめる確率分布を選びます。`,head:[`状況`,`使う分布`],rows:[[`n 回の独立な試行での成功回数`,`二項分布`,`1.6-binomial`],[`有限個の中から戻さずに取り出したときの当たりの数`,`超幾何分布`,`1.6-binomial`],[`一定の時間・範囲に起きる稀な出来事の件数`,`ポアソン分布`,`1.7-poisson`],[`初めて成功するまでの試行回数`,`幾何分布`,`1.7b-geometric-multinomial`],[`r 回成功するまでの試行回数`,`負の二項分布`,`1.7b-geometric-multinomial`],[`結果が3種類以上あるときの、それぞれの回数`,`多項分布`,`1.7b-geometric-multinomial`],[`出来事が起きるまでの待ち時間`,`指数分布`,`1.8-continuous`],[`待ち時間をいくつか足したもの`,`ガンマ分布`,`1.8-continuous`],[`0から1の間の割合（成功確率の事前分布など）`,`ベータ分布`,`1.8b-ratio-lognormal-cauchy`],[`正の値で、右に裾が長い量（所得など）`,`対数正規分布`,`1.8b-ratio-lognormal-cauchy`],[`多数の独立な要因が足し合わさった量`,`正規分布`,`1.10-normal-dist`]]},{title:`2. 統計量が従う分布`,lead:`推定・検定で使う統計量が、どの分布に従うかの早見表です。`,head:[`統計量`,`従う分布`],rows:[[`母分散が分かっているときの標本平均（標準化したもの）`,`標準正規分布（z）`,`1.12-sampling`],[`母分散が分からないときの標本平均（標準化したもの）`,`t 分布`,`1.12-sampling`],[`標本分散、適合度・独立性の検定の統計量`,`χ² 分布`,`1.12-sampling`],[`2つの標本分散の比、分散分析の統計量`,`F 分布`,`1.12b-f-noncentral`]]},{title:`3. 検定の選び方`,lead:`「何を確かめたいか」から検定を選びます。`,head:[`確かめたいこと`,`使う検定`],rows:[[`1群の平均が基準値と違うか（分散は未知）`,`1標本 t 検定`,`1.20-testing-applied`],[`独立な2群の平均の差`,`2標本 t 検定`,`1.20-testing-applied`],[`対応のある2群の差（同じ対象の前後など）`,`対応のある t 検定`,`1.20-testing-applied`],[`3群以上の平均の差`,`分散分析（ANOVA）`,`1.21-anova`],[`2つの要因の効果と、組み合わせで効果が変わるか`,`二元配置分散分析`,`1.21c-two-way-anova`],[`正規分布を仮定できない2群の比較`,`ウィルコクソン順位和検定`,`1.20c-rank-tests`],[`正規分布を仮定できない3群以上の比較`,`クラスカル・ウォリス検定`,`1.20c-rank-tests`],[`2つの量的変数に相関があるか`,`母相関係数の検定`,`1.20-testing-applied`],[`観測度数が理論の分布に合うか`,`適合度検定（χ²）`,`1.20-testing-applied`],[`比率や件数が基準の値と違うか、2つの比率に差があるか`,`母比率の検定、ポアソン分布の検定`,`1.20d-proportion-poisson`],[`2つのカテゴリ変数が独立か`,`独立性の検定（χ²）`,`3.4-contingency`],[`2×2 の表で、度数が小さいとき`,`フィッシャーの正確検定`,`3.4-contingency`]]},{title:`4. 区間推定の選び方`,lead:`値そのものではなく、「どの範囲にありそうか」を示したいときです。`,head:[`知りたい範囲`,`使う方法`],rows:[[`母平均`,`母平均の信頼区間（z、t）`,`1.16-ci`],[`母比率、母分散`,`母比率と母分散の信頼区間`,`1.16b-ci-proportion-variance`],[`2群の平均の差（独立・対応あり）`,`2標本の平均の差の信頼区間`,`1.17-ci-advanced`],[`2群の比率の差・分散の比、「最低でも」を言う片側の限界`,`比率の差・分散の比の信頼区間、片側信頼限界`,`1.17b-ci-ratio-onesided`]]},{title:`5. 回帰と多変量解析の選び方`,lead:`「何をしたいか」から手法を選びます。`,head:[`したいこと`,`使う手法`],rows:[[`量的な結果を、複数の変数から予測する`,`重回帰分析`,`2.1-regression`],[`2値（合否・有無など）の結果を予測する`,`ロジスティック回帰`,`2.6-glm`],[`件数を、複数の変数から予測する`,`ポアソン回帰`,`2.6-glm`],[`回帰に入れる変数を選ぶ`,`自由度調整済み決定係数・AIC・変数増加法`,`2.1c-model-evaluation`],[`予測に強いモデルを選ぶ`,`AIC（KL情報量）`,`1.23-model-selection`],[`効いている変数を当てる・予測誤差を直接測る`,`BIC・クロスバリデーション`,`1.23b-bic-cv`],[`多数の変数を少数の軸に要約する`,`主成分分析`,`2.2-pca`],[`観測変数の背後にある潜在因子を探る`,`因子分析`,`2.4-factor`],[`2組の変数群どうしの関係を調べる`,`正準相関分析`,`2.7b-cca-sem`],[`ラベルなしで、似たものどうしをグループに分ける`,`クラスター分析`,`2.5-clustering`],[`既知のグループのどれに入るかを分類する`,`判別分析`,`2.3-discriminant`],[`群ごとに広がりが違う、または3群以上のグループに分類する`,`2次判別分析、正準判別分析`,`2.3b-qda-canonical`]]},{title:`6. 特殊な形のデータ`,lead:`データの形そのものに合わせて手法を選ぶ場合です。`,head:[`データの形`,`使う手法`],rows:[[`「イベントが起きるまでの時間」で、途中で観察が終わった人がいる`,`カプラン・マイヤー法、Cox 比例ハザードモデル`,`3.5-survival`],[`時間の順に並んだデータの予測`,`ARIMA モデル`,`3.2-timeseries`],[`一部の値が欠けているデータでの推定`,`EM アルゴリズム`,`3.6b-missing-em`],[`観察データから、原因の効果（因果効果）を求めたい`,`因果グラフ（DAG）・バックドア基準`,`3.7-causal`]]}];function yo(e){let t=e=>`<th style="text-align:left;padding:8px 10px;background:#eff6ff;border:1px solid #bfdbfe;font-size:0.9rem;color:#1e3a8a">${e}</th>`,n=(e,t)=>`<td style="padding:8px 10px;border:1px solid #e5e7eb;font-size:0.9rem;color:#444;vertical-align:top${t?`;width:`+t:``}">${e}</td>`,r=(t,n)=>`<a href="${e}/${t}/" style="color:#2563eb;text-decoration:underline;text-underline-offset:2px">${n}</a>`;return`<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${e}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:20px">検定・分布の使い分けガイド</h1>
  <p style="color:#555;margin-bottom:8px">「このデータ、この問いには、どの分布・検定・手法を使えばいいのか」を、状況から逆引きできる早見表です。</p>
  <p style="color:#555;margin-bottom:24px">右の列の手法名を押すと、それを詳しく学べるモジュールに移ります。</p>
  ${vo.map(e=>`
  <h2 style="font-size:1.2rem;font-weight:700;margin:24px 0 8px">${e.title}</h2>
  <p style="color:#444;margin-bottom:4px">${e.lead}</p>
  <table style="border-collapse:collapse;width:100%;margin:8px 0 20px"><thead><tr>${t(e.head[0])}${t(e.head[1])}</tr></thead><tbody>
  ${e.rows.map(([e,t,i])=>`<tr>${n(e,`55%`)}${n(r(i,t))}</tr>`).join(`
  `)}
  </tbody></table>`).join(`
`)}
  <p style="margin-top:8px;font-size:0.85rem;color:#888">※ 早見表は典型的な対応を示すものです。実際には、前提条件（独立性・等分散・正規性など）を満たしているかの確認が必要です。</p>
  <p style="margin-top:16px"><a href="${e}/" style="color:#2563eb">← ホームへ戻る</a></p>
</article>`}var bo=`stats-pre1-progress`,xo=`stats-pre1-theme`;function So(){try{let e=localStorage.getItem(xo);return e===`dark`||e===`light`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}catch{return`light`}}function Co(e){try{localStorage.setItem(xo,e)}catch{}}function wo(){try{return JSON.parse(localStorage.getItem(bo)||`{}`)}catch{return{}}}function To(e){localStorage.setItem(bo,JSON.stringify(e))}var Eo=`stats-pre1-chapter-tests-v4`,Do=10,Oo=20;function ko(){try{return JSON.parse(localStorage.getItem(Eo)||`{}`)}catch{return{}}}function Ao(e){try{localStorage.setItem(Eo,JSON.stringify(e))}catch{}}function jo(e){let t=Y.filter(t=>t.chapter===e),n=(e,t)=>({q:t,moduleId:e.id,moduleTitle:e.title}),r=_o(t).slice(0,Do).map(e=>n(e,e.quiz[Math.floor(Math.random()*e.quiz.length)])),i=new Set(r.map(e=>e.q)),a=_o(t.flatMap(e=>e.quiz.filter(e=>!i.has(e)).map(t=>n(e,t)))).slice(0,Math.max(0,Do-r.length));return _o([...r,...a])}function Mo(){return _o(Y).slice(0,Oo).map(e=>({q:e.quiz[Math.floor(Math.random()*e.quiz.length)],moduleId:e.id,moduleTitle:e.title}))}function No(e){let t=[],n=[],r=null;for(let i of e.split(`
`)){let e=i.trim();!r&&e.startsWith(`🔍 `)?(n.length&&t.push({aside:!1,body:n.join(`
`)}),n=[],r={title:e.slice(3).replace(/\*\*/g,``).trim(),lines:[]}):r&&e===`🔍/`?(t.push({aside:!0,title:r.title,body:r.lines.join(`
`)}),r=null):r?r.lines.push(i):n.push(i)}return r&&t.push({aside:!0,title:r.title,body:r.lines.join(`
`)}),n.length&&t.push({aside:!1,body:n.join(`
`)}),t}function Po(){let[e,t]=(0,b.useState)(null),[r,a]=(0,b.useState)(`dashboard`),[o,s]=(0,b.useState)(``),[c,l]=(0,b.useState)(!1),[u,d]=(0,b.useState)(wo),[f,p]=(0,b.useState)(So);(0,b.useEffect)(()=>{document.documentElement.setAttribute(`data-theme`,f),Co(f)},[f]);let m=(0,b.useCallback)(()=>p(e=>e===`light`?`dark`:`light`),[]),[h,g]=(0,b.useState)(0),[_,v]=(0,b.useState)(null),[y,ee]=(0,b.useState)(ko),te=(0,b.useCallback)((e,t,n)=>{let r=ko(),i=r[e];if(i&&i.score/i.total>=t/n)return;let a={...r,[e]:{score:t,total:n,completedAt:new Date().toLocaleDateString(`ja-JP`)}};Ao(a),ee(a)},[]),x=(0,b.useCallback)(e=>{let n=window.location.pathname.startsWith(`/stats-pre1/`)?`/stats-pre1`:``,r=e?`${n}/${e}/`:`${n}/`;window.history.pushState(null,``,r),e?(t(e),a(`dashboard`)):(t(null),a(`dashboard`)),l(!1),window.scrollTo({top:0,behavior:`instant`})},[]),S=(0,b.useCallback)(e=>{t(null),a(e);let n=window.location.pathname.startsWith(`/stats-pre1/`)?`/stats-pre1`:``,r=e===`dashboard`?`${n}/`:`${n}/${e}/`;window.history.pushState(null,``,r),window.scrollTo({top:0,behavior:`instant`})},[]),ne=(0,b.useCallback)(()=>{g(e=>e+1),S(`randomquiz`)},[S]),re=(0,b.useCallback)(e=>{t(null),v(e),a(`chaptertest`),g(e=>e+1);let n=window.location.pathname.startsWith(`/stats-pre1/`)?`/stats-pre1`:``;window.history.pushState(null,``,`${n}/chapter-${e}-test/`),document.title=`第${e}章のまとめテスト（${zi[e]}） | 統計検定 準1級`,window.scrollTo({top:0,behavior:`instant`})},[]),C=(0,b.useCallback)((e,t,n)=>{l(!0);let r={score:t,total:n,completedAt:new Date().toLocaleDateString(`ja-JP`)},i={...wo(),[e]:r};To(i),d(i)},[]);(0,b.useEffect)(()=>{let e=()=>{let e=window.location.pathname.split(`/`).filter(Boolean),n=e[e.length-1],r=[`glossary`,`cheatsheet`,`privacy`,`about`,`guide`,`usecase`,`randomquiz`].includes(n||``),i=(n||``).match(/^chapter-(\d+)-test$/);if(i&&zi[Number(i[1])]){let e=Number(i[1]);t(null),v(e),a(`chaptertest`),document.title=`第${e}章のまとめテスト（${zi[e]}） | 統計検定 準1級`}else if(r)a(n),t(null),n===`privacy`?document.title=`プライバシーポリシー | 統計検定 準1級 学習リファレンス`:n===`about`?document.title=`サイトについて | 統計検定 準1級 学習リファレンス`:n===`guide`?document.title=`試験ガイド | 統計検定 準1級 学習リファレンス`:n===`usecase`?document.title=`検定・分布の使い分けガイド | 統計検定 準1級 学習リファレンス`:n===`randomquiz`&&(document.title=`全範囲クイズ | 統計検定 準1級 学習リファレンス`);else if(n&&n!==`stats-pre1`){let e=Y.find(e=>e.id===n);e?(t(e.id),a(`dashboard`),document.title=`${e.title} | 統計検定 準1級`):(t(null),a(`dashboard`))}else t(null),a(`dashboard`),document.title=`統計検定 準1級 学習リファレンス`};return e(),window.addEventListener(`popstate`,e),()=>window.removeEventListener(`popstate`,e)},[]);let w=(0,b.useCallback)(e=>{function t(e){return(0,Z.jsx)(Z.Fragment,{children:e.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$|\*\*[\s\S]*?\*\*|\[\[term:.*?\]\][\s\S]*?\[\[\/term\]\]|\[\[translate:.*?\]\][\s\S]*?\[\[\/translate\]\]|\[\[darts\]\]|\[\[practical:.*?\]\][\s\S]*?\[\[\/practical\]\]|\[\[think:.*?\]\][\s\S]*?\[\[\/think\]\]|\[\[conjugate\]\]|\[\[hierarchy\]\]|\[\[venn-inclusion\]\]|\[\[venn-conditional\]\]|\[\[total-probability\]\]|\[\[ci-coverage\]\]|\[\[cov-quadrants\]\]|\[\[cdf-pdf\]\]|\[\[f-[a-z0-9-]+\]\]|\[\[resid-steps\]\]|\[\[power-curve\]\]|\[\[markov-chain\]\]|\[\[logistic-sigmoid\]\]|\[\[interactive:.*?\]\]|\[\[regularization-card\]\]|\[\[pvalue-table\]\]|\[\[anova-table\]\]|\[\[type-error-table\]\]|\[\[confusion-matrix\]\]|\[\[pca-vs-fa-table\]\]|\[\[conjugate-table\]\]|\[[^\]\n]+\]\([^)\n]+\))/g).map((e,n)=>{if(!e)return null;let r=`inline-${n}`;if(e.startsWith(`$$`)&&e.endsWith(`$$`))return(0,Z.jsx)(Ja,{formula:e.slice(2,-2),block:!0},r);if(e.startsWith(`$`)&&e.endsWith(`$`))return(0,Z.jsx)(Ja,{formula:e.slice(1,-1),wrap:!0},r);if(e.startsWith(`**`)&&e.endsWith(`**`))return(0,Z.jsx)(`strong`,{children:t(e.slice(2,-2))},r);{let n=e.match(/^\[([^\]\n]+)\]\(([^)\n]+)\)$/);if(n){let[,e,i]=n;return(0,Z.jsx)(`a`,{href:i,.../^https?:\/\//.test(i)?{target:`_blank`,rel:`noopener noreferrer`}:{},children:t(e)},r)}}if(e.startsWith(`[[term:`)){let n=e.match(/\[\[term:(.*?)\]\]/),i=e.match(/\]\]([\s\S]*?)\[\[\/term\]\]/);if(n&&i)return(0,Z.jsx)(Xa,{termId:n[1],onNavigate:x,renderMath:t,children:i[1]},r)}if(e.startsWith(`[[translate:`)){let n=e.match(/\[\[translate:(.*?)\]\]/),i=e.match(/\]\]([\s\S]*?)\[\[\/translate\]\]/);if(n&&i)return(0,Z.jsxs)(`span`,{className:`formula-wrapper`,children:[t(i[1]),(0,Z.jsx)(`span`,{className:`formula-translation`,children:n[1]})]},r)}if(e===`[[darts]]`)return(0,Z.jsxs)(`div`,{className:`darts-container`,children:[(0,Z.jsxs)(`div`,{className:`dart-target`,children:[(0,Z.jsx)(xa,{size:32,color:`#22c55e`,className:`target-svg`}),(0,Z.jsx)(`div`,{className:`dart-label`,children:`不偏性あり`}),(0,Z.jsx)(`div`,{className:`dart-desc`,children:`中心が真値を射抜いている`})]}),(0,Z.jsxs)(`div`,{className:`dart-target`,children:[(0,Z.jsx)(xa,{size:32,color:`#3b82f6`,className:`target-svg`}),(0,Z.jsx)(`div`,{className:`dart-label`,children:`一致性あり`}),(0,Z.jsx)(`div`,{className:`dart-desc`,children:`n増で一点に集中する`})]})]},r);if(e===`[[conjugate]]`)return(0,Z.jsxs)(`div`,{className:`conjugate-card`,children:[(0,Z.jsxs)(`div`,{className:`pair-row`,children:[(0,Z.jsxs)(`div`,{className:`dist-box`,children:[(0,Z.jsx)(`strong`,{children:`二項分布`}),(0,Z.jsx)(`br`,{}),(0,Z.jsx)(`small`,{children:`成功確率 p`})]}),(0,Z.jsxs)(`div`,{className:`update-arrow`,children:[(0,Z.jsx)(ta,{size:16}),(0,Z.jsx)(`span`,{children:`共役`})]}),(0,Z.jsxs)(`div`,{className:`dist-box`,children:[(0,Z.jsx)(`strong`,{children:`ベータ分布`}),(0,Z.jsx)(`br`,{}),(0,Z.jsx)(`small`,{children:`形状 α, β`})]})]}),(0,Z.jsxs)(`div`,{className:`update-arrow`,style:{margin:`8px 0`},children:[(0,Z.jsx)(ea,{size:16}),(0,Z.jsx)(`span`,{children:`更新`})]}),(0,Z.jsx)(`div`,{style:{textAlign:`center`,fontSize:`0.85rem`,color:`var(--primary)`,fontWeight:800},children:`α' = α + 成功数 , β' = β + 失敗数`})]},r);if(e===`[[hierarchy]]`)return(0,Z.jsx)(`div`,{className:`matryoshka-container`,children:(0,Z.jsxs)(`div`,{className:`shell shell-outer`,children:[(0,Z.jsx)(`span`,{className:`shell-label`,children:`集団の差 (学校)`}),(0,Z.jsxs)(`div`,{className:`shell shell-mid`,children:[(0,Z.jsx)(`span`,{className:`shell-label`,children:`個人の差 (クラス)`}),(0,Z.jsx)(`div`,{className:`shell shell-inner`,children:`データ`})]})]})},r);if(e===`[[venn-inclusion]]`)return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 340 200`,role:`img`,"aria-label":`包除原理のベン図：A と B の重なりを一度だけ引く`,className:`venn-svg`,children:[(0,Z.jsx)(`circle`,{cx:`132`,cy:`92`,r:`78`,fill:`#4338ca`,fillOpacity:.22,stroke:`#4338ca`,strokeWidth:1.5}),(0,Z.jsx)(`circle`,{cx:`208`,cy:`92`,r:`78`,fill:`#d97706`,fillOpacity:.22,stroke:`#d97706`,strokeWidth:1.5}),(0,Z.jsx)(`text`,{x:`94`,y:`99`,textAnchor:`middle`,fontSize:22,fontWeight:700,fill:`#3730a3`,children:`A`}),(0,Z.jsx)(`text`,{x:`246`,y:`99`,textAnchor:`middle`,fontSize:22,fontWeight:700,fill:`#b45309`,children:`B`}),(0,Z.jsx)(`text`,{x:`170`,y:`99`,textAnchor:`middle`,fontSize:13,fontWeight:700,fill:`#1f2937`,children:`A∩B`})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`和事象 A∪B は、重なり A∩B を一度だけ引く：P(A∪B) = P(A) + P(B) − P(A∩B)。単純に足すと、重なり部分を二重に数えてしまうため。`})]},r);if(e===`[[venn-conditional]]`)return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 340 200`,role:`img`,"aria-label":`条件付き確率：A が起きた世界の中での B の割合`,className:`venn-svg`,children:[(0,Z.jsx)(`rect`,{x:`6`,y:`6`,width:`328`,height:`188`,rx:`8`,fill:`#f3f4f6`,stroke:`#d1d5db`,strokeWidth:1}),(0,Z.jsx)(`text`,{x:`20`,y:`26`,fontSize:12,fill:`#6b7280`,children:`Ω`}),(0,Z.jsx)(`circle`,{cx:`140`,cy:`104`,r:`68`,fill:`#4338ca`,fillOpacity:.16,stroke:`#4338ca`,strokeWidth:3}),(0,Z.jsx)(`circle`,{cx:`205`,cy:`104`,r:`68`,fill:`#d97706`,fillOpacity:.16,stroke:`#d97706`,strokeWidth:1.2}),(0,Z.jsx)(`text`,{x:`104`,y:`110`,textAnchor:`middle`,fontSize:22,fontWeight:700,fill:`#3730a3`,children:`A`}),(0,Z.jsx)(`text`,{x:`242`,y:`110`,textAnchor:`middle`,fontSize:20,fontWeight:700,fill:`#b45309`,children:`B`}),(0,Z.jsx)(`text`,{x:`172`,y:`110`,textAnchor:`middle`,fontSize:12,fontWeight:700,fill:`#1f2937`,children:`A∩B`})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`条件付き確率 P(B∣A) = P(A∩B) / P(A)。A が起きたとわかった時点で、考える世界は A の中（太線）だけ。その中で B にも入っている割合が P(B∣A)。`})]},r);if(e===`[[total-probability]]`)return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 360 200`,role:`img`,"aria-label":`全確率の定理：原因 B1 B2 B3 ごとの寄与を足す`,className:`venn-svg`,children:[(0,Z.jsx)(`rect`,{x:`10`,y:`22`,width:`340`,height:`150`,fill:`#ffffff`,stroke:`#9ca3af`,strokeWidth:1}),(0,Z.jsx)(`line`,{x1:`158`,y1:`22`,x2:`158`,y2:`172`,stroke:`#9ca3af`,strokeWidth:1}),(0,Z.jsx)(`line`,{x1:`262`,y1:`22`,x2:`262`,y2:`172`,stroke:`#9ca3af`,strokeWidth:1}),(0,Z.jsx)(`rect`,{x:`10`,y:`120`,width:`148`,height:`52`,fill:`#4338ca`,fillOpacity:.3}),(0,Z.jsx)(`rect`,{x:`158`,y:`92`,width:`104`,height:`80`,fill:`#4338ca`,fillOpacity:.3}),(0,Z.jsx)(`rect`,{x:`262`,y:`146`,width:`88`,height:`26`,fill:`#4338ca`,fillOpacity:.3}),(0,Z.jsx)(`text`,{x:`84`,y:`40`,textAnchor:`middle`,fontSize:13,fontWeight:700,fill:`#374151`,children:`B₁`}),(0,Z.jsx)(`text`,{x:`210`,y:`40`,textAnchor:`middle`,fontSize:13,fontWeight:700,fill:`#374151`,children:`B₂`}),(0,Z.jsx)(`text`,{x:`306`,y:`40`,textAnchor:`middle`,fontSize:13,fontWeight:700,fill:`#374151`,children:`B₃`}),(0,Z.jsx)(`text`,{x:`84`,y:`150`,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#312e81`,children:`A∩B₁`}),(0,Z.jsx)(`text`,{x:`210`,y:`136`,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#312e81`,children:`A∩B₂`}),(0,Z.jsx)(`text`,{x:`306`,y:`162`,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#312e81`,children:`A∩B₃`})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`全確率の定理 P(A) = Σ P(A∣Bᵢ)·P(Bᵢ)。全体 Ω を排反な原因 B₁,B₂,B₃ … に分け、各原因の中で A が起きる量（青）を足し合わせると P(A) になる。列の幅が P(Bᵢ)、青い高さが P(A∣Bᵢ) のイメージ。`})]},r);if(/^\[\[f-[a-z0-9-]+\]\]$/.test(e)&&Ri[e.slice(2,-2)])return(0,Z.jsx)(`div`,{dangerouslySetInnerHTML:{__html:Ri[e.slice(2,-2)]()}},r);if(e===`[[cdf-pdf]]`)return(0,Z.jsx)(`div`,{dangerouslySetInnerHTML:{__html:pe()}},r);if(e===`[[cov-quadrants]]`)return(0,Z.jsx)(`div`,{dangerouslySetInnerHTML:{__html:se()}},r);if(e===`[[resid-steps]]`)return(0,Z.jsx)(`div`,{dangerouslySetInnerHTML:{__html:ce()}},r);if(e===`[[ci-coverage]]`){let e=[[150,214],[138,202],[160,226],[148,210],[134,198],[168,230],[120,168],[156,220],[142,206],[164,228],[130,194],[152,216],[146,208],[170,232],[136,200],[158,222],[144,204],[162,226],[140,202],[154,218]];return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 360 220`,role:`img`,"aria-label":`信頼区間の被覆：別々の標本から作った95%信頼区間と、固定された真の値θ。約95%が真値をまたぐ`,className:`venn-svg ci-svg`,children:[(0,Z.jsx)(`line`,{x1:182,y1:22,x2:182,y2:210,stroke:`#dc2626`,strokeWidth:1.5,strokeDasharray:`4 3`}),(0,Z.jsx)(`text`,{x:182,y:15,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#b91c1c`,children:`θ（真の値・固定）`}),e.map(([e,t],n)=>{let r=30+n*9,i=e<=182&&182<=t?`#4338ca`:`#dc2626`,a=(e+t)/2;return(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`line`,{x1:e,y1:r,x2:t,y2:r,stroke:i,strokeWidth:2}),(0,Z.jsx)(`line`,{x1:e,y1:r-3,x2:e,y2:r+3,stroke:i,strokeWidth:2}),(0,Z.jsx)(`line`,{x1:t,y1:r-3,x2:t,y2:r+3,stroke:i,strokeWidth:2}),(0,Z.jsx)(`circle`,{cx:a,cy:r,r:1.7,fill:i})]},n)})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`各横線は、別々の標本から作った95%信頼区間（中央の点が標本平均 x̄）。真の値 θ は1つに決まっていて動かない（赤い縦線）。標本ごとに区間のほうが左右に揺れる。この手順をくり返すと約95%の区間が θ をまたぐ（青）が、たまに外す（赤）。「95%」はこの手順の長期的な成功率であって、ある1つの区間に θ が入る確率ではない。`})]},r)}if(e===`[[power-curve]]`){let e=(e,t)=>190-120*Math.exp(-.5*((e-t)/34)**2),t=(t,n,r)=>{let i=``;for(let a=n;a<=r;a+=3)i+=`${a},${e(a,t).toFixed(1)} `;return i.trim()},n=(t,n,r)=>{let i=`${n},190 `;for(let a=n;a<=r;a+=3)i+=`${a},${e(a,t).toFixed(1)} `;return i+`${r},190`};return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 420 214`,role:`img`,"aria-label":`検定の2分布図：H0とH1の重なりに第1種の過誤α・第2種の過誤β・検出力1−βを示す`,className:`venn-svg ci-svg`,children:[(0,Z.jsx)(`line`,{x1:48,y1:190,x2:372,y2:190,stroke:`#9ca3af`,strokeWidth:1}),(0,Z.jsx)(`polygon`,{points:n(235,206,360),fill:`#16a34a`,fillOpacity:.16}),(0,Z.jsx)(`polygon`,{points:n(235,140,206),fill:`#6b7280`,fillOpacity:.3}),(0,Z.jsx)(`polygon`,{points:n(150,206,290),fill:`#dc2626`,fillOpacity:.32}),(0,Z.jsx)(`polyline`,{points:t(150,52,300),fill:`none`,stroke:`#4338ca`,strokeWidth:2}),(0,Z.jsx)(`polyline`,{points:t(235,130,360),fill:`none`,stroke:`#0f766e`,strokeWidth:2}),(0,Z.jsx)(`line`,{x1:206,y1:52,x2:206,y2:190,stroke:`#111827`,strokeWidth:1.2,strokeDasharray:`4 3`}),(0,Z.jsxs)(`text`,{x:150,y:205,textAnchor:`middle`,fontSize:14.7,fill:`#3730a3`,children:[`μ`,(0,Z.jsx)(`tspan`,{baselineShift:`-2.5`,fontSize:11,children:`0`})]}),(0,Z.jsx)(`text`,{x:235,y:205,textAnchor:`middle`,fontSize:14.7,fill:`#0f766e`,children:`μ₁`}),(0,Z.jsx)(`text`,{x:206,y:48,textAnchor:`middle`,fontSize:14.7,fill:`#111827`,children:`境界 c`}),(0,Z.jsxs)(`text`,{x:150,y:64,textAnchor:`middle`,fontSize:14.7,fontWeight:700,fill:`#3730a3`,children:[`H`,(0,Z.jsx)(`tspan`,{baselineShift:`-2.5`,fontSize:11,children:`0`}),` 真`]}),(0,Z.jsx)(`text`,{x:235,y:64,textAnchor:`middle`,fontSize:14.7,fontWeight:700,fill:`#0f766e`,children:`H₁ 真`}),(0,Z.jsx)(`text`,{x:224,y:183,textAnchor:`middle`,fontSize:14.7,fontWeight:700,fill:`#991b1b`,children:`α`}),(0,Z.jsx)(`text`,{x:189,y:170,textAnchor:`middle`,fontSize:14.7,fontWeight:700,fill:`#374151`,children:`β`}),(0,Z.jsx)(`text`,{x:262,y:150,textAnchor:`middle`,fontSize:14.7,fontWeight:700,fill:`#166534`,children:`1−β`})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`左の山は差がない（H₀ が真）ときの検定統計量の分布、右の山は差がある（H₁ が真）ときの分布。境界 c より右に出たら H₀ を棄却する。α（赤）＝H₀ が真なのに棄却してしまう第1種の過誤、β（灰）＝H₁ が真なのに見逃す第2種の過誤、1−β（緑）＝検出力。境界 c を左へ動かすと α は増え β は減る（トレードオフ）。標本数 n を増やすと両方の山が細くなって重なりが減り、α を保ったまま検出力を上げられる。`})]},r)}if(e===`[[markov-chain]]`)return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 360 200`,role:`img`,"aria-label":`マルコフ連鎖の状態遷移図：晴れと雨の2状態と推移確率`,className:`venn-svg ci-svg`,children:[(0,Z.jsx)(`defs`,{children:(0,Z.jsx)(`marker`,{id:`mkArrow`,markerUnits:`userSpaceOnUse`,markerWidth:10,markerHeight:10,refX:7,refY:4,orient:`auto`,children:(0,Z.jsx)(`path`,{d:`M0,0 L8,4 L0,8 Z`,fill:`#475569`})})}),(0,Z.jsx)(`path`,{d:`M139,93 Q180,55 221,93`,fill:`none`,stroke:`#475569`,strokeWidth:1.6,markerEnd:`url(#mkArrow)`}),(0,Z.jsx)(`path`,{d:`M221,127 Q180,165 139,127`,fill:`none`,stroke:`#475569`,strokeWidth:1.6,markerEnd:`url(#mkArrow)`}),(0,Z.jsx)(`path`,{d:`M78,98 C40,80 40,140 78,122`,fill:`none`,stroke:`#475569`,strokeWidth:1.6,markerEnd:`url(#mkArrow)`}),(0,Z.jsx)(`path`,{d:`M282,98 C320,80 320,140 282,122`,fill:`none`,stroke:`#475569`,strokeWidth:1.6,markerEnd:`url(#mkArrow)`}),(0,Z.jsx)(`circle`,{cx:110,cy:110,r:34,fill:`#fef3c7`,stroke:`#d97706`,strokeWidth:2}),(0,Z.jsx)(`circle`,{cx:250,cy:110,r:34,fill:`#dbeafe`,stroke:`#2563eb`,strokeWidth:2}),(0,Z.jsx)(`text`,{x:110,y:117,textAnchor:`middle`,fontSize:20,fontWeight:700,fill:`#b45309`,children:`晴`}),(0,Z.jsx)(`text`,{x:250,y:117,textAnchor:`middle`,fontSize:20,fontWeight:700,fill:`#1d4ed8`,children:`雨`}),(0,Z.jsx)(`text`,{x:180,y:50,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#334155`,children:`0.2`}),(0,Z.jsx)(`text`,{x:180,y:181,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#334155`,children:`0.4`}),(0,Z.jsx)(`text`,{x:33,y:114,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#b45309`,children:`0.8`}),(0,Z.jsx)(`text`,{x:327,y:114,textAnchor:`middle`,fontSize:12.6,fontWeight:700,fill:`#1d4ed8`,children:`0.6`})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`行列 P の1行目（晴れから出る矢印）が 0.8 と 0.2、2行目（雨から出る矢印）が 0.4 と 0.6 で、どちらも足すと1です。`})]},r);if(e===`[[logistic-sigmoid]]`){let e=e=>44+(e+6)/12*288,t=e=>182-e*152,n=e=>1/(1+Math.exp(-e)),i=``;for(let r=-6;r<=6.0001;r+=.25)i+=`${e(r).toFixed(1)},${t(n(r)).toFixed(1)} `;return(0,Z.jsxs)(`figure`,{className:`venn-figure`,children:[(0,Z.jsxs)(`svg`,{viewBox:`0 0 360 220`,role:`img`,"aria-label":`ロジスティック回帰のシグモイド曲線：線形予測子に対し確率が0と1の間に収まる`,className:`venn-svg ci-svg`,children:[(0,Z.jsx)(`line`,{x1:44,y1:t(1),x2:332,y2:t(1),stroke:`#cbd5e1`,strokeWidth:1,strokeDasharray:`3 3`}),(0,Z.jsx)(`line`,{x1:44,y1:t(0),x2:332,y2:t(0),stroke:`#cbd5e1`,strokeWidth:1,strokeDasharray:`3 3`}),(0,Z.jsx)(`line`,{x1:44,y1:24,x2:44,y2:188,stroke:`#9ca3af`,strokeWidth:1}),(0,Z.jsx)(`line`,{x1:e(-6),y1:t(-.16000000000000003),x2:e(6),y2:t(1.1600000000000001),stroke:`#9ca3af`,strokeWidth:1.5,strokeDasharray:`5 3`}),(0,Z.jsx)(`polyline`,{points:i.trim(),fill:`none`,stroke:`#0f766e`,strokeWidth:2.4}),(0,Z.jsx)(`circle`,{cx:e(0),cy:t(.5),r:2.8,fill:`#0f766e`}),(0,Z.jsx)(`text`,{x:38,y:t(1)+4,textAnchor:`end`,fontSize:12.6,fill:`#6b7280`,children:`1`}),(0,Z.jsx)(`text`,{x:38,y:t(0)+4,textAnchor:`end`,fontSize:12.6,fill:`#6b7280`,children:`0`}),(0,Z.jsx)(`text`,{x:e(0)+7,y:t(.5)-6,textAnchor:`start`,fontSize:12.6,fontWeight:700,fill:`#0f766e`,children:`p=0.5`}),(0,Z.jsxs)(`text`,{x:332,y:202,textAnchor:`end`,fontSize:12.6,fill:`#6b7280`,children:[`β`,(0,Z.jsx)(`tspan`,{baselineShift:`-2.5`,fontSize:11,children:`0`}),`+β·x（線形予測子）`]}),(0,Z.jsx)(`text`,{x:40,y:18,textAnchor:`start`,fontSize:12.6,fill:`#6b7280`,children:`確率 p`})]}),(0,Z.jsx)(`figcaption`,{className:`venn-caption`,children:`ロジスティック回帰のシグモイド関数 p = 1 / (1 + e^−(β₀+β·x))。線形予測子（横軸）がどれだけ大きく・小さくなっても、確率（縦軸）は必ず0と1の間に収まる。確率をそのまま直線で当てはめると（灰の破線）0を下回り1を超えてしまうのに対し、シグモイドはなめらかに0↔1を結ぶ。中央 β₀+β·x = 0 で p = 0.5、そこで傾きが最も急になる。`})]},r)}if(e===`[[interactive:coverage]]`)return(0,Z.jsx)(Ua,{},r);if(e===`[[interactive:coverage-s]]`)return(0,Z.jsx)(Ga,{},r);if(e.startsWith(`[[interactive:`)){let n=e.match(/\[\[interactive:(.*?)\]\]/);if(n){let e=n[1];return(0,Z.jsx)(Na,{type:e,renderContent:t},r)}}if(e===`[[pvalue-table]]`)return(0,Z.jsx)(`div`,{style:{overflowX:`auto`,margin:`1rem 0`},children:(0,Z.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{style:{background:`#fef2f2`,color:`#991b1b`,padding:`0.6rem 0.75rem`,border:`1px solid #fecaca`,textAlign:`left`,fontWeight:800},children:`❌ 間違った解釈`}),(0,Z.jsx)(`th`,{style:{background:`#f0fdf4`,color:`#166534`,padding:`0.6rem 0.75rem`,border:`1px solid #bbf7d0`,textAlign:`left`,fontWeight:800},children:`✅ 正しい解釈`})]})}),(0,Z.jsxs)(`tbody`,{children:[(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,verticalAlign:`top`},children:`「帰無仮説が正しい確率が3%」`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,verticalAlign:`top`},children:`「帰無仮説が正しいと仮定したとき、この結果が偶然起きる確率が3%」`})]}),(0,Z.jsxs)(`tr`,{style:{background:`var(--bg-warm)`},children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,verticalAlign:`top`},children:`「P=0.03は効果が大きいことを示す」`}),(0,Z.jsxs)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,verticalAlign:`top`},children:[`P値はサンプルサイズに影響される。効果の大きさは`,(0,Z.jsx)(`strong`,{children:`効果量`}),`（コーエンの d など）で測る`]})]})]})]})},r);if(e===`[[anova-table]]`)return(0,Z.jsx)(`div`,{style:{overflowX:`auto`,margin:`1rem 0`},children:(0,Z.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`left`,fontWeight:800},children:`グループ`}),(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`left`,fontWeight:800},children:`10日間の売上例`}),(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`left`,fontWeight:800},children:`10日間の平均`})]})}),(0,Z.jsxs)(`tbody`,{children:[(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`煮玉子`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`52, 48, 55, 51, 49, 50, 54, 47, 51, 53`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`51万円`})]}),(0,Z.jsxs)(`tr`,{style:{background:`var(--bg-warm)`},children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`チャーシュー`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`58, 61, 57, 60, 59, 60, 57, 61, 58, 59`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700,color:`#1d4ed8`},children:`59万円`})]}),(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`メンマ`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`50, 52, 48, 51, 49, 50, 48, 52, 49, 51`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`50万円`})]})]})]})},r);if(e===`[[type-error-table]]`)return(0,Z.jsx)(`div`,{style:{overflowX:`auto`,margin:`1rem 0`},children:(0,Z.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{style:{background:`var(--bg-warm)`,padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`left`,fontWeight:800}}),(0,Z.jsx)(`th`,{style:{background:`#f0fdf4`,color:`#166534`,padding:`0.6rem 0.75rem`,border:`1px solid #bbf7d0`,textAlign:`left`,fontWeight:800},children:`H₀ が真（本当は差なし）`}),(0,Z.jsx)(`th`,{style:{background:`#fef2f2`,color:`#991b1b`,padding:`0.6rem 0.75rem`,border:`1px solid #fecaca`,textAlign:`left`,fontWeight:800},children:`H₀ が偽（本当は差あり）`})]})}),(0,Z.jsxs)(`tbody`,{children:[(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`棄却（差ありと判断）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#fef2f2`,color:`#991b1b`,fontWeight:700},children:`第1種の過誤 α（冤罪）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#f0fdf4`,color:`#166534`},children:`正解 ✓`})]}),(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`棄却しない（差なし）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#f0fdf4`,color:`#166534`},children:`正解 ✓`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#fef2f2`,color:`#991b1b`,fontWeight:700},children:`第2種の過誤 β（見逃し）`})]})]})]})},r);if(e===`[[confusion-matrix]]`)return(0,Z.jsx)(`div`,{style:{overflowX:`auto`,margin:`1rem 0`},children:(0,Z.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{style:{background:`var(--bg-warm)`,padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`left`,fontWeight:800}}),(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`left`,fontWeight:800},children:`予測: スパム`}),(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`left`,fontWeight:800},children:`予測: 正常`})]})}),(0,Z.jsxs)(`tbody`,{children:[(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`実際: スパム`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#f0fdf4`,color:`#166534`,fontWeight:700},children:`正解（TP）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#fef2f2`,color:`#991b1b`},children:`見逃し（FN）`})]}),(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`実際: 正常`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#fef2f2`,color:`#991b1b`},children:`誤検知（FP）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,background:`#f0fdf4`,color:`#166534`,fontWeight:700},children:`正解（TN）`})]})]})]})},r);if(e===`[[pca-vs-fa-table]]`)return(0,Z.jsx)(`div`,{style:{overflowX:`auto`,margin:`1rem 0`},children:(0,Z.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{style:{background:`var(--bg-warm)`,padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`left`,fontWeight:800}}),(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`center`,fontWeight:800},children:`主成分分析（PCA）`}),(0,Z.jsx)(`th`,{style:{background:`#fdf4ff`,color:`#7e22ce`,padding:`0.6rem 0.75rem`,border:`1px solid #e9d5ff`,textAlign:`center`,fontWeight:800},children:`因子分析`})]})}),(0,Z.jsxs)(`tbody`,{children:[(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`目的`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`center`},children:`データの次元圧縮・要約`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`center`},children:`潜在因子の発見`})]}),(0,Z.jsxs)(`tr`,{style:{background:`var(--bg-warm)`},children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`方向性`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`center`},children:`観測変数 → 主成分`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`center`},children:`因子 → 観測変数（因果的解釈）`})]}),(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`扱う分散`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`center`},children:`ノイズを含む「全分散」`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,textAlign:`center`},children:`共通性（共分散部分）だけ`})]})]})]})},r);if(e===`[[conjugate-table]]`)return(0,Z.jsx)(`div`,{style:{overflowX:`auto`,margin:`1rem 0`},children:(0,Z.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{style:{background:`#eff6ff`,color:`#1d4ed8`,padding:`0.6rem 0.75rem`,border:`1px solid #bfdbfe`,textAlign:`left`,fontWeight:800},children:`尤度`}),(0,Z.jsx)(`th`,{style:{background:`#fdf4ff`,color:`#7e22ce`,padding:`0.6rem 0.75rem`,border:`1px solid #e9d5ff`,textAlign:`left`,fontWeight:800},children:`共役事前分布`}),(0,Z.jsx)(`th`,{style:{background:`#f0fdf4`,color:`#166534`,padding:`0.6rem 0.75rem`,border:`1px solid #bbf7d0`,textAlign:`left`,fontWeight:800},children:`事後分布`})]})}),(0,Z.jsxs)(`tbody`,{children:[(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`二項分布（成功/失敗）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`ベータ分布`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`ベータ分布`})]}),(0,Z.jsxs)(`tr`,{style:{background:`var(--bg-warm)`},children:[(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`ポアソン分布（回数）`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`},children:`ガンマ分布`}),(0,Z.jsx)(`td`,{style:{padding:`0.6rem 0.75rem`,border:`1px solid var(--border)`,fontWeight:700},children:`ガンマ分布`})]})]})]})},r);if(e===`[[regularization-card]]`)return(0,Z.jsxs)(`div`,{className:`reg-card-container`,children:[(0,Z.jsxs)(`div`,{className:`reg-side lasso`,children:[(0,Z.jsxs)(`div`,{className:`reg-header`,children:[(0,Z.jsx)(Sa,{size:20}),` `,(0,Z.jsx)(`strong`,{children:`Lasso (L1)`})]}),(0,Z.jsx)(`div`,{className:`reg-metaphor`,children:`「断捨離」`}),(0,Z.jsxs)(`ul`,{className:`reg-list`,children:[(0,Z.jsx)(`li`,{children:`不要な係数を **完全に 0** にする`}),(0,Z.jsx)(`li`,{children:`**変数選択** の機能がある`}),(0,Z.jsx)(`li`,{children:`スパースな解を得やすい`})]})]}),(0,Z.jsxs)(`div`,{className:`reg-side ridge`,children:[(0,Z.jsxs)(`div`,{className:`reg-header`,children:[(0,Z.jsx)(ua,{size:20}),` `,(0,Z.jsx)(`strong`,{children:`Ridge (L2)`})]}),(0,Z.jsx)(`div`,{className:`reg-metaphor`,children:`「シェイプアップ」`}),(0,Z.jsxs)(`ul`,{className:`reg-list`,children:[(0,Z.jsx)(`li`,{children:`係数を **全体的に縮小** する`}),(0,Z.jsx)(`li`,{children:`完全に 0 にはならない`}),(0,Z.jsx)(`li`,{children:`マルチコに強く安定する`})]})]})]},r);if(e.startsWith(`[[think:`)){let n=e.match(/\[\[think:(.*?)\]\]/),i=e.match(/\]\]([\s\S]*?)\[\[\/think\]\]/);if(n&&i)return(0,Z.jsxs)(`div`,{className:`column-think`,children:[(0,Z.jsx)(`div`,{className:`column-think-q`,children:t(n[1])}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`答えを見る`}),(0,Z.jsx)(`div`,{className:`column-think-a`,children:t(i[1])})]})]},r)}if(e.startsWith(`[[practical:`)){let n=e.match(/\[\[practical:(.*?)\]\]/),i=e.match(/\]\]([\s\S]*?)\[\[\/practical\]\]/);if(n&&i)return(0,Z.jsxs)(`div`,{className:`column-practical`,children:[(0,Z.jsxs)(`div`,{className:`column-title`,children:[(0,Z.jsx)(pa,{size:16}),` 実務Tips: `,n[1]]}),(0,Z.jsx)(`div`,{style:{fontSize:`0.85rem`},children:t(i[1])})]},r)}return(0,Z.jsx)(`span`,{style:{whiteSpace:`pre-wrap`},children:e},r)})})}return t(e)},[x]),ie=(0,b.useCallback)(e=>{if(!e)return null;let t=e.split(`
`),n=[],r=[],i=[],a=[],o=0,s=e=>{r.length>0&&(n.push((0,Z.jsx)(`ul`,{children:r},`list-${e}`)),r=[]),i.length>0&&(n.push((0,Z.jsx)(`ol`,{children:i},`ol-${e}`)),i=[])},c=e=>{if(a.length<2){a=[];return}let t=a.map(e=>e.split(`|`).slice(1,-1).map(e=>e.trim())),r=e=>e.every(e=>/^[-:]+$/.test(e)),i=t[0],o=t.slice(1).filter(e=>!r(e));n.push((0,Z.jsx)(`div`,{className:`content-table-wrap`,children:(0,Z.jsxs)(`table`,{className:`content-table`,children:[(0,Z.jsx)(`thead`,{children:(0,Z.jsx)(`tr`,{children:i.map((e,t)=>(0,Z.jsx)(`th`,{children:w(e)},t))})}),(0,Z.jsx)(`tbody`,{children:o.map((e,t)=>(0,Z.jsx)(`tr`,{children:e.map((e,t)=>(0,Z.jsx)(`td`,{children:w(e)},t))},t))})]})},`table-${e}`)),a=[]};return t.forEach((e,t)=>{let l=e.trim(),u=`line-${t}`;if(l.startsWith(`|`)){s(u),a.push(l);return}if(a.length>0&&c(u),l.startsWith(`#### `)){s(u),n.push((0,Z.jsx)(`h4`,{className:`content-h4`,children:w(l.slice(5))},u));return}if(l.startsWith(`### `)){s(u),n.push((0,Z.jsx)(`h3`,{className:`content-h3`,children:w(l.slice(4))},u));return}if(l.startsWith(`## `)){s(u);let e=`section-${o++}`;n.push((0,Z.jsx)(`h2`,{id:e,className:`content-h2`,children:w(l.slice(3))},u));return}if(l.startsWith(`---`)){s(u),n.push((0,Z.jsx)(`hr`,{className:`content-hr`},u));return}if(l.startsWith(`- `)){i.length>0&&(n.push((0,Z.jsx)(`ol`,{children:i},`ol-${u}`)),i=[]),r.push((0,Z.jsx)(`li`,{children:w(l.slice(2))},`li-${t}`));return}let d=l.match(/^(\d+)\. (.*)$/);if(d){r.length>0&&(n.push((0,Z.jsx)(`ul`,{children:r},`list-${u}`)),r=[]),i.push((0,Z.jsx)(`li`,{children:w(d[2])},`oli-${t}`));return}if(l===``){s(u);return}if(s(u),l.startsWith(`💡 `)){n.push((0,Z.jsx)(`p`,{className:`content-p callout-tip`,children:w(l.slice(2))},u));return}if(l.startsWith(`🎯 `)){n.push((0,Z.jsx)(`p`,{className:`content-p callout-target`,children:w(l.slice(2))},u));return}if(l.startsWith(`⚠️ `)){n.push((0,Z.jsx)(`p`,{className:`content-p callout-warning`,children:w(l.slice(3))},u));return}n.push((0,Z.jsx)(`p`,{className:`content-p`,children:w(e)},u))}),c(`final`),s(`final`),(0,Z.jsx)(Z.Fragment,{children:n})},[w]),ae=(0,b.useCallback)(e=>e?e.includes(`🔍 `)?(0,Z.jsx)(Z.Fragment,{children:No(e).map((e,t)=>e.aside?(0,Z.jsxs)(`details`,{className:`callout-aside`,children:[(0,Z.jsxs)(`summary`,{children:[(0,Z.jsx)(`span`,{className:`aside-tag`,children:`参考`}),(0,Z.jsx)(`span`,{className:`aside-title`,children:w(e.title)}),(0,Z.jsx)(`span`,{className:`aside-note`,children:`読まなくても先へ進めます`})]}),(0,Z.jsx)(`div`,{className:`aside-body`,children:ie(e.body)})]},`aside-${t}`):(0,Z.jsx)(b.Fragment,{children:ie(e.body)},`seg-${t}`))}):ie(e):null,[ie,w]),oe=(0,b.useMemo)(()=>[...o?Y.filter(e=>e.title.toLowerCase().includes(o.toLowerCase())||e.content.toLowerCase().includes(o.toLowerCase())||e.description.toLowerCase().includes(o.toLowerCase())):Y].sort((e,t)=>e.chapter-t.chapter),[o]),T=(0,b.useMemo)(()=>Y.find(t=>t.id===e),[e]),le=(0,b.useMemo)(()=>T?!Y.some((e,t)=>e.chapter===T.chapter&&t>Y.indexOf(T)):!1,[T]),ue=(0,b.useMemo)(()=>{if(!e)return null;let t=Y.findIndex(t=>t.id===e);return t>=0&&t<Y.length-1?Y[t+1]:null},[e]),de=(0,b.useMemo)(()=>{if(!e)return null;let t=Y.findIndex(t=>t.id===e);return t>0?Y[t-1]:null},[e]),E=(0,b.useCallback)(e=>Y.filter(t=>t.content.includes(`[[term:${e}]]`)),[]),fe=(0,b.useMemo)(()=>{if(!T)return[];let e=[],t=0;for(let n of T.content.split(`
`)){let r=n.trim();r.startsWith(`## `)&&!r.startsWith(`### `)&&e.push({id:`section-${t++}`,text:r.slice(3).replace(/\*\*/g,``).replace(/\$[^$]+\$/g,``).trim()})}return e},[T]),[D,O]=(0,b.useState)(0),[k,A]=(0,b.useState)(!1);(0,b.useEffect)(()=>{if(!e){O(0),A(!1);return}let t=window.scrollY,n=()=>{let e=window.scrollY,n=document.documentElement.scrollHeight-window.innerHeight;O(n>0?Math.min(100,e/n*100):0),e<=500?A(!1):e<t-4?A(!0):e>t+4&&A(!1),t=e};return n(),window.addEventListener(`scroll`,n,{passive:!0}),()=>window.removeEventListener(`scroll`,n)},[e]);let j=Y.filter(e=>u[e.id]).length,M=Y.length;return(0,Z.jsxs)(`div`,{className:`container`,style:{maxWidth:e?`800px`:r===`glossary`?`1000px`:`800px`},children:[(0,Z.jsxs)(`header`,{className:`header`,children:[(0,Z.jsxs)(`a`,{className:`brand`,href:Q(null),onClick:$(()=>x(null)),children:[(0,Z.jsx)(va,{className:`brand-icon`,strokeWidth:1.5}),(0,Z.jsx)(`h1`,{className:`title`,children:`統計検定 準1級`})]}),(0,Z.jsx)(`p`,{className:`subtitle`,children:`学習リファレンス`})]}),!e&&(0,Z.jsxs)(`nav`,{style:{display:`flex`,gap:`0.5rem`,marginBottom:`1.5rem`,borderBottom:`1px solid var(--border)`,paddingBottom:`0.5rem`,flexWrap:`wrap`},children:[(0,Z.jsxs)(`a`,{href:Q(null),onClick:$(()=>S(`dashboard`)),className:`nav-tab ${r===`dashboard`?`active`:``}`,children:[(0,Z.jsx)(fa,{size:18}),` ロードマップ`,j>0&&(0,Z.jsxs)(`span`,{className:`nav-progress-badge`,children:[j,`/`,M]})]}),(0,Z.jsxs)(`a`,{href:Q(`glossary`),onClick:$(()=>S(`glossary`)),className:`nav-tab ${r===`glossary`?`active`:``}`,children:[(0,Z.jsx)(na,{size:18}),` 用語集`]}),(0,Z.jsxs)(`a`,{href:Q(`cheatsheet`),onClick:$(()=>S(`cheatsheet`)),className:`nav-tab ${r===`cheatsheet`?`active`:``}`,children:[(0,Z.jsx)(da,{size:18}),` 公式集`]}),(0,Z.jsxs)(`a`,{href:Q(`randomquiz`),onClick:$(ne),className:`nav-tab ${r===`randomquiz`?`active`:``}`,children:[(0,Z.jsx)(ya,{size:18}),` 全範囲クイズ`]}),(0,Z.jsxs)(`a`,{href:Q(`guide`),onClick:$(()=>S(`guide`)),className:`nav-tab ${r===`guide`?`active`:``}`,children:[(0,Z.jsx)(xa,{size:18}),` 試験ガイド`]}),(0,Z.jsxs)(`a`,{href:Q(`usecase`),onClick:$(()=>S(`usecase`)),className:`nav-tab ${r===`usecase`?`active`:``}`,children:[(0,Z.jsx)(pa,{size:18}),` 使い分けガイド`]}),(0,Z.jsx)(`button`,{onClick:m,className:`nav-tab`,title:f===`light`?`ダークモードに切替`:`ライトモードに切替`,"aria-label":`テーマ切替`,children:f===`light`?(0,Z.jsx)(ga,{size:18}):(0,Z.jsx)(ba,{size:18})})]}),(0,Z.jsx)(`main`,{children:(0,Z.jsx)(n,{mode:`wait`,children:e?(0,Z.jsxs)(i.div,{initial:{opacity:0,x:10},animate:{opacity:1,x:0},exit:{opacity:0,x:-10},children:[(0,Z.jsx)($a,{modules:Y,activeId:e,onSelect:x,onSelectTest:re,chapterNames:zi,chapterColors:Bi}),(0,Z.jsxs)(`a`,{className:`btn-back`,href:Q(null),onClick:$(()=>x(null)),children:[(0,Z.jsx)(ia,{size:18}),` 一覧に戻る`]}),(0,Z.jsx)(`div`,{className:`scroll-progress`,style:{width:`${D}%`,background:Bi[T?.chapter??1].accent}}),(0,Z.jsxs)(`div`,{className:`card`,style:{borderTop:`4px solid ${Bi[T?.chapter??1].accent}`,"--ch-accent":Bi[T?.chapter??1].accent},children:[(0,Z.jsxs)(`span`,{style:{background:Bi[T?.chapter??1].bg,color:Bi[T?.chapter??1].text,fontSize:`0.6875rem`,fontWeight:700,padding:`3px 10px`,borderRadius:`9999px`,display:`inline-block`,marginBottom:`0.5rem`},children:[`Chapter `,T?.chapter,`：`,zi[T?.chapter??1]]}),(0,Z.jsx)(`h2`,{style:{marginTop:`0.5rem`},children:ae(T?.title||``)}),fe.length>2&&(0,Z.jsxs)(`details`,{className:`module-toc`,open:!0,children:[(0,Z.jsxs)(`summary`,{children:[(0,Z.jsx)(ha,{size:14}),`このモジュールの目次（`,fe.length,`セクション）`]}),(0,Z.jsx)(`ol`,{children:fe.map(e=>(0,Z.jsx)(`li`,{children:(0,Z.jsx)(`a`,{href:`#${e.id}`,children:e.text})},e.id))})]}),(0,Z.jsx)(`div`,{className:`content-body`,children:T&&ae(T.content)}),T?.keyFormulas&&T.keyFormulas.length>0&&(0,Z.jsxs)(`div`,{className:`module-key-formulas`,children:[(0,Z.jsxs)(`h3`,{className:`module-key-formulas-title`,children:[(0,Z.jsx)(`span`,{className:`module-key-formulas-icon`,children:`🔑`}),`このモジュールの主要公式`]}),T.keyFormulas.map((e,t)=>(0,Z.jsxs)(`div`,{className:`module-key-formula-row`,children:[(0,Z.jsx)(`span`,{className:`module-key-formula-label`,children:e.label}),(0,Z.jsx)(`div`,{className:`module-key-formula-math`,children:(0,Z.jsx)(Ja,{formula:e.formula})})]},t))]}),(0,Z.jsxs)(`div`,{className:`module-bottom-nav`,children:[de&&(0,Z.jsxs)(`a`,{className:`btn-back-to-list`,href:Q(de.id),onClick:$(()=>x(de.id)),children:[(0,Z.jsx)(ia,{size:16}),` 前のモジュール：`,de.title]}),(0,Z.jsx)(`a`,{className:`btn-back-to-list`,href:Q(null),onClick:$(()=>x(null)),children:`モジュール一覧へ`}),le&&T&&(0,Z.jsxs)(`button`,{className:`btn-next-module btn-chapter-test`,onClick:()=>re(T.chapter),children:[`この章のまとめテストへ（10問） `,(0,Z.jsx)(ta,{size:16})]}),ue&&(0,Z.jsxs)(`a`,{className:`btn-next-module`,href:Q(ue.id),onClick:$(()=>x(ue.id)),children:[`次のモジュール：`,ue.title,` `,(0,Z.jsx)(ta,{size:16})]})]})]}),(0,Z.jsx)(`button`,{className:`back-to-top ${k?`visible`:``}`,onClick:()=>window.scrollTo({top:0,behavior:`smooth`}),style:{background:Bi[T?.chapter??1].accent},"aria-label":`ページトップへ戻る`,children:(0,Z.jsx)(oa,{size:22})}),(0,Z.jsx)(`div`,{style:{marginTop:`2rem`},children:(0,Z.jsx)(Ya,{questions:T?.quiz||[],onComplete:(t,n)=>C(e,t,n),renderContent:ae},e)}),c&&(0,Z.jsxs)(`div`,{style:{marginTop:`1rem`},children:[e&&u[e]&&(0,Z.jsxs)(`div`,{className:`score-banner`,children:[u[e].score,` / `,u[e].total,` 問正解`,u[e].score===u[e].total&&` 🎉 パーフェクト！`]}),(0,Z.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,marginTop:`0.75rem`,flexWrap:`wrap`},children:[(0,Z.jsxs)(`a`,{className:`btn`,href:Q(null),onClick:$(()=>x(null)),style:{flex:1,background:`var(--bg-warm)`,color:`var(--text)`,border:`1px solid var(--border)`},children:[(0,Z.jsx)(ia,{size:16}),` 一覧に戻る`]}),le&&T&&(0,Z.jsxs)(`button`,{className:`btn`,onClick:()=>re(T.chapter),style:{flex:2},children:[`第`,T.chapter,`章のまとめテストへ（10問） `,(0,Z.jsx)(ta,{size:16})]}),ue&&(0,Z.jsxs)(`a`,{className:`btn`,href:Q(ue.id),onClick:$(()=>x(ue.id)),style:{flex:2},children:[`次のモジュールへ：`,ue.title,` `,(0,Z.jsx)(ta,{size:16})]})]})]})]},e):r===`randomquiz`?(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:[(0,Z.jsxs)(`a`,{className:`btn-back`,href:Q(null),onClick:$(()=>S(`dashboard`)),children:[(0,Z.jsx)(ia,{size:18}),` 一覧に戻る`]}),(0,Z.jsxs)(`p`,{style:{fontSize:`0.85rem`,color:`var(--text-muted)`,margin:`0 0 1rem`},children:[`全`,Y.length,`モジュールのうち`,Oo,`モジュールから、1問ずつ出題します。`]}),(0,Z.jsx)(go,{title:`全範囲クイズ`,draw:Mo,renderContent:ae,renderInline:w,onOpenModule:x},`rq-${h}`)]},`rq`):r===`chaptertest`&&_?(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:[(0,Z.jsx)($a,{modules:Y,activeId:null,activeTest:_,onSelect:x,onSelectTest:re,chapterNames:zi,chapterColors:Bi}),(0,Z.jsxs)(`a`,{className:`btn-back`,href:Q(null),onClick:$(()=>x(null)),children:[(0,Z.jsx)(ia,{size:18}),` 一覧に戻る`]}),(0,Z.jsxs)(`div`,{className:`chapter-test-head`,style:{"--ch-accent":Bi[_].accent,"--ch-bg":Bi[_].bg,"--ch-text":Bi[_].text},children:[(0,Z.jsxs)(`span`,{className:`chapter-test-badge`,style:{background:Bi[_].accent},children:[`第`,_,`章のまとめテスト`]}),(0,Z.jsx)(`h2`,{className:`chapter-test-title`,children:zi[_]}),(0,Z.jsxs)(`p`,{style:{margin:0,fontSize:`0.85rem`,color:`var(--text-muted)`},children:[`この章の`,Y.filter(e=>e.chapter===_).length,`モジュールから、`,Do,`問をランダムに出題します。どのモジュールからも最低1問は出ます。`]})]}),(0,Z.jsx)(go,{title:`第${_}章のまとめテスト`,draw:()=>jo(_),renderContent:ae,renderInline:w,onOpenModule:x,onFinish:(e,t)=>te(_,e,t),best:y[_]??null,accent:Bi[_].accent},`ct-${_}-${h}`)]},`ct-${_}`):r===`cheatsheet`?(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:[(0,Z.jsxs)(`div`,{style:{marginBottom:`1.5rem`},children:[(0,Z.jsx)(`h2`,{style:{margin:`0 0 0.25rem`,fontSize:`1.25rem`,fontWeight:800},children:`公式集`}),(0,Z.jsx)(`p`,{style:{margin:0,fontSize:`0.8rem`,color:`var(--text-muted)`},children:`試験直前の確認用。各モジュールの重要公式をまとめました。`})]}),Object.keys(zi).map(Number).map(e=>(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(`div`,{className:`chapter-header`,children:[(0,Z.jsxs)(`span`,{className:`badge-chapter`,style:{fontSize:`0.7rem`},children:[`Chapter `,e]}),(0,Z.jsx)(`h3`,{className:`content-h3`,style:{margin:`0.25rem 0 0`},children:zi[e]})]}),Y.filter(t=>t.chapter===e&&t.keyFormulas&&t.keyFormulas.length>0).map(e=>(0,Z.jsxs)(`div`,{className:`card cs-module-card card-linked`,children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`0.75rem`},children:[(0,Z.jsx)(`h4`,{style:{margin:0,fontSize:`0.95rem`,fontWeight:800},children:(0,Z.jsx)(`a`,{className:`card-link`,href:Q(e.id),onClick:$(()=>x(e.id)),children:e.title})}),u[e.id]&&(0,Z.jsxs)(`span`,{className:`progress-badge-small`,children:[u[e.id].score,`/`,u[e.id].total,`点`]})]}),(0,Z.jsx)(`div`,{className:`cs-formulas`,children:e.keyFormulas.map((e,t)=>(0,Z.jsxs)(`div`,{className:`cs-formula-row`,children:[(0,Z.jsx)(`span`,{className:`cs-label`,children:e.label}),(0,Z.jsx)(`div`,{className:`cs-formula`,children:(0,Z.jsx)(Ja,{formula:e.formula})})]},t))})]},e.id))]},e))]},`cs`):r===`dashboard`?(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:[(0,Z.jsx)(Qa,{onSelect:x}),(0,Z.jsx)(`div`,{className:`search-container`,children:(0,Z.jsxs)(`div`,{className:`search-input-wrapper`,children:[(0,Z.jsx)(_a,{size:18,className:`search-icon`}),(0,Z.jsx)(`input`,{type:`text`,placeholder:`トピックを検索...`,value:o,onChange:e=>s(e.target.value),className:`search-input`}),o&&(0,Z.jsx)(`button`,{onClick:()=>s(``),className:`search-clear`,children:(0,Z.jsx)(Ca,{size:16})})]})}),(0,Z.jsx)(`div`,{className:`roadmap-grid`,children:oe.reduce((e,t,n)=>{let r=oe[n-1],i=Bi[t.chapter]??Bi[1];if(!r||r.chapter!==t.chapter){r&&e.push((0,Z.jsx)(`div`,{style:{marginBottom:`1.5rem`}},`ch-end-${r.chapter}`));let n=Y.filter(e=>e.chapter===t.chapter),a=n.filter(e=>u[e.id]).length;e.push((0,Z.jsxs)(`div`,{className:`chapter-header`,style:{"--ch-accent":i.accent,"--ch-bg":i.bg},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`},children:[(0,Z.jsxs)(`span`,{style:{background:i.text,color:`#fff`,fontSize:`0.7rem`,fontWeight:700,padding:`2px 8px`,borderRadius:`9999px`,letterSpacing:`0.05em`},children:[`Chapter `,t.chapter]}),(0,Z.jsxs)(`span`,{style:{fontSize:`0.7rem`,color:i.text,fontWeight:600},children:[a,`/`,n.length,`モジュール`]})]}),(0,Z.jsx)(`h3`,{style:{margin:`0.35rem 0 0`,fontSize:`1.05rem`,fontWeight:800,color:i.text,letterSpacing:`-0.2px`},children:zi[t.chapter]})]},`ch-${t.chapter}`))}let a=u[t.id],s=t.content.includes(`[[interactive:`),c=t.content.length,l=Math.max(5,Math.round(c/600));if(e.push((0,Z.jsxs)(`div`,{className:`card-module card-linked`,style:{"--ch-accent":i.accent,"--ch-light":i.light,borderRadius:o&&(n===oe.length-1||oe[n+1]?.chapter!==t.chapter)?`0 0 var(--radius-card) var(--radius-card)`:`0`,marginBottom:0,borderTop:`none`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:`0.5rem`},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,gap:`0.4rem`,alignItems:`center`,flexWrap:`wrap`},children:[(0,Z.jsxs)(`span`,{style:{background:i.bg,color:i.text,fontSize:`0.6875rem`,fontWeight:600,padding:`2px 8px`,borderRadius:`9999px`},children:[`Ch`,t.chapter]}),(0,Z.jsxs)(`span`,{style:{fontSize:`0.7rem`,color:`var(--text-muted)`},children:[`約`,l,`分`]}),s&&(0,Z.jsx)(`span`,{title:`インタラクティブグラフあり`,style:{fontSize:`0.7rem`},"aria-label":`グラフ`,children:`📊`}),t.keyFormulas&&t.keyFormulas.length>0&&(0,Z.jsx)(`span`,{title:`主要公式あり`,style:{fontSize:`0.7rem`},"aria-label":`公式`,children:`🔑`})]}),a&&(0,Z.jsxs)(`span`,{className:`progress-badge ${a.score===a.total?`perfect`:``}`,children:[a.score===a.total?`✓ `:``,a.score,`/`,a.total,`点`]})]}),(0,Z.jsx)(`h4`,{style:{margin:`0.4rem 0 0.2rem`,fontSize:`0.95rem`},children:(0,Z.jsx)(`a`,{className:`card-link`,href:Q(t.id),onClick:$(()=>x(t.id)),children:ae(t.title)})}),(0,Z.jsx)(`div`,{className:`module-desc`,children:ae(t.description)})]},t.id)),!o&&(n===oe.length-1||oe[n+1]?.chapter!==t.chapter)){let n=y[t.chapter],r=Y.filter(e=>e.chapter===t.chapter).length;e.push((0,Z.jsxs)(`div`,{className:`card-module card-chapter-test`,onClick:()=>re(t.chapter),role:`button`,tabIndex:0,onKeyDown:e=>{e.key===`Enter`&&re(t.chapter)},style:{"--ch-accent":i.accent,"--ch-light":i.light,"--ch-bg":i.bg,"--ch-text":i.text},children:[(0,Z.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:`0.5rem`},children:[(0,Z.jsxs)(`h4`,{style:{margin:0,fontSize:`0.95rem`},children:[`第`,t.chapter,`章のまとめテスト`]}),n&&(0,Z.jsxs)(`span`,{className:`progress-badge ${n.score===n.total?`perfect`:``}`,children:[`最高 `,n.score,`/`,n.total]})]}),(0,Z.jsxs)(`div`,{className:`module-desc`,children:[`この章の`,r,`モジュールから10問をランダムに出題します。`]})]},`ct-${t.chapter}`))}return e},[])})]},`dash`):r===`about`?(0,Z.jsx)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:(0,Z.jsxs)(`div`,{className:`privacy-page`,children:[(0,Z.jsx)(`h2`,{children:`サイトについて`}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`このサイトについて`}),(0,Z.jsx)(`p`,{children:`「統計検定 準1級 学習リファレンス」は、統計検定準1級の合格を目指す方のために作られた、個人運営の学習支援サイトです。`}),(0,Z.jsx)(`p`,{children:`数学的な素養が中学〜高校レベルの方でも理解できるよう、概念の直感的な説明・図・確認クイズを提供しています。`}),(0,Z.jsx)(`p`,{className:`privacy-disclaimer`,children:`⚠️ 本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。試験の最新情報・申込方法・合否については、必ず公式サイトをご確認ください。`})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`コンテンツ構成`}),(0,Z.jsxs)(`ul`,{children:[(0,Z.jsxs)(`li`,{children:[(0,Z.jsxs)(`strong`,{children:[`学習モジュール（全`,M,`モジュール）`]}),`：確率分布・推定・検定・多変量解析・ベイズ統計・時系列分析など`]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`strong`,{children:`用語集`}),`：準1級の用語解説`]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`strong`,{children:`公式集`}),`：重要公式の一覧（印刷対応）`]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`strong`,{children:`まとめテスト`}),`：各章の最後に、その章の問題からランダムに10問`]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`strong`,{children:`全範囲クイズ`}),`：全モジュールからランダムに20問`]})]})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`編集・制作方針`}),(0,Z.jsx)(`p`,{children:`本サイトのコンテンツは、統計検定の公式の出題範囲（試験要項）や、一般に流通している統計学の教科書・専門書を参照しつつ、運営者が内容を一から再構成し、初学者がつまずきやすい点を補う形で独自に解説しています。他サイトの文章をそのまま転載することはありません。`}),(0,Z.jsx)(`p`,{children:`図解・グラフ・確認クイズは、すべて本サイト向けに独自に制作したものです。内容の誤りや古くなった情報に気づいた場合は、お問い合わせを受けて随時見直し・修正します。`})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`運営者について`}),(0,Z.jsx)(`p`,{children:`本サイトは、統計学の学習を個人的に進める中で、同じように学んでいる方の助けになればと思い作成・公開しています。`}),(0,Z.jsxs)(`p`,{children:[`お問い合わせは`,(0,Z.jsx)(`a`,{href:`https://forms.gle/ccMv7oKwz6ysDHBe6`,target:`_blank`,rel:`noopener noreferrer`,children:`こちらのGoogleフォーム`}),`からお願いします。`]})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`免責事項`}),(0,Z.jsx)(`p`,{children:`本サイトの解説・問題・公式は学習目的で作成されており、内容の正確性・完全性を保証するものではありません。本サイトの情報を利用したことによるいかなる損害についても、運営者は責任を負いかねます。また、本サイトは統計検定への合格を保証するものではありません。`})]})]})},`about`):r===`guide`?(0,Z.jsx)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:(0,Z.jsx)(ho,{})},`guide`):r===`usecase`?(0,Z.jsx)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:(0,Z.jsx)(`div`,{dangerouslySetInnerHTML:{__html:yo(window.location.pathname.startsWith(`/stats-pre1/`)?`/stats-pre1`:``)}})},`usecase`):r===`privacy`?(0,Z.jsx)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:(0,Z.jsxs)(`div`,{className:`privacy-page`,children:[(0,Z.jsx)(`h2`,{children:`プライバシーポリシー`}),(0,Z.jsx)(`p`,{className:`privacy-updated`,children:`最終更新：2025年4月`}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`1. サイトについて`}),(0,Z.jsx)(`p`,{children:`本サイト「統計検定 準1級 学習リファレンス」は、統計検定準1級の学習を支援することを目的とした個人運営のサイトです。`}),(0,Z.jsx)(`p`,{className:`privacy-disclaimer`,children:`⚠️ 本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。試験の出題範囲・申込方法・合否については、必ず公式サイトをご確認ください。`})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`2. Google Analytics の利用について`}),(0,Z.jsxs)(`p`,{children:[`本サイトでは、アクセス状況を把握するために `,(0,Z.jsx)(`strong`,{children:`Google Analytics`}),`（Google LLC 提供）を使用しています。`]}),(0,Z.jsxs)(`p`,{children:[(0,Z.jsx)(`strong`,{children:`送信される情報の例：`}),`閲覧したページのURL・滞在時間・使用デバイス・おおまかな地域情報（IPアドレスから推定）など。これらの情報はCookieを通じてGoogleのサーバーに送信されます。個人を特定する情報は収集しません。`]}),(0,Z.jsxs)(`p`,{children:[(0,Z.jsx)(`strong`,{children:`利用目的：`}),`コンテンツ改善のためのアクセス分析`]}),(0,Z.jsxs)(`p`,{children:[(0,Z.jsx)(`strong`,{children:`オプトアウト：`}),(0,Z.jsx)(`a`,{href:`https://tools.google.com/dlpage/gaoptout`,target:`_blank`,rel:`noopener noreferrer`,children:`Google アナリティクス オプトアウト アドオン`}),`をインストールすることで、データ送信を無効にできます。`]}),(0,Z.jsxs)(`p`,{children:[`Googleのプライバシーポリシーは`,(0,Z.jsx)(`a`,{href:`https://policies.google.com/privacy`,target:`_blank`,rel:`noopener noreferrer`,children:`こちら`}),`をご参照ください。`]})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`3. Google AdSense の利用について`}),(0,Z.jsxs)(`p`,{children:[`本サイトでは、広告配信のために `,(0,Z.jsx)(`strong`,{children:`Google AdSense`}),`（Google LLC 提供）を使用しています。`]}),(0,Z.jsxs)(`p`,{children:[(0,Z.jsx)(`strong`,{children:`送信される情報の例：`}),`閲覧履歴・Cookieに保存された識別情報など。これらは広告のパーソナライズ（行動ターゲティング）に使用されます。`]}),(0,Z.jsxs)(`p`,{children:[(0,Z.jsx)(`strong`,{children:`利用目的：`}),`サイト運営費用の確保`]}),(0,Z.jsxs)(`p`,{children:[(0,Z.jsx)(`strong`,{children:`オプトアウト：`}),(0,Z.jsx)(`a`,{href:`https://www.google.com/settings/ads`,target:`_blank`,rel:`noopener noreferrer`,children:`広告設定ページ`}),`でパーソナライズ広告を無効にできます。また、`,(0,Z.jsx)(`a`,{href:`https://www.aboutads.info/choices/`,target:`_blank`,rel:`noopener noreferrer`,children:`Digital Advertising Alliance`}),` のオプトアウトツールもご利用いただけます。`]})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`4. Cookieについて`}),(0,Z.jsx)(`p`,{children:`本サイトでは、Google Analytics および Google AdSense の機能提供のためにCookieを使用しています。ブラウザの設定からCookieを無効にすることができますが、一部機能が正常に動作しない場合があります。`})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`5. 学習進捗データについて`}),(0,Z.jsxs)(`p`,{children:[`クイズの得点・完了状況は、お使いのブラウザの `,(0,Z.jsx)(`strong`,{children:`ローカルストレージ`}),` にのみ保存されます。このデータは外部サーバーへ送信されることはなく、運営者も閲覧できません。ブラウザのデータ削除により消去されます。`]})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`6. コンテンツの免責事項`}),(0,Z.jsx)(`p`,{children:`本サイトの解説・問題・公式は学習目的で作成されており、内容の正確性を保証するものではありません。本サイトの情報を利用したことによるいかなる損害についても、運営者は責任を負いかねます。また、本サイトは統計検定への合格を保証するものではありません。`})]}),(0,Z.jsxs)(`section`,{children:[(0,Z.jsx)(`h3`,{children:`7. 本ポリシーの変更`}),(0,Z.jsx)(`p`,{children:`本ポリシーは予告なく変更される場合があります。変更後のポリシーはこのページへの掲載をもって効力を生じます。`})]})]})},`privacy`):(0,Z.jsxs)(i.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},children:[(0,Z.jsx)(`div`,{className:`search-container`,style:{marginBottom:`2rem`},children:(0,Z.jsxs)(`div`,{className:`search-input-wrapper`,children:[(0,Z.jsx)(_a,{size:18,className:`search-icon`}),(0,Z.jsx)(`input`,{type:`text`,placeholder:`用語を検索...`,value:o,onChange:e=>s(e.target.value),className:`search-input`}),o&&(0,Z.jsx)(`button`,{onClick:()=>s(``),className:`search-clear`,children:(0,Z.jsx)(Ca,{size:16})})]})}),(0,Z.jsx)(`div`,{className:`glossary-grid`,children:Object.values(Vi).filter(e=>!o||e.term.toLowerCase().includes(o.toLowerCase())||e.explanation.toLowerCase().includes(o.toLowerCase())).map(e=>{let t=E(e.id);return(0,Z.jsxs)(`div`,{id:`glossary-${e.id}`,className:`card-glossary`,children:[(0,Z.jsxs)(`div`,{className:`glossary-header`,children:[(0,Z.jsx)(`h4`,{children:ae(e.term)}),(0,Z.jsx)(`span`,{className:`badge-level ${{基礎:`basic`,中級:`intermediate`,上級:`advanced`}[e.level]??`basic`}`,children:e.level})]}),(0,Z.jsx)(`div`,{className:`glossary-explanation`,children:ae(e.explanation)}),e.formula&&(0,Z.jsx)(`div`,{className:`glossary-formula`,children:(0,Z.jsx)(Ja,{formula:e.formula})}),e.relatedTerms&&e.relatedTerms.length>0&&(0,Z.jsxs)(`div`,{className:`related-links`,children:[(0,Z.jsx)(`p`,{className:`label-related`,children:`関連用語：`}),(0,Z.jsx)(`div`,{className:`links-row`,children:e.relatedTerms.map(e=>Vi[e]&&(0,Z.jsxs)(`button`,{className:`btn-link`,onClick:()=>{document.getElementById(`glossary-${e}`)?.scrollIntoView({behavior:`smooth`,block:`center`})},children:[Vi[e].term,` `,(0,Z.jsx)(ta,{size:12})]},e))})]}),t.length>0&&(0,Z.jsxs)(`div`,{className:`related-links`,children:[(0,Z.jsx)(`p`,{className:`label-related`,children:`解説ページ：`}),(0,Z.jsx)(`div`,{className:`links-row`,children:t.map(e=>(0,Z.jsxs)(`a`,{className:`btn-link`,href:Q(e.id),onClick:$(()=>x(e.id)),children:[ae(e.title),` `,(0,Z.jsx)(ta,{size:12})]},e.id))})]})]},e.id)})})]},`glos`)})}),(0,Z.jsxs)(`footer`,{className:`site-footer`,children:[(0,Z.jsx)(`p`,{className:`footer-disclaimer`,children:`本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。`}),(0,Z.jsxs)(`div`,{className:`footer-links`,children:[(0,Z.jsx)(`a`,{className:`footer-link`,href:Q(`about`),onClick:$(()=>S(`about`)),children:`サイトについて`}),(0,Z.jsx)(`a`,{className:`footer-link`,href:Q(`privacy`),onClick:$(()=>S(`privacy`)),children:`プライバシーポリシー`}),(0,Z.jsx)(`a`,{className:`footer-link`,href:`https://study-apps.com/editorial-policy/`,children:`編集方針`}),(0,Z.jsx)(`a`,{className:`footer-link`,href:`https://forms.gle/ccMv7oKwz6ysDHBe6`,target:`_blank`,rel:`noopener noreferrer`,children:`お問い合わせ`})]}),(0,Z.jsxs)(`p`,{className:`footer-series`,children:[`同じシリーズ：`,(0,Z.jsx)(`a`,{className:`footer-link`,href:`https://study-apps.com/stats-g3/`,children:`統計検定 3級`}),` `,(0,Z.jsx)(`a`,{className:`footer-link`,href:`https://study-apps.com/stats-g2/`,children:`統計検定 2級`})]}),(0,Z.jsxs)(`p`,{className:`footer-copy`,children:[`© `,new Date().getFullYear(),` 統計検定 準1級 学習リファレンス`]})]})]})}(0,y.createRoot)(document.getElementById(`root`)).render((0,Z.jsx)(b.StrictMode,{children:(0,Z.jsx)(Po,{})}));