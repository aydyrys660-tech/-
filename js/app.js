{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const R=x=>`<span class="rt"><span class="rs">√</span><span class="rr">${x}</span></span>`;
const SS=(sub,sup)=>`<span class="ss"><sup>${sup}</sup><sub>${sub}</sub></span>`;
const INT=(a,b)=>`<span class="int">∫</span>${SS(a,b)}`;
const fmt=n=>{if(!isFinite(n))return '—';let s=String(+(+n).toFixed(4));return s.replace('-','−').replace('.',',')};
const pn=n=>n<0?`(${fmt(n)})`:fmt(n);
const num=v=>parseFloat(String(v).replace(',','.').replace('−','-'));
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const frac=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;if(q===1)return fmt(p);return (p<0?'−':'')+F(Math.abs(p),q)};
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3800)};
const copy=async txt=>{try{await navigator.clipboard.writeText(txt);toast('Көшірілді ✓')}catch(e){toast('Көшіру мүмкін болмады — мәтінді белгілеп, Ctrl+C басыңыз')}};
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const probe=document.createElement('i');probe.style.display='none';document.body.appendChild(probe);
const css=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const calm=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const replay=el=>{el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')};
const poly=(a,b,c)=>{let s='';const t=(k,v,first)=>{if(!k)return '';const ak=Math.abs(k);const co=(ak===1&&v)?'':fmt(ak);return (first?(k<0?'−':''):` ${k<0?'−':'+'} `)+co+v};s+=t(a,'x²',true);s+=t(b,'x',!s);s+=t(c,'',!s);return s||'0'};
const lt=(a,b)=>{let s=a===0?'':a===1?'x':a===-1?'−x':`${fmt(a)}x`;if(b>0)s+=s?` + ${b}`:`${b}`;else if(b<0)s+=s?` − ${-b}`:`−${-b}`;return s||'0'};
let DL=null;try{window.claude?.use?.('downloads').then(d=>{DL=d;if(d)$$('.prt').forEach(b=>b.hidden=true)}).catch(()=>{})}catch(e){}

/* ---------- FORMULAS DATA ---------- */
const CATS={alg:'Алгебра',geo:'Геометрия',trig:'Тригонометрия',an:'Туынды мен интеграл',prob:'Ықтималдық'};
const fact=n=>{if(n<0||n>170||n%1)return NaN;let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const FORM=[
{c:'alg',n:'Қосындының квадраты',h:'(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>',p:'(a+b)^2 = a^2 + 2ab + b^2',in:['a','b'],v:[3,4],f:([a,b])=>`(a + b)² = ${fmt((a+b)**2)}`},
{c:'alg',n:'Айырманың квадраты',h:'(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>',p:'(a-b)^2 = a^2 - 2ab + b^2',in:['a','b'],v:[7,2],f:([a,b])=>`(a − b)² = ${fmt((a-b)**2)}`},
{c:'alg',n:'Квадраттар айырмасы',h:'a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b)',p:'a^2 - b^2 = (a-b)(a+b)',in:['a','b'],v:[13,7],f:([a,b])=>`a² − b² = ${fmt(a*a-b*b)}`},
{c:'alg',n:'Квадрат теңдеудің түбірлері',h:`D = b<sup>2</sup> − 4ac, &nbsp; x<sub>1,2</sub> = ${F('−b ± '+R('D'),'2a')}`,p:'D = b^2 - 4ac; x = (-b ± √D) / 2a',in:['a','b','c'],v:[1,-5,6],f:([a,b,c])=>{const D=b*b-4*a*c;if(!a)return 'a ≠ 0 болуы керек';if(D<0)return `D = ${fmt(D)} < 0, түбір жоқ`;const s=Math.sqrt(D);return D===0?`D = 0; x = ${fmt(-b/(2*a))}`:`D = ${fmt(D)}; x₁ = ${fmt((-b-s)/(2*a))}; x₂ = ${fmt((-b+s)/(2*a))}`}},
{c:'alg',n:'Виет теоремасы',h:`x<sub>1</sub> + x<sub>2</sub> = −${F('b','a')}, &nbsp; x<sub>1</sub>·x<sub>2</sub> = ${F('c','a')}`,p:'x1 + x2 = -b/a; x1·x2 = c/a',in:['a','b','c'],v:[1,-5,6],f:([a,b,c])=>a?`x₁ + x₂ = ${fmt(-b/a)}; x₁·x₂ = ${fmt(c/a)}`:'a ≠ 0'},
{c:'alg',n:'Дәреже қасиеттері',h:'a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup>, &nbsp; (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>',p:'a^m · a^n = a^(m+n); (a^m)^n = a^(mn)',in:['a','m','n'],v:[2,3,4],f:([a,m,n])=>`aᵐ·aⁿ = ${fmt(a**(m+n))}`},
{c:'alg',n:'Логарифм',h:'log<sub>a</sub>(xy) = log<sub>a</sub>x + log<sub>a</sub>y, &nbsp; log<sub>a</sub>a<sup>k</sup> = k',p:'log_a(xy) = log_a x + log_a y',in:['a','x'],v:[2,8],f:([a,x])=>a>0&&a!==1&&x>0?`logₐx = ${fmt(Math.log(x)/Math.log(a))}`:'a > 0, a ≠ 1, x > 0'},
{c:'alg',n:'Арифметикалық прогрессия',h:`a<sub>n</sub> = a<sub>1</sub> + (n − 1)d, &nbsp; S<sub>n</sub> = ${F('(a<sub>1</sub> + a<sub>n</sub>)·n','2')}`,p:'a_n = a_1 + (n-1)d; S_n = (a_1 + a_n)·n / 2',in:['a₁','d','n'],v:[3,4,10],f:([a,d,n])=>{const an=a+(n-1)*d;return `aₙ = ${fmt(an)}; Sₙ = ${fmt((a+an)*n/2)}`}},
{c:'alg',n:'Геометриялық прогрессия',h:`b<sub>n</sub> = b<sub>1</sub>q<sup>n−1</sup>, &nbsp; S<sub>n</sub> = ${F('b<sub>1</sub>(q<sup>n</sup> − 1)','q − 1')}`,p:'b_n = b_1·q^(n-1); S_n = b_1(q^n - 1)/(q - 1)',in:['b₁','q','n'],v:[2,3,5],f:([b,q,n])=>`bₙ = ${fmt(b*q**(n-1))}; Sₙ = ${fmt(q===1?b*n:b*(q**n-1)/(q-1))}`},
{c:'alg',n:'Санның пайызы',h:`x = ${F('a · p','100')}`,p:'x = a·p / 100',in:['a','p, %'],v:[2500,12],f:([a,p])=>`x = ${fmt(a*p/100)}`},
{c:'geo',n:'Пифагор теоремасы',h:`c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>, &nbsp; c = ${R('a<sup>2</sup> + b<sup>2</sup>')}`,p:'c^2 = a^2 + b^2',in:['a','b'],v:[3,4],f:([a,b])=>`c = ${fmt(Math.hypot(a,b))}`},
{c:'geo',n:'Шеңбер мен дөңгелек',h:'C = 2πr, &nbsp; S = πr<sup>2</sup>',p:'C = 2πr; S = πr^2',in:['r'],v:[5],f:([r])=>`C = ${fmt(2*Math.PI*r)}; S = ${fmt(Math.PI*r*r)}`},
{c:'geo',n:'Үшбұрыштың ауданы',h:`S = ${F('1','2')}a·h = ${F('1','2')}ab·sin γ`,p:'S = 1/2·a·h',in:['a','h'],v:[6,4],f:([a,h])=>`S = ${fmt(a*h/2)}`},
{c:'geo',n:'Герон формуласы',h:`S = ${R('p(p − a)(p − b)(p − c)')}, &nbsp; p = ${F('a + b + c','2')}`,p:'S = √(p(p-a)(p-b)(p-c)), p = (a+b+c)/2',in:['a','b','c'],v:[13,14,15],f:([a,b,c])=>{const p=(a+b+c)/2,v=p*(p-a)*(p-b)*(p-c);return v>0?`S = ${fmt(Math.sqrt(v))}`:'Мұндай үшбұрыш жоқ'}},
{c:'geo',n:'Трапецияның ауданы',h:`S = ${F('a + b','2')}·h`,p:'S = (a+b)/2·h',in:['a','b','h'],v:[5,9,4],f:([a,b,h])=>`S = ${fmt((a+b)/2*h)}`},
{c:'geo',n:'Косинустар теоремасы',h:'c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2ab·cos γ',p:'c^2 = a^2 + b^2 - 2ab·cos γ',in:['a','b','γ°'],v:[5,8,60],f:([a,b,g])=>`c = ${fmt(Math.sqrt(a*a+b*b-2*a*b*Math.cos(g*Math.PI/180)))}`},
{c:'geo',n:'Цилиндрдің көлемі',h:'V = πr<sup>2</sup>h',p:'V = πr^2·h',in:['r','h'],v:[3,10],f:([r,h])=>`V = ${fmt(Math.PI*r*r*h)}`},
{c:'geo',n:'Конустың көлемі',h:`V = ${F('1','3')}πr<sup>2</sup>h`,p:'V = 1/3·πr^2·h',in:['r','h'],v:[3,4],f:([r,h])=>`V = ${fmt(Math.PI*r*r*h/3)}`},
{c:'geo',n:'Шардың көлемі мен беті',h:`V = ${F('4','3')}πr<sup>3</sup>, &nbsp; S = 4πr<sup>2</sup>`,p:'V = 4/3·πr^3; S = 4πr^2',in:['r'],v:[2],f:([r])=>`V = ${fmt(4/3*Math.PI*r**3)}; S = ${fmt(4*Math.PI*r*r)}`},
{c:'trig',n:'Негізгі тригонометриялық тепе-теңдік',h:'sin<sup>2</sup>α + cos<sup>2</sup>α = 1',p:'sin^2 α + cos^2 α = 1',in:['α°'],v:[30],f:([a])=>{const r=a*Math.PI/180;return `sin α = ${fmt(Math.sin(r))}; cos α = ${fmt(Math.cos(r))}`}},
{c:'trig',n:'Тангенс пен котангенс',h:`tg α = ${F('sin α','cos α')}, &nbsp; ctg α = ${F('cos α','sin α')}`,p:'tg α = sin α / cos α',in:['α°'],v:[45],f:([a])=>Math.abs(Math.cos(a*Math.PI/180))<1e-12?'tg α анықталмаған':`tg α = ${fmt(Math.tan(a*Math.PI/180))}`},
{c:'trig',n:'Қос бұрыштың формулалары',h:'sin 2α = 2 sin α cos α<br>cos 2α = cos<sup>2</sup>α − sin<sup>2</sup>α',p:'sin 2α = 2sinα·cosα; cos 2α = cos^2α - sin^2α',in:['α°'],v:[30],f:([a])=>{const r=a*Math.PI/180;return `sin 2α = ${fmt(Math.sin(2*r))}; cos 2α = ${fmt(Math.cos(2*r))}`}},
{c:'trig',n:'Синустар теоремасы',h:`${F('a','sin α')} = ${F('b','sin β')} = ${F('c','sin γ')} = 2R`,p:'a/sin α = b/sin β = c/sin γ = 2R',in:['a','α°'],v:[10,30],f:([a,al])=>`R = ${fmt(a/(2*Math.sin(al*Math.PI/180)))}`},
{c:'trig',n:'Градусты радианға айналдыру',h:`α<sub>рад</sub> = α° · ${F('π','180')}`,p:'α(rad) = α°·π/180',in:['α°'],v:[180],f:([a])=>`${fmt(a*Math.PI/180)} рад`},
{c:'an',n:'Дәрежелік функцияның туындысы',h:'(x<sup>n</sup>)′ = n·x<sup>n−1</sup>',p:"(x^n)' = n·x^(n-1)",in:['n','x'],v:[3,2],f:([n,x])=>`f′(x) = ${fmt(n*x**(n-1))}`},
{c:'an',n:'Негізгі туындылар',h:'(sin x)′ = cos x, &nbsp; (cos x)′ = −sin x<br>(e<sup>x</sup>)′ = e<sup>x</sup>, &nbsp; (ln x)′ = 1/x',p:"(sin x)' = cos x; (cos x)' = -sin x; (e^x)' = e^x; (ln x)' = 1/x"},
{c:'an',n:'Көбейтінді мен бөлінді туындысы',h:`(uv)′ = u′v + uv′<br>(${F('u','v')})′ = ${F('u′v − uv′','v<sup>2</sup>')}`,p:"(uv)' = u'v + uv'; (u/v)' = (u'v - uv')/v^2"},
{c:'an',n:'Жанаманың теңдеуі',h:'y = f(x<sub>0</sub>) + f′(x<sub>0</sub>)(x − x<sub>0</sub>)',p:"y = f(x0) + f'(x0)(x - x0)"},
{c:'an',n:'Анықталмаған интеграл',h:`<span class="int">∫</span>x<sup>n</sup>dx = ${F('x<sup>n+1</sup>','n + 1')} + C, &nbsp; n ≠ −1`,p:'∫x^n dx = x^(n+1)/(n+1) + C'},
{c:'an',n:'Ньютон — Лейбниц формуласы',h:`${INT('a','b')} f(x)dx = F(b) − F(a)`,p:'∫[a,b] f(x)dx = F(b) - F(a)',in:['n','a','b'],v:[2,0,3],f:([n,a,b])=>n===-1?'n ≠ −1':`∫ₐᵇ xⁿdx = ${fmt((b**(n+1)-a**(n+1))/(n+1))}`},
{c:'prob',n:'Классикалық ықтималдық',h:`P(A) = ${F('m','n')}`,p:'P(A) = m/n',in:['m','n'],v:[3,6],f:([m,n])=>n>0&&m>=0&&m<=n?`P(A) = ${fmt(m/n)}`:'0 ≤ m ≤ n болуы керек'},
{c:'prob',n:'Алмастырулар',h:'P<sub>n</sub> = n! = 1·2·3·…·n',p:'P_n = n!',in:['n'],v:[5],f:([n])=>`Pₙ = ${fmt(fact(n))}`},
{c:'prob',n:'Терулер',h:`C${SS('n','k')} = ${F('n!','k!(n − k)!')}`,p:'C(n,k) = n! / (k!(n-k)!)',in:['n','k'],v:[6,2],f:([n,k])=>k>n?'k ≤ n болуы керек':`C = ${fmt(fact(n)/(fact(k)*fact(n-k)))}`},
{c:'prob',n:'Орналастырулар',h:`A${SS('n','k')} = ${F('n!','(n − k)!')}`,p:'A(n,k) = n! / (n-k)!',in:['n','k'],v:[5,3],f:([n,k])=>k>n?'k ≤ n болуы керек':`A = ${fmt(fact(n)/fact(n-k))}`},
{c:'prob',n:'Арифметикалық орта',h:`x̄ = ${F('x<sub>1</sub> + x<sub>2</sub> + … + x<sub>n</sub>','n')}`,p:'x̄ = (x1 + ... + xn)/n',in:['x₁','x₂','x₃','x₄'],v:[4,5,3,5],f:v=>`x̄ = ${fmt(v.reduce((s,x)=>s+x,0)/v.length)}`}
];
let fcat='all';
$('#fcats').innerHTML=[['all','Барлығы'],...Object.entries(CATS)].map(([k,v])=>`<button class="chip" data-c="${k}" aria-pressed="${k==='all'}">${v}</button>`).join('');
$('#fcats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;fcat=b.dataset.c;$$('#fcats .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));renderF(true)});
const renderF=anim=>{const q=$('#fq').value.trim().toLowerCase();
  const list=FORM.map((f,i)=>({...f,i})).filter(f=>(fcat==='all'||f.c===fcat)&&(!q||(f.n+' '+f.p+' '+CATS[f.c]).toLowerCase().includes(q)));
  $('#fgrid').innerHTML=list.length?list.map((f,j)=>`<div class="card lift fc" id="fc${f.i}" ${anim?`style="animation:rise .5s ${Math.min(j,12)*45}ms both"`:''}><span class="ftag c-${f.c}">${CATS[f.c]}</span><h3>${f.n}</h3><div class="fx">${f.h}</div>${f.in?`<div class="calc" data-i="${f.i}">${f.in.map((l,k)=>`<label><span>${l}</span><input type="text" inputmode="decimal" value="${f.v[k]}"></label>`).join('')}<output class="res"></output></div>`:''}<button class="btn sm" data-cp="${f.i}" style="align-self:flex-start;margin-top:auto">Көшіру</button></div>`).join(''):`<div class="empty">«${esc(q)}» бойынша формула табылмады. Басқа сөзбен іздеп көріңіз.</div>`;
  $$('#fgrid .calc').forEach(c=>calcRun(c))};
const calcRun=(el,b)=>{const f=FORM[el.dataset.i];const v=[...el.querySelectorAll('input')].map(i=>num(i.value));const o=el.querySelector('output');if(v.some(isNaN)){o.textContent='Сан енгізіңіз';return}try{o.textContent=f.f(v)}catch(e){o.textContent='—'}if(b){o.classList.remove('bump');void o.offsetWidth;o.classList.add('bump')}};
$('#fgrid').addEventListener('input',e=>{const c=e.target.closest('.calc');if(c)calcRun(c,1)});
$('#fgrid').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){const f=FORM[b.dataset.cp];copy(`${f.n}: ${f.p}`)}});
$('#fq').addEventListener('input',()=>renderF(false));
renderF(false);

