const branches = [
  {id:"as-rao-nagar",name:"AS Rao Nagar",area:"Secunderabad",phone:"8977533393"},
  {id:"sultan-bagh",name:"Sultan Bagh",area:"Erragadda",phone:"9885582620"},
  {id:"pragathi-nagar",name:"Pragathi Nagar",area:"Hyderabad",phone:"7207185559"},
  {id:"dammaiguda",name:"Dammaiguda",area:"Hyderabad",phone:"9032182620"},
  {id:"sanath-nagar",name:"Sanath Nagar",area:"Hyderabad",phone:"9885582620"}
];

// Telugu labels are provided as convenient transliterations / commonly used Telugu forms.
const categories = [
  {id:"sweets",en:"Traditional sweets",te:"సంప్రదాయ స్వీట్లు"},
  {id:"pickles",en:"Pickles",te:"పచ్చళ్ళు"},
  {id:"kharas",en:"Kharas & savouries",te:"కారాలు"},
  {id:"podulu",en:"Podulu",te:"పొడులు"},
  {id:"packed",en:"Packed foods",te:"ప్యాక్డ్ ఫుడ్స్"},
  {id:"cakes",en:"Cakes",te:"కేకులు"},
  {id:"juices",en:"Juices & beverages",te:"జ్యూస్‌లు & పానీయాలు"}
];
const products = [
  // Traditional sweets
  ["Boondi Laddu","బూందీ లడ్డు","sweets"],["Tapeswaram Kaja","తాపేశ్వరం కాజా","sweets"],["Motichoor Laddu","మోతీచూర్ లడ్డు","sweets"],["Panner Kaja","పన్నీర్ కాజా","sweets"],["Malaipuri","మలైపూరి","sweets"],["Badhusha","బాదుషా","sweets"],["Dry Fruits Laddu","డ్రై ఫ్రూట్స్ లడ్డు","sweets"],["Putha Rekulu (Sugar)","పూతరేకులు (చక్కెర)","sweets"],["Dry Fruit Putha Rekulu","డ్రై ఫ్రూట్ పూతరేకులు","sweets"],["Rasamalai","రసమలై","sweets"],["Milk Mysoor Pak","మిల్క్ మైసూర్ పాక్","sweets"],["Mysoor Pak","మైసూర్ పాక్","sweets"],["Azmeeri Kalakand","అజ్మీరీ కలాకండ్","sweets"],["Kaju Burfi","కాజు బర్ఫీ","sweets"],["Annamayya Laddu","అన్నమయ్య లడ్డు","sweets"],["Badam Burfi","బాదం బర్ఫీ","sweets"],["Badam Bites","బాదం బైట్స్","sweets"],["Bandar Halwa","బందర్ హల్వా","sweets"],["Bellum Gavalu","బెల్లం గవ్వలు","sweets"],["Bobbatlu","బొబ్బట్లు","sweets"],["Chitti Kaja","చిట్టి కాజా","sweets"],["Chalividi","చలివిడి","sweets"],["Choco Vanilla","చోకో వానిల్లా","sweets"],["Chum Chum","చమ్ చమ్","sweets"],["Doodh Peda","దూధ్ పేడా","sweets"],["Dry Fruit Kalakand","డ్రై ఫ్రూట్ కలాకండ్","sweets"],["Gondi Laddu","గోండి లడ్డు","sweets"],["Gulab Jamun","గులాబ్ జామున్","sweets"],["Horlicks Kalakand","హార్లిక్స్ కలాకండ్","sweets"],["Horlicks Mysoor Pak","హార్లిక్స్ మైసూర్ పాక్","sweets"],["Ice Cream Burfi","ఐస్ క్రీమ్ బర్ఫీ","sweets"],["Jangri","జాంగ్రీ","sweets"],["Jalebi","జిలేబీ","sweets"],["Kajji Kayalu","కజ్జికాయలు","sweets"],["Kaju Bites","కాజు బైట్స్","sweets"],["Kaju Mithai","కాజు మిఠాయి","sweets"],["Kaju Rolls","కాజు రోల్స్","sweets"],["Kala Jamun","కలా జామున్","sweets"],["Kashmir Kalakand","కాశ్మీర్ కలాకండ్","sweets"],["Kobbari Undalu","కొబ్బరి ఉండలు","sweets"],["Kova Billalu","కోవా బిళ్ళలు","sweets"],["Kovapuri","కోవాపూరి","sweets"],
  // Pickles
  ["Avakaya","ఆవకాయ","pickles"],["Lemon Pickle","నిమ్మకాయ పచ్చడి","pickles"],["Gongura Pickle","గోంగూర పచ్చడి","pickles"],["Ginger Pickle","అల్లం పచ్చడి","pickles"],["Chicken Pickle","చికెన్ పచ్చడి","pickles"],["Chintakaya Pickle","చింతకాయ పచ్చడి","pickles"],["Fish Pickle (Koramenu)","చేపల పచ్చడి (కొర్రమీను)","pickles"],["Kakarkaya Pickle","కాకరకాయ పచ్చడి","pickles"],["Magaya","మాగాయ","pickles"],["Mutton Pickle","మటన్ పచ్చడి","pickles"],["Pandu Mirchi Pickle","పండు మిర్చి పచ్చడి","pickles"],["Prawns Pickle","రొయ్యల పచ్చడి","pickles"],["Sweet Mango Pickle","తీపి మామిడికాయ పచ్చడి","pickles"],["Tomato Pickle","టమాటా పచ్చడి","pickles"],["Usirikaya Pickle","ఉసిరికాయ పచ్చడి","pickles"],
  // Kharas
  ["Boondi","బూందీ","kharas"],["Cheti Pakodi","చేటి పకోడి","kharas"],["Chnna Chegodi","చిన్న చెగోడీలు","kharas"],["Corn Flakes","కార్న్ ఫ్లేక్స్","kharas"],["Dal Moti","దాల్ మోతీ","kharas"],["Jantikalu","జంతికలు","kharas"],["Kaju Fry","కాజు ఫ్రై","kharas"],["Kaju Pakodi","కాజు పకోడి","kharas"],["Karam Sakinalu","కారం సకినాలు","kharas"],
  // Podulu
  ["Palli Podi","పల్లీ పొడి","podulu"],["Kandi Podi","కంది పొడి","podulu"],["Kakarkaya Podi","కాకరకాయ పొడి","podulu"],["Velluli Karam Podi","వెల్లుల్లి కారం పొడి","podulu"],
  // Broad categories where exact product names were not provided
  ["Packaged Snacks & Other Items","ప్యాక్డ్ స్నాక్స్ & ఇతర వస్తువులు","packed"],["Custom Celebration Cakes","కస్టమ్ వేడుకల కేకులు","cakes"],["Juices & Beverages","జ్యూస్‌లు & పానీయాలు","juices"]
];

