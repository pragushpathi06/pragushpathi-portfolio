/* ===== EDIT ME: replace every REPLACE value ===== */
const profile = { name: "Pragushpathi P.", email: "pragushpathi06102002@gmail.com", github: "https://github.com/pragushpathi06", linkedin: "https://www.linkedin.com/in/pragushpathi-p/" };
const repo = "https://github.com/pragushpathi06";
const exp={
    title:"Junior Android Developer",
    company:"KT Telematic Solutions Pvt. Ltd.",
    dates:"2025 – 2026",
    points:[
        "Developed Android application features using Kotlin and Jetpack Compose.",
        "Worked with MVVM/MVI architecture, ViewModel, StateFlow, Flow and Kotlin Coroutines.",
        "Integrated REST APIs using Retrofit and built reusable UI components.",
        "Contributed to Asset Tracker, Inventory Tracker (KMP) and native Android application features.",
        "Worked on Google Maps integration and XML-to-Jetpack Compose migration."
    ]
};
/* ================================================= */
const nav=["About","Skills","Projects","Experience","Services","Contact"];
const highlights=["Native Android development","Kotlin and Jetpack Compose","Kotlin Multiplatform","Scalable application architecture","API integration","UI development and optimization","Real-world application development"];
const skills={"Android Development":["Kotlin","Java","Android SDK","Jetpack Compose","XML","Material 3"],"Architecture":["MVVM","MVI","Clean Architecture","Repository Pattern"],"Kotlin Technologies":["Coroutines","Flow","StateFlow","Kotlin Multiplatform"],"Networking":["Retrofit","REST API","JSON"],"Tools":["Android Studio","Git","GitHub","Postman","Figma"]};
const projects = [
    {t:"KT GPS Report Status",i:"map",d:"A public repository related to GPS report status.",s:["GPS","Project repository"],f:["Open the repository to review the implementation"],url:"https://github.com/pragushpathi06/kt-gps-report-status"},
    {t:"Intern Portal",i:"layout",d:"A user-friendly web application for managing intern details, learning content and progress, with role-based access and JWT-secured login. (Jan 2025 – Apr 2025)",s:["HTML","CSS","JavaScript","Node.js","Express.js","PostgreSQL","Sequelize","JWT"],f:["Built RESTful APIs with Node.js and Express.js","Implemented JWT authentication","Managed data with Sequelize ORM and PostgreSQL","Created responsive interfaces with dynamic UI and DataTables","Used MVC architecture, REST API and JSON"],url:"https://github.com/pragushpathi06"},
    {t:"Alzheimer's Disease Detection Using CNNs",i:"layers",d:"Deep learning project for detecting Alzheimer's disease from brain MRI scans using CNNs enhanced with Squeeze-and-Excitation modules. (Sep 2024 – Feb 2025)",s:["Python","CNN","TensorFlow/Keras","MRI Processing","Deep Learning"],f:["Used CNNs with Squeeze-and-Excitation modules","Worked with OASIS and ADNI datasets","Applied image preprocessing and classification","Evaluated model performance for MRI-based detection"],url:"https://github.com/pragushpathi06/Alzheimer-disease-prediction"},
    {t:"Disease Prediction – WellCare",i:"phone",d:"Flask-based healthcare platform using machine learning for early prediction of heart disease, breast cancer, lung cancer, liver disease and diabetes.",s:["Python","Flask","Machine Learning","Jupyter Notebook"],f:["Developed a healthcare prediction platform named WellCare","Applied machine learning to multiple disease prediction use cases"],url:"https://github.com/pragushpathi06/Disease_Prediction"},
    {t:"Venue Booking System",i:"layout",d:"Team project to simplify event planning through a venue booking platform for discovering and reserving event spaces. (Jun 2022 – Sep 2022)",s:["Team Project","Team of 6"],f:["Role: Developer","Collaborated in a six-member team","Worked on a platform to discover and reserve venues"],url:"https://github.com/pragushpathi06/Venue_booking_System"},
    {t:"Student Activity Log System",i:"plug",d:"A Spring Boot application developed to manage student life activities such as personal details, academic performance and attendance, supporting secure stakeholder collaboration.",s:["Java","Spring Boot"],f:["Role: Developer","Project period: Ongoing (as stated in the supplied project description)","Managed student activity information and attendance-related workflows"],url:"https://github.com/pragushpathi06/Activity_logger-Springboot-"}
];
const services=[["phone","Native Android Development","Kotlin and Android SDK apps built for stability and speed."],["layout","Jetpack Compose UI Development","Declarative, reusable Material 3 interfaces, including XML-to-Compose migration."],["layers","Kotlin Multiplatform Development","Shared business logic and data layers across platforms."],["plug","API Integration and App Architecture","REST integration with Retrofit on MVVM, MVI and Clean Architecture."]];
const code=[[["k","@Composable"]],[["k","fun "],["f","HeroScreen"],["p","(vm: PortfolioViewModel) {"]],[["p","  val state by vm.uiState."],["f","collectAsState"],["p","()"]],[["p","  "],["f","LazyColumn"],["p"," {"]],[["p","    items(state.projects) { "],["f","ProjectCard"],["p","(it) }"]],[["p","  }"]],[["p","}"]]];
const $=s=>document.querySelector(s), ico=n=>`<svg class="i"><use href="#${n}"/></svg>`;
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

