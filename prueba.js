let segundos = 0;
let minutos = 0;
let horas = 0;
let intervalo;

let display = document.getElementById("display");
let btnIniciar = document.getElementById("iniciar");
let btnPausar = document.getElementById("pausar");
let btnReiniciar = document.getElementById("reiniciar");

function actualizarDisplay(){

    let h = horas < 10 ? "0" + horas: horas;
    let m = minutos < 10 ? "0" + minutos: minutos;
    let s = segundos < 10 ? "0" + segundos: segundos;

    display.textContent = `${h}:${m}:${s}`;

}

btnIniciar.addEventListener("click",function() {

    clearInterval(intervalo);
    intervalo = setInterval(function(){

    segundos++;
    if(segundos == 60){
        segundos = 0;
        minutos++;

        if(minutos == 60){
            minutos = 0;
            horas++;
        }
    }
    actualizarDisplay();

    },1000);
});

btnPausar.addEventListener("click",() =>{
    clearInterval(intervalo);
});

btnReiniciar.addEventListener("click",() =>{
    clearInterval(intervalo);

    segundos = 0;
    minutos = 0;
    horas = 0;

    actualizarDisplay();

});

actualizarDisplay();