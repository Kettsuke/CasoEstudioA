# Requerimientos

Aquí están las cosas que el sistema debe cumplir, separadas en cuatro grupos.

## Funcionales

Lo que el sistema hace.

| ID | Requerimiento |
|---|---|
| RF01 | Tener una pantalla de ingreso con usuario y contraseña. |
| RF02 | Dejar entrar solo con el usuario `Admin1` y la contraseña `Empresa1`. |
| RF03 | Avisar si el usuario o la contraseña están vacíos. |
| RF04 | Bloquear el ingreso por 1 minuto después de 3 intentos fallidos seguidos. |
| RF05 | Abrir la segunda ventana de forma automática cuando los datos son correctos. |
| RF06 | Mostrar en "Quiénes somos" la misión y la visión de la empresa. |
| RF07 | Mostrar el video corporativo de YouTube dentro de la página, con un botón para reproducirlo. |
| RF08 | Pedir el primer nombre, la fecha de nacimiento, la profesión y los últimos 3 salarios. |
| RF09 | Calcular el promedio de los 3 salarios. |
| RF10 | Aprobar el préstamo si el promedio llega a 3.000.000 de pesos y rechazarlo si es menor. |
| RF11 | Guardar cada cliente en vectores: nombres, fechas de nacimiento, profesiones, promedios y estados. |
| RF12 | Mostrar un histórico con los clientes guardados. |
| RF13 | Volver a la pantalla de ingreso al cerrar sesión. |

## No funcionales

Cómo debe ser el sistema.

| ID | Requerimiento |
|---|---|
| RNF01 | Estar organizado con el modelo MVC: modelo, vista y controlador. |
| RNF02 | Funcionar con un servidor en Node.js y Express en el puerto 3000. |
| RNF03 | Tener una prueba automática en Playwright para el proceso de los salarios. |
| RNF04 | Mostrar el resultado del préstamo en menos de un segundo. |
| RNF05 | Estar publicado en un repositorio público de GitHub. |

## De dominio

Las reglas propias del negocio de préstamos.

| ID | Requerimiento |
|---|---|
| RD01 | La empresa trabaja 100% en línea, sin oficina física. |
| RD02 | Los salarios se manejan en pesos colombianos. |
| RD03 | Ningún salario puede ser menor a 50 pesos, que es la moneda más pequeña del país. |
| RD04 | El préstamo se aprueba solo si el promedio de los salarios llega a 3.000.000 de pesos. |
| RD05 | El cliente debe ser mayor de edad, con 18 años como mínimo. |

## De interfaz

Cómo se ve y cómo se usa.

| ID | Requerimiento |
|---|---|
| RI01 | La contraseña se escribe oculta. |
| RI02 | Las 3 pestañas van en la parte de arriba: "Quiénes somos", "Registro de cliente" y "Cerrar sesión". |
| RI03 | La fecha de nacimiento se elige en un calendario con formato día/mes/año, sin escribirla a mano. |
| RI04 | El nombre solo acepta letras, sin números ni símbolos. |
| RI05 | Cada salario muestra un ✔ si es válido o una ✖ si no lo es. |
| RI06 | El promedio aparece en un recuadro verde si se aprueba y rojo si se rechaza. |