/* ---------- GUIDES ---------- */
const GUIDES=[
{n:'Квадрат теңдеу',d:'ax² + bx + c = 0 теңдеуін дискриминант арқылы шешу.',in:[['a',1],['b',-5],['c',6]],s:([a,b,c])=>{
  if(!a)throw 'a ≠ 0 болуы керек, әйтпесе теңдеу сызықтық болады.';
  const st=[['Теңдеуді жазамыз',`${poly(a,b,c)} = 0`],['Коэффициенттерді анықтаймыз',`a = ${fmt(a)}, &nbsp; b = ${fmt(b)}, &nbsp; c = ${fmt(c)}`]];
  const D=b*b-4*a*c;st.push(['Дискриминантты есептейміз',`D = b² − 4ac = ${pn(b)}² − 4·${pn(a)}·${pn(c)} = <b>${fmt(D)}</b>`]);
  if(D<0){st.push(['Қорытынды','D < 0, сондықтан теңдеудің нақты түбірлері жоқ.','ok']);return st}
  const sq=Math.sqrt(D),int=[a,b,c].every(Number.isInteger)&&Number.isInteger(sq);
  if(D===0){const x=-b/(2*a);st.push(['D = 0 — бір түбір',`x = ${F('−b','2a')} = ${F(fmt(-b),fmt(2*a))} = <b>${int?frac(-b,2*a):fmt(x)}</b>`]);st.push(['Тексеру',`a·x² + b·x + c = ${fmt(a*x*x+b*x+c)} ✓`,'ok']);return st}
  const x1=(-b-sq)/(2*a),x2=(-b+sq)/(2*a);
  st.push(['D > 0 — екі түбір бар',`x<sub>1,2</sub> = ${F(`${fmt(-b)} ± ${R(fmt(D))}`,fmt(2*a))}`]);
  st.push(['Түбірлерді табамыз',`x<sub>1</sub> = <b>${int?frac(-b-sq,2*a):fmt(x1)}</b>, &nbsp; x<sub>2</sub> = <b>${int?frac(-b+sq,2*a):fmt(x2)}</b>`+(int?'':' (жуықтап)')]);
  st.push(['Виет теоремасымен тексереміз',`x<sub>1</sub> + x<sub>2</sub> = ${fmt(x1+x2)} = −b/a ✓, &nbsp; x<sub>1</sub>·x<sub>2</sub> = ${fmt(x1*x2)} = c/a ✓`,'ok']);return st}},
{n:'Сызықтық теңдеу',d:'ax + b = cx + d теңдеуін белгісізді бір жаққа жинау арқылы шешу.',in:[['a',5],['b',-7],['c',2],['d',8]],s:([a,b,c,d])=>{
  const st=[['Теңдеуді жазамыз',`${lt(a,b)} = ${lt(c,d)}`],['x бар мүшелерді сол жаққа, сандарды оң жаққа көшіреміз (таңбасы өзгереді)',`${fmt(a)}x − ${pn(c)}x = ${fmt(d)} − ${pn(b)}`],['Ұқсас мүшелерді біріктіреміз',`${fmt(a-c)}x = ${fmt(d-b)}`]];
  if(a===c){st.push(['Қорытынды',d===b?'0·x = 0 — x кез келген сан (шешімі шексіз көп).':'0·x ≠ 0 — шешімі жоқ.','ok']);return st}
  st.push(['Екі жағын x коэффициентіне бөлеміз',`x = ${F(fmt(d-b),fmt(a-c))} = <b>${[a,b,c,d].every(Number.isInteger)?frac(d-b,a-c):fmt((d-b)/(a-c))}</b>`]);
  const x=(d-b)/(a-c);st.push(['Тексеру',`сол жақ: ${fmt(a*x+b)}, &nbsp; оң жақ: ${fmt(c*x+d)} ✓`,'ok']);return st}},
{n:'Теңдеулер жүйесі',d:'a₁x + b₁y = c₁, a₂x + b₂y = c₂ жүйесін Крамер ережесімен шешу.',in:[['a₁',2],['b₁',3],['c₁',13],['a₂',1],['b₂',-1],['c₂',-1]],s:([a1,b1,c1,a2,b2,c2])=>{
  const eq=(a,b,c)=>`${lt(a,0)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':fmt(Math.abs(b))}y = ${fmt(c)}`;
  const st=[['Жүйені жазамыз',`${eq(a1,b1,c1)}<br>${eq(a2,b2,c2)}`]];
  const D=a1*b2-a2*b1,Dx=c1*b2-c2*b1,Dy=a1*c2-a2*c1;
  st.push(['Бас анықтауышты табамыз',`Δ = a₁b₂ − a₂b₁ = ${pn(a1)}·${pn(b2)} − ${pn(a2)}·${pn(b1)} = <b>${fmt(D)}</b>`]);
  if(!D){st.push(['Қорытынды','Δ = 0 — жүйенің не шешімі жоқ, не шексіз көп шешімі бар.','ok']);return st}
  st.push(['Δx пен Δy анықтауыштары',`Δx = c₁b₂ − c₂b₁ = ${fmt(Dx)}, &nbsp; Δy = a₁c₂ − a₂c₁ = ${fmt(Dy)}`]);
  const I=[a1,b1,c1,a2,b2,c2].every(Number.isInteger);
  st.push(['Белгісіздерді табамыз',`x = ${F('Δx','Δ')} = <b>${I?frac(Dx,D):fmt(Dx/D)}</b>, &nbsp; y = ${F('Δy','Δ')} = <b>${I?frac(Dy,D):fmt(Dy/D)}</b>`]);
  const x=Dx/D,y=Dy/D;st.push(['Тексеру',`${fmt(a1*x+b1*y)} = ${fmt(c1)}, &nbsp; ${fmt(a2*x+b2*y)} = ${fmt(c2)} ✓`,'ok']);return st}},
{n:'Пифагор теоремасы',d:'Тікбұрышты үшбұрыштың гипотенузасын катеттер арқылы табу.',in:[['a',6],['b',8]],s:([a,b])=>{
  if(a<=0||b<=0)throw 'Катеттер оң сан болуы керек.';const c2=a*a+b*b,c=Math.sqrt(c2);
  return [['Сызба: катеттер a мен b, гипотенуза c','c² = a² + b²'],['Мәндерді қоямыз',`c² = ${fmt(a)}² + ${fmt(b)}² = ${fmt(a*a)} + ${fmt(b*b)} = ${fmt(c2)}`],['Квадрат түбір табамыз',`c = ${R(fmt(c2))} = <b>${fmt(c)}</b>`+(Number.isInteger(c)?'':' (жуықтап)')],['Тексеру',`Гипотенуза ең үлкен қабырға: ${fmt(c)} > ${fmt(Math.max(a,b))} ✓`,'ok']]}},
{n:'Пайызға өзгерту',d:'Шаманы p%-ға арттыру немесе азайту (баға, жалақы, халық саны).',in:[['Бастапқы мән',12000],['p, %',15],['1 — өсу, −1 — кему',1]],s:([N,p,k])=>{
  const sg=k<0?-1:1,d=N*p/100;
  return [['Шаманың 1%-ын табамыз',`${fmt(N)} : 100 = ${fmt(N/100)}`],[`${fmt(p)}%-ын табамыз`,`${fmt(N/100)} · ${fmt(p)} = ${fmt(d)}`],[sg>0?'Бастапқы мәнге қосамыз':'Бастапқы мәннен азайтамыз',`${fmt(N)} ${sg>0?'+':'−'} ${fmt(d)} = <b>${fmt(N+sg*d)}</b>`],['Бір әрекетпен тексеру',`${fmt(N)} · ${fmt(1+sg*p/100)} = ${fmt(N*(1+sg*p/100))} ✓`,'ok']]}},
{n:'Арифметикалық прогрессия',d:'n-ші мүшесін және алғашқы n мүшесінің қосындысын табу.',in:[['a₁',3],['d',4],['n',10]],s:([a,d,n])=>{
  if(n<1||!Number.isInteger(n))throw 'n — натурал сан болуы керек.';const an=a+(n-1)*d;
  return [['Берілгені',`a₁ = ${fmt(a)}, &nbsp; d = ${fmt(d)}, &nbsp; n = ${fmt(n)}`],['n-ші мүшенің формуласы',`aₙ = a₁ + (n − 1)d = ${fmt(a)} + ${fmt(n-1)}·${pn(d)} = <b>${fmt(an)}</b>`],['Қосынды формуласы',`Sₙ = ${F('(a₁ + aₙ)·n','2')} = ${F(`(${fmt(a)} + ${pn(an)})·${fmt(n)}`,'2')} = <b>${fmt((a+an)*n/2)}</b>`],['Тексеру (алғашқы мүшелер)',Array.from({length:Math.min(n,6)},(_,i)=>fmt(a+i*d)).join('; ')+(n>6?'; …':''),'ok']]}}
];
let gi=0,gsteps=[],gshown=0,gclass=false;
$('#gtabs').innerHTML=GUIDES.map((g,i)=>`<button class="chip" role="tab" aria-selected="${!i}" data-g="${i}">${g.n}</button>`).join('');
$('#gtabs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;gi=+b.dataset.g;$$('#gtabs .chip').forEach(x=>x.setAttribute('aria-selected',x===b));renderG();replay($('#gpanel'))});
const renderG=()=>{const g=GUIDES[gi];$('#gpanel').innerHTML=`<div class="gtop"><div><h3 style="font-size:24px">${g.n}</h3><p style="color:var(--mute);margin-top:6px">${g.d}</p></div><label class="tg"><input type="checkbox" id="gmode" ${gclass?'checked':''}> Сыныпқа көрсету режимі</label></div>
  <div class="gin">${g.in.map(([l,v],j)=>`<div><label for="gi${j}">${l}</label><input type="text" inputmode="decimal" id="gi${j}" value="${v}" style="margin-top:4px"></div>`).join('')}</div>
  <div class="gbtns"><button class="btn b" id="gsolve">Шешу</button><button class="btn y" id="gnext">Келесі қадам →</button><button class="btn" id="gfull">Толық экран</button><button class="btn" id="gcopy">Көшіру</button></div>
  <div class="prog"><i id="gprog"></i></div><ol class="steps" id="steps"></ol>`;solveG()};
const showSteps=()=>{$('#gnext').hidden=!gclass||gshown>=gsteps.length;
  $('#steps').innerHTML=gsteps.slice(0,gshown).map(([t,m,k],i)=>`<li class="${k||''}" style="animation-delay:${gclass?0:i*.15}s"><div><b>${t}</b><div class="m">${m}</div></div></li>`).join('');
  $('#gprog').style.width=(gsteps.length?gshown/gsteps.length*100:0)+'%'};
const solveG=()=>{const g=GUIDES[gi];const v=g.in.map((_,j)=>num($('#gi'+j).value));
  if(v.some(isNaN)){gsteps=[['Барлық өріске сан енгізіңіз','','err']];gshown=1;showSteps();return}
  try{gsteps=g.s(v)}catch(e){gsteps=[[String(e),'','err']]}gshown=gclass?1:gsteps.length;showSteps()};
$('#gpanel').addEventListener('click',e=>{const id=e.target.id;if(id==='gsolve')solveG();
  if(id==='gnext'&&gshown<gsteps.length){gshown++;showSteps()}
  if(id==='gfull'){try{$('#gpanel').requestFullscreen().catch(()=>toast('Толық экран бұл терезеде рұқсат етілмеген'))}catch(x){toast('Толық экран бұл терезеде рұқсат етілмеген')}}
  if(id==='gcopy')copy(GUIDES[gi].n+'\n'+gsteps.map(([t,m],i)=>`${i+1}. ${t}: ${m.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ')}`).join('\n'))});
$('#gpanel').addEventListener('change',e=>{if(e.target.id==='gmode'){gclass=e.target.checked;solveG()}});
$('#gpanel').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')solveG()});
renderG();
$('#polya').innerHTML=[['Есепті түсіну','Не берілген? Не табу керек? Оқушыға шартты өз сөзімен айтқызыңыз.','var(--yel)'],['Жоспар құру','Ұқсас есепті еске түсіру, сызба салу, қажетті формуланы таңдау.','var(--blue)'],['Жоспарды орындау','Әр қадамды жазып, есептеуді тексеріп отыру.','var(--red)'],['Кері қарау','Жауап мағыналы ма? Басқа тәсілмен тексеруге бола ма?','var(--teal)']].map(([a,b,c],i)=>`<div class="card lift rv" style="border-top:10px solid ${c}"><b>${i+1}. ${a}</b><p>${b}</p></div>`).join('');

/* ---------- PLANS ---------- */
const STG=['Ұйымдастыру кезеңі','Білімді өзектендіру','Жаңа тақырыпты меңгеру','Бекіту, деңгейлік жұмыс','Бағалау және рефлексия','Үй тапсырмасы'];
const MIN={40:[2,5,12,14,5,2],45:[2,6,14,15,6,2]};
const PLANS=[
{g:5,t:'Бөлімдері әртүрлі жай бөлшектерді қосу және азайту',goal:'Бөлімдері әртүрлі жай бөлшектерді ортақ бөлімге келтіріп қосу және азайту.',crit:['Ең кіші ортақ еселікті табады','Бөлшектерді ортақ бөлімге келтіреді','Нәтижені қысқартып жазады'],
s:[['Сәлемдесу, пицца суреті арқылы тақырыпқа кіріспе.','Сұраққа жауап беріп, тақырыпты болжайды.','Слайд'],['Ауызша жаттығу: ЕКОЕ(4; 6), ЕКОЕ(3; 5), бөлшекті қысқарту.','Жауаптарды жұппен тексереді.','Wordwall жаттығуы'],['1/4 + 1/6 мысалында ортақ бөлімге келтіру алгоритмін қадамдап көрсету.','Алгоритмді дәптерге жазып, екі мысалды бірге шығарады.','МатКөмекші: «Бөлшектер» парағы'],['А — бөлімдері еселік; В — жалпы жағдай; С — мәтінді есеп.','Деңгейін таңдап шығарады, жұппен тексереді.','Үлестірме, А нұсқа'],['«Бағдаршам»: жасыл — түсіндім, сары — сұрағым бар.','Карточкамен өзін бағалайды.','Түрлі түсті карточкалар'],['6 мысал, деңгейлік.','Күнделікке жазады.','Үлестірме, Б нұсқа']],
diff:'Тапсырмалар үш деңгейге бөлінген; қолдау қажет оқушыға алгоритм-карточка беріледі, озат оқушыға мәтінді есеп.',ebk:'Шеңбер үлгілерімен көрнекі жұмыс, бір уақытта бір қадам, алгоритм карточкасы парта үстінде тұрады, тапсырма саны 3–4-ке дейін азайтылады.'},
{g:6,t:'Пропорция және оның негізгі қасиеті',goal:'Пропорцияның негізгі қасиетін қолданып белгісіз мүшені табу.',crit:['Пропорцияны қатынастардан ажыратады','Шеткі және ортаңғы мүшелерді анықтайды','Белгісіз мүшені табады'],
s:[['Рецепт бойынша торт пісіру жағдаяты.','Ингредиенттерді екі есе көбейтіп көреді.','Слайд, рецепт'],['Қатынасты қысқарту: 12 : 18, 0,5 : 2.','Тақтада шығарады.','Тақта'],['a : b = c : d ⇒ ad = bc; 3 : x = 6 : 10 мысалы.','Ережені өз сөзімен тұжырымдайды.','МатКөмекші формулалары'],['А — дайын пропорциядан x табу; В — масштаб есебі; С — тура және кері пропорционалдық.','Топпен шығарып, постер жасайды.','Үлестірме'],['«Екі жұлдыз, бір тілек» әдісі.','Көршісінің жұмысын бағалайды.','Стикерлер'],['Отбасындағы рецептті 3 адамға қайта есептеу.','Шағын зерттеу жазады.','Дәптер']],
diff:'Озат оқушыларға кері пропорционалдық есебі, қолдау қажет оқушыларға «айқас көбейту» сызбасы беріледі.',ebk:'Түсті белгілермен шеткі (көк) және ортаңғы (қызыл) мүшелер көрсетіледі, нақты заттармен (қасық, стакан) модельдеу.'},
{g:7,t:'Сызықтық функция және оның графигі',goal:'y = kx + b функциясының графигін салу және k мен b-ның мағынасын түсіндіру.',crit:['Екі нүкте арқылы график салады','k-ның таңбасы бойынша өсу/кемуді анықтайды','b — Oy осімен қиылысу нүктесі екенін түсіндіреді'],
s:[['Такси бағасы: отырғызу + әр км үшін төлем.','Бағаның қашықтыққа тәуелділігін айтады.','Слайд'],['Координаталық жазықтықта нүкте белгілеу.','Жұппен ойын: «Нүктені тап».','Торлы парақ'],['МатКөмекші тақтасында y = a·x + b жазып, a мен b жылжытқыштарын өзгерту.','Бақылап, k мен b рөлі туралы қорытынды жасайды.','Сайттағы графиктер тақтасы, Desmos'],['А — график салу; В — графиктен формула табу; С — екі түзудің қиылысуы.','Дәптерде салып, сайтта тексереді.','Үлестірме'],['Шығу парағы: «k < 0 болса, график…».','Сөйлемді аяқтайды.','Шығу парақшасы'],['Ұялы байланыс тарифтерін салыстыру.','Екі тарифтің графигін салады.','Тарифтер кестесі']],
diff:'Қолдау қажет оқушыларға мәндер кестесі дайын беріледі; озат оқушылар параллель түзулер шартын зерттейді.',ebk:'Интерактивті график арқылы көрнекі түсіндіру, бір параметрді ғана өзгерту, ірі торлы парақ қолдану.'},
{g:8,t:'Квадрат теңдеу. Дискриминант',goal:'Квадрат теңдеуді дискриминант арқылы шешу және түбірлер санын анықтау.',crit:['a, b, c коэффициенттерін анықтайды','Дискриминантты дұрыс есептейді','D таңбасы бойынша түбір санын анықтап, түбірлерді табады'],
s:[['Доп лақтыру траекториясы — парабола суреті.','Доп қай кезде жерге түседі деп болжайды.','Слайд'],['Толымсыз квадрат теңдеулер: x² = 9, x² − 4x = 0.','Ауызша шешеді.','Тақта'],['Формула: D = b² − 4ac; x² − 5x + 6 = 0 мысалы.','Сайттағы қадамдық шешушімен әр қадамды салыстырады.','МатКөмекші: «Квадрат теңдеу» нұсқаулығы'],['А — D > 0; В — D = 0 және D < 0; С — параметрі бар теңдеу.','Шығарып, Виет теоремасымен тексереді.','Үлестірме генераторы'],['«3–2–1»: 3 ұғым, 2 сұрақ, 1 қорытынды.','Жазбаша рефлексия.','Стикер'],['8 теңдеу (генератор, Б нұсқа).','Шығарып келеді.','Үлестірме']],
diff:'Қолдау қажет оқушыға коэффициенттерді жазу үлгісі беріледі; озат оқушыға «қандай a-да түбір жоқ?» деген зерттеу тапсырмасы.',ebk:'Алгоритм-карточка (4 қадам), калькулятор пайдалануға рұқсат, тапсырма саны азайтылып, уақыт ұзартылады.'},
{g:9,t:'Арифметикалық прогрессия',goal:'Арифметикалық прогрессияның n-ші мүшесі мен қосындысының формулаларын қолдану.',crit:['Прогрессия айырымын табады','aₙ формуласын қолданады','Sₙ формуласымен қосындыны есептейді'],
s:[['Гаусстың 1-ден 100-ге дейінгі сандар қосындысы туралы әңгімесі.','Тәсілін болжайды.','Слайд'],['Сандар тізбегінің заңдылығын табу.','Келесі мүшені айтады.','Wordwall'],['aₙ = a₁ + (n − 1)d және Sₙ формулаларын қорыту.','Формуланы мысалмен түсіндіреді.','МатКөмекші формулалары'],['А — aₙ табу; В — Sₙ табу; С — өмірлік есеп (жинақ ақша).','Топпен шығарып, қорғайды.','Үлестірме'],['«Бір минуттық эссе».','Не түсінгенін жазады.','Парақша'],['Жинақ жоспары: апта сайын 500 теңгеге көп салу.','Есептеп келеді.','Дәптер']],
diff:'Деңгейлік тапсырмалар; озат оқушыларға геометриялық прогрессиямен салыстыру.',ebk:'Тізбекті кубиктермен көрнекі құру, формулаға мәнді қою үлгісі беріледі.'},
{g:10,t:'y = sin x функциясы және оның графигі',goal:'y = sin x функциясының графигін салу және қасиеттерін сипаттау.',crit:['Бірлік шеңбер арқылы синус мәндерін түсіндіреді','Графикті бір периодта салады','Период, мәндер жиыны, нөлдерін атайды'],
s:[['Дыбыс толқыны немесе теңіз толқыны бейнесі.','Қайталанатын процестерге мысал айтады.','Бейне, слайд'],['Бірлік шеңбердегі негізгі бұрыштар.','Кестені толтырады.','Үлестірме кесте'],['МатКөмекші тақтасында a·sin(b·x) + c жазып, параметрлерді өзгерту.','a, b, c рөлін анықтайды.','Сайттағы графиктер тақтасы, GeoGebra'],['А — қасиеттерін жазу; В — y = 2sin x салу; С — y = sin(2x) + 1 зерттеу.','Салады, сайтта тексереді.','Торлы парақ'],['«Сұрақ-жауап доп».','Бір-біріне сұрақ қояды.','Доп'],['Күн ұзақтығының жыл бойы өзгеруін сипаттау.','Шағын жоба.','Дереккөз кестесі']],
diff:'Қолдау қажет оқушыларға негізгі нүктелер кестесі дайын беріледі; озат оқушылар cos x графигімен байланысын зерттейді.',ebk:'Анимацияланған графикті баяу көрсету, бір параметрмен ғана жұмыс, түсті белгілер.'},
{g:11,t:'Алғашқы функция және анықталмаған интеграл',goal:'Негізгі функциялардың алғашқы функцияларын табу.',crit:['Алғашқы функция анықтамасын түсіндіреді','Кесте бойынша алғашқы функцияны табады','Туынды алу арқылы тексереді'],
s:[['Жылдамдық белгілі, жолды қалай табамыз? — проблемалық сұрақ.','Туындыға кері амал туралы болжайды.','Слайд'],['Туындылар кестесін қайталау.','Ауызша жарыс.','Quizizz'],['F′(x) = f(x) анықтамасы, ∫xⁿdx формуласы, +C тұрақтысының мағынасы.','Мысалдар шығарады, туындымен тексереді.','МатКөмекші формулалары'],['А — дәрежелік функциялар; В — қосынды; С — берілген нүктеден өтетін F(x).','Жұппен шығарады.','Үлестірме'],['«Түсіндіріп бер»: көршісіне бір мысалды түсіндіреді.','Өзара бағалау.','Рубрика'],['10 мысал, деңгейлік.','Шығарып келеді.','Үлестірме']],
diff:'Озат оқушыларға физикалық мағынасы бар есептер, қолдау қажет оқушыларға кесте мен үлгі шешім беріледі.',ebk:'Туынды мен алғашқы функция жұптарын карточкалармен сәйкестендіру ойыны, тапсырма көлемі азайтылады.'}
];
let pmin='40';
$('#pg').innerHTML=PLANS.map((p,i)=>`<option value="${i}">${p.g}-сынып · ${p.t}</option>`).join('');
const promptOf=p=>`${p.g}-сыныпқа «${p.t}» тақырыбына ${pmin} минуттық қысқа мерзімді сабақ жоспарын құрастыр: оқу мақсаты, бағалау критерийлері, 6 кезең (мұғалім әрекеті, оқушы әрекеті, ресурс), саралау және ЕБҚ оқушыларына бейімдеу. Қазақ тілінде, нақты мысалдармен.`;
const PKEY=i=>'mk-plan-'+i;
const planData=i=>{const p=PLANS[i],o=store.get(PKEY(i),{});const g=(k,d)=>(typeof o[k]==='string'?o[k]:d);
  return {g:p.g,t:g('t',p.t),goal:g('goal',p.goal),crit:p.crit.map((c,j)=>g('c'+j,c)),s:p.s.map((r,j)=>r.map((x,k)=>g(`s${j}_${k}`,x))),diff:g('diff',p.diff),ebk:g('ebk',p.ebk),edited:Object.keys(o).length>0}};
const origVal=(i,k)=>{const p=PLANS[i];if(k==='t')return p.t;if(k==='goal')return p.goal;if(k==='diff')return p.diff;if(k==='ebk')return p.ebk;if(k[0]==='c')return p.crit[+k.slice(1)];const m=k.match(/^s(\d)_(\d)$/);return m?p.s[+m[1]][+m[2]]:''};
const E=(k,t)=>`<span data-f="${k}">${esc(t)}</span>`;
const renderP=anim=>{const i=+$('#pg').value,d=planData(i),m=MIN[pmin];let cum=0;
  const pe=$('#pe').checked,pp=$('#pp').checked;
  $('#pdoc').innerHTML=`<div class="pl-head"><span class="ftag c-alg">Қысқа мерзімді жоспар</span>${d.edited?'<span class="chg">Өзгертілген нұсқа</span>':''}</div>
  <h3>${E('t',d.t)}</h3><div class="meta"><span>${d.g}-сынып</span><span>${pmin} минут</span><span>Математика</span><span>6 кезең</span></div>
  <div class="pl-goal"><b>Оқу мақсаты</b>${E('goal',d.goal)}</div>
  <h4>Бағалау критерийлері</h4><div class="crit">${d.crit.map((c,j)=>`<div><i>${j+1}</i>${E('c'+j,c)}</div>`).join('')}</div>
  <h4>Сабақ барысы</h4><div class="tl">${d.s.map((r,j)=>{const a=cum;cum+=m[j];return `<div class="stg" style="animation:rise .45s ${j*70}ms both"><div class="tm"><b>${m[j]} мин</b><small>${a}–${cum} мин</small></div><h4>${STG[j]}</h4><div class="cols2"><p><b>Мұғалім әрекеті</b>${E(`s${j}_0`,r[0])}</p><p><b>Оқушы әрекеті</b>${E(`s${j}_1`,r[1])}</p></div><span class="rsc">Ресурс: ${E(`s${j}_2`,r[2])}</span></div>`}).join('')}</div>
  <div class="pl-box d"><b>Саралау</b>${E('diff',d.diff)}</div>
  ${pe?`<div class="pl-box e"><b>ЕБҚ оқушыларына бейімдеу</b>${E('ebk',d.ebk)}</div>`:''}
  ${pp?`<div class="aibox"><b>ЖИ промпты (жоспардың жобасы осы сұраныспен дайындалды, мұғалім тексеруге тиіс):</b><br>${esc(promptOf(PLANS[i]))}</div>`:''}`;
  const ed=$('#pedit').checked;$('#pdoc').classList.toggle('editing',ed);
  $$('#pdoc [data-f]').forEach(x=>{if(ed){x.contentEditable='true';x.spellcheck=false}});
  $('#preset').hidden=!d.edited;
  $('#pstat').textContent=ed?'Сызықпен белгіленген мәтінді басып, түзетіңіз. Өзгерістер осы құрылғыда автоматты сақталады.':(d.edited?'Бұл жоспарды сіз өзгерткенсіз. Бастапқы нұсқаға кез келген уақытта қайтаруға болады.':'Мәтінді өзгерту үшін «Өңдеу режимін» қосыңыз.');
  if(anim)replay($('#pdoc'))};
let psave;$('#pdoc').addEventListener('input',e=>{const f=e.target.closest('[data-f]');if(!f)return;clearTimeout(psave);psave=setTimeout(()=>{const i=+$('#pg').value,o=store.get(PKEY(i),{}),k=f.dataset.f,v=f.innerText.replace(/\s+/g,' ').trim();if(!v||v===origVal(i,k))delete o[k];else o[k]=v;store.set(PKEY(i),o);$('#preset').hidden=!Object.keys(o).length;toast('Сақталды ✓')},500)});
$('#pdoc').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('[data-f]')){e.preventDefault();e.target.blur()}});
$('#pedit').addEventListener('change',()=>renderP(0));
$('#preset').onclick=()=>{store.set(PKEY(+$('#pg').value),{});renderP(1);toast('Бастапқы нұсқа қайтарылды')};
$('#pg').addEventListener('change',()=>renderP(1));['#pe','#pp'].forEach(s=>$(s).addEventListener('change',()=>renderP(0)));
$('#pm').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;pmin=b.dataset.v;$$('#pm .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));renderP(0)});
renderP(0);
const planWord=()=>{const i=+$('#pg').value,d=planData(i),m=MIN[pmin];let cum=0;
  return `<h2 style="text-align:center">Қысқа мерзімді жоспар</h2><p><b>Тақырып:</b> ${esc(d.t)}<br><b>Сынып:</b> ${d.g} &nbsp; <b>Ұзақтығы:</b> ${pmin} минут</p><p><b>Оқу мақсаты:</b> ${esc(d.goal)}</p><p><b>Бағалау критерийлері:</b></p><ol>${d.crit.map(c=>`<li>${esc(c)}</li>`).join('')}</ol>
  <table><tr><th>Кезең</th><th>Уақыты</th><th>Мұғалім әрекеті</th><th>Оқушы әрекеті</th><th>Ресурс</th></tr>${d.s.map((r,j)=>{const a=cum;cum+=m[j];return `<tr><td>${STG[j]}</td><td>${a}–${cum} мин</td><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`}).join('')}</table>
  <p><b>Саралау:</b> ${esc(d.diff)}</p>${$('#pe').checked?`<p><b>ЕБҚ оқушыларына бейімдеу:</b> ${esc(d.ebk)}</p>`:''}`};
const planText=()=>{const tmp=document.createElement('div');tmp.innerHTML=planWord();return tmp.innerText};
const PROMPTS=[['Сабақ жоспары','«тақырып» бойынша «сынып»-қа 40 минуттық ҚМЖ құрастыр: оқу мақсаты, бағалау критерийлері, кезеңдер кестесі, саралау, ЕБҚ бейімдеуі.'],['Деңгейлік тапсырмалар','«тақырып» бойынша А, В, С деңгейлеріне 5-тен тапсырма құрастыр. Әрқайсысына жауап пен қысқа шешім жаз.'],['Типтік қателер','«тақырып» бойынша оқушылар жиі жіберетін 5 қатені атап, әрқайсысына мысал және қатені түзететін сұрақ ұсын.'],['ЕБҚ бейімдеу','Мына тапсырманы оқу қиындығы бар оқушыға бейімде: қысқа сөйлемдер, бір қадамнан, көрнекі тірек. Тапсырма: «…»'],['Өмірлік есептер','«тақырып» бойынша Қазақстан өміріне байланысты 5 мәтінді есеп құрастыр (баға теңгемен, қалалар атауы).'],['Бағалау рубрикасы','«тапсырма» үшін 3 деңгейлі (жоғары, орта, төмен) бағалау рубрикасын кесте түрінде жаса.'],['Тест сұрақтары','«тақырып» бойынша 10 тест сұрағы: 4 нұсқа, бір дұрыс жауап, дистракторлар типтік қателерге негізделсін.'],['ЖИ жауабын тексеру','Мына шешімді қадамдап тексер, қате болса қай қадамда екенін көрсет, бірақ дұрыс жауапты бірден айтпа: «…»']];
$('#prompts').innerHTML=PROMPTS.map(([t,x],i)=>`<div class="card lift pc rv"><b style="font-family:Montserrat;font-weight:800">${t}</b><p>${x}</p><button class="btn sm" data-pr="${i}" style="align-self:start">Көшіру</button></div>`).join('');
$('#prompts').addEventListener('click',e=>{const b=e.target.closest('[data-pr]');if(b)copy(PROMPTS[b.dataset.pr][1])});
const printEl=el=>{el.classList.add('printing');try{window.print()}catch(e){}setTimeout(()=>el.classList.remove('printing'),600)};
const wordDL=(el,name)=>{const html=`<html><head><meta charset="utf-8"><style>body{font-family:'Times New Roman';font-size:14pt}table{border-collapse:collapse}td,th{border:1px solid #999;padding:4px}.fr{display:inline-block;text-align:center}.fr span:first-child{border-bottom:1px solid #000;display:block}</style></head><body>${typeof el==='string'?el:el.innerHTML}</body></html>`;
  try{if(DL){DL.save({filename:name,data:'﻿'+html}).then(()=>toast('Файл сақталды ✓')).catch(()=>toast('Жүктеу тоқтатылды — «Көшіру» батырмасын қолданыңыз'));return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+html],{type:'application/msword'}));a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Файл жүктелуде ✓')}catch(e){toast('Бұл терезеде жүктеуге тыйым салынған — «Көшіру» батырмасын қолданыңыз')}};
$('#pcopy').onclick=()=>copy(planText());$('#pprint').onclick=()=>printEl($('#pdoc'));$('#pword').onclick=()=>wordDL(planWord(),'sabak-zhospary.doc');

/* ---------- WORKSHEETS ---------- */
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let R1;const ri=(a,b)=>a+Math.floor(R1()*(b-a+1)),nz=(a,b)=>{let v;do v=ri(a,b);while(!v);return v},pick=a=>a[Math.floor(R1()*a.length)];
const sup=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]??(c==='-'?'⁻':c)).join('');
const term=(k,p,first)=>{if(!k)return '';const a=Math.abs(k);const xs=p===0?'':p===1?'x':`x${sup(p)}`;const co=(a===1&&p)?'':fmt(a);return first?(k<0?'−':'')+co+xs:` ${k<0?'−':'+'} ${co}${xs}`};
const polyN=ts=>{let s='';ts.filter(t=>t[0]).forEach(([k,p])=>s+=term(k,p,!s));return s||'0'};
const WS={
lin:{n:'Сызықтық теңдеулер',h:'Теңдеуді шешіңіз',g:lv=>{const x=ri(-9,9);if(lv===0){const a=ri(2,9),b=ri(-20,20);return{q:`${lt(a,b)} = ${fmt(a*x+b)}`,a:`x = ${fmt(x)}`,x,ch:[a,b,0,a*x+b]}}
  const a=nz(-9,9);let c;do c=nz(-9,9);while(c===a);if(lv===1){const b=ri(-20,20),d=a*x+b-c*x;return{q:`${lt(a,b)} = ${lt(c,d)}`,a:`x = ${fmt(x)}`,x,ch:[a,b,c,d]}}
  const k=ri(2,6),b=nz(-9,9),d=k*(x+b)-c*x;return{q:`${k}(x ${b<0?'−':'+'} ${Math.abs(b)}) = ${lt(c,d)}`,a:`x = ${fmt(x)}`,x,ch:[k,k*b,c,d]}}},
quad:{n:'Квадрат теңдеулер',h:'Теңдеуді шешіңіз',g:lv=>{const r1=lv===0?ri(1,9):ri(-9,9),r2=lv===0?ri(1,9):ri(-9,9),k=lv===2?pick([2,3,-1,-2]):1;const a=k,b=-k*(r1+r2),c=k*r1*r2;const rs=[...new Set([r1,r2])].sort((p,q)=>p-q);return{q:`${poly(a,b,c)} = 0`,a:rs.length===1?`x = ${fmt(rs[0])}`:`x₁ = ${fmt(rs[0])}, x₂ = ${fmt(rs[1])}`,ch:[a,b,c,rs]}}},
frac:{n:'Жай бөлшектермен амалдар',h:'Есептеңіз',g:lv=>{const M=lv===0?9:12;const b=ri(2,M),d=ri(2,M),a=ri(1,b-1),c=ri(1,d-1);const op=lv===2?pick(['+','−','·',':']):lv===1?pick(['+','−']):'+';let p,q;
  if(op==='+'){p=a*d+c*b;q=b*d}else if(op==='−'){p=a*d-c*b;q=b*d}else if(op==='·'){p=a*c;q=b*d}else{p=a*d;q=b*c}
  return{q:`${F(a,b)} ${op} ${F(c,d)}`,a:frac(p,q)}}},
pct:{n:'Пайыздар',h:'Есепті шығарыңыз',g:lv=>{if(lv===0){const p=pick([10,20,25,50,75]),N=ri(1,20)*20;return{q:`${N} санының ${p}%-ын табыңыз.`,a:fmt(N*p/100)}}
  if(lv===1){const p=pick([5,10,20,25,40]),N=ri(2,40)*20;return{q:`Санның ${p}%-ы ${fmt(N*p/100)}-ке тең. Санды табыңыз.`,a:fmt(N)}}
  const N=ri(10,60)*1000,p=pick([10,20,25]),q=pick([10,20]);return{q:`Тауар ${N} теңге тұрды. Алдымен ${p}%-ға қымбаттап, кейін ${q}%-ға арзандады. Соңғы бағасы қанша?`,a:`${fmt(N*(1+p/100)*(1-q/100))} теңге`}}},
pow:{n:'Дәрежелер',h:'Есептеңіз',g:lv=>{const a=pick([2,3,5]);if(lv===0){const m=ri(1,3),n=ri(1,3);return{q:`${a}${sup(m)} · ${a}${sup(n)}`,a:fmt(a**(m+n))}}
  if(lv===1){const m=ri(1,3),n=2,k=ri(1,m*n);return{q:`(${a}${sup(m)})${sup(n)} : ${a}${sup(k)}`,a:fmt(a**(m*n-k))}}
  const m=ri(2,5),n=ri(1,6),e=n-m;return{q:`${a}${sup(-m)} · ${a}${sup(n)}`,a:e>=0?fmt(a**e):frac(1,a**(-e))}}},
der:{n:'Туынды',h:'f′(x) туындысын табыңыз',g:lv=>{if(lv===0){const a=nz(-6,6),n=ri(2,5),b=nz(-9,9),c=ri(-9,9);return{q:`f(x) = ${polyN([[a,n],[b,1],[c,0]])}`,a:`f′(x) = ${polyN([[a*n,n-1],[b,0]])}`,ch:[[a,n],[b,1],[c,0]]}}
  if(lv===1){const n=ri(3,6),m=ri(2,n-1),a=nz(-5,5),b=nz(-5,5),c=ri(-9,9);return{q:`f(x) = ${polyN([[a,n],[b,m],[c,0]])}`,a:`f′(x) = ${polyN([[a*n,n-1],[b*m,m-1]])}`,ch:[[a,n],[b,m],[c,0]]}}
  const a=nz(-5,5),b=nz(-5,5),c=nz(-4,4),n=ri(2,4);return{q:`f(x) = ${fmt(a)}·sin x ${b<0?'−':'+'} ${Math.abs(b)}·eˣ ${c<0?'−':'+'} ${Math.abs(c)}x${sup(n)}`,a:`f′(x) = ${fmt(a)}·cos x ${b<0?'−':'+'} ${Math.abs(b)}·eˣ ${c*n<0?'−':'+'} ${Math.abs(c*n)}x${n-1===1?'':sup(n-1)}`}}},
pyth:{n:'Пифагор теоремасы',h:'Есепті шығарыңыз',g:lv=>{const [p,q,r]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10]]);const k=lv===0?1:ri(1,3);const a=p*k,b=q*k,c=r*k;
  if(lv===0)return{q:`Катеттері ${a} және ${b}. Гипотенузаны табыңыз.`,a:`c = ${c}`,ch:[a,b,c]};
  if(lv===1)return{q:`Гипотенузасы ${c}, бір катеті ${a}. Екінші катетті табыңыз.`,a:`b = ${b}`,ch:[a,b,c]};
  return{q:`Ұзындығы ${c} м баспалдақ қабырғадан ${a} м қашықтықта тұр. Ол қабырғаның қандай биіктігіне жетеді?`,a:`${b} м`,ch:[a,b,c]}}}
};
$('#wt').innerHTML=Object.entries(WS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');
let wvar=1,wlv=1,wseed=Date.now()%100000;
const genWS=(key,lv,cnt,seed)=>{R1=rng(seed);return Array.from({length:cnt},()=>WS[key].g(lv))};
const renderW=anim=>{const k=$('#wt').value,n=+$('#wn').value;$('#wno').textContent=n;const items=genWS(k,wlv,n,wseed*7+wvar);
  $('#sheet').innerHTML=`<h3>${WS[k].n} · ${['А','В','С'][wlv]} деңгей · ${wvar===1?'А':'Б'} нұсқа</h3><div class="sline"><span>Аты-жөні: ______________________</span><span>Сынып: ______</span><span>Күні: __________</span><span>Баға: ______</span></div><p style="font-weight:700;margin-bottom:12px">${WS[k].h}:</p><ol class="qs">${items.map((it,i)=>`<li style="--i:${anim?i:0}">${it.q}</li>`).join('')}</ol>${$('#wk').checked?`<div class="key"><b>Жауаптар кілті (мұғалімге):</b><br>${items.map((it,j)=>`<span>${j+1}) ${it.a}</span>`).join('')}</div>`:''}<p style="font-size:12px;color:#667;margin-top:14px">МатКөмекші генераторымен жасалды</p>`;
  if(anim)replay($('#sheet'))};
$('#wt').addEventListener('change',()=>renderW(1));$('#wn').addEventListener('input',()=>renderW(0));$('#wk').addEventListener('change',()=>renderW(0));
const chipGroup=(sel,fn)=>$(sel).addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;$$(sel+' .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(+b.dataset.v)});
chipGroup('#wl',v=>{wlv=v;renderW(1)});chipGroup('#wv',v=>{wvar=v;renderW(1)});
$('#wgen').onclick=()=>{wseed=Math.floor(Math.random()*1e6);renderW(1);toast('Жаңа мысалдар дайын ✓')};
$('#wprint').onclick=()=>printEl($('#sheet'));$('#wword').onclick=()=>wordDL($('#sheet'),'ulestirme.doc');$('#wcopy').onclick=()=>copy($('#sheet').innerText);
renderW(0);

/* ---------- PLOTTER ---------- */
const cv=$('#cv'),fig=$('#fig'),ctx=cv.getContext('2d');
const P={a:2,b:1,c:0};let view={cx:0,cy:0,s:40},fns=[null,null,null],prog=1,hover=null,W=0,H=0;
const MAP={x:'x',a:'P.a',b:'P.b',c:'P.c',sin:'Math.sin',cos:'Math.cos',tan:'Math.tan',tg:'Math.tan',ctg:'1/Math.tan',sqrt:'Math.sqrt',abs:'Math.abs',ln:'Math.log',log:'Math.log10',exp:'Math.exp',pi:'Math.PI',e:'Math.E'};
const compile=src=>{let s=src.toLowerCase().replace(/\s+/g,'').replace(/,/g,'.').replace(/π/g,'pi').replace(/[·×]/g,'*').replace(/[−–]/g,'-').replace(/√/g,'sqrt').replace(/²/g,'^2').replace(/³/g,'^3');
  if(!s)return null;if(!/^[0-9a-z+\-*/^().]*$/.test(s))throw 0;
  s=s.replace(/(\d)(?=[a-z(])/g,'$1*').replace(/\)(?=[\da-z(])/g,')*');
  s=s.replace(/[a-z]+/g,(id,off,str)=>{const nx=str[off+id.length];if(MAP[id]){const v=['x','a','b','c','pi','e'].includes(id);return MAP[id]+(v&&(nx==='('||/[0-9]/.test(nx||''))?'*':'')}if(/^[abcx]+$/.test(id))return id.split('').map(ch=>MAP[ch]).join('*')+(nx==='('?'*':'');throw 0});
  s=s.replace(/(^|[(*\/+\-])-/g,'$1(-1)*').replace(/\^/g,'**');
  const f=new Function('x','P','return '+s);f(1,P);return x=>f(x,P)};
const COLS=()=>[css('--blue'),css('--red'),css('--teal')];
const readF=()=>{[0,1,2].forEach(i=>{const el=$('#f'+i);try{fns[i]=compile(el.value);el.classList.remove('bad')}catch(e){fns[i]=null;el.classList.add('bad')}});animate();vtab()};
const vtab=()=>{const f=fns[0];const xs=[-3,-2,-1,0,1,2,3];$('#vtab').innerHTML=f?`<tr><th>x</th>${xs.map(x=>`<td class="n">${fmt(x)}</td>`).join('')}</tr><tr><th>y₁</th>${xs.map(x=>{let y;try{y=f(x)}catch(e){y=NaN}return `<td class="n">${fmt(y)}</td>`}).join('')}</tr>`:'<tr><td>y₁ функциясын енгізіңіз</td></tr>'};
const resize=()=>{const r=fig.getBoundingClientRect(),d=devicePixelRatio||1;W=r.width;H=r.height;if(!W)return;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);if(!view.init){view.s=Math.max(26,W/22);view.init=1}draw()};
const X=x=>W/2+(x-view.cx)*view.s,Y=y=>H/2-(y-view.cy)*view.s,IX=px=>(px-W/2)/view.s+view.cx;
const nice=v=>{const p=10**Math.floor(Math.log10(v)),m=v/p;return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p};
const draw=()=>{if(!W)return;ctx.clearRect(0,0,W,H);const g1=css('--dot'),ink=css('--ink'),mute=css('--mute');
  const st=nice(70/view.s),x0=IX(0),x1=IX(W),y0=view.cy-H/2/view.s,y1=view.cy+H/2/view.s;
  for(let k=Math.floor(x0/(st/5))*(st/5);k<=x1;k+=st/5){const maj=Math.abs(k/st-Math.round(k/st))<1e-6;ctx.strokeStyle=g1;ctx.lineWidth=maj?1.6:.7;ctx.beginPath();ctx.moveTo(X(k)+.5,0);ctx.lineTo(X(k)+.5,H);ctx.stroke()}
  for(let k=Math.floor(y0/(st/5))*(st/5);k<=y1;k+=st/5){const maj=Math.abs(k/st-Math.round(k/st))<1e-6;ctx.strokeStyle=g1;ctx.lineWidth=maj?1.6:.7;ctx.beginPath();ctx.moveTo(0,Y(k)+.5);ctx.lineTo(W,Y(k)+.5);ctx.stroke()}
  ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,Y(0));ctx.lineTo(W,Y(0));ctx.moveTo(X(0),0);ctx.lineTo(X(0),H);ctx.stroke();
  ctx.fillStyle=mute;ctx.font='600 12px Inter,sans-serif';const ay=Math.min(Math.max(Y(0)+16,14),H-6),ax=Math.min(Math.max(X(0)+6,4),W-30);
  for(let k=Math.ceil(x0/st)*st;k<=x1;k+=st){if(Math.abs(k)<1e-9)continue;ctx.fillText(fmt(k),X(k)+3,ay)}
  for(let k=Math.ceil(y0/st)*st;k<=y1;k+=st){if(Math.abs(k)<1e-9)continue;ctx.fillText(fmt(k),ax,Y(k)-3)}
  const cols=COLS();fns.forEach((f,i)=>{if(!f)return;ctx.strokeStyle=cols[i];ctx.lineWidth=3.6;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();let pen=false,last=null,end=W*prog;
    for(let px=0;px<=end;px+=1){let y;try{y=f(IX(px))}catch(e){y=NaN}const py=Y(y);if(!isFinite(py)||Math.abs(py)>H*4||(last!==null&&Math.abs(py-last)>H)){pen=false;last=null;continue}pen?ctx.lineTo(px,py):ctx.moveTo(px,py);pen=true;last=py}
    ctx.stroke();if(prog<1&&last!==null){ctx.fillStyle=cols[i];ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.beginPath();ctx.arc(end,last,7,0,7);ctx.fill();ctx.stroke()}});
  if(hover!==null&&prog>=1){const fi=fns.findIndex(f=>f);if(fi>=0){const f=fns[fi],x=IX(hover),y=f(x),h=1e-4,d=(f(x+h)-f(x-h))/(2*h);
    if(isFinite(y)&&isFinite(d)){const L=3/Math.sqrt(1+d*d)*Math.max(1,60/view.s);ctx.strokeStyle=css('--red');ctx.lineWidth=2.4;ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(X(x-L),Y(y-d*L));ctx.lineTo(X(x+L),Y(y+d*L));ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle='#ffd21f';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(X(x),Y(y),8,0,7);ctx.fill();ctx.stroke();
      $('#ro').innerHTML=`x = <b>${fmt(x)}</b><br>y<sub>${fi+1}</sub>(x) = <b>${fmt(y)}</b><br>y′(x) = <b>${fmt(d)}</b> <span style="color:var(--mute)">жанама көлбеуі</span>`}}}};
let an;const animate=()=>{cancelAnimationFrame(an);if(calm()){prog=1;draw();return}const t0=performance.now();const step=t=>{let p=Math.min(1,(t-t0)/1000);prog=1-(1-p)**3;draw();if(p<1)an=requestAnimationFrame(step)};an=requestAnimationFrame(step)};
['a','b','c'].forEach(k=>$('#p'+k).addEventListener('input',e=>{P[k]=+e.target.value;$('#o'+k).textContent=fmt(P[k]);prog=1;draw();vtab()}));
[0,1,2].forEach(i=>$('#f'+i).addEventListener('input',()=>{clearTimeout(readF.t);readF.t=setTimeout(readF,350)}));
const PRE=[['Синусоида','a·sin(b·x) + c'],['Парабола','a·x^2 + b·x + c'],['Гипербола','a/x'],['Көрсеткіштік','a·exp(b·x)'],['Модуль','a·abs(x − b) + c'],['Логарифм','a·ln(x) + c'],['Кубтық','a·x^3 − 3x']];
$('#presets').innerHTML=PRE.map(([n],i)=>`<button class="chip" data-pre="${i}">${n}</button>`).join('');
$('#presets').addEventListener('click',e=>{const b=e.target.closest('[data-pre]');if(!b)return;$('#f0').value=PRE[b.dataset.pre][1];readF()});
let drag=null;
fig.addEventListener('pointerdown',e=>{if(e.target.closest('.zoom'))return;const r=fig.getBoundingClientRect();hover=e.clientX-r.left;drag={x:e.clientX,y:e.clientY,cx:view.cx,cy:view.cy};draw()});
addEventListener('pointerup',()=>drag=null);
fig.addEventListener('pointermove',e=>{const r=fig.getBoundingClientRect();if(drag&&e.pointerType==='mouse'&&e.buttons){view.cx=drag.cx-(e.clientX-drag.x)/view.s;view.cy=drag.cy+(e.clientY-drag.y)/view.s}hover=e.clientX-r.left;draw()});
fig.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;hover=null;$('#ro').textContent='Курсорды графикке апарыңыз';draw()});
const zoom=k=>{view.s=Math.min(400,Math.max(6,view.s*k));draw()};
let pinch=null;const tdist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
fig.addEventListener('touchstart',e=>{if(e.touches.length===2){pinch={d:tdist(e.touches),s:view.s};drag=null}},{passive:true});
fig.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinch){e.preventDefault();view.s=Math.min(400,Math.max(6,pinch.s*tdist(e.touches)/pinch.d));draw()}else if(e.touches.length===1&&drag&&!pinch){const t=e.touches[0];view.cx=drag.cx-(t.clientX-drag.x)/view.s;draw()}},{passive:false});
fig.addEventListener('touchend',e=>{if(e.touches.length<2)pinch=null});
fig.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();zoom(e.deltaY<0?1.1:1/1.1)},{passive:false});
$('#zin').onclick=()=>zoom(1.3);$('#zout').onclick=()=>zoom(1/1.3);$('#zre').onclick=()=>{view={cx:0,cy:0,s:Math.max(26,W/22),init:1};draw()};
let playing=null;$('#play').onclick=()=>{if(playing){cancelAnimationFrame(playing);playing=null;$('#play').textContent='▶ a параметрін тербелту';return}$('#play').textContent='❚❚ Тоқтату';const t0=performance.now();const st=t=>{P.a=+(3*Math.sin((t-t0)/700)).toFixed(2);$('#pa').value=P.a;$('#oa').textContent=fmt(P.a);prog=1;draw();playing=requestAnimationFrame(st)};playing=requestAnimationFrame(st)};
new ResizeObserver(resize).observe(fig);readF();

