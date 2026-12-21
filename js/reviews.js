/* Real Google reviews of Pizzélia (written in French; EN/HE are translations), shown as small pop-ups. */
(()=>{
const R=[
['Rivka B.','Equipe super agréable , accueil et service souriant , et pizzas excellentes !!!! Je recommande vivement !!!!!!','Super friendly team, smiling welcome and service, and excellent pizzas!!!! Highly recommend!!!!!!','צוות נעים מאוד, קבלת פנים ושירות עם חיוך, ופיצות מעולות!!!! ממליצה בחום!!!!!!'],
['Franck S.','Pizza authentique avec un accueil chaleureux. Mérite le détour 😉','Authentic pizza with a warm welcome. Worth the detour 😉','פיצה אותנטית עם קבלת פנים חמה. שווה את הדרך 😉'],
['Alain B.','Très bonne pizza, très bon accueil , service rapide, je conseille vivement','Very good pizza, very good welcome, fast service, I highly recommend it','פיצה טובה מאוד, קבלת פנים טובה מאוד, שירות מהיר, ממליץ בחום'],
['Naama S.','Pizza excellent avec la meilleure équipe et le meilleur des services. Avec un emplacement de rêve 😍','Excellent pizza with the best team and the best service. In a dream location 😍','פיצה מצוינת עם הצוות הכי טוב והשירות הכי טוב. במיקום חלומי 😍'],
['Sarah G.','Très bonnes pizzas 🍕 Le service est rapide et dynamique. Nous reviendrons!!','Very good pizzas 🍕 The service is fast and lively. We will be back!!','פיצות טובות מאוד 🍕 השירות מהיר ודינמי. נחזור!!'],
['Audélia S.','J\'adore les pizzas de ce restaurant. Nous y avons été en famille et nous avons adoré','I love this restaurant’s pizzas. We went as a family and loved it','אני מתה על הפיצות של המסעדה הזאת. הגענו עם המשפחה ונהנינו מאוד'],
['Elvis T.','Franchement une super pizza à 5 min de la Mamila. Merci Yael pour le plan','Honestly a great pizza 5 minutes from Mamilla. Thanks Yael for the tip','באמת פיצה מעולה 5 דקות מממילא. תודה יעל על הטיפ'],
['Sarah D.','Excellente pizzeria !!! Je recommande vivement !','Excellent pizzeria!!! Highly recommend!','פיצרייה מצוינת!!! ממליצה בחום!'],
['Illann G.','Meilleure pizza de jerusalem','Best pizza in Jerusalem','הפיצה הכי טובה בירושלים']];
const IX={fr:1,en:2,he:3},TR={fr:'',en:' · translated from French',he:' · תורגם מצרפתית'},CL={fr:'Fermer',en:'Close',he:'סגירה'};
const css=`.rtoast{position:fixed;z-index:30;bottom:96px;inset-inline-start:16px;width:min(340px,calc(100vw - 32px));background:#fff4f8;color:#1a1014;border:2px solid #f68bb5;border-radius:18px;padding:12px 40px 12px 14px;box-shadow:0 16px 40px rgba(0,0,0,.45);font:14px/1.4 Inter,Rubik,sans-serif;transform:translateY(20px);opacity:0;transition:transform .45s cubic-bezier(.2,1.2,.4,1),opacity .35s;pointer-events:none}
html[dir=rtl] .rtoast{padding:12px 14px 12px 40px}
.rtoast.on{transform:none;opacity:1;pointer-events:auto}
.rtoast .st{color:#e2a400;letter-spacing:1px;font-size:15px}
.rtoast q{display:block;margin:2px 0 4px;quotes:"“" "”"}
.rtoast small{color:#7a5566;font-weight:600}
.rtoast button{position:absolute;top:8px;inset-inline-end:8px;width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.07);cursor:pointer;font-size:13px;color:#1a1014}
@media(max-width:520px){.rtoast{bottom:88px;inset-inline-start:12px;font-size:13px;padding-block:9px}}
@media(prefers-reduced-motion:reduce){.rtoast{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const el=document.createElement('div');el.className='rtoast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);
let i=Math.floor(Math.random()*R.length),off=false,hide;
try{off=sessionStorage.getItem('rtoastOff')==='1'}catch(e){}
const show=()=>{if(off||document.hidden||document.querySelector('dialog[open]'))return;const l=IX[document.documentElement.lang]?document.documentElement.lang:'he',r=R[i%R.length];i++;
  el.lang=l;el.dir=l==='he'?'rtl':'ltr';
  el.innerHTML=`<div class="st" aria-label="5/5">★★★★★</div><q></q><small><bdi></bdi> · Google${TR[l]}</small><button aria-label="${CL[l]}">✕</button>`;
  el.querySelector('q').textContent=r[IX[l]];el.querySelector('bdi').textContent=r[0];
  el.querySelector('button').onclick=()=>{off=true;el.classList.remove('on');try{sessionStorage.setItem('rtoastOff','1')}catch(e){}};
  el.classList.add('on');clearTimeout(hide);hide=setTimeout(()=>el.classList.remove('on'),7000)};
setTimeout(()=>{show();setInterval(show,20000)},6000);
})();
