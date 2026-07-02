/*====================================
ELEMENTOS
====================================*/

const bienvenida = document.getElementById("bienvenida");
const contador = document.getElementById("contador");
const principal = document.getElementById("principal");
const pantallaFinal = document.getElementById("pantallaFinal");

const numero = document.getElementById("numero");

const btnEmpezar = document.getElementById("btnEmpezar");
const btnFinal = document.getElementById("btnFinal");
const abrirCarta = document.getElementById("abrirCarta");
const cerrarFinal = document.getElementById("cerrarFinal");

const sobre = document.querySelector(".sobre");

const musica = document.getElementById("musica");

const contenedorCorazones = document.getElementById("corazones");
const fondoEstrellas = document.getElementById("estrellas");


/*====================================
CREAR ESTRELLAS
====================================*/

for(let i=0;i<180;i++){

    const estrella=document.createElement("div");

    estrella.className="estrella";

    estrella.style.left=Math.random()*100+"vw";

    estrella.style.top=Math.random()*100+"vh";

    estrella.style.animationDelay=Math.random()*3+"s";

    fondoEstrellas.appendChild(estrella);

}


/*====================================
CORAZONES
====================================*/

function crearCorazon(){

    const corazon=document.createElement("div");

    corazon.className="corazon";

    corazon.innerHTML="❤️";

    corazon.style.left=Math.random()*100+"vw";

    corazon.style.fontSize=(20+Math.random()*25)+"px";

    corazon.style.animationDuration=(5+Math.random()*5)+"s";

    contenedorCorazones.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },10000);

}

setInterval(crearCorazon,350);


/*====================================
ABRIR REGALO
====================================*/

btnEmpezar.addEventListener("click",()=>{

    bienvenida.style.display="none";

    contador.style.display="flex";

    let tiempo=3;

    numero.innerHTML=tiempo;

    const cuenta=setInterval(()=>{

        tiempo--;

        if(tiempo>0){

            numero.innerHTML=tiempo;

        }else{

            clearInterval(cuenta);

            contador.style.display="none";

            principal.style.display="block";

            musica.play();

        }

    },1000);

});
/*====================================
ABRIR CARTA
====================================*/

abrirCarta.addEventListener("click",()=>{

    sobre.classList.toggle("abierto");

});


/*====================================
TEXTO FINAL
====================================*/

const mensaje = `

Mi amor Heisy ❤️

Hoy celebras tus 16 años.

Quería hacerte un regalo diferente.

No compré esta página...

La hice completamente para ti.

Cada línea, cada corazón y cada detalle fueron hechos pensando en ti.

Gracias por hacerme tan feliz.

Gracias por cada abrazo.

Gracias por cada sonrisa.

Nunca olvidaré nuestro primer beso.

Ni el momento en que aceptaste ser mi novia.

Espero seguir celebrando muchísimos cumpleaños contigo.

Mientras exista una estrella en el cielo...

Existirán razones para seguir amándote.

❤️ FELIZ CUMPLEAÑOS MI AMOR ❤️

Con todo mi corazón...

Walter ❤️

`;

function escribirMensaje(){

    const destino=document.getElementById("textoFinalPantalla");

    destino.innerHTML="";

    let i=0;

    const escribir=setInterval(()=>{

        destino.innerHTML+=mensaje.charAt(i);

        i++;

        if(i>=mensaje.length){

            clearInterval(escribir);

        }

    },40);

}


/*====================================
FUEGOS ARTIFICIALES
====================================*/

function lanzarFuegos(){

    let veces=0;

    const intervalo=setInterval(()=>{

        confetti({

            particleCount:140,

            spread:120,

            origin:{

                x:Math.random(),

                y:Math.random()*0.6

            }

        });

        veces++;

        if(veces>=12){

            clearInterval(intervalo);

        }

    },500);

}


/*====================================
LLUVIA DE CORAZONES
====================================*/

function lluviaCorazones(){

    const lluvia=setInterval(()=>{

        crearCorazon();

    },120);

    setTimeout(()=>{

        clearInterval(lluvia);

    },9000);

}


/*====================================
ÚLTIMA SORPRESA
====================================*/

btnFinal.addEventListener("click",()=>{

    pantallaFinal.style.display="flex";

    lanzarFuegos();

    lluviaCorazones();

    escribirMensaje();

});


/*====================================
CERRAR
====================================*/

cerrarFinal.addEventListener("click",()=>{

    pantallaFinal.style.display="none";

});