/* ---------- HOME ---------- */
const TK=['(a + b)² = a² + 2ab + b²','sin²α + cos²α = 1','c² = a² + b²','D = b² − 4ac','(xⁿ)′ = n·xⁿ⁻¹','S = πr²','aₙ = a₁ + (n − 1)d','∫xⁿdx = xⁿ⁺¹/(n + 1) + C','P(A) = m/n','V = ⁴⁄₃πr³'];
$('#tk').innerHTML=[...TK,...TK].map(t=>`<span>${t}</span>`).join('');
const STATS=[[FORM.length,'формула мен есептегіш','var(--blue)'],[GUIDES.length,'қадамдық нұсқаулық','var(--red)'],[PLANS.length,'сабақ жоспары, 5–11 сынып','var(--teal)'],[Object.keys(WS).length*3,'үлестірме түрі (тақырып × деңгей)','var(--ink)']];
$('#stats').innerHTML=STATS.map(([n,l,c],i)=>`<div class="card stat rv"><b style="color:${c}" data-n="${n}">0</b><span>${l}</span></div>`).join('');
const countUp=()=>$$('#stats b').forEach(b=>{const n=+b.dataset.n;if(calm()){b.textContent=n;return}const t0=performance.now();const st=t=>{const p=Math.min(1,(t-t0)/1100);b.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)});
const IC={t:'<svg class="ic" viewBox="0 0 60 60"><polygon points="30,4 56,18 56,44 30,58 4,44 4,18" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><path d="M4 18 L30 32 L56 18 M30 32 V58" fill="none" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>',q:'<svg class="ic" viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="12" fill="#ff4b33" stroke="#111" stroke-width="3"/><path d="M17 31l9 9 17-19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',g:'<svg class="ic" viewBox="0 0 60 60"><rect x="2" y="2" width="56" height="56" rx="12" fill="#fff" stroke="#111" stroke-width="3"/><path d="M8 46 Q30 -6 52 46" fill="none" stroke="#2b50ff" stroke-width="5" stroke-linecap="round"/></svg>',
f:'<svg class="ic" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#ffd21f" stroke="#111" stroke-width="3"/><text x="30" y="40" text-anchor="middle" font-family="Times New Roman" font-size="28" fill="#111">√x</text></svg>',
s:'<svg class="ic" viewBox="0 0 60 60"><polygon points="4,56 30,6 56,56" fill="#ffd21f" stroke="#111" stroke-width="3" stroke-linejoin="round"/><text x="30" y="49" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="20" fill="#111">1·2·3</text></svg>',
p:'<svg class="ic" viewBox="0 0 60 60"><rect x="8" y="3" width="44" height="54" rx="6" fill="#fff" stroke="#111" stroke-width="3"/><path d="M17 18h26M17 29h26M17 40h16" stroke="#111" stroke-width="4" stroke-linecap="round"/></svg>',
w:'<svg class="ic" viewBox="0 0 60 60"><rect x="4" y="10" width="36" height="46" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><rect x="20" y="3" width="36" height="46" rx="4" fill="#2b50ff" stroke="#111" stroke-width="3"/><path d="M28 18h20M28 28h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
a:'<svg class="ic" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#ff4b33" stroke="#f4f3ee" stroke-width="3"/><path d="M18 31l8 8 16-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const TILES=[['graph','t-b','g','Функция графиктері','Кез келген функцияны салып, параметрлерді жылжытыңыз; жанама мен мәндер кестесі бірден шығады.'],['geometry','t-t','t','Геометрия зертханасы','Үшбұрыштың төбелерін сүйреу, шеңбер секторы, айналатын 3D денелер мен олардың формулалары.'],['formulas','','f','Формулалар анықтамалығы',`${FORM.length} формула, әрқайсысында есептегіш, іздеу және көшіру.`],['guides','t-r','s','Есеп шығару нұсқаулықтары','Өз сандарыңызбен қадамдап шешу, сыныпқа көрсету режимі.'],['plans','','p','Сабақ жоспарлары','5–11 сыныптарға ЖИ көмегімен дайындалған ҚМЖ, ЕБҚ бейімдеуі және промпттар.'],['sheets','t-y','w','Үлестірме генераторы','7 тақырып, 3 деңгей, А/Б нұсқа және жауаптар кілті — Word-қа бір басуда.'],['quiz','','q','Оқушыларға тест','7 тақырып, 3 деңгей: жауап бірден тексеріледі, соңында баға мен қателер шығады.'],['about','t-k','a','Жоба туралы','Курс тақырыптары, оқыту нәтижелері, ЖИ декларациясы, автотест және сауалнама.']];
$('#tiles').innerHTML=TILES.map(([h,c,ic,t,d])=>`<a class="card lift tile rv ${c}" href="#${h}">${IC[ic]}<h3>${t}</h3><p>${d}</p><span class="go">Ашу <i>→</i></span></a>`).join('');
const hero=$('#hero');hero.addEventListener('pointermove',e=>{if(calm())return;const r=hero.getBoundingClientRect(),mx=(e.clientX-r.left)/r.width-.5,my=(e.clientY-r.top)/r.height-.5;$$('.px').forEach(g=>{const d=+g.dataset.d;g.style.transform=`translate(${mx*d}px,${my*d}px)`})});
hero.addEventListener('pointerleave',()=>$$('.px').forEach(g=>g.style.transform=''));

/* ---------- AUTOTEST ---------- */
$('#runT').onclick=()=>{const rows=[];const T=(name,exp,fn)=>{let ok=false,info='';const t=performance.now();try{const r=fn();ok=r===true;info=r===true?'':String(r)}catch(e){info=String(e)}rows.push(`<tr><td>${name}</td><td>${exp}</td><td class="${ok?'pass':'fail'}">${ok?'✓ дұрыс':'✗ '+esc(info)} <span style="color:var(--mute);font-weight:400">${(performance.now()-t).toFixed(0)} мс</span></td></tr>`)};
  T('Квадрат теңдеу шешушісі: x² − 5x + 6 = 0','x₁ = 2, x₂ = 3',()=>{const s=GUIDES[0].s([1,-5,6]).map(x=>x[1]).join(' ');return s.includes('<b>2</b>')&&s.includes('<b>3</b>')||s});
  T('Квадрат теңдеу: D < 0 (x² + 1 = 0)','«түбірлері жоқ»',()=>GUIDES[0].s([1,0,1]).some(x=>x[1].includes('жоқ')));
  T('Крамер ережесі: 2x + 3y = 13, x − y = −1','x = 2, y = 3',()=>{const s=GUIDES[2].s([2,3,13,1,-1,-1]).map(x=>x[1]).join(' ');return s.includes('<b>2</b>')&&s.includes('<b>3</b>')});
  T('Пифагор есептегіші (3; 4)','c = 5',()=>FORM.find(f=>f.n.startsWith('Пифагор')).f([3,4])==='c = 5');
  T('Терулер C(6; 2)','15',()=>FORM.find(f=>f.n==='Терулер').f([6,2])==='C = 15');
  T('Ньютон — Лейбниц: ∫₀³ x²dx','9',()=>FORM.find(f=>f.n.startsWith('Ньютон')).f([2,0,3]).endsWith('= 9'));
  T('Герон формуласы (13; 14; 15)','S = 84',()=>FORM.find(f=>f.n.startsWith('Герон')).f([13,14,15])==='S = 84');
  T('Сызықтық теңдеулер генераторы, 300 мысал','әр жауап теңдеуді қанағаттандырады',()=>{for(const lv of [0,1,2])for(const it of genWS('lin',lv,100,lv+11)){const [a,b,c,d]=it.ch;if(a*it.x+b!==c*it.x+d)return 'қате: '+it.q}return true});
  T('Квадрат теңдеулер генераторы, 300 мысал','түбірлерді қойғанда 0 шығады',()=>{for(const lv of [0,1,2])for(const it of genWS('quad',lv,100,lv+5)){const [a,b,c,rs]=it.ch;if(rs.some(r=>a*r*r+b*r+c!==0))return 'қате: '+it.q}return true});
  T('Пифагор генераторы, 300 мысал','a² + b² = c²',()=>{for(const lv of [0,1,2])for(const it of genWS('pyth',lv,100,lv+3)){const [a,b,c]=it.ch;if(a*a+b*b!==c*c)return 'қате'}return true});
  T('Туынды генераторы, 200 мысал','сандық туындымен сәйкес',()=>{for(const lv of [0,1])for(const it of genWS('der',lv,100,lv+9)){const f=x=>it.ch.reduce((s,[k,p])=>s+k*x**p,0),d=x=>it.ch.reduce((s,[k,p])=>s+(p?k*p*x**(p-1):0),0),x=1.3,h=1e-5;if(Math.abs((f(x+h)-f(x-h))/(2*h)-d(x))>1e-3)return 'қате'}return true});
  T('Функция талдауышы: «2x^2 − 3x + 1», x = 2','3',()=>compile('2x^2 − 3x + 1')(2)===3);
  T('Талдауыш қауіпсіздігі: «alert(1)» жолы','бас тартылады',()=>{try{compile('alert(1)');return 'қабылданды'}catch(e){return true}});
  $('#ttab tbody').innerHTML=rows.map((r,i)=>r.replace('<tr>',`<tr style="animation:rise .4s ${i*60}ms both">`)).join('');const p=rows.filter(r=>r.includes('class="pass"')).length;toast(`Автотест: ${p} / ${rows.length} тексеру сәтті өтті`)};

/* ---------- SURVEY ---------- */
/* Ортақ сауалнама: Google Form жасағаннан кейін осы төрт жолды толтырыңыз (README қараңыз). */
const GF={action:'',entry:{role:'',section:'',rate:'',comment:''},csv:'',sheet:''};
let rate=0;$('#svq').innerHTML=[1,2,3,4,5].map(n=>`<button type="button" data-r="${n}" aria-pressed="false" aria-label="${n} балл">${n}</button>`).join('');
$('#svq').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;rate=+b.dataset.r;$$('#svq button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.r<=rate))});
const SECS=['Графиктер','Геометрия','Формулалар','Нұсқаулықтар','Сабақ жоспарлары','Үлестірме','Тест'];
const parseCSV=t=>{const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'){row.push(f);rows.push(row);row=[];f=''}else if(c!=='\r')f+=c}if(f||row.length){row.push(f);rows.push(row)}return rows};
const drawS=(d,src)=>{const badge=src==='google'?`<span class="svsrc">● Ортақ деректер · Google Sheets</span>${GF.sheet?` <a href="${GF.sheet}" style="font-size:13px;font-weight:700">Кестені ашу →</a>`:''}`:'<span class="svsrc">● Осы құрылғыдағы жауаптар</span>';
  if(!d.length){$('#svres').innerHTML=badge+'<p style="color:var(--mute)">Әзірге жауап жоқ. Сауалнаманы толтырыңыз — нәтиже осында кесте мен диаграммаға айналады.</p>';return}
  const cnt=SECS.map(s=>d.filter(x=>x.s===s).length),mx=Math.max(...cnt,1),avg=d.reduce((s,x)=>s+x.r,0)/d.length;
  $('#svres').innerHTML=`${badge}<p>Жауаптар саны: <b>${d.length}</b> · Орташа баға: <b>${fmt(avg)}</b> / 5</p><div class="bars">${SECS.map((s,i)=>`<div class="bar"><span>${s}</span><div><i style="width:0" data-w="${cnt[i]/mx*100}"></i></div><b style="text-align:right">${cnt[i]}</b></div>`).join('')}</div>
  <div class="scroll" style="margin-top:14px"><table class="stack"><thead><tr><th>Рөлі</th><th>Бөлім</th><th>Баға</th><th>Ұсыныс</th></tr></thead><tbody>${d.slice(-5).reverse().map(x=>`<tr><td>${esc(x.ro)}</td><td>${esc(x.s)}</td><td class="n">${esc(x.r)}</td><td>${esc(x.c)}</td></tr>`).join('')}</tbody></table></div>${src==='local'?'<button class="btn sm" id="svclr" style="margin-top:12px">Нәтижелерді тазалау</button>':''}`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#svres .bar i').forEach(i=>i.style.width=i.dataset.w+'%')))};
const renderS=()=>{const local=store.get('mk-sv',[]);if(!GF.csv){drawS(local,'local');return}
  fetch(GF.csv+(GF.csv.includes('?')?'&':'?')+'t='+Date.now()).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const d=parseCSV(t).slice(1).map(r=>({ro:r[1]||'',s:r[2]||'',r:+r[3]||0,c:r[4]||''})).filter(x=>x.r);drawS(d,'google')}).catch(()=>drawS(local,'local'))};
$('#sv').addEventListener('submit',e=>{e.preventDefault();if(!rate){toast('Алдымен 1–5 баға қойыңыз');return}
  const ans={ro:$('#svr').value,s:$('#svs').value,r:rate,c:$('#svc').value.trim().slice(0,300)};
  const d=store.get('mk-sv',[]);d.push(ans);store.set('mk-sv',d);
  if(GF.action){const body=new URLSearchParams();body.append(GF.entry.role,ans.ro);body.append(GF.entry.section,ans.s);body.append(GF.entry.rate,String(ans.r));body.append(GF.entry.comment,ans.c);
    fetch(GF.action,{method:'POST',mode:'no-cors',body}).then(()=>toast('Рақмет! Жауабыңыз ортақ кестеге жіберілді ✓')).catch(()=>toast('Желі қатесі: жауап осы құрылғыда сақталды'));setTimeout(renderS,4000)}
  else toast('Рақмет! Жауабыңыз есепке алынды');
  $('#svc').value='';rate=0;$$('#svq button').forEach(x=>x.setAttribute('aria-pressed',false));renderS()});
$('#svres').addEventListener('click',e=>{if(e.target.id==='svclr'){store.set('mk-sv',[]);renderS()}});renderS();

/* ---------- GEOMETRY ---------- */
const geoPanel=()=>$$('.geo-p').find(p=>!p.hidden)?.dataset.geo;
$('#geotabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;$$('#geotabs .chip').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.geo-p').forEach(p=>{p.hidden=p.dataset.geo!==b.dataset.t;if(!p.hidden)replay(p)});geoResize()});
const mkCanvas=(fig,cv)=>{const o={cv,ctx:cv.getContext('2d'),W:0,H:0};o.size=()=>{const r=fig.getBoundingClientRect(),d=devicePixelRatio||1;o.W=r.width;o.H=r.height;if(!o.W)return false;cv.width=o.W*d;cv.height=o.H*d;o.ctx.setTransform(d,0,0,d,0,0);return true};return o};
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const ang=(a,b,c)=>Math.acos(Math.max(-1,Math.min(1,(b*b+c*c-a*a)/(2*b*c))))*180/Math.PI;
const label=(ctx,t,x,y,o={})=>{ctx.font=`${o.w||700} ${o.s||14}px Inter,sans-serif`;const w=ctx.measureText(t).width;ctx.fillStyle=o.bg||css('--card');ctx.globalAlpha=.92;ctx.fillRect(x-w/2-5,y-11,w+10,22);ctx.globalAlpha=1;ctx.fillStyle=o.c||css('--ink');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y);ctx.textAlign='left';ctx.textBaseline='alphabetic'};

/* --- triangle --- */
const T=mkCanvas($('#tfig'),$('#tcv'));let TP={A:[-3,-2],B:[4,-2],C:[-3,2]},tdrag=null;
const triCalc=(P=TP)=>{const{A,B,C}=P;const a=dist(B,C),b=dist(C,A),c=dist(A,B);const S=Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))/2;const p=(a+b+c)/2;
  return {a,b,c,S,P:a+b+c,al:ang(a,b,c),be:ang(b,c,a),ga:ang(c,a,b),R:a*b*c/(4*S),r:S/p}};
