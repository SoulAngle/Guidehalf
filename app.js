const $=s=>document.querySelector(s);
let done={};try{done=JSON.parse(localStorage.done||"{}")}catch(e){}
const save=(k,v)=>{try{localStorage[k]=v}catch(e){}};
const load=k=>{try{return localStorage[k]||""}catch(e){return""}};
$("#theme").onclick=()=>document.body.classList.toggle("dark");
function el(tag,html,parent,cls){const e=document.createElement(tag);e.innerHTML=html;if(cls)e.className=cls;parent.append(e);return e}
function nav(cur){const n=$("#nav");n.innerHTML="";LESSONS.forEach((l,i)=>{const b=el("button",l.t+(done[i]?" ✓":""),n,i==cur?"on":"");b.onclick=()=>show(i)});
$("#bar").max=LESSONS.length;$("#bar").value=Object.keys(done).length}
function show(i){const l=LESSONS[i],a=$("#app");nav(i);a.innerHTML="";el("h2",l.t,a);el("div",l.h,a);
if(l.c){el("h3","לחץ על כל שורה",a);const box=el("div","",a,"box code"),ex=el("p","נסה קודם להסביר לעצמך, ואז לחץ.",a,"box");
l.c.forEach(([code,why])=>{const b=el("button","",box);b.textContent=code;b.onclick=()=>ex.textContent=why})}
if(l.calc){const c=el("div",'<h3>מחשבון נגד</h3>מתח ספק <input id="vs" type="number" value="5"> מתח LED <input id="vf" type="number" value="2"> זרם mA <input id="ma" type="number" value="10"><p id="r"></p>',a,"box");
const f=()=>{const v=$("#vs").value-$("#vf").value,m=+$("#ma").value;$("#r").textContent=v>0&&m>0?`R = ${Math.round(v/m*1000)} Ω`+(m>20?" (זרם גבוה מדי לפין!)":""):"הערכים לא מאפשרים הדלקה"};c.oninput=f;f()}
let right=new Set();
el("h3","בדוק הבנה",a);l.q.forEach(([q,opts,ok],n)=>{const d=el("div","<p>"+q+"</p>",a,"box"),r=el("p","",d);
opts.forEach((o,j)=>{const b=el("button",o,d);b.onclick=()=>{r.textContent=j==ok?"נכון":"לא. קרא שוב ונסה.";r.className=j==ok?"ok":"no";if(j==ok)right.add(n)}})});
if(l.build)el("div",`<h3>בנה מעגל</h3><p>${l.build}</p><a href="https://wokwi.com/projects/new/arduino-uno" target="_blank">פתח סימולטור Wokwi</a>`,a,"box");
el("h3","כתוב בעצמך",a);el("p",l.task,a);const t=el("textarea","",a);t.value=load("code"+i);t.oninput=()=>save("code"+i,t.value);
const b=el("button","בדוק את הקוד",a),out=el("div","",a);
b.onclick=()=>{const s=t.value.replace(/\/\/.*|\/\*[\s\S]*?\*\//g,"").replace(/\s/g,"");
const miss=l.need.filter(([re])=>!new RegExp(re).test(s)).map(x=>x[1]);
const bal=s.split("{").length==s.split("}").length;if(!bal)miss.push("סוגריים מסולסלים לא מאוזנים");
out.className=miss.length?"no":"ok";out.textContent=miss.length?"חסר או שגוי: "+miss.join(", "):"המבנה נראה תקין. עכשיו הרץ ב-Wokwi כדי לוודא.";
if(!miss.length){if(right.size==l.q.length){done[i]=1;save("done",JSON.stringify(done));nav(i)}else out.textContent+=" כדי לסמן ✓ ענה נכון על השאלות."}};
el("p","בהמשך המסלול (עדיין לא כתוב): "+NEXT.join(" | "),a,"box")}
show(0);
