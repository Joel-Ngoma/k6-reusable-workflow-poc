
import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    checks: ['rate == 1'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const response = http.get(`${BASE_URL}/api/quotes`);

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response is JSON': (r) =>
      r.headers['Content-Type'].includes('application/json'),
    'quotes are returned': (r) =>
      Array.isArray(r.json('quotes')),
  });
}