const triType=t=>{const mx=Math.max(t.al,t.be,t.ga);const byA=Math.abs(mx-90)<0.5?'тікбұрышты':mx>90?'доғал бұрышты':'сүйір бұрышты';const e=(x,y)=>Math.abs(x-y)<0.02;
  const byS=e(t.a,t.b)&&e(t.b,t.c)?'теңқабырғалы':(e(t.a,t.b)||e(t.b,t.c)||e(t.a,t.c))?'теңбүйірлі':'әртүрлі қабырғалы';return `${byS}, ${byA}`};
const drawTri=()=>{const{ctx,W,H}=T;if(!W)return;ctx.clearRect(0,0,W,H);const s=Math.min(W,H)/14,X=x=>W/2+x*s,Y=y=>H/2-y*s;
  ctx.strokeStyle=css('--dot');ctx.lineWidth=1;for(let i=-20;i<=20;i++){ctx.beginPath();ctx.moveTo(X(i),0);ctx.lineTo(X(i),H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,Y(i));ctx.lineTo(W,Y(i));ctx.stroke()}
  const{A,B,C}=TP,t=triCalc(),ink=css('--ink'),pts=[A,B,C].map(p=>[X(p[0]),Y(p[1])]);
  if($('#tcirc').checked){const d=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1]));const sq=p=>p[0]**2+p[1]**2;const ux=(sq(A)*(B[1]-C[1])+sq(B)*(C[1]-A[1])+sq(C)*(A[1]-B[1]))/d,uy=(sq(A)*(C[0]-B[0])+sq(B)*(A[0]-C[0])+sq(C)*(B[0]-A[0]))/d;
    ctx.strokeStyle=css('--red');ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.beginPath();ctx.arc(X(ux),Y(uy),t.R*s,0,7);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=css('--red');ctx.beginPath();ctx.arc(X(ux),Y(uy),4,0,7);ctx.fill()}
  if($('#tinc').checked){const k=t.a+t.b+t.c,ix=(t.a*A[0]+t.b*B[0]+t.c*C[0])/k,iy=(t.a*A[1]+t.b*B[1]+t.c*C[1])/k;ctx.strokeStyle=css('--teal');ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(X(ix),Y(iy),t.r*s,0,7);ctx.stroke()}
  ctx.globalAlpha=.16;ctx.fillStyle=css('--blue');ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();ctx.globalAlpha=1;
  if($('#talt').checked){ctx.strokeStyle=css('--blue');ctx.lineWidth=1.6;ctx.setLineDash([5,4]);[[A,B,C],[B,C,A],[C,A,B]].forEach(([P,Q,R])=>{const dx=R[0]-Q[0],dy=R[1]-Q[1],u=((P[0]-Q[0])*dx+(P[1]-Q[1])*dy)/(dx*dx+dy*dy),F=[Q[0]+u*dx,Q[1]+u*dy];ctx.beginPath();ctx.moveTo(X(P[0]),Y(P[1]));ctx.lineTo(X(F[0]),Y(F[1]));ctx.stroke()});ctx.setLineDash([])}
  ctx.strokeStyle=ink;ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.stroke();
  const angs=[t.al,t.be,t.ga];pts.forEach((p,i)=>{const q=pts[(i+1)%3],r=pts[(i+2)%3];const a1=Math.atan2(q[1]-p[1],q[0]-p[0]),a2=Math.atan2(r[1]-p[1],r[0]-p[0]);let st=a1,en=a2;let df=en-st;while(df>Math.PI)df-=2*Math.PI;while(df<-Math.PI)df+=2*Math.PI;
    ctx.strokeStyle=css('--red');ctx.lineWidth=2;if(Math.abs(angs[i]-90)<0.5){const u=[(q[0]-p[0])/Math.hypot(q[0]-p[0],q[1]-p[1]),(q[1]-p[1])/Math.hypot(q[0]-p[0],q[1]-p[1])],v=[(r[0]-p[0])/Math.hypot(r[0]-p[0],r[1]-p[1]),(r[1]-p[1])/Math.hypot(r[0]-p[0],r[1]-p[1])],k=16;ctx.beginPath();ctx.moveTo(p[0]+u[0]*k,p[1]+u[1]*k);ctx.lineTo(p[0]+(u[0]+v[0])*k,p[1]+(u[1]+v[1])*k);ctx.lineTo(p[0]+v[0]*k,p[1]+v[1]*k);ctx.stroke()}
    else{ctx.beginPath();ctx.arc(p[0],p[1],24,st,st+df,df<0);ctx.stroke()}
    const mid=st+df/2;label(ctx,fmt(Math.round(angs[i]*10)/10)+'°',p[0]+Math.cos(mid)*50,p[1]+Math.sin(mid)*50,{s:13,c:css('--red')})});
  const cen=[(pts[0][0]+pts[1][0]+pts[2][0])/3,(pts[0][1]+pts[1][1]+pts[2][1])/3];
  [['a',1,2,t.a],['b',2,0,t.b],['c',0,1,t.c]].forEach(([n,i,j,v])=>{const m=[(pts[i][0]+pts[j][0])/2,(pts[i][1]+pts[j][1])/2],dx=m[0]-cen[0],dy=m[1]-cen[1],l=Math.hypot(dx,dy)||1;label(ctx,`${n} = ${fmt(Math.round(v*100)/100)}`,m[0]+dx/l*22,m[1]+dy/l*22,{s:14})});
  ['A','B','C'].forEach((n,i)=>{const p=pts[i],dx=p[0]-cen[0],dy=p[1]-cen[1],l=Math.hypot(dx,dy)||1;ctx.fillStyle='#ffd21f';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(p[0],p[1],10,0,7);ctx.fill();ctx.stroke();ctx.font='800 18px Montserrat,sans-serif';ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,p[0]+dx/l*26,p[1]+dy/l*26);ctx.textAlign='left';ctx.textBaseline='alphabetic'});
  const r2=x=>fmt(Math.round(x*100)/100);
  $('#tinfo').innerHTML=[['a = BC',r2(t.a)],['b = CA',r2(t.b)],['c = AB',r2(t.c)],['∠A',r2(t.al)+'°'],['∠B',r2(t.be)+'°'],['∠C',r2(t.ga)+'°'],['Периметр P',r2(t.P)],['Аудан S',r2(t.S)],['Сырттай шеңбер R',r2(t.R)],['Іштей шеңбер r',r2(t.r)]].map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  const ty=triType(t);let note='Түрі: '+ty+'.';const sides=[t.a,t.b,t.c].sort((x,y)=>x-y);if(ty.includes('тікбұрышты'))note+=` Пифагор: ${r2(sides[0])}² + ${r2(sides[1])}² = ${r2(sides[2])}² ✓`;
  note+=` Бұрыштар қосындысы: ${fmt(Math.round(t.al+t.be+t.ga))}°.`;$('#tnote').textContent=note};
