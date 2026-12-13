import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.etchellsholland.nl',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // The dev toolbar overlaps the design switcher at the bottom of the preview pages.
  devToolbar: { enabled: false },
  redirects: {
    '/category/nieuws/': '/nieuws/',
    '/category/uitslagen/': '/uitslagen/',
    '/category/who-is-who/': '/club/bestuur/',
    '/home/': '/',
    // restructure-menu-and-board: removed and renamed pages
    '/boot/': '/boot/ontwerp/',
    '/club/': '/club/ons-doel/',
    '/club/onze-etchells-droom/': '/club/ons-doel/',
    '/club/who-is-who/': '/club/bestuur/',
    '/bartjan-van-der-sluis/': '/club/bestuur/',
    '/frans-maarse/': '/club/bestuur/',
    '/hans-bolscher-3/': '/club/bestuur/',
    '/jaap-maarse-2/': '/club/bestuur/',
    '/jan-zoer/': '/club/bestuur/',
    '/leendert-faber/': '/club/bestuur/',
    '/otte-van-apeldoorn/': '/club/bestuur/',
    '/sjoerd-faber/': '/club/bestuur/',
    '/ymke-van-der-sloot/': '/club/bestuur/',
  },
});
