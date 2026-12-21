import type { Page, Route } from '@playwright/test';

const API = /^https:\/\/rickandmortyapi\.com\/api\/character(\/\d+)?\/?(\?.*)?$/u;
const CORS = { 'access-control-allow-origin': '*' };
const PAGE_SIZE = 20;
const PAGES = 42;

const character = (id: number) => ({
  id,
  name: `Character ${id}`,
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [],
  url: '',
  created: '',
});

const list = (results: ReturnType<typeof character>[], pages: number) => ({
  info: { count: pages * PAGE_SIZE, pages, next: null, prev: null },
  results,
});

const fulfill = (route: Route, status: number, json: unknown) =>
  route.fulfill({ status, json, headers: CORS });

export const mockApi = async (page: Page) => {
  await page.route(API, (route) => {
    const url = new URL(route.request().url());

    const detail = url.pathname.match(/\/character\/(\d+)$/u);
    if (detail) return fulfill(route, 200, character(Number(detail[1])));

    const name = url.searchParams.get('name');
    if (name === 'nothing') return fulfill(route, 404, { error: 'There is nothing here' });
    if (name) return fulfill(route, 200, list([character(1)], 1));

    const pageNumber = Number(url.searchParams.get('page') ?? 1);
    const first = (pageNumber - 1) * PAGE_SIZE + 1;
    const results = Array.from({ length: PAGE_SIZE }, (_, i) => character(first + i));
    return fulfill(route, 200, list(results, PAGES));
  });
};