const tPx=e=>{const r=T.cv.getBoundingClientRect(),s=Math.min(T.W,T.H)/14;return [(e.clientX-r.left-T.W/2)/s,-(e.clientY-r.top-T.H/2)/s]};
T.cv.addEventListener('pointerdown',e=>{const p=tPx(e),s=Math.min(T.W,T.H)/14;let best=null,bd=1e9;for(const k of ['A','B','C']){const d=dist(p,TP[k])*s;if(d<bd){bd=d;best=k}}if(bd<30){tdrag=best;T.cv.setPointerCapture(e.pointerId)}});
T.cv.addEventListener('pointermove',e=>{if(!tdrag)return;const p=tPx(e),lim=[T.W/2/(Math.min(T.W,T.H)/14)-0.5,6.5];const q=[Math.max(-lim[0],Math.min(lim[0],Math.round(p[0]*2)/2)),Math.max(-lim[1],Math.min(lim[1],Math.round(p[1]*2)/2))];const n={...TP,[tdrag]:q};if(triCalc(n).S<0.25)return;TP=n;drawTri()});
T.cv.addEventListener('pointerup',()=>tdrag=null);T.cv.addEventListener('pointercancel',()=>tdrag=null);
const TPRE=[['Египет үшбұрышы 3–4–5',{A:[-2,-2],B:[2,-2],C:[-2,1]}],['Теңқабырғалы',{A:[-3,-2],B:[3,-2],C:[0,-2+3*Math.sqrt(3)]}],['Теңбүйірлі',{A:[-3,-2],B:[3,-2],C:[0,3]}],['Доғал бұрышты',{A:[-4,-2],B:[4,-2],C:[-2,0.5]}]];
$('#tpres').innerHTML=TPRE.map(([n],i)=>`<button class="chip" data-tp="${i}">${n}</button>`).join('');
$('#tpres').addEventListener('click',e=>{const b=e.target.closest('[data-tp]');if(!b)return;TP=JSON.parse(JSON.stringify(TPRE[b.dataset.tp][1]));drawTri()});
['#tcirc','#tinc','#talt'].forEach(s=>$(s).addEventListener('change',drawTri));

