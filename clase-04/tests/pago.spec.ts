import { test, expect, type Page } from '@playwright/test';

const datosValidos = {
  nombre: 'Ana Prueba',
  direccion: 'Av. Demo 123',
  email: 'ana.prueba@example.com',
  pais: 'Argentina',
  tarjeta: '4111111111111111',
  vencimiento: '12/28',
};

async function irAlCheckoutConProducto(page: Page) {
  await page.goto('/tienda');
  await page.getByRole('button', { name: 'Agregar al carrito' }).first().click();
  await expect(page.getByText('Listo, lo sumamos al carrito.')).toBeVisible();
  await page.goto('/checkout');
  await expect(page.getByRole('button', { name: 'Confirmar compra' })).toBeVisible();
}

async function completarPago(page: Page, cvv: string) {
  await page.getByLabel('Nombre', { exact: true }).fill(datosValidos.nombre);
  await page.getByLabel('Dirección').fill(datosValidos.direccion);
  await page.getByLabel('Email').fill(datosValidos.email);
  await page.getByLabel('País de envío').selectOption({ label: datosValidos.pais });
  await page.getByLabel('Número de tarjeta').fill(datosValidos.tarjeta);
  await page.getByLabel('Vencimiento (MM/AA)').fill(datosValidos.vencimiento);
  await page.getByLabel('CVV', { exact: true }).fill(cvv);
}

test('PAGO-01: compra válida muestra Compra confirmada y número de orden', async ({ page }) => {
  await irAlCheckoutConProducto(page);
  await completarPago(page, '123');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  const mensaje = page.getByText(/Compra confirmada/i);
  await expect(mensaje).toBeVisible();
  await expect(mensaje).toContainText(/Orden MM-\d+/);
});

test('PAGO-0X: CVV 12 muestra que el CVV debe tener 3 o 4 dígitos', async ({ page }) => {
  await irAlCheckoutConProducto(page);
  await completarPago(page, '12');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  await expect(page.getByText('El CVV debe tener 3 o 4 dígitos.')).toBeVisible();
  await expect(page.getByText(/Compra confirmada/i)).toHaveCount(0);
});
