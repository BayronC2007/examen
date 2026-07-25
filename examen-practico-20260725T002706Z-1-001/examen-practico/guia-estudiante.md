# Examen Practico - Guia para el Estudiante

## Estructura del Examen

El examen contiene **9 funcionalidades** para implementar. Cada estudiante recibe **UNA** funcionalidad asignada.

### Archivos del proyecto

```
test-practico/
├── index.html   (interfaz con botones y tabla)
└── js/
    └── app.js   (codigo JavaScript a completar)
```

### Funcionalidades disponibles

| # | Boton | Concepto |
|---|-------|----------|
| 1 | Mediana | Valor central del vector ordenado |
| 2 | Moda | Valor mas frecuente |
| 3 | Busqueda Secuencial | Recorrer elemento por elemento |
| 4 | Busqueda Binaria | Dividir y buscar en ordenado |
| 5 | Contar Numeros Primos | Identificar y contar primos |
| 6 | Invertir Vector | Dar vuelta el vector |
| 7 | Frecuencia de un Valor | Contar ocurrencias de un valor |
| 8 | Buscar y Reemplazar | Reemplazar valores en el vector |
| 9 | Eliminar Duplicados | Quitar valores repetidos |

---

## Explicacion de cada funcionalidad

### 1. MEDIANA (Valor Central)

**¿Que es?** Es el valor que divide al vector en dos mitades iguales cuando esta ordenado.

**Ejemplo:**
```
Vector: [50, 10, 30, 20, 40]  -> ordenado: [10, 20, 30, 40, 50]
Cantidad impar (5): la mediana es el elemento del centro -> 30
```
```
Vector: [40, 10, 30, 20]      -> ordenado: [10, 20, 30, 40]
Cantidad par (4): la mediana es el promedio de los dos centrales -> (20+30)/2 = 25
```

**Casos especiales:** Si el vector esta vacio, mostrar mensaje.

**Salida esperada:** `La mediana es: 25`

---

### 2. MODA (Valor mas Frecuente)

**¿Que es?** Es el valor que aparece mas veces dentro del vector.

**Ejemplo:**
```
Vector: [10, 20, 10, 30, 10, 20]
- 10 aparece 3 veces
- 20 aparece 2 veces
- 30 aparece 1 vez
Moda = 10
```
**Ejemplo sin moda:**
```
Vector: [10, 20, 30, 40]  -> todos aparecen 1 vez -> no existe moda
```

**Casos especiales:** Vector vacio. Ningun valor se repite (todos distintos).

**Salida esperada:** `La moda es: 10`

---

### 3. BUSQUEDA SECUENCIAL

**¿Que es?** Recorre el vector desde el primer elemento hasta el ultimo buscando un valor. Devuelve todas las posiciones donde aparece.

**Ejemplo:**
```
Vector: [10, 20, 30, 20, 40]
Buscar: 20
- Posicion 0: 10 == 20? NO
- Posicion 1: 20 == 20? SI -> guardar
- Posicion 2: 30 == 20? NO
- Posicion 3: 20 == 20? SI -> guardar
- Posicion 4: 40 == 20? NO
Resultado: encontrado en posiciones 1 y 3
```

**Casos especiales:** Campo de busqueda vacio. Valor no encontrado.

**Salida esperada:** `Valor 20 encontrado en las posiciones: 1, 3`

---

### 4. BUSQUEDA BINARIA

**¿Que es?** Busca un valor en el vector ordenado dividiendo el rango de busqueda a la mitad en cada paso. Requiere que el vector este ordenado.

**Ejemplo:**
```
Vector original: [10, 50, 20, 40, 30]
Ordenado:        [10, 20, 30, 40, 50]
Buscar: 40

Paso 1: inicio=0, fin=4 -> centro=2 -> vector[2]=30
        40 > 30 -> buscar en derecha -> inicio=3
Paso 2: inicio=3, fin=4 -> centro=3 -> vector[3]=40
        40 == 40 -> ENCONTRADO en posicion 3
```

**Casos especiales:** Vector vacio. Campo de busqueda vacio. Valor no encontrado. Solo encuentra una posicion aunque el valor se repita.

**Salida esperada:** `Valor 40 encontrado en la posicion: 3`

---

### 5. CONTAR NUMEROS PRIMOS

**¿Que es?** Un numero primo es aquel que solo es divisible por 1 y por si mismo. La funcionalidad recorre el vector y cuenta cuantos numeros primos existen.

