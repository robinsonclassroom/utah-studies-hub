const $ = s => document.querySelector(s);
function el(tag, text, cls){const e=document.createElement(tag); if(text)e.textContent=text; if(cls)e.className=cls; return e;}
function link(href, text, cls){const a=el("a",text,cls); a.href=href; return a;}
const forceCopy = u => u.replace(/(docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/[^\/?#]+).*$/,"$1/copy");
const slug = a => a.std.replace(/\./g,"-");
const params = new URLSearchParams(location.search);
const kind = document.body.dataset.page, main = $("#content");
const current = ACTIVITIES.find(a=>slug(a)===params.get("id"));
const unit = kind==="activity" ? current && String(current.unit) : params.get("u");
const unitsInUse = Object.keys(UNITS).filter(n=>ACTIVITIES.some(a=>String(a.unit)===n));

$("nav").append(link("index.html","Home"));
for (const n of unitsInUse){const a=link("unit.html?u="+n,"Unit "+n); if(n===unit) a.setAttribute("aria-current","true"); $("nav").append(a);}

function card(a){
  const c=link("activity.html?id="+slug(a),"","card");
  if(a.required){c.classList.add("req"); c.append(el("span","REQUIRED","badge"));}
  c.append(el("h3",a.title), el("div",a.about,"more"));
  if(!a.docs.length && !a.links.length && !a.core) c.append(el("div","Coming soon","tag"));
  return c;
}
const TYPES={read:"Read",watch:"Watch",map:"Maps and photos",organize:"Organize",draw:"Draw"};
function button(label,url,type){const b=link(url,"","btn"); b.append(el("span",label,"ttl")); b.target="_blank"; b.rel="noopener";
  if(type){b.classList.add("t-"+type); if(TYPES[type]) b.prepend(el("span",TYPES[type],"kind"));} return b;}
const chip=t=>el("span",TYPES[t],"chip t-"+t);
function rich(tag,text){ /* {read} {watch} {map} {organize} {draw} become color buttons; {others} = the four non-blue colors */
  const e=el(tag);
  for (const part of text.split(/(\{\w+\})/)){
    const m=part.match(/^\{(\w+)\}$/);
    if(!m) part && e.append(part);
    else if(m[1]==="others") ["watch","map","organize","draw"].forEach((t,k)=>{k&&e.append(" "); e.append(chip(t));});
    else e.append(chip(m[1]));
  }
  return e;
}
function lead(word,rest){const li=el("li"), u=el("strong",word); u.style.textDecoration="underline"; li.append(u); li.append(rich("span",rest)); return li;}
function colorRule(topic){
  const box=el("div","","rule"), list=el("ul"), key=el("div","","key");
  const sel=lead("Select",": 2 activities "+(topic?"below":"from each topic below")), rem=lead("Remember",":");
  const sub=el("ul"); sub.append(rich("li","You must select a {read} activity for every topic."), rich("li","You must complete every color by the end of the unit."));
  rem.append(sub); const subsel=el("ul"); subsel.append(rem); sel.append(subsel); list.append(sel);
  for (const [type,name] of Object.entries(TYPES)) key.append(el("span",name,"chip t-"+type));
  box.append(el("strong","Instructions"), list, key); return box;
}
function introBlock(i){
  if(!i) return;
  main.append(el("p",i.text,"intro"));
  if(i.qs){const q=el("ul","","qs"); i.qs.forEach(t=>q.append(el("li",t)));
    const box=el("div","","qbox"); box.append(el("strong","Questions to think about:"), q,
    el("p","Questions from the Utah Core Standards for Social Studies (Utah State Board of Education).","src")); main.append(box);}
}
const intro=n=>introBlock(INTROS[n]);

if(kind==="home"){
  for (const n of unitsInUse){const c=link("unit.html?u="+n,"","card"); c.append(el("h3","Unit "+n+": "+UNITS[n])); main.append(c);}
} else if(kind==="unit"){
  if(!unitsInUse.includes(unit)) main.append(el("p","Choose a unit above."));
  else {
    document.title="Unit "+unit+" | Utah Studies";
    const grid=el("div","","grid");
    ACTIVITIES.filter(a=>String(a.unit)===unit).forEach(a=>grid.append(card(a)));
    main.append(el("h2","Unit "+unit+": "+UNITS[unit]));
    intro(unit);
    if(ACTIVITIES.some(a=>String(a.unit)===unit && a.alts)){
      main.append(colorRule(), el("h3","Select 2 Activities From Each Topic","section"));
    } else main.append(el("h3","Your Activities","section"));
    main.append(grid);
  }
} else if(!current){
  main.append(el("p","Activity not found. Choose a unit above."));
} else {
  const a=current;
  document.title=a.title+" | Utah Studies";
  const back=()=>{const b=link("unit.html?u="+a.unit,"← Back to Unit "+a.unit,"btn back"); return b;};
  main.append(back(), el("h2",a.title));
  if(a.required) main.append(el("span","REQUIRED","badge"));
  main.append(el("div","Standard "+a.std,"tag")); introBlock(TOPIC_INTROS[a.std]);
  if(a.alts) main.append(colorRule(true));
  if(a.core){
    main.append(el("h3","Activity packet"));
    for (const [label,url] of a.core) main.append(button(label,forceCopy(url),a.alts?"core":undefined));
  }
  if(a.alts){const h=el("h3"); h.append(chip("read"), ": Complete one of the activities below"); main.append(h);}
  if(a.pick && !a.alts){const p=el("p"); p.append(el("strong",a.alts?a.pick.replace(/^Choose/,"Select"):a.pick)); main.append(p);}
  for (const [label,url] of a.links) main.append(button(label,url));
  for (const [label,url] of a.docs) main.append(button(label,forceCopy(url),a.alts?"read":undefined));
  if(a.alts){
    {const h=el("h3"); h.append(el("span","Other Skills","chip skills"), ": Complete one of the activities below"); main.append(h, el("p","Remember: you must complete one activity of each color during this unit.","sub"));}
    for (const [label,url,type] of a.alts) main.append(button(label,forceCopy(url),type));
  }
  main.append(el("p", a.docs.length||a.links.length ? "Share one answer and your evidence with a neighbor. Then turn in your copy on Google Classroom." : "Coming soon."));
  main.append(back());
}
