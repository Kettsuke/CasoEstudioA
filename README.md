# Préstamos en Línea, estilo Solventa

Este proyecto es una página web para una empresa que presta dinero sin tener una oficina física. Con ella la empresa puede registrar a sus clientes y saber, de una vez, si el préstamo se aprueba o no.

> **Nota:** este es un proyecto académico para la clase de desarrollo web. Usa el logo, los colores y un video de Solventa solo como ejemplo para el ejercicio. No es la página oficial de Solventa ni tiene relación con la empresa.

## Qué se puede hacer

Primero se entra con un usuario y una contraseña. Si alguien se equivoca tres veces seguidas, el ingreso se bloquea por un minuto.

Ya adentro hay tres pestañas:

**Quiénes somos.** Aquí está la misión y la visión de la empresa, y el video corporativo, que se ve ahí mismo en la página.

**Registro de cliente.** Se llena el primer nombre, la fecha de nacimiento, la profesión y los últimos tres salarios. El sistema revisa cada dato mientras se escribe. Al guardar, calcula el promedio de los salarios y lo muestra en un recuadro verde si el préstamo se aprueba o rojo si se rechaza. Cada cliente queda guardado en una tabla de histórico.

**Cerrar sesión.** Lo devuelve a la pantalla de ingreso.

## Cómo está organizado

Usamos el modelo MVC, que separa el trabajo en tres partes:

| Carpeta | Qué hace |
|---|---|
| `Modelo` | Guarda los datos en vectores y tiene las reglas: validaciones, promedio y aprobación |
| `Vista` | Lo que se ve: las páginas HTML, los estilos CSS y lo que se pinta en pantalla |
| `Controlador` | Escucha lo que hace el usuario y conecta el modelo con la vista |
| `Servidor` | El servidor en Node.js que publica la página en el puerto 3000 |
| `Test` | La prueba automática con Playwright |

## Cómo usarlo

Se necesita tener Node.js instalado. En la carpeta del proyecto:

```
npm install
npx playwright install
node Servidor/servidor.js
```

Luego se abre `http://localhost:3000` en el navegador.

## La prueba automática

```
npx playwright test
```

La prueba abre el navegador, entra al sistema y llena el formulario sola. Revisa tres casos: un cliente que sí pasa, uno que no pasa y un salario que no se acepta por ser menor a 50 pesos. Va despacio a propósito para que se pueda ver cada paso.

Para ver el resultado en una página:

```
npx playwright show-report
```
