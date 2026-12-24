const $ = (selector) => document.querySelector(selector);

function createStars(){
  const holder = $("#stars");
  for(let i=0;i<105;i++){
    const star=document.createElement("i");
    star.className="star";
    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";
    star.style.setProperty("--duration",(1.5+Math.random()*3)+"s");
    star.style.animationDelay=(-Math.random()*4)+"s";
    star.style.opacity=(.2+Math.random()*.6).toFixed(2);
    holder.appendChild(star);
  }
}
createStars();

$("#openLetter").addEventListener("click",()=>{
  $("#intro").classList.add("hidden");
  $("#experience").classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
  makePetals(16);
});

const pop=$("#messagePop");
document.querySelectorAll(".flower").forEach(flower=>{
  flower.addEventListener("click",()=>{
    $("#flowerMessage").textContent=flower.dataset.message;
    pop.classList.add("show");
    makePetals(5);
  });
});
$("#closePop").addEventListener("click",()=>pop.classList.remove("show"));
$("#garden").addEventListener("click",e=>{
  if(e.target.id==="garden" || e.target.classList.contains("hill")) pop.classList.remove("show");
});

function makePetals(amount=8){
  const holder=$("#petals");
  for(let i=0;i<amount;i++){
    const petal=document.createElement("span");
    petal.className="petal";
    petal.textContent=["✿","❀","♥"][Math.floor(Math.random()*3)];
    petal.style.left=Math.random()*100+"vw";
    petal.style.fontSize=(10+Math.random()*13)+"px";
    petal.style.setProperty("--drift",(Math.random()*160-80)+"px");
    petal.style.animationDuration=(6+Math.random()*6)+"s";
    petal.style.animationDelay=(Math.random()*1.5)+"s";
    holder.appendChild(petal);
    setTimeout(()=>petal.remove(),14000);
  }
}
setInterval(()=>{if(!$("#experience").classList.contains("hidden"))makePetals(2)},4500);

$("#surpriseBtn").addEventListener("click",()=>{
  $("#surprise").classList.toggle("hidden");
  $("#surpriseBtn").textContent=$("#surprise").classList.contains("hidden")?"Un último detalle ✨":"Guardaré este momento ♡";
  makePetals(22);
});

// Sonido ambiental muy suave generado en el navegador. Solo comienza tras pulsar el botón.
let audioContext=null, oscillators=[], soundOn=false;
function startSound(){
  const AudioCtx=window.AudioContext||window.webkitAudioContext;
  if(!AudioCtx)return;
  audioContext=audioContext||new AudioCtx();
  if(audioContext.state==="suspended")audioContext.resume();
  [261.63,329.63,392].forEach((frequency,index)=>{
    const osc=audioContext.createOscillator();
    const gain=audioContext.createGain();
    osc.type="sine";
    osc.frequency.value=frequency;
    gain.gain.value=.012/(index+1);
    osc.connect(gain);gain.connect(audioContext.destination);
    osc.start();oscillators.push(osc);
  });
}
function stopSound(){
  oscillators.forEach(o=>{try{o.stop()}catch(e){}});
  oscillators=[];
}
$("#soundToggle").addEventListener("click",()=>{
  soundOn=!soundOn;
  if(soundOn)startSound();else stopSound();
  $("#soundLabel").textContent=soundOn?"Sonido activado":"Sonido apagado";
  $("#soundToggle").setAttribute("aria-label",soundOn?"Desactivar sonido":"Activar sonido");
});
