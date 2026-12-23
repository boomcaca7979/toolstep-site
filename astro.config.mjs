// @ts-check

import { readFileSync } from 'node:fs';
import path from 'node:path';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { CANONICAL_OVERRIDES } from './src/data/canonical-overrides.mjs';
import canonicalLinkRewrite from './src/integrations/canonical-link-rewrite.mjs';

// Last-modified dates come from a committed, git-derived manifest — never from
// the build clock. See scripts/gen-sitemap-lastmod.mjs for why, and for which
// routes are deliberately left without a <lastmod> (dynamic routes whose pages
// share one template file, where any date we could produce would be uniform and
// therefore meaningless).
const SITEMAP_LASTMOD = JSON.parse(readFileSync(new URL('./src/data/sitemap-lastmod.json', import.meta.url), 'utf8'));

/** @param {unknown} value */
const isIsoDate = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);

// https://astro.build/config
export default defineConfig({
	site: 'https://www.toolstep.top',
	trailingSlash: 'always',
	// Test-only overrides let publication builds run against an isolated public
	// directory and temporary output directory without touching the real site.
	...(process.env.TOOLSTEP_PUBLIC_DIR ? { publicDir: path.resolve(process.env.TOOLSTEP_PUBLIC_DIR) } : {}),
	...(process.env.TOOLSTEP_OUT_DIR ? { outDir: path.resolve(process.env.TOOLSTEP_OUT_DIR) } : {}),
	integrations: [
		mdx(),
		canonicalLinkRewrite(),
		sitemap({
			// Exclude demo/placeholder blog posts from the sitemap (also noindex via frontmatter)
			// Exclude the /blog/ hub: it lists only those demo posts, so it is noindex
			// (see src/pages/blog/index.astro) and must not be submitted either.
			// Exclude canonical-override source URLs (cannibalization whitelist):
			// those pages canonicalize to their /reviews/ target and must not be listed.
			filter: (page) => {
				const pathname = new URL(page).pathname;
				if (pathname === '/blog/') return false;
				if (/^\/blog\/(first-post|second-post|third-post|using-mdx|markdown-style-guide)\/?$/.test(pathname)) return false;
				if (CANONICAL_OVERRIDES[pathname] !== undefined) return false;
				return true;
			},
			serialize(item) {
				// A <lastmod> is only emitted where the manifest carries a real,
				// git-derived change date for this exact route. Routes absent from it
				// (dynamic templates, or sources with no committed history) ship
				// without the element rather than with a guessed one.
				const pathname = new URL(item.url).pathname;
				const lastmod = SITEMAP_LASTMOD[pathname];
				if (isIsoDate(lastmod)) item.lastmod = lastmod;

				// Priority hierarchy: homepage > category hub > category pages > content pages
				if (item.url === 'https://www.toolstep.top/') {
					item.priority = 1.0;
				} else if (item.url === 'https://www.toolstep.top/category/') {
					item.priority = 0.9;
				} else if (item.url.startsWith('https://www.toolstep.top/category/')) {
					item.priority = 0.8;
				} else if (
					item.url === 'https://www.toolstep.top/reviews/' ||
					item.url === 'https://www.toolstep.top/compare/' ||
					item.url === 'https://www.toolstep.top/best/' ||
					item.url === 'https://www.toolstep.top/tools/'
				) {
					item.priority = 0.8;
				} else if (
					item.url.startsWith('https://www.toolstep.top/reviews/') ||
					item.url.startsWith('https://www.toolstep.top/compare/') ||
					item.url.startsWith('https://www.toolstep.top/best/')
				) {
					item.priority = 0.7;
				} else if (item.url.startsWith('https://www.toolstep.top/tools/')) {
					item.priority = 0.6;
				} else {
					item.priority = 0.5;
				}
				return item;
			},
		}),
	],
	image: {
		remotePatterns: [
			{ protocol: 'https', hostname: 'trae-api-cn.mchost.guru' },
			{ protocol: 'https', hostname: 'i.pravatar.cc' },
		],
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
