let energia = 100;
let noite = 1;
let minutos = 0;

let cameraAberta = false;
let portaFechada = false;
let mascaraAtiva = false;

let segurandoJasmin = false;
let bebeRoubada = false;

let podeTrocarFralda = true;

const falas = [
"Oi! Eu aprendi a falar! 👋",
"Será que a cachorra tá acordada? 🐶",
"Bianca tá dormindo de novo 😴",
"Gabriela ainda não acordou 😅",
"Não esquece minha mamadeira! 🍼",
"Tenho medo da cachorra... 😨"
];

function atualizarEnergia(){
 document.getElementById("energia").innerText = energia;
}

function gastarEnergia(v){
 energia -= v;

 if(energia < 0){
   energia = 0;
 }

 atualizarEnergia();

 if(energia === 0){
   gameOver("🔋 Sem energia!");
 }
}

function abrirCamera(){
 cameraAberta = !cameraAberta;

 document.getElementById("camera").style.display =
 cameraAberta ? "block" : "none";

 gastarEnergia(2);
}

function togglePorta(){

 portaFechada = !portaFechada;

 document.getElementById("status").innerText =
 portaFechada ?
 "🚪 Porta fechada" :
 "🚪 Porta aberta";

}

function toggleMascara(){

 mascaraAtiva = !mascaraAtiva;

 document.getElementById("cachorra").innerText =
 mascaraAtiva ?
 "🐶 Cachorra amiga 😇" :
 "🐶 Cachorra suspeita 😈";

}

function darMamadeira(){

 document.getElementById("bebe").innerText =
 "👶 Jasmin tomou mamadeira 🍼";

 gastarEnergia(1);

}

function darPapa(){

 document.getElementById("bebe").innerText =
 "👶 Jasmin comeu papa 🥣";

 iniciarCoco();

 gastarEnergia(1);

}

function iniciarCoco(){

 if(!podeTrocarFralda) return;

 podeTrocarFralda = false;

 document.getElementById("fala").innerText =
 "👶 Preciso fazer cocô pfv me troca 💩";

 let raro = Math.random() < 0.20;

 if(raro){

   setTimeout(()=>{
     document.getElementById("fala").innerText =
     "👶 Não me troca pq vou fazer mais cocô 💩😂";
   },2500);

   setTimeout(()=>{
     podeTrocarFralda = true;

     document.getElementById("fala").innerText =
     "👶 Agora terminei 😊";

     document.getElementById("bebe").innerText =
     "👶 Fralda muito suja 💩💩";

   },120000);

 }else{

   setTimeout(()=>{
     podeTrocarFralda = true;

     document.getElementById("fala").innerText =
     "👶 Pronto, agora pode trocar 😊";

     document.getElementById("bebe").innerText =
     "👶 Fralda suja 💩";

   },5000);

 }

}

function trocarFralda(){

 if(!podeTrocarFralda){

   document.getElementById("status").innerText =
   "⛔ Espere terminar o cocô";

   return;
 }

 document.getElementById("bebe").innerText =
 "👶 Fralda limpa ✨";

}

function passarPomada(){
 document.getElementById("status").innerText =
 "🧴 Pomada aplicada";
}

function passarTalco(){
 document.getElementById("status").innerText =
 "🌿 Talco aplicado";
}

function segurarJasmin(){

 segurandoJasmin = true;

 document.getElementById("status").innerText =
 "🤱 Você está segurando a Jasmin";

}

function soltarJasmin(){

 segurandoJasmin = false;

 document.getElementById("status").innerText =
 "🛏️ Jasmin foi para o berço";

}

function resgatarBebe(){

 if(!bebeRoubada) return;

 bebeRoubada = false;

 document.getElementById("status").innerText =
 "😎 Jasmin recuperada!";

}

function abrirModMenu(){

 let escolha = prompt(
`🧪 MOD MENU

1 - FORÇAR ELA FAZER COCÔ
2 - FORÇAR ELA FICAR COM FOME
3 - FORÇAR ELA FAZER MAIS COCÔ`
 );

 switch(escolha){

 case "1":

   iniciarCoco();

 break;

 case "2":

   document.getElementById("fala").innerText =
   "👶 Tô com fome! 🍼";

 break;

 case "3":

   podeTrocarFralda = false;

   document.getElementById("fala").innerText =
   "👶 Não me troca pq vou fazer mais cocô 💩😂";

   setTimeout(()=>{

      podeTrocarFralda = true;

      document.getElementById("fala").innerText =
      "👶 Agora terminei 😊";

      document.getElementById("bebe").innerText =
      "👶 Fralda muito suja 💩💩";

   },10000);

 break;
 }

}

function jumpscare(){

 let j =
 document.getElementById("jumpscare");

 j.style.display = "flex";

 setTimeout(()=>{
   j.style.display = "none";
 },1000);

}

function gameOver(msg){

 alert(msg);

 location.reload();

}

setInterval(()=>{

 document.getElementById("fala").innerText =
 "👶 " +
 falas[Math.floor(Math.random()*falas.length)];

},15000);

setInterval(()=>{
 iniciarCoco();
},120000);

setInterval(()=>{

 if(mascaraAtiva) return;

 if(segurandoJasmin && Math.random() < 0.20){

   jumpscare();

   gameOver(
   "🐶 A cachorra viu você cuidando da Jasmin!"
   );

 }

 if(Math.random() < 0.15){

   if(portaFechada){

     document.getElementById("cachorra").innerText =
     "🐶 Tentou entrar mas a porta estava fechada 🚪";

     return;
   }

   bebeRoubada = true;

   document.getElementById("cachorra").innerText =
   "🐶 Peguei a Jasmin!";

   document.getElementById("fala").innerText =
   "👶 Me ajuda a cachorra me pegou 😭😭";

   jumpscare();
 }

},10000);

setInterval(()=>{

 minutos++;

 document.getElementById("hora").innerText =
 String(Math.floor((minutos/60)*8)).padStart(2,"0")
 + ":" +
 String(minutos%60).padStart(2,"0");

 if(minutos >= 60){

   minutos = 0;
   noite++;

   document.getElementById("noite").innerText =
   noite;

   if(noite > 5){

      alert("🏆 Você venceu!");

      location.reload();

   }

 }

},1000);