**Ejemplo:**
```
Vector: [2, 4, 7, 10, 13]
- 2: solo divisible por 1 y 2 -> es primo
- 4: divisible por 2 -> no es primo
- 7: no divisible por 2,3,4,5,6 -> es primo
- 10: divisible por 2 -> no es primo
- 13: no divisible por 2..12 -> es primo
Resultado: 3 numeros primos
```

**Casos especiales:** Vector vacio. El numero 1 no es primo.

**Salida esperada:** `El vector contiene 3 numeros primos`

---

### 6. INVERTIR VECTOR

**¿Que es?** Invierte el orden de los elementos: el primero pasa al ultimo, el segundo al penultimo, etc.

**Ejemplo:**
```
Vector original: [1, 2, 3, 4, 5]
Paso 1: intercambiar pos 0 con pos 4 -> [5, 2, 3, 4, 1]
Paso 2: intercambiar pos 1 con pos 3 -> [5, 4, 3, 2, 1]
Vector invertido: [5, 4, 3, 2, 1]
```

**Casos especiales:** Vector vacio. Vector con un solo elemento.

**Salida esperada:** `Vector invertido: [5, 4, 3, 2, 1]`

---

### 7. FRECUENCIA DE UN VALOR

**¿Que es?** Cuenta cuantas veces aparece un valor especifico dentro del vector.

**Ejemplo:**
```
Vector: [10, 20, 10, 30, 10, 20]
Buscar: 10
- Posicion 0: 10 -> contador=1
- Posicion 1: 20 -> no
- Posicion 2: 10 -> contador=2
- Posicion 3: 30 -> no
- Posicion 4: 10 -> contador=3
- Posicion 5: 20 -> no
Resultado: 10 aparece 3 veces
```

**Casos especiales:** Campo de busqueda vacio. Valor no encontrado.

**Salida esperada:** `El valor 10 aparece 3 veces`

---

### 8. BUSCAR Y REEMPLAZAR

**¿Que es?** Recorre el vector y cambia todas las apariciones de un valor A por un valor B. Actualiza la tabla.

**Ejemplo:**
```
Vector original: [5, 3, 5, 8, 5, 2]
Buscar: 5, Reemplazar con: 0
- Pos 0: 5 -> reemplazar -> [0, 3, 5, 8, 5, 2]
- Pos 2: 5 -> reemplazar -> [0, 3, 0, 8, 5, 2]
- Pos 4: 5 -> reemplazar -> [0, 3, 0, 8, 0, 2]
Resultado: 3 reemplazos realizados
```

**Casos especiales:** Campos vacios. Valor a buscar no encontrado.

**Salida esperada:** `Se reemplazaron 3 ocurrencias`

---

### 9. ELIMINAR DUPLICADOS

**¿Que es?** Crea un nuevo vector con solo la primera aparicion de cada valor, eliminando las repeticiones. Actualiza la tabla.

**Ejemplo:**
```
Vector original: [5, 3, 5, 2, 3, 5, 1]
- 5: no esta en nuevo -> agregar -> [5]
- 3: no esta en nuevo -> agregar -> [5, 3]
- 5: ya esta -> saltar
- 2: no esta -> agregar -> [5, 3, 2]
- 3: ya esta -> saltar
- 5: ya esta -> saltar
- 1: no esta -> agregar -> [5, 3, 2, 1]
Resultado: [5, 3, 2, 1]
```

**Casos especiales:** Vector vacio. No hay duplicados (todos distintos).

**Salida esperada:** `Duplicados eliminados: [5, 3, 2, 1]`

---

## Lo que debe hacer el estudiante

El archivo `app.js` contiene solo las funciones base (cargar, presentar, vaciar vector). **No incluye ninguna funcion para los botones.** Usted debe escribir TODO el codigo de la funcionalidad asignada.

### Paso 1: Crear la funcion

```javascript
function miFuncion() {
    // Su codigo aqui
}
```

### Paso 2: Conectar la funcion al boton

```javascript
btnCalcularMediana.addEventListener('click', miFuncion)
```

### Reglas importantes

- Use `txtRespuesta.value = '...'` para mostrar el resultado
- Si modifica el vector, llame a `presentarVector()` al final
- Si necesita un valor del usuario, use `txtValorBusqueda.value`
- NO modifique las funciones base (cargarVector, presentarVector)

## Criterios de evaluacion

| Criterio | Puntos |
|----------|--------|
| Funcion implementada correctamente | 10 pts |
| Resultados mostrados en pantalla | 3 pts |
| Uso de codigo visto en clases, sin uso de IA | 2 pts |
| **Total** | **15 pts** |
