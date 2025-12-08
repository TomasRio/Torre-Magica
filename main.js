const claveMagica = "2121";
let Mana = 1000;

function validarClaveMagica() {
    for (i = 2; i >= 0; i--) {
        let ingreso = prompt("Ingrese su Clave Magica.");

        if (claveMagica === ingreso) {
            alert("Bienvenido Archimago A tu torre Magica")
            return true;
        } else {
            alert("error te quedas " + i + " Intentos antes de ser Ejecutado");
        }
    }
    return false;
}


function verMana() {
    alert("el Mana de la Torre es " + Mana);

}
function verDefensa() {
    let gastoMana = parseFloat(prompt("ingresa cuanta mana quieres gastar en la torre"));
    if (gastoMana > Mana) {
        alert("Mana Insuficente, Lea mas libros y se un Mago mas poderoso, tu Mana es " + Mana)
    }
    else {
        Mana = Mana - gastoMana;
        alert("Gastaste " + gastoMana + " en las defensas");
    }

}
function depositarMana() {
    let depositarMana = parseFloat(prompt("Ingresa la cantidad de mana que desea depositar en la torre"));
    if (depositarMana <= 0)
        alert(" ingreso invalido de Mana, debe ser un valor mayor a 0")
    else {
        Mana = Mana + depositarMana;
        alert("Depositaste " + depositarMana + " Mana en la torre")
    }
}

let vidaJugador = 100;
let vidaEnemigo = 20;

function combate() {
    alert("¡Un goblin ataca tu torre! defiende la torre Archimago!");

    while (vidaEnemigo > 0) {


        let dañoJugador = 10;
        vidaEnemigo = vidaEnemigo - dañoJugador;


        if (vidaEnemigo < 0) {
            vidaEnemigo = 0;
        }

        alert("Atacas por " + dañoJugador + " de daño. Vida del enemigo: " + vidaEnemigo);


        if (vidaEnemigo === 0) {
            alert("¡Derrotaste al enemigo!");
            return;
        }


        let dañoEnemigo = 7;
        vidaJugador = vidaJugador - dañoEnemigo;

        if (vidaJugador < 0) {
            vidaJugador = 0;
        }

        alert("El goblin te golpea por " + dañoEnemigo + ". Tu vida: " + vidaJugador);
    }
}

function iniciarTorreMagica() {
    let acessopermitido = validarClaveMagica();

    if (acessopermitido) {

        let opcion = prompt("Que deseas hacer Archimago? \n1- Deseas Comprobar tu Mana en la Torre? \n2- Deseas Mejorar La defensa de la Torre Magica? \n3- Deseas aumentar la cantidad de mana en la torre? \n4- Combatir \n- Presiona X para salir de la torre");
        while (opcion != "x") {
            if (opcion == "1") {
                verMana();
            }
            else if (opcion == "2") {
                verDefensa();
            }
            else if (opcion == "3") {
                depositarMana();
            }
            else if (opcion == "4") {
                combate();
            }
            else {
                alert("opcion Invalida Mago, intente otravez");
            }
            opcion = prompt("Que deseas hacer Archimago? \n1- Deseas Comprobar tu Mana en la Torre? \n2- Deseas Mejorar La defensa de la Torre Magica? \n3- Deseas aumentar la cantidad de mana en la torre? \n- Presiona X para salir de la torre");
        }
        alert("Hasta la próxima Archimago");
    }
    else {
        alert("Acceso Denegado, Seras reportado a un Mago superior para tu destruccion.");
    }



}
iniciarTorreMagica();
