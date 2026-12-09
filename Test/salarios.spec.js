const { test, expect } = require('@playwright/test');

// Escribe letra por letra para que se vea en el video
async function escribir(page, selector, texto) {
  await page.locator(selector).pressSequentially(texto, { delay: 150 });
}

// Entra con Admin1 / Empresa1 y abre la pestaña del registro
async function ingresarYAbrirRegistro(page) {
  await page.goto('/');
  await escribir(page, '#usuario', 'Admin1');
  await escribir(page, '#contrasena', 'Empresa1');
  await page.click('#btnLogin');
  await expect(page).toHaveURL(/principal\.html/);
  await page.click('#tabRegistro');
}

// Llena los datos del cliente (la fecha se pone como la deja el calendario)
async function llenarCliente(page, nombre, fecha, profesion) {
  await escribir(page, '#nombre', nombre);
  await page.fill('#fechaNacimiento', fecha);
  await page.dispatchEvent('#fechaNacimiento', 'change');
  await escribir(page, '#profesion', profesion);
}

test('salarios con promedio mayor a 3.000.000: el sistema lo acepta', async ({ page }) => {
  await ingresarYAbrirRegistro(page);
  await llenarCliente(page, 'Carlos', '1995-04-10', 'Ingeniero');

  await escribir(page, '#salario1', '3500000');
  await expect(page.locator('#check1')).toHaveText('✔');
  await escribir(page, '#salario2', '3200000');
  await expect(page.locator('#check2')).toHaveText('✔');
  await escribir(page, '#salario3', '3300000');
  await expect(page.locator('#check3')).toHaveText('✔');

  await page.click('#btnGuardar');

  await expect(page.locator('#marcoPromedio')).toHaveClass(/aprobado/);
  await expect(page.locator('#promedio')).toHaveText('Promedio: $ 3.333.333');
  await expect(page.locator('#resultado')).toHaveText('✔ Préstamo APROBADO');
  await expect(page.locator('#tablaHistorico tbody tr')).toHaveCount(1);
  await page.waitForTimeout(2000);
});

test('salarios con promedio menor a 3.000.000: el sistema lo rechaza', async ({ page }) => {
  await ingresarYAbrirRegistro(page);
  await llenarCliente(page, 'Ana', '2000-08-22', 'Docente');

  await escribir(page, '#salario1', '2000000');
  await escribir(page, '#salario2', '2500000');
  await escribir(page, '#salario3', '2100000');

  await page.click('#btnGuardar');

  await expect(page.locator('#marcoPromedio')).toHaveClass(/rechazado/);
  await expect(page.locator('#promedio')).toHaveText('Promedio: $ 2.200.000');
  await expect(page.locator('#resultado')).toHaveText('✖ Préstamo RECHAZADO');
  await page.waitForTimeout(2000);
});

test('salario por debajo de 50 pesos: el sistema no lo recibe', async ({ page }) => {
  await ingresarYAbrirRegistro(page);
  await llenarCliente(page, 'Luis', '1995-01-15', 'Contador');

  await escribir(page, '#salario1', '40');
  await expect(page.locator('#check1')).toHaveText('✖');
  await escribir(page, '#salario2', '3000000');
  await escribir(page, '#salario3', '3000000');

  await page.click('#btnGuardar');

  await expect(page.locator('#errorSalarios')).toContainText('mínimo $ 50');
  await expect(page.locator('#marcoPromedio')).toBeHidden();
  await expect(page.locator('#tablaHistorico tbody tr')).toHaveCount(0);
  await page.waitForTimeout(2000);
});
