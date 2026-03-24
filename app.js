const contador = document.getElementById("contador");

let contador2 = 0
const incremento = document.getElementById("incremento");

const decremento = document.getElementById("decremento");

incremento.addEventListener("click", function(){
    contador2 = Number(contador.textContent) + 1
     contador.textContent = contador2
    if (contador2 >= 10){
        contador.style.color = "red"
    }
})

decremento.addEventListener("click", function(){
    contador2 -= 1
    contador.textContent = contador2
    if(contador2 < 10){
        contador.style.color="white";
    }
})
