// ======================================
// VARIABLES GLOBALES
// ======================================

let dinero = 0;
let meta = 0;
let apuesta = 0;
let numeroElegido = 0;

let jugadas = 0;
let victorias = 0;
let derrotas = 0;

let numerosPseudoaleatorios = [];
let historialExperimentos = [];

// Parámetros del generador
let semilla = 0;
let a = 0;
let c = 0;
let m = 0;


// ======================================
// GENERADOR CONGRUENCIAL LINEAL
// ======================================

function generarNumeros(cantidad){

    let numeros = [];
    let x = semilla;

    for(let i = 0; i < cantidad; i++){

        x = (a * x + c) % m;

        let numero = x / m;

        numeros.push(numero);
    }

    semilla = x;

    return numeros;
}


// ======================================
// PRUEBA 1 - PROMEDIOS
// ======================================

function realizarPruebaPromedios(){

    semilla = Number(document.getElementById("semilla").value);
    a = Number(document.getElementById("valorA").value);
    c = Number(document.getElementById("valorC").value);
    m = Number(document.getElementById("valorM").value);

    if(m <= 0){
        alert("El valor de m debe ser mayor a 0");
        return;
    }

    numerosPseudoaleatorios = generarNumeros(100);

    let suma = 0;
    let textoNumeros = "";

    for(let i = 0; i < numerosPseudoaleatorios.length; i++){

        suma += numerosPseudoaleatorios[i];

        textoNumeros += `
        <div class="numero-item">
            Número ${i + 1}: ${numerosPseudoaleatorios[i].toFixed(4)}
        </div>`;
    }

    let promedio = suma / numerosPseudoaleatorios.length;

    document.getElementById("numerosGenerados").innerHTML = textoNumeros;

    if(promedio >= 0.45 && promedio <= 0.55){

        document.getElementById("resultadoPrueba").innerHTML =
        `
        ✅ Prueba aceptada
        <br>
        📈 Promedio obtenido: <b>${promedio.toFixed(4)}</b>
        `;

        localStorage.setItem("numerosDado", JSON.stringify(numerosPseudoaleatorios));

        document.getElementById("btnSiguiente").style.display = "inline-block";

    }else{

        document.getElementById("resultadoPrueba").innerHTML =
        `
        ❌ Prueba rechazada
        <br>
        📈 Promedio obtenido: <b>${promedio.toFixed(4)}</b>
        <br><br>
        Vuelve a realizar la prueba.
        `;

        document.getElementById("btnSiguiente").style.display = "none";
    }
}


// ======================================
// PRUEBA 2 - FRECUENCIA DE 6 CARAS
// ======================================

function realizarPruebaFrecuencia(){

    numerosPseudoaleatorios = JSON.parse(localStorage.getItem("numerosDado"));

    if(!numerosPseudoaleatorios){

        alert("Primero debes aprobar la prueba No. 1");

        window.location.href = "index.html";

        return;
    }

    let frecuencias = [0, 0, 0, 0, 0, 0];
    let texto = "";

    for(let i = 0; i < numerosPseudoaleatorios.length; i++){

        let numero = numerosPseudoaleatorios[i];

        let resultadoDado = Math.floor(numero * 6) + 1;

        if(resultadoDado > 6){
            resultadoDado = 6;
        }

        frecuencias[resultadoDado - 1]++;

        texto += `
        <div class="numero-item">
            Número ${i + 1}: ${numero.toFixed(4)} → Cara del dado: ${resultadoDado}
        </div>`;
    }

    let esperado = numerosPseudoaleatorios.length / 6;
    let aceptada = true;

    for(let i = 0; i < frecuencias.length; i++){

        let diferencia = Math.abs(frecuencias[i] - esperado);

        if(diferencia > 10){
            aceptada = false;
        }
    }

    document.getElementById("tablaFrecuencias").innerHTML = `
        <tr><td>1</td><td>${frecuencias[0]}</td></tr>
        <tr><td>2</td><td>${frecuencias[1]}</td></tr>
        <tr><td>3</td><td>${frecuencias[2]}</td></tr>
        <tr><td>4</td><td>${frecuencias[3]}</td></tr>
        <tr><td>5</td><td>${frecuencias[4]}</td></tr>
        <tr><td>6</td><td>${frecuencias[5]}</td></tr>
    `;

    document.getElementById("numerosFrecuencia").innerHTML = texto;

    if(aceptada){

        document.getElementById("resultadoFrecuencia").innerHTML =
        `
        ✅ Prueba aceptada
        <br>
        Frecuencia esperada por cara: <b>${esperado.toFixed(2)}</b>
        <br>
        Las frecuencias se mantienen dentro del rango permitido.
        `;

        document.getElementById("btnJuego").style.display = "inline-block";

    }else{

        document.getElementById("resultadoFrecuencia").innerHTML =
        `
        ❌ Prueba rechazada
        <br>
        Frecuencia esperada por cara: <b>${esperado.toFixed(2)}</b>
        <br>
        Alguna cara del dado se alejó demasiado del valor esperado.
        <br><br>
        Vuelve a realizar la prueba.
        `;

        document.getElementById("btnJuego").style.display = "none";
    }
}


