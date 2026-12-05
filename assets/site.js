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
const TYPES={read:"Blue: Read",watch:"Purple: Watch",map:"Green: Maps and photos",organize:"Orange: Organize",draw:"Pink: Draw"};
function button(label,url,type){const b=link(url,label,"btn"); b.target="_blank"; b.rel="noopener";
  if(type){b.classList.add("t-"+type); if(TYPES[type]) b.prepend(el("span",TYPES[type],"kind"));} return b;}
function colorRule(){
  const box=el("div","","rule"), list=el("ul"), key=el("div","","key");
  list.append(el("li","Each topic: 1 blue + 1 other color."), el("li","Whole unit: use 3 or more other colors."), el("li","Tip: try a new color each time."));
  for (const [type,name] of Object.entries(TYPES)) key.append(el("span",name,"chip t-"+type));
  box.append(el("strong","Color rule"), list, key); return box;
}

if(kind==="home"){
  for (const n of unitsInUse){const c=link("unit.html?u="+n,"","card"); c.append(el("h3","Unit "+n+": "+UNITS[n])); main.append(c);}
} else if(kind==="unit"){
  if(!unitsInUse.includes(unit)) main.append(el("p","Choose a unit above."));
  else {
    document.title="Unit "+unit+" | Utah Studies";
    const grid=el("div","","grid");
    ACTIVITIES.filter(a=>String(a.unit)===unit).forEach(a=>grid.append(card(a)));
    main.append(el("h2","Unit "+unit+": "+UNITS[unit]));
    if(ACTIVITIES.some(a=>String(a.unit)===unit && a.alts)) main.append(colorRule());
    main.append(grid);
  }
} else if(!current){
  main.append(el("p","Activity not found. Choose a unit above."));
} else {
  const a=current;
  document.title=a.title+" | Utah Studies";
  main.append(link("unit.html?u="+a.unit,"← Back to Unit "+a.unit), el("h2",a.title));
  if(a.required) main.append(el("span","REQUIRED","badge"));
  main.append(el("p",a.about), el("div","Standard "+a.std,"tag"));
  if(a.alts) main.append(colorRule());
  if(a.core){
    main.append(el("h3","Activity packet"));
    for (const [label,url] of a.core) main.append(button("Make my copy: "+label,forceCopy(url),a.alts?"core":undefined));
  }
  if(a.alts) main.append(el("h3","Readings"));
  if(a.pick){const p=el("p"); p.append(el("strong",a.pick)); main.append(p);}
  for (const [label,url] of a.links) main.append(button(label,url));
  for (const [label,url] of a.docs) main.append(button("Make my copy: "+label,forceCopy(url),a.alts?"read":undefined));
  if(a.alts){
    main.append(el("h3","Alternate activities"));
    for (const [label,url,type] of a.alts) main.append(button("Make my copy: "+label,forceCopy(url),type));
  }
  main.append(el("p", a.docs.length||a.links.length ? "Share one answer and your evidence with a neighbor. Then turn in your copy on Google Classroom." : "Coming soon."));
}
