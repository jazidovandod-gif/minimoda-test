// Script de carga de la Clase 6 · MiniModa API
// Se corre solo contra localhost. No usa la instancia en línea.

import http from 'k6/http';
import { check, sleep } from 'k6';

// BASE_URL por variable de entorno; por defecto la API local.
const BASE_URL = __ENV.BASE_URL || 'http://localhost:4000';
const VUS = Number(__ENV.VUS || 20);

export const options = {
  // Rampa 10 s, 30 s sostenidos, bajada 5 s. La cantidad de VU se cambia con -e VUS=...
  stages: [
    { duration: '10s', target: VUS },
    { duration: '30s', target: VUS },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/productos/buscar?q=remera`);

  let body = null;
  try {
    body = res.json();
  } catch (e) {
    body = null;
  }

  // Las mismas dos aserciones que en la colección de Bruno (GET /productos/buscar).
  check(res, {
    'estado es 200': (r) => r.status === 200,
    'productos es una lista': () => body !== null && Array.isArray(body.productos),
  });

  sleep(1);
}
