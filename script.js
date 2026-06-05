
const msg=`💖 Dear Princess Tatheer Zara 💖

Aaj ap ki zindagi ka bohat khaas din hai.

🎂 Mubarak ho! Ap officially 18 years ki ho gayi hain.

🌸 Allah ap ki har dua qubool farmaye.
✨ Har khwab poora ho.
💝 Har muskurahat hamesha ap ke chehre par rahe.
👑 Stay Blessed Princess.
💖 Happy 18th Birthday Princess Tatheer Zara 💖`;

let n=3;
const c=document.getElementById('countdown');
const timer=setInterval(()=>{
n--;
if(n===0){
c.innerHTML="🎉";
} else if(n<0){
c.style.display="none";
clearInterval(timer);
document.getElementById("music").play().catch(()=>{});
type();
} else c.innerHTML=n;
},1000);

let i=0;
function type(){
 if(i<msg.length){
  document.getElementById("message").innerHTML+=msg.charAt(i);
  i++;
  setTimeout(type,35);
 }
}

const images=[
"https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200",
"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200",
"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200"
];
let s=0;
setInterval(()=>{
s=(s+1)%images.length;
document.getElementById("slide").src=images[s];
},3000);

for(let i=0;i<25;i++){
 const e=document.createElement("div");
 e.className="floating";
 e.innerHTML=Math.random()>0.5?"💖":"🌹";
 e.style.left=Math.random()*100+"%";
 e.style.animationDuration=(5+Math.random()*6)+"s";
 document.body.appendChild(e);
}

function surprise(){
 confetti({particleCount:350,spread:180,origin:{y:0.6}});
 alert("🎉 Happy 18th Birthday Princess Tatheer Zara 🎉");
}