// ======================================
// INICIAR JUEGO
// ======================================

function iniciarJuego(){

    numerosPseudoaleatorios =
    JSON.parse(localStorage.getItem("numerosDado"));

    if(!numerosPseudoaleatorios){

        alert("Primero debes aprobar las pruebas estadísticas");

        window.location.href = "index.html";

        return;
    }

    dinero =
    Number(document.getElementById("dineroInicial").value);

    meta =
    Number(document.getElementById("meta").value);

    if(dinero <= 0){

        alert("El dinero inicial debe ser mayor a 0");

        return;
    }

    if(meta <= dinero){

        alert("La meta debe ser mayor al dinero inicial");

        return;
    }

    jugadas = 0;
    victorias = 0;
    derrotas = 0;

    // OCULTAR CONFIGURACIÓN
    document.getElementById("configuracionInicial")
    .style.display = "none";

    // MOSTRAR CONTROLES
    document.getElementById("controlesJuego")
    .style.display = "block";

    actualizarPantalla();

    document.getElementById("resultado").innerHTML =
    `
    🎮 Juego iniciado.

    <br><br>

    Selecciona tu apuesta,
    elige un número del dado
    y presiona "Lanzar dado".
    `;
}


// ======================================
// JUGAR DADO
// ======================================

function jugarDado(){

    apuesta = Number(document.getElementById("apuestaJuego").value);
    numeroElegido = Number(document.getElementById("numeroJuego").value);

    if(apuesta <= 0){
        alert("La apuesta debe ser mayor a 0.");
        return;
    }

    if(apuesta > dinero){
        alert("No puedes apostar más dinero del que tienes.");
        return;
    }

    let numero = numerosPseudoaleatorios[jugadas];

    if(numero === undefined){
        alert("Ya no hay más números pseudoaleatorios disponibles.");
        return;
    }

    let resultadoDado = Math.floor(numero * 6) + 1;

    if(resultadoDado > 6){
        resultadoDado = 6;
    }

    animarDado(resultadoDado);

    jugadas++;

    setTimeout(() => {

        if(numeroElegido === resultadoDado){

            victorias++;

            dinero += apuesta;

            document.getElementById("resultado").innerHTML =
            `
            🎲 Número generado: <b>${numero.toFixed(4)}</b>
            <br>
            🎯 Elegiste: <b>${numeroElegido}</b>
            <br>
            🎲 Salió: <b>${resultadoDado}</b>
            <br>
            ✅ Ganaste $${apuesta}.
            `;

        }else{

            derrotas++;

            dinero -= apuesta;

            if(dinero < 0){
                dinero = 0;
            }

            document.getElementById("resultado").innerHTML =
            `
            🎲 Número generado: <b>${numero.toFixed(4)}</b>
            <br>
            🎯 Elegiste: <b>${numeroElegido}</b>
            <br>
            🎲 Salió: <b>${resultadoDado}</b>
            <br>
            ❌ Perdiste $${apuesta}.
            `;
        }

        actualizarPantalla();

        if(dinero <= 0 || dinero >= meta){
            finalizarJuego();
        }

    }, 1200);
}


// ======================================
// ANIMACIÓN DEL DADO
// ======================================

function animarDado(resultadoDado){

    const dado = document.getElementById("dado");
    const imagenDado = document.getElementById("imagenDado");

    dado.classList.remove("rodar");

    void dado.offsetWidth;

    dado.classList.add("rodar");

    setTimeout(() => {

        imagenDado.src = `img/dado${resultadoDado}.png`;

        imagenDado.alt = `Dado ${resultadoDado}`;

    }, 900);
}


// ======================================
// ACTUALIZAR DATOS EN PANTALLA
// ======================================

function actualizarPantalla(){

    document.getElementById("jugadas").textContent = jugadas;
    document.getElementById("victorias").textContent = victorias;
    document.getElementById("derrotas").textContent = derrotas;

    document.getElementById("dineroActual").textContent = dinero;
    document.getElementById("metaActual").textContent = meta;
    document.getElementById("apuestaActual").textContent = apuesta;
    document.getElementById("numeroActual").textContent = numeroElegido;
}


// ======================================
// FINALIZAR JUEGO
// ======================================

