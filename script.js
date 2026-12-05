const CARS=[{"id": "nova-suv", "name": "Nova X7", "category": "SUV", "price": 38900, "year": "2025", "mileage": "12 mi", "engine": "2.0L Turbo", "transmission": "Automatic", "drivetrain": "AWD", "desc": "Modern midsize SUV concept with premium comfort, versatile cargo space, and advanced everyday usability.", "accent": "#16a34a", "image": "assets/cars/nova-suv.svg"}, {"id": "urban-sedan", "name": "Urban S5", "category": "Sedan", "price": 27900, "year": "2024", "mileage": "18 mi", "engine": "1.5L Turbo", "transmission": "Automatic", "drivetrain": "FWD", "desc": "Refined sedan concept focused on comfort, efficiency, and a clean contemporary driving experience.", "accent": "#22c55e", "image": "assets/cars/urban-sedan.svg"}, {"id": "trail-truck", "name": "Trail T9", "category": "Truck", "price": 46900, "year": "2025", "mileage": "15 mi", "engine": "3.5L V6", "transmission": "Automatic", "drivetrain": "4WD", "desc": "Full-size pickup concept built around utility, confident styling, and flexible work or lifestyle use.", "accent": "#15803d", "image": "assets/cars/trail-truck.svg"}, {"id": "volt-ev", "name": "Volt E1", "category": "Electric", "price": 41900, "year": "2025", "mileage": "9 mi", "engine": "Electric", "transmission": "Single-Speed", "drivetrain": "RWD", "desc": "Electric vehicle concept with a sleek profile, quiet operation, and modern digital-first features.", "accent": "#059669", "image": "assets/cars/volt-ev.svg"}, {"id": "family-suv", "name": "Family Q8", "category": "SUV", "price": 42900, "year": "2024", "mileage": "5,400 mi", "engine": "2.5L", "transmission": "Automatic", "drivetrain": "AWD", "desc": "Pre-owned family SUV concept with spacious seating, practical storage, and everyday versatility.", "accent": "#4ade80", "image": "assets/cars/family-suv.svg"}, {"id": "city-hatch", "name": "City C3", "category": "Compact", "price": 21900, "year": "2024", "mileage": "1,250 mi", "engine": "1.6L", "transmission": "CVT", "drivetrain": "FWD", "desc": "Compact vehicle concept designed for city driving, efficient ownership, and easy maneuverability.", "accent": "#65a30d", "image": "assets/cars/city-hatch.svg"}, {"id": "hybrid-sedan", "name": "Eco H6", "category": "Hybrid", "price": 32900, "year": "2025", "mileage": "20 mi", "engine": "2.0L Hybrid", "transmission": "e-CVT", "drivetrain": "FWD", "desc": "Hybrid sedan concept balancing fuel efficiency, smooth performance, and a comfortable daily commute.", "accent": "#10b981", "image": "assets/cars/hybrid-sedan.svg"}, {"id": "sport-coupe", "name": "Velocity R2", "category": "Sport", "price": 52900, "year": "2024", "mileage": "620 mi", "engine": "3.0L Turbo", "transmission": "8-Speed Auto", "drivetrain": "RWD", "desc": "Sport coupe concept featuring a low-slung profile, responsive performance, and premium interior details.", "accent": "#166534", "image": "assets/cars/sport-coupe.svg"}];
let currentFilter="All", currentSort="featured";
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);

function render(){
  let list=CARS.filter(c=>currentFilter==="All"||c.category===currentFilter);
  if(currentSort==="low") list.sort((a,b)=>a.price-b.price);
  if(currentSort==="high") list.sort((a,b)=>b.price-a.price);
  if(currentSort==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
  $("carGrid").innerHTML=list.map(c=>`
    <article class="car-card">
      <img src="${c.image}" alt="${c.name}">
      <div class="car-body">
        <div class="car-top"><h3>${c.name}</h3><b>${money(c.price)}</b></div>
        <div class="category">${c.category}</div>
        <p>${c.desc}</p>
        <div class="specs"><span>${c.year}</span><span>${c.mileage}</span><span>${c.drivetrain}</span></div>
        <button class="view-btn" data-view="${c.id}">View Vehicle</button>
      </div>
    </article>`).join("");
  $("emptyState").style.display=list.length?"none":"block";
}

function openModal(id){
  const c=CARS.find(x=>x.id===id); if(!c) return;
  $("modalImage").src=c.image; $("modalImage").alt=c.name; $("modalCategory").textContent=c.category;
  $("modalName").textContent=c.name; $("modalPrice").textContent=money(c.price)+"*";
  $("modalYear").textContent=c.year; $("modalMileage").textContent=c.mileage;
  $("modalEngine").textContent=c.engine; $("modalTransmission").textContent=c.transmission;
  $("modalDrivetrain").textContent=c.drivetrain; $("modalDesc").textContent=c.desc;
  $("modal").classList.add("open"); $("overlay").classList.add("show");
}
function closeModal(){$("modal").classList.remove("open");$("overlay").classList.remove("show");}

document.querySelectorAll(".filter").forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active"); currentFilter=btn.dataset.filter; render();
});
$("sortSelect").onchange=e=>{currentSort=e.target.value;render();};
document.addEventListener("click",e=>{const x=e.target.closest("[data-view]");if(x)openModal(x.dataset.view);});
$("modalClose").onclick=closeModal; $("overlay").onclick=closeModal; $("modalContact").onclick=closeModal;
$("menuBtn").onclick=()=>$("navMenu").classList.toggle("open");
document.querySelectorAll("#navMenu a").forEach(a=>a.onclick=()=>$("navMenu").classList.remove("open"));

function calcPayment(){
  const price=Math.max(0,Number($("priceInput").value)||0);
  const down=Math.max(0,Number($("downInput").value)||0);
  const apr=Math.max(0,Number($("aprInput").value)||0)/100;
  const months=Math.max(1,Number($("termInput").value)||60);
  const principal=Math.max(0,price-down);
  let payment=0;
  if(apr===0) payment=principal/months;
  else {
    const r=apr/12;
    payment=principal*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);
  }
  $("paymentResult").textContent=money(payment);
}
$("financeForm").onsubmit=e=>{e.preventDefault();calcPayment();};
["priceInput","downInput","aprInput","termInput"].forEach(id=>$(id).addEventListener("input",calcPayment));

$("contactForm").onsubmit=e=>{e.preventDefault();alert("Demo inquiry submitted. Connect your official secure inquiry workflow before commercial use.");};
calcPayment(); render();