/* --- circle & sector --- */
const Cc=mkCanvas($('#cfig'),$('#ccv'));
const drawCir=()=>{const{ctx,W,H}=Cc;if(!W)return;ctx.clearRect(0,0,W,H);const r=+$('#cr').value,th=+$('#ct').value;$('#cro').textContent=fmt(r);$('#cto').textContent=th;
  const R=Math.min(W,H)*0.4*r/10,cx=W/2,cy=H/2,a=-th*Math.PI/180;
  ctx.strokeStyle=css('--dot');ctx.lineWidth=1;for(let x=cx%30;x<W;x+=30){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=cy%30;y<H;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
  ctx.fillStyle=css('--yel');ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,0,a,true);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
  ctx.strokeStyle=css('--ink');ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
  ctx.strokeStyle=css('--red');ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.arc(cx,cy,R,0,a,true);ctx.stroke();ctx.lineCap='butt';
  ctx.strokeStyle=css('--blue');ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));ctx.stroke();
  if(th>0&&th<360){ctx.strokeStyle=css('--teal');ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(cx+R,cy);ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));ctx.stroke();ctx.setLineDash([])}
  ctx.fillStyle=css('--ink');ctx.beginPath();ctx.arc(cx,cy,5,0,7);ctx.fill();
  label(ctx,`r = ${fmt(r)}`,cx+R/2,cy+16,{s:14,c:css('--blue')});label(ctx,`θ = ${th}°`,cx+Math.cos(a/2)*Math.min(60,R*.5),cy+Math.sin(a/2)*Math.min(60,R*.5),{s:13,c:css('--red')});
  const r2=x=>fmt(Math.round(x*100)/100);
  $('#cinfo').innerHTML=[['Шеңбер ұзындығы C = 2πr',r2(2*Math.PI*r)],['Дөңгелек ауданы S = πr²',r2(Math.PI*r*r)],['Доға ұзындығы l = πrθ/180',r2(Math.PI*r*th/180)],['Сектор ауданы = πr²θ/360',r2(Math.PI*r*r*th/360)],['Хорда = 2r·sin(θ/2)',r2(2*r*Math.sin(th*Math.PI/360))],['θ радианмен',r2(th*Math.PI/180)]].map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')};
