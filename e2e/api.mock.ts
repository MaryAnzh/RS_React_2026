import type { Page, Route } from '@playwright/test';

import type { ProductType } from '../src/types/api';
import products from '../docs/api-data/all-products.json' with { type: 'json' };

const API_ORIGIN = 'https://fakestoreapi.com';
const CORS = { 'access-control-allow-origin': '*' };

const ALL_PRODUCTS = products as ProductType[];

const send = (route: Route, status: number, json: unknown) =>
  route.fulfill({ status, json, headers: CORS });

const handle = (route: Route) => {
  const url = new URL(route.request().url());
  const path = url.pathname.replace(/\/$/u, '');

  if (path === '/products/categories') {
    return send(route, 200, [...new Set(ALL_PRODUCTS.map((p) => p.category))]);
  }

  const category = path.match(/^\/products\/category\/(.+)$/u);
  if (category) {
    const name = decodeURIComponent(category[1]);
    return send(
      route,
      200,
      ALL_PRODUCTS.filter((p) => p.category === name),
    );
  }

  const detail = path.match(/^\/products\/(\d+)$/u);
  if (detail) {
    const product = ALL_PRODUCTS.find((p) => p.id === Number(detail[1]));
    return product ? send(route, 200, product) : send(route, 404, { error: 'Product not found' });
  }

  if (path === '/products') {
    const limit = Number(url.searchParams.get('limit')) || undefined;
    const ordered =
      url.searchParams.get('sort') === 'desc' ? [...ALL_PRODUCTS].toReversed() : ALL_PRODUCTS;
    return send(route, 200, ordered.slice(0, limit));
  }

  return send(route, 404, { error: 'Unknown route' });
};

export const mockApi = async (page: Page) => {
  await page.route(
    (url) => url.origin === API_ORIGIN && url.pathname.startsWith('/products'),
    handle,
  );
};