const $ = (s) => document.querySelector(s);
const branchSelect = $("#branchSelect");
const cakeBranch = $("#cakeBranch");
const categoryTabs = $("#categoryTabs");
const productGrid = $("#productGrid");
let activeCategory = "all";
let searchTerm = "";
let toastTimer;

function branchOptionMarkup(){return branches.map(b=>`<option value="${b.id}">${b.name} — ${b.area}</option>`).join("");}
branchSelect.innerHTML = branchOptionMarkup();
cakeBranch.innerHTML = branchOptionMarkup();
function getBranch(id){return branches.find(b=>b.id===id)||branches[0];}
function whatsappUrl(branch,message){return `https://wa.me/91${branch.phone}?text=${encodeURIComponent(message)}`;}
function showToast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2800);}

function renderTabs(){
  categoryTabs.innerHTML = `<button class="category-tab active" data-category="all">All items / అన్నీ</button>` + categories.map(c=>`<button class="category-tab" data-category="${c.id}">${c.en} · ${c.te}</button>`).join("");
  categoryTabs.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;categoryTabs.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===btn));renderProducts();}));
}
function renderProducts(){
  const filtered=products.filter(p=>(activeCategory==="all"||p[2]===activeCategory)&&(`${p[0]} ${p[1]}`).toLowerCase().includes(searchTerm.toLowerCase()));
  productGrid.innerHTML=filtered.length?filtered.map(p=>{const b=getBranch(branchSelect.value);const msg=`Hello RK Sweets & Juices, I would like to enquire/order: ${p[0]} (${p[1]}).\nSelected branch: ${b.name} (${b.area}). Please confirm availability and price.`;return `<article class="product-card"><div><span class="product-name">${p[0]}</span><span class="product-telugu">${p[1]}</span><span class="product-status">Contact branch · శాఖను సంప్రదించండి</span></div><a class="product-order" target="_blank" rel="noopener" href="${whatsappUrl(b,msg)}">Enquire ↗</a></article>`;}).join(""):`<div class="empty-state">No matching products found. Try another search.</div>`;
  $("#resultCount").textContent=`Showing ${filtered.length} of ${products.length} catalogue entries`;
}
function renderBranches(){
  $("#branchGrid").innerHTML=branches.map((b,i)=>`<article class="branch-card"><span class="branch-number">BRANCH 0${i+1}</span><h3>${b.name}</h3><p>${b.area}</p><a target="_blank" rel="noopener" href="${whatsappUrl(b,`Hello RK Sweets & Juices, I would like to contact the ${b.name} branch. Please share details.`)}">WhatsApp this branch <span>↗</span></a></article>`).join("");
}
function syncMainOrder(){
  const b=getBranch(branchSelect.value);
  $("#mainOrderLink").href=whatsappUrl(b,`Hello RK Sweets & Juices, I would like to enquire with the ${b.name} branch. Please share product availability and details.`);
  $("#mainOrderLink").textContent=`WhatsApp ${b.name} ↗`;
}
branchSelect.addEventListener("change",()=>{syncMainOrder();renderProducts();});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim();renderProducts();});
$("#cakeForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=new FormData(e.currentTarget), b=getBranch(form.get("branch"));
  const message=[
    "Hello RK Sweets & Juices, I would like to enquire about a customised cake.",
    `Branch: ${b.name} (${b.area})`,
    `Name: ${form.get("name")}`,
    `Occasion: ${form.get("occasion")}`,
    `Preferred flavour: ${form.get("flavour")||"Not specified"}`,
    `Approx. size: ${form.get("size")||"Not specified"}`,
    `Required date: ${form.get("date")}`,
    `Design / message / instructions: ${form.get("details")||"Not specified"}`,
    "I understand that custom cakes should be ordered at least one day in advance. Please confirm availability and pricing."
  ].join("\n");
  window.open(whatsappUrl(b,message),"_blank","noopener");
});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}));
$("#year").textContent=new Date().getFullYear();
renderTabs();renderProducts();renderBranches();syncMainOrder();