['#cr','#ct'].forEach(s=>$(s).addEventListener('input',drawCir));

/* --- 3D solids --- */
const S3=mkCanvas($('#sfig'),$('#scv'));let rx=-0.45,ry=0.6,sdrag=null;
const SOL={
 cube:{n:'Куб',d:[['a','Қыры',4]],mesh:([a])=>box(a,a,a),f:([a])=>[['Көлемі V = a³',a**3],['Толық беті S = 6a²',6*a*a],['Диагоналы d = a√3',a*Math.sqrt(3)]],c:'#2b50ff'},
 box:{n:'Параллелепипед',d:[['a','Ұзындығы',6],['b','Ені',3],['c','Биіктігі',4]],mesh:([a,b,c])=>box(a,c,b),f:([a,b,c])=>[['Көлемі V = abc',a*b*c],['Толық беті S = 2(ab + bc + ac)',2*(a*b+b*c+a*c)],['Диагоналы d = √(a² + b² + c²)',Math.hypot(a,b,c)]],c:'#ff4b33'},
 cyl:{n:'Цилиндр',d:[['r','Радиусы',3],['h','Биіктігі',6]],mesh:([r,h])=>rev(r,r,h,40),f:([r,h])=>[['Көлемі V = πr²h',Math.PI*r*r*h],['Бүйір беті = 2πrh',2*Math.PI*r*h],['Толық беті S = 2πr(r + h)',2*Math.PI*r*(r+h)]],c:'#00a88f'},
 cone:{n:'Конус',d:[['r','Радиусы',3],['h','Биіктігі',6]],mesh:([r,h])=>rev(r,0,h,40),f:([r,h])=>{const l=Math.hypot(r,h);return [['Жасаушысы l = √(r² + h²)',l],['Көлемі V = πr²h/3',Math.PI*r*r*h/3],['Толық беті S = πr(r + l)',Math.PI*r*(r+l)]]},c:'#ffd21f'},
 sph:{n:'Шар',d:[['r','Радиусы',4]],mesh:([r])=>sphere(r),f:([r])=>[['Көлемі V = 4πr³/3',4/3*Math.PI*r**3],['Беті S = 4πr²',4*Math.PI*r*r],['Диаметрі d = 2r',2*r]],c:'#2b50ff'},
 pyr:{n:'Пирамида',d:[['a','Табан қыры',5],['h','Биіктігі',5]],mesh:([a,h])=>pyr(a,h),f:([a,h])=>{const m=Math.hypot(h,a/2);return [['Апофемасы m = √(h² + (a/2)²)',m],['Көлемі V = a²h/3',a*a*h/3],['Толық беті S = a² + 2am',a*a+2*a*m]]},c:'#ff4b33'}};
let sk='cube',sv={};
function box(a,h,b){const x=a/2,y=h/2,z=b/2;const v=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]];return {v,f:[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]],edges:true}}
function rev(r1,r2,h,n){const v=[],f=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI;v.push([r1*Math.cos(t),-h/2,r1*Math.sin(t)]);v.push([Math.max(r2,1e-4)*Math.cos(t),h/2,Math.max(r2,1e-4)*Math.sin(t)])}
  for(let i=0;i<n;i++){const j=(i+1)%n;f.push([2*i,2*j,2*j+1,2*i+1])}f.push([...Array(n)].map((_,i)=>2*i));if(r2>0)f.push([...Array(n)].map((_,i)=>2*i+1));return {v,f,edges:false,rim:n}}
function sphere(r){const v=[],f=[],la=14,lo=28;for(let i=0;i<=la;i++){const p=i/la*Math.PI;for(let j=0;j<lo;j++){const t=j/lo*2*Math.PI;v.push([r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t)])}}
  for(let i=0;i<la;i++)for(let j=0;j<lo;j++){const a=i*lo+j,b=i*lo+(j+1)%lo,c=(i+1)*lo+(j+1)%lo,d=(i+1)*lo+j;f.push([a,b,c,d])}return {v,f,edges:false}}
function pyr(a,h){const x=a/2;return {v:[[-x,-h/2,-x],[x,-h/2,-x],[x,-h/2,x],[-x,-h/2,x],[0,h/2,0]],f:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],edges:true}}
const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const drawSol=()=>{const{ctx,W,H}=S3;if(!W)return;ctx.clearRect(0,0,W,H);const S=SOL[sk],vals=S.d.map(d=>sv[d[0]]),m=S.mesh(vals);
  const ext=Math.max(...m.v.map(p=>Math.hypot(...p)))||1,sc=Math.min(W,H)*0.36/ext;
  const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry);
  const R=m.v.map(([x,y,z])=>{const x1=x*cy-z*sy,z1=x*sy+z*cy;const y2=y*cx-z1*sx,z2=y*sx+z1*cx;return [x1,y2,z2]});
  const P=R.map(([x,y,z])=>{const k=9/(9+z/ext*2.2);return [W/2+x*sc*k,H/2-y*sc*k]});
  const cen=R.reduce((s,p)=>[s[0]+p[0],s[1]+p[1],s[2]+p[2]],[0,0,0]).map(t=>t/R.length);
  const cross=(a,b,c)=>[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])];
  const faces=m.f.map(f=>{let n=cross(R[f[0]],R[f[1]],R[f[2]]);if(Math.hypot(...n)<1e-9&&f.length>3)n=cross(R[f[0]],R[f[2]],R[f[3]]);
    const fc=f.reduce((s,i)=>[s[0]+R[i][0],s[1]+R[i][1],s[2]+R[i][2]],[0,0,0]).map(t=>t/f.length);if(n[0]*(fc[0]-cen[0])+n[1]*(fc[1]-cen[1])+n[2]*(fc[2]-cen[2])<0)n=n.map(t=>-t);const l=Math.hypot(...n)||1;return {f,n:n.map(t=>t/l),z:fc[2]}});
  const base=hex2rgb(S.c),light=[-0.4,0.6,-0.7],ll=Math.hypot(...light);
  faces.filter(o=>o.n[2]<0.02).sort((a,b)=>b.z-a.z).forEach(o=>{const d=Math.max(0,(o.n[0]*light[0]+o.n[1]*light[1]+o.n[2]*light[2])/ll),k=0.5+0.5*d,col=`rgb(${base.map(c=>Math.min(255,Math.round(c*k+70*d*d))).join(',')})`;
    ctx.fillStyle=col;ctx.beginPath();o.f.forEach((i,j)=>j?ctx.lineTo(...P[i]):ctx.moveTo(...P[i]));ctx.closePath();ctx.fill();
    ctx.strokeStyle=m.edges?'#111':col;ctx.lineWidth=m.edges?3:1.2;ctx.lineJoin='round';ctx.stroke()});
  if(m.rim){ctx.strokeStyle='#111';ctx.lineWidth=2.5;[0,1].forEach(o=>{ctx.beginPath();for(let i=0;i<=m.rim;i++){const p=P[2*(i%m.rim)+o];i?ctx.lineTo(...p):ctx.moveTo(...p)}ctx.stroke()})}
  const r2=x=>fmt(Math.round(x*100)/100);$('#sinfo').innerHTML=S.f(vals).map(([k,v])=>`<tr><td>${k}</td><td>${r2(v)}</td></tr>`).join('')};