function finalizarJuego(){

    document.getElementById("btnLanzar").disabled = true;

    let probabilidad = 0;

    if(jugadas > 0){
        probabilidad = (victorias / jugadas) * 100;
    }

    let resultadoFinal = "";

    if(dinero <= 0){

        dinero = 0;

        resultadoFinal = "El jugador se quedó sin dinero.";

        document.getElementById("resultado").innerHTML +=
        `
        <br><br>
        💀 ${resultadoFinal}
        <br>
        📊 Probabilidad de ganar: ${probabilidad.toFixed(2)}%
        `;

    }else if(dinero >= meta){

        resultadoFinal = "El jugador alcanzó la meta establecida.";

        document.getElementById("resultado").innerHTML +=
        `
        <br><br>
        🏆 ${resultadoFinal}
        <br>
        📊 Probabilidad de ganar: ${probabilidad.toFixed(2)}%
        `;
    }

    guardarExperimento(probabilidad, resultadoFinal);
    generarConclusion(probabilidad, resultadoFinal);

    actualizarPantalla();

    document.getElementById("btnReiniciar").style.display = "block";
}


// ======================================
// GUARDAR EXPERIMENTO
// ======================================

function guardarExperimento(probabilidad, resultadoFinal){

    let experimento = {
        numero: historialExperimentos.length + 1,
        jugadas: jugadas,
        victorias: victorias,
        derrotas: derrotas,
        probabilidad: probabilidad.toFixed(2),
        resultado: resultadoFinal
    };

    historialExperimentos.push(experimento);

    mostrarHistorial();
}


// ======================================
// MOSTRAR HISTORIAL
// ======================================

function mostrarHistorial(){

    let texto = "";

    for(let i = 0; i < historialExperimentos.length; i++){

        texto += `
        <p>
            <b>Experimento ${historialExperimentos[i].numero}</b>
            <br>
            Jugadas: ${historialExperimentos[i].jugadas}
            <br>
            Victorias: ${historialExperimentos[i].victorias}
            <br>
            Derrotas: ${historialExperimentos[i].derrotas}
            <br>
            Probabilidad de ganar: ${historialExperimentos[i].probabilidad}%
            <br>
            Resultado: ${historialExperimentos[i].resultado}
        </p>
        <hr>
        `;
    }

    document.getElementById("historialExperimentos").innerHTML = texto;
}


// ======================================
// CONCLUSIÓN
// ======================================

function generarConclusion(probabilidad, resultadoFinal){

    let probabilidadTeorica = (1 / 6) * 100;

    let conclusion = "";

    if(probabilidad >= probabilidadTeorica){

        conclusion =
        `
        La simulación mostró un comportamiento favorable para el jugador,
        ya que la probabilidad obtenida fue igual o superior a la probabilidad teórica de acertar un número en un dado.

        <br><br>

        📊 Probabilidad obtenida:
        <b>${probabilidad.toFixed(2)}%</b>

        <br>

        🎲 Probabilidad teórica:
        <b>${probabilidadTeorica.toFixed(2)}%</b>

        <br><br>

        Resultado final: ${resultadoFinal}
        `;

    }else{

        conclusion =
        `
        La simulación mostró un comportamiento desfavorable para el jugador,
        ya que la probabilidad obtenida fue menor que la probabilidad teórica de acertar un número en un dado.

        <br><br>

        📊 Probabilidad obtenida:
        <b>${probabilidad.toFixed(2)}%</b>

        <br>

        🎲 Probabilidad teórica:
        <b>${probabilidadTeorica.toFixed(2)}%</b>

        <br><br>

        Resultado final: ${resultadoFinal}
        `;
    }

    document.getElementById("conclusion").innerHTML = conclusion;
}


// ======================================
// REINICIAR JUEGO
// ======================================

function reiniciarJuego(){

    dinero = 0;
    meta = 0;
    apuesta = 0;
    numeroElegido = 0;

    jugadas = 0;
    victorias = 0;
    derrotas = 0;

    document.getElementById("configuracionInicial").style.display = "block";
    document.getElementById("controlesJuego").style.display = "none";

    document.getElementById("btnLanzar").disabled = false;
    document.getElementById("btnReiniciar").style.display = "none";

    document.getElementById("resultado").innerHTML =
    "Configura el juego para comenzar.";

    document.getElementById("imagenDado").src = "img/dado1.png";
    document.getElementById("imagenDado").alt = "Dado";

    actualizarPantalla();
}


// ======================================
// REINICIAR EXPERIMENTOS
// ======================================

function reiniciarExperimentos(){

    historialExperimentos = [];

    document.getElementById("historialExperimentos").innerHTML =
    "Aún no hay experimentos registrados.";

    document.getElementById("conclusion").innerHTML =
    "La conclusión aparecerá al finalizar el juego.";
}