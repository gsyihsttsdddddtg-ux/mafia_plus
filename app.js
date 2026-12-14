const $ = s => document.querySelector(s);
const screens = ["home","room","game","profileScreen","leaderboardScreen"];
let currentPhase = 0, timerInterval;
const phases = [
  {label:"مرحله شب",title:"شب اول",role:"شهروند",desc:"در این نسخه نمایشی، نقش شما شهروند است. در نسخه کامل، نقش‌ها به‌صورت امن روی سرور تعیین می‌شوند."},
  {label:"مرحله روز",title:"روز اول",role:"شهروند",desc:"با دیگر بازیکنان گفت‌وگو کنید و درباره رفتارها تصمیم بگیرید."},
  {label:"مرحله رأی‌گیری",title:"رأی‌گیری روز اول",role:"شهروند",desc:"در نسخه نمایشی رأی‌گیری واقعی فعال نیست؛ این بخش در نسخه سروری پیاده‌سازی می‌شود."}
];
function show(id){screens.forEach(s=>$("#"+s).classList.toggle("active",s===id));window.scrollTo(0,0)}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function makeCode(){return Math.random().toString(36).slice(2,8).toUpperCase()}
function createRoom(){ $("#roomCode").textContent=makeCode(); const grid=$("#playersGrid");grid.innerHTML="";for(let i=1;i<=12;i++){const el=document.createElement("div");el.className="player-slot"+(i===1?" filled":"");el.innerHTML=`<div class="seat">${i===1?"♟":"＋"}</div><b>${i===1?"بازیکن میزبان":"جایگاه خالی"}</b><small>${i===1?"آماده بازی":"در انتظار بازیکن"}</small>`;grid.appendChild(el)}$("#playerCount").textContent="۱ از ۱۲ نفر";show("room")}
$("#createRoom").onclick=createRoom;
$("#joinRoom").onclick=()=>{const code=prompt("کد اتاق را وارد کنید:");if(code)toast("اتصال آنلاین در نسخه نمایشی فعال نیست. کد واردشده: "+code)};
$("#practice").onclick=()=>{createRoom();toast("اتاق تمرینی ساخته شد.")};
$("#profile").onclick=()=>show("profileScreen");
$("#leaderboard").onclick=()=>show("leaderboardScreen");
document.querySelectorAll("[data-back]").forEach(b=>b.onclick=()=>show("home"));
$("#copyCode").onclick=async()=>{try{await navigator.clipboard.writeText($("#roomCode").textContent);toast("کد اتاق کپی شد.")}catch{toast("کد اتاق: "+$("#roomCode").textContent)}};
function startGame(){currentPhase=0;$("#roleName").textContent=phases[0].role;$("#roleDescription").textContent=phases[0].desc;renderPhase();const list=$("#gamePlayers");list.innerHTML="";for(let i=1;i<=12;i++){const d=document.createElement("div");d.className="game-player";d.textContent=(i===1?"شما":"بازیکن "+i);list.appendChild(d)}show("game")}
$("#startGame").onclick=startGame;
function renderPhase(){const p=phases[currentPhase];$("#phaseLabel").textContent=p.label;$("#phaseTitle").textContent=p.title;$("#roleName").textContent=p.role;$("#roleDescription").textContent=p.desc;$("#timer").textContent="۰۱:۰۰"}
$("#nextPhase").onclick=()=>{currentPhase=(currentPhase+1)%phases.length;renderPhase();toast("مرحله بازی تغییر کرد.")};
$("#endGame").onclick=()=>{show("home");toast("بازی نمایشی پایان یافت.")};
$("#chatForm").onsubmit=e=>{e.preventDefault();const input=$("#chatInput");const val=input.value.trim();if(!val)return;const p=document.createElement("p");p.className="chat-line";const b=document.createElement("b");b.textContent="شما: ";p.append(b,document.createTextNode(val));$("#chatLog").appendChild(p);$("#chatLog").scrollTop=$("#chatLog").scrollHeight;input.value=""};