const setSolid=k=>{sk=k;sv={};SOL[k].d.forEach(d=>sv[d[0]]=d[2]);$$('#spres .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===k));
  $('#sdims').innerHTML=SOL[k].d.map(([v,l,x])=>`<div class="dim"><b>${v}</b><input type="range" min="1" max="10" step="0.5" value="${x}" data-v="${v}" aria-label="${l}"><output>${x}</output></div>`).join('');drawSol()};
$('#spres').innerHTML=Object.entries(SOL).map(([k,o])=>`<button class="chip" data-s="${k}" aria-pressed="false">${o.n}</button>`).join('');
$('#spres').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)setSolid(b.dataset.s)});
$('#sdims').addEventListener('input',e=>{const i=e.target.closest('[data-v]');if(!i)return;sv[i.dataset.v]=+i.value;i.nextElementSibling.textContent=fmt(+i.value);drawSol()});
S3.cv.addEventListener('pointerdown',e=>{sdrag={x:e.clientX,y:e.clientY,rx,ry};S3.cv.setPointerCapture(e.pointerId)});
S3.cv.addEventListener('pointermove',e=>{if(!sdrag)return;ry=sdrag.ry+(e.clientX-sdrag.x)*0.01;rx=Math.max(-1.5,Math.min(1.5,sdrag.rx+(e.clientY-sdrag.y)*0.01));drawSol()});
S3.cv.addEventListener('pointerup',()=>sdrag=null);S3.cv.addEventListener('pointercancel',()=>sdrag=null);
setSolid('cube');
const spin=()=>{if(!$('[data-page=geometry]').hidden&&geoPanel()==='s3d'&&$('#srot').checked&&!sdrag&&!calm()){ry+=0.008;drawSol()}requestAnimationFrame(spin)};requestAnimationFrame(spin);
const geoResize=()=>{if(T.size())drawTri();if(Cc.size())drawCir();if(S3.size())drawSol()};
['#tfig','#cfig','#sfig'].forEach(s=>new ResizeObserver(geoResize).observe($(s)));

/* ---------- QUIZ (оқушыларға тест) ---------- */
$('#qt').innerHTML=Object.entries(WS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');
let qlv=0,qcount=10,Q=null,qtimer=null;
chipGroup('#ql',v=>qlv=v);chipGroup('#qn',v=>qcount=v);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const buildQuiz=(k,lv,n,seed)=>{const items=genWS(k,lv,n,seed),pool=genWS(k,lv,60,seed+7).map(x=>x.a);
  return items.map(it=>{const wrong=shuffle([...new Set(pool.filter(a=>a!==it.a))]).slice(0,3);let extra=1;while(wrong.length<3){const alt=`${it.a} `.replace(/-?\d+/,m=>String(+m+extra));if(alt.trim()!==it.a&&!wrong.includes(alt.trim()))wrong.push(alt.trim());extra++}
    return {q:it.q,a:it.a,opts:shuffle([it.a,...wrong])}})};
const mmss=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
const qEmpty=()=>{$('#qbox').innerHTML=`<div class="qempty"><svg viewBox="0 0 140 140" aria-hidden="true"><circle class="pul" cx="70" cy="70" r="56" fill="#ffd21f" stroke="#111" stroke-width="4"/><text x="70" y="88" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="52" fill="#111">?</text></svg><h3 style="font-size:24px;margin-bottom:8px">Дайынсың ба?</h3><p class="lead" style="font-size:16px;margin:0 auto">Сол жақта тақырып, деңгей және сұрақ санын таңдап, «Тестті бастау» батырмасын бас. Жауапты тінтуірмен немесе 1–4 пернелерімен таңдауға болады.</p></div>`};
const qShow=()=>{const it=Q.items[Q.i],L='ABCD';
  $('#qbox').innerHTML=`<div class="qtop"><span>${Q.i+1} / ${Q.items.length}</span><span>${esc(WS[Q.k].n)} · ${['А','В','С'][Q.lv]}</span><span id="qtime">${mmss(Math.round((Date.now()-Q.t0)/1000))}</span><span>Ұпай: ${Q.score}</span></div>
  <div class="qbar"><i style="width:${Q.i/Q.items.length*100}%"></i></div>
  <p class="qq">${WS[Q.k].h}:</p><div class="qx" style="animation:rise .4s both">${it.q}</div>
  <div class="qopts">${it.opts.map((o,j)=>`<button class="qo" data-o="${j}" style="animation:rise .4s ${j*60}ms both"><i>${L[j]}</i><span>${o}</span></button>`).join('')}</div><div id="qfb"></div><div class="qnext"></div>`};
const qAnswer=j=>{const it=Q.items[Q.i];if(Q.done[Q.i]!==undefined)return;const pick=it.opts[j],ok=pick===it.a;Q.done[Q.i]=pick;if(ok)Q.score++;
  $$('.qo').forEach((b,x)=>{b.disabled=true;if(it.opts[x]===it.a)b.classList.add('right');else if(x===j)b.classList.add('wrong')});
  $('#qfb').innerHTML=`<div class="qfb ${ok?'ok':'no'}">${ok?'Дұрыс! Жарайсың.':'Қате. Дұрыс жауабы: '+it.a}</div>`;
  $('.qtop span:last-child').textContent='Ұпай: '+Q.score;
  const last=Q.i===Q.items.length-1;$('.qnext').innerHTML=`<button class="btn b" id="qgo">${last?'Нәтижені көру':'Келесі сұрақ →'}</button>`;$('#qgo').focus()};
const qFinish=()=>{clearInterval(qtimer);const n=Q.items.length,pc=Math.round(Q.score/n*100),sec=Math.round((Date.now()-Q.t0)/1000),grade=pc>=85?5:pc>=65?4:pc>=45?3:2;
  const C=2*Math.PI*62,col=grade>=4?'#00a88f':grade===3?'#ffd21f':'#ff4b33';
  const mist=Q.items.map((it,i)=>({it,i,a:Q.done[i]})).filter(x=>x.a!==x.it.a);
  $('#qbox').innerHTML=`<div class="qres"><svg class="ring" width="160" height="160" viewBox="0 0 160 160" aria-label="Нәтиже ${pc}%"><circle cx="80" cy="80" r="62" fill="none" stroke="var(--soft)" stroke-width="16"/><circle class="v" cx="80" cy="80" r="62" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 80 80)"/><text x="80" y="90" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="currentColor">${pc}%</text></svg>
  <h3>${Q.score} / ${n} дұрыс жауап</h3><p class="grade">Бағаң: ${grade} · Уақыт: ${mmss(sec)}</p>
  ${mist.length?`<h4 style="margin:6px 0 4px">Қателермен жұмыс</h4><div class="mist">${mist.map(x=>`<div><b>${x.i+1}-сұрақ · сенің жауабың: ${x.a}</b>${x.it.q} → <span style="color:var(--teal);font-weight:700">${x.it.a}</span></div>`).join('')}</div>`:'<p style="text-align:center;font-weight:700">Бірде-бір қате жоқ — керемет!</p>'}
  <div class="qnext" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn r" id="qagain">↻ Қайта бастау</button><button class="btn" id="qnew">Басқа тақырып</button></div></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=$('.ring .v');if(v)v.style.strokeDashoffset=C*(1-pc/100)}));
  if(grade===5&&!calm())for(let i=0;i<46;i++){const c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=['#ffd21f','#2b50ff','#ff4b33','#00a88f'][i%4];c.style.animationDelay=Math.random()*0.5+'s';c.style.borderRadius=i%3?'2px':'50%';document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}
  const h=store.get('mk-quiz',[]);h.unshift({d:new Date().toLocaleDateString('kk-KZ'),t:WS[Q.k].n,l:['А','В','С'][Q.lv],s:Q.score,n,g:grade});store.set('mk-quiz',h.slice(0,8));qHist();Q=null};
const qHist=()=>{const h=store.get('mk-quiz',[]);$('#qhist').innerHTML=h.length?`<table class="gtab"><tr><th>Тақырып</th><th>Нәтиже</th><th>Баға</th></tr>${h.map(x=>`<tr><td>${esc(x.t)} · ${esc(x.l)}</td><td>${x.s}/${x.n}</td><td>${x.g}</td></tr>`).join('')}</table>`:'<p style="font-size:14px;color:var(--mute)">Әзірге тест тапсырылған жоқ.</p>'};
const qStart=()=>{const k=$('#qt').value;Q={k,lv:qlv,items:buildQuiz(k,qlv,qcount,Math.floor(Math.random()*1e6)),i:0,score:0,done:[],t0:Date.now()};clearInterval(qtimer);qtimer=setInterval(()=>{const t=$('#qtime');if(t&&Q)t.textContent=mmss(Math.round((Date.now()-Q.t0)/1000))},1000);qShow();replay($('#qbox'))};
$('#qstart').onclick=qStart;
$('#qbox').addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(o&&Q){qAnswer(+o.dataset.o);return}
  if(e.target.id==='qgo'&&Q){if(Q.i<Q.items.length-1){Q.i++;qShow()}else qFinish()}
  if(e.target.id==='qagain')qStart();if(e.target.id==='qnew'){qEmpty();$('#qt').focus()}});
addEventListener('keydown',e=>{if(!Q||$('[data-page=quiz]').hidden||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;const n='1234'.indexOf(e.key);if(n>=0&&Q.done[Q.i]===undefined){e.preventDefault();qAnswer(n)}});
qEmpty();qHist();

/* ---------- ROUTER ---------- */
const PAGES=['home','graph','geometry','formulas','guides','plans','sheets','quiz','about'];
const TITLES={home:'МатКөмекші — мұғалім көмекшісі',graph:'Графиктер · МатКөмекші',geometry:'Геометрия · МатКөмекші',quiz:'Тест · МатКөмекші',formulas:'Формулалар · МатКөмекші',guides:'Нұсқаулықтар · МатКөмекші',plans:'Сабақ жоспарлары · МатКөмекші',sheets:'Үлестірме · МатКөмекші',about:'Жоба туралы · МатКөмекші'};
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.06});
const moveInd=()=>{const a=$('#links a.on'),ind=$('#ind');if(!a||!a.offsetWidth){ind.style.width='0';return}ind.style.left=a.offsetLeft+'px';ind.style.width=a.offsetWidth+'px'};
const route=()=>{let h=location.hash.slice(1);if(!PAGES.includes(h))h='home';
  $$('[data-page]').forEach(p=>{const on=p.dataset.page===h;p.hidden=!on;p.classList.remove('enter');if(on){void p.offsetWidth;p.classList.add('enter');p.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}});
  $$('#links a,#dlinks a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h));moveInd();
  document.title=TITLES[h];window.scrollTo(0,0);$('#drawer').classList.remove('on');
  if(h==='home')countUp();if(h==='graph'){resize();animate()}if(h==='geometry')geoResize()};
addEventListener('hashchange',route);addEventListener('resize',moveInd);document.fonts?.ready.then(moveInd);
route();

/* ---------- MENU, A11Y, PALETTE ---------- */
$('#burger').onclick=()=>$('#drawer').classList.add('on');
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer'||e.target.closest('a'))$('#drawer').classList.remove('on')});
const am=store.get('mk-acc',{});
$$('#accp input').forEach(i=>{i.checked=!!am[i.dataset.m];document.documentElement.classList.toggle(i.dataset.m,i.checked);i.onchange=()=>{am[i.dataset.m]=i.checked;store.set('mk-acc',am);document.documentElement.classList.toggle(i.dataset.m,i.checked);resize();moveInd()}});
$('#accb').onclick=e=>{e.stopPropagation();const o=$('#accp').classList.toggle('on');$('#accb').setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{if(!e.target.closest('#accp,#accb'))$('#accp').classList.remove('on')});
const go=(h,fn)=>()=>{if(location.hash!=='#'+h)location.hash=h;else route();if(fn)setTimeout(fn,60)};
const IDX=[...[['Басты бет','home'],['Функция графиктері','graph'],['Геометрия: үшбұрыш, шеңбер, 3D денелер','geometry'],['Оқушыларға тест','quiz'],['Формулалар анықтамалығы','formulas'],['Есеп шығару нұсқаулықтары','guides'],['Сабақ жоспарлары','plans'],['Үлестірме генераторы','sheets'],['Жоба туралы, ЖИ декларациясы, автотест','about']].map(([l,h])=>({l,sub:'Бет',go:go(h)})),
  ...FORM.map((f,i)=>({l:f.n,sub:'Формула · '+CATS[f.c],k:f.p,go:go('formulas',()=>{fcat='all';$$('#fcats .chip').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==='all'));$('#fq').value='';renderF(false);const el=$('#fc'+i);el.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')})})),
  ...GUIDES.map((g,i)=>({l:g.n,sub:'Нұсқаулық',go:go('guides',()=>$$('#gtabs .chip')[i].click())})),
  ...PLANS.map((p,i)=>({l:p.t,sub:`Сабақ жоспары · ${p.g}-сынып`,go:go('plans',()=>{$('#pg').value=i;renderP(1)})})),
  ...Object.entries(WS).map(([k,v])=>({l:v.n,sub:'Үлестірме',go:go('sheets',()=>{$('#wt').value=k;renderW(1)})}))];
let pres=[],pact=0;
const openPal=()=>{$('#pal').classList.add('on');$('#palq').value='';palR();$('#palq').focus()},closePal=()=>$('#pal').classList.remove('on');
const palR=()=>{const q=$('#palq').value.trim().toLowerCase();pres=IDX.filter(x=>!q||(x.l+' '+x.sub+' '+(x.k||'')).toLowerCase().includes(q)).slice(0,12);pact=0;
  $('#palr').innerHTML=pres.length?pres.map((x,i)=>`<button data-i="${i}" class="${i?'':'act'}"><span>${x.l}</span><small>${x.sub}</small></button>`).join(''):'<p style="padding:14px;color:var(--mute)">Ештеңе табылмады</p>'};
$('#openPal').onclick=openPal;$('#palq').addEventListener('input',palR);
$('#palr').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){closePal();pres[b.dataset.i].go()}});
$('#pal').addEventListener('click',e=>{if(e.target.id==='pal')closePal()});
addEventListener('keydown',e=>{const on=$('#pal').classList.contains('on');
  if((e.key==='k'&&(e.ctrlKey||e.metaKey))||(e.key==='/'&&!on&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))){e.preventDefault();on?closePal():openPal();return}
  if(e.key==='Escape'){$('#drawer').classList.remove('on');$('#accp').classList.remove('on')}
  if(!on)return;if(e.key==='Escape')closePal();
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&pres.length){e.preventDefault();pact=(pact+(e.key==='ArrowDown'?1:-1)+pres.length)%pres.length;$$('#palr button').forEach((b,i)=>b.classList.toggle('act',i===pact));$$('#palr button')[pact]?.scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'&&pres[pact]){closePal();pres[pact].go()}});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',draw);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']});
}

