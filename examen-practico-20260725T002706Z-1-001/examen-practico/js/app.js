// ============================================================
// TEST PRACTICO - MANIPULACION DE VECTORES
// ============================================================
// El estudiante debe escribir aqui su codigo.
// ============================================================

// --------------------- REFERENCIAS DEL DOM ---------------------
const selectDimension = document.getElementById('select-dimension-arreglo')
const btnCargarVector = document.getElementById('btn-cargar-vector')
const btnVaciarVector = document.getElementById('btn-vaciar-vector')
const btnPresentarVector = document.getElementById('btn-presentar-vector')
const vectorWrapper = document.querySelector('#vector-wrapper tbody')

const btnCalcularMediana = document.getElementById('btn-calcular-mediana')
const btnCalcularModa = document.getElementById('btn-calcular-moda')

const btnBusquedaSecuencial = document.getElementById('btn-busqueda-secuencial')
const btnBusquedaBinaria = document.getElementById('btn-busqueda-binaria')

const btnContarPrimos = document.getElementById('btn-contar-primos')
const btnInvertirVector = document.getElementById('btn-invertir-vector')
const btnFrecuenciaValor = document.getElementById('btn-frecuencia-valor')
const btnEliminarDuplicados = document.getElementById('btn-eliminar-duplicados')
const btnBuscarReemplazar = document.getElementById('btn-buscar-reemplazar')

const txtValorBusqueda = document.getElementById('id-valor-busqueda')
const txtValorBuscarReemplazar = document.getElementById('id-valor-buscar-reemplazar')
const txtValorReemplazo = document.getElementById('id-valor-reemplazo')
const txtRespuesta = document.getElementById('id-txt-respuesta')

// --------------------- VARIABLE GLOBAL -------------------------
const NUM_MAXIMO_RANDOM = 50
let vector = []

// ============================================================
// FUNCIONES BASE (ya implementadas)
// ============================================================

btnCargarVector.addEventListener('click', function () {
    const dimension = selectDimension.value
    vector = []
    cargarVector(dimension)
    console.log(vector)
})

btnPresentarVector.addEventListener('click', function () {
    presentarVector()
})

btnVaciarVector.addEventListener('click', function () {
    vector = []
    vectorWrapper.innerHTML = ''
    txtRespuesta.value = ''
})

function cargarVector(dimension) {
    for (let i = 0; i < dimension; i++) {
        const numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM)
        vector[i] = numero
    }
}

function presentarVector() {
    let filaIndices = '<tr class="fila-indice"><td class="label-cell">indice</td>'
    let filaValores = '<tr class="fila-valor"><td class="label-cell">valor</td>'
    for (let i = 0; i < vector.length; i++) {
        filaIndices += `<td>${i}</td>`
        filaValores += `<td>${vector[i]}</td>`
    }
    filaIndices += '</tr>'
    filaValores += '</tr>'
    vectorWrapper.innerHTML = filaIndices + filaValores
}

// ============================================================
// FUNCION ASIGNADA - Escriba aqui su codigo
// ============================================================
// Instrucciones:
// 1. Cree la funcion segun la funcionalidad asignada
// 2. Asocie el evento click al boton correspondiente
// 3. Use txtRespuesta.value = '...' para mostrar el resultado
// 4. Use presentarVector() si modifica el vector
//
// Ejemplo de estructura:
//
//   function miFuncion() {
//       let resultado = ...
//       txtRespuesta.value = resultado
//   }
//
//    btnCalcularMediana.addEventListener('click', miFuncion)
//
// ============================================================
function frecuenciaVector(){
    let contador = 0
    const dimension = vector.length
    for (let i = 0 ; i < dimension ; i ++){
        let numeromax = 0
        const numero = vector[i]
        for (let j = 0 ; j < dimension ; j++){
            if ( vector[i] > numero){
                contador ++
            }
        }
    }
    return contador
}

btnFrecuenciaValor.addEventListener('click',function(e){
    txtRespuesta.value = frecuenciaVector()
})