$("#logo").innerHTML=`${profile.name}<b>.</b>`;
$("#links").innerHTML=nav.map(n=>`<li><a href="#${n.toLowerCase()}">${n}</a></li>`).join("");
$("#mobile").innerHTML=nav.map(n=>`<a href="#${n.toLowerCase()}">${n}</a>`).join("");
$("#socials").innerHTML=[["github","GitHub",profile.github],["linkedin","LinkedIn",profile.linkedin],["mail","Email","mailto:"+profile.email]].map(([i,l,h])=>`<a class="glass" href="${h}" aria-label="${l}" target="_blank" rel="noreferrer">${ico(i)}</a>`).join("");
$("#chan").innerHTML=[["mail",profile.email,"mailto:"+profile.email],["linkedin","LinkedIn profile",profile.linkedin],["github","GitHub profile",profile.github]].map(([i,l,h])=>`<a class="card" href="${h}" target="_blank" rel="noreferrer">${ico(i)}${l}</a>`).join("");
$("#hl").innerHTML=highlights.map(h=>`<li class="card">${h}</li>`).join("");
$("#skillGrid").innerHTML=Object.entries(skills).map(([c,a],i)=>`<div class="card skill rv${i?"":" wide"}"><h3>${c}</h3><ul class="tags">${a.map(s=>`<li class="badge">${s}</li>`).join("")}</ul></div>`).join("");
$("#projGrid").innerHTML=projects.map((p,i)=>`<article class="card proj rv"><div class="art" aria-hidden="true">${ico(p.i)}</div><div class="pb"><h3>${p.t}</h3><p>${p.d}</p><ul class="tags">${p.s.map(s=>`<li class="badge">${s}</li>`).join("")}</ul><div class="det" id="d${i}"><ul>${p.f.map(f=>`<li>${f}</li>`).join("")}</ul></div><div class="acts"><button class="btn p" data-d="d${i}" aria-expanded="false" aria-controls="d${i}">View Details</button><a class="btn" href="${p.url||repo}" target="_blank" rel="noreferrer">${ico("github")}GitHub</a></div></div></article>`).join("");
$("#exp").innerHTML=`<h3>${exp.title}</h3><p class="meta">${exp.company} · ${exp.dates}</p><ul>${exp.points.map(p=>`<li>${p}</li>`).join("")}</ul>
    <div class="company-work">
      <h4>Applications worked on at KT Telematic</h4>
      <div class="company-apps">
        <article class="company-app"><h5>Asset Tracker</h5><p>Worked on modernising legacy Android screens and map-based tracking features.</p><ul class="tags"><li class="badge">Kotlin</li><li class="badge">Jetpack Compose</li><li class="badge">Google Maps</li><li class="badge">MVVM</li></ul></article>
        <article class="company-app"><h5>Inventory Tracker</h5><p>Worked on cross-platform inventory features and shared business logic.</p><ul class="tags"><li class="badge">Kotlin Multiplatform</li><li class="badge">Coroutines</li><li class="badge">Flow</li></ul></article>
        <article class="company-app"><h5>TNADA Application</h5><p>Contributed to native Android application features and map integration.</p><ul class="tags"><li class="badge">Kotlin</li><li class="badge">Android SDK</li><li class="badge">Google Maps</li></ul></article>
      </div>
    </div>`;
$("#svcGrid").innerHTML=services.map(([i,t,d])=>`<div class="card svc rv"><span class="ico">${ico(i)}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join("");
$("#yr").textContent=new Date().getFullYear();


/* theme */
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;$("#themeIco").innerHTML=`<use href="#${t==="dark"?"sun":"moon"}"/>`;$("#theme").setAttribute("aria-label",`Switch to ${t==="dark"?"light":"dark"} theme`);try{localStorage.setItem("theme",t)}catch(e){}}
let saved="dark";try{saved=localStorage.getItem("theme")||"dark"}catch(e){}
setTheme(saved);$("#theme").onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark");

/* mobile menu */
const m=$("#mobile"),mb=$("#menuBtn");
mb.onclick=()=>{const o=m.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.innerHTML=ico(o?"x":"menu")};
m.onclick=e=>{if(e.target.tagName==="A"){m.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.innerHTML=ico("menu")}};

/* project details */
document.addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(!b)return;const o=document.getElementById(b.dataset.d).classList.toggle("open");b.setAttribute("aria-expanded",o);b.textContent=o?"Hide Details":"View Details"});

/* active nav + reveal + back-to-top */
const navLinks=[...document.querySelectorAll("#links a")];
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>{const on=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("on",on);on?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}),{rootMargin:"-45% 0px -50% 0px"})
 .observe&&(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>{const on=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("on",on);on?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}),{rootMargin:"-45% 0px -50% 0px"});document.querySelectorAll("main section").forEach(s=>io.observe(s))})();
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{rootMargin:"0px 0px -80px"});
document.querySelectorAll(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%3)*70+"ms";rv.observe(el)});
const up=$("#up");addEventListener("scroll",()=>up.classList.toggle("show",scrollY>600),{passive:true});

/* contact: opens visitor's mail app (no backend). Swap for Formspree/EmailJS when ready. */
$("#form").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
 location.href=`mailto:${profile.email}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(d.get("message")+"\n\nFrom: "+d.get("name")+" ("+d.get("email")+")")}`;
 $("#sent").textContent="Opening your email app…"};
