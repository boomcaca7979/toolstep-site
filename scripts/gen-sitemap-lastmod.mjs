// Generate src/data/sitemap-lastmod.json from git history.
//
// Why a committed manifest instead of a build-time computation:
//
//   The sitemap's <lastmod> must mean "this page's content last changed". The
//   two values that are easy to produce — the build timestamp and today's date
//   — mean "this file was written to disk", which is a different claim and a
//   false one: every rebuild would tell Google that all 670 URLs changed, and
//   the signal would be worth nothing within a week.
//
//   The only honest source available in this repository is version control: the
//   commit date of the file that produces the page. That is per-page, it does
//   not move when the site is rebuilt, and it cannot be invented.
//
//   It is materialised into a committed JSON file rather than read from git at
//   build time for two reasons: Vercel clones are shallow (git log would be
//   truncated or absent), and a committed file can be diffed, reviewed, and
//   tested. Regenerate it (`npm run sitemap:lastmod`) whenever page sources
//   change; a build test fails if the manifest falls behind.
//
// What gets a date and what does not:
//
//   * Static routes (`src/pages/**.astro`) — the route maps to exactly one
//     source file, so the commit date of that file is that page's last change.
//   * Dynamic routes (`[slug].astro`) — one template emits dozens of pages whose
//     content lives in shared data files. A single template date would be the
//     same for every page it emits, which is the uniform-timestamp problem
//     again. These routes are therefore omitted: no <lastmod> is better than a
//     wrong one.
//
// Run: npm run sitemap:lastmod

import { spawnSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { CANONICAL_OVERRIDES } from '../src/data/canonical-overrides.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_DIR = path.join(REPO_ROOT, 'src', 'pages');
const OUT_FILE = path.join(REPO_ROOT, 'src', 'data', 'sitemap-lastmod.json');

/** Routes the sitemap integration deliberately excludes (see astro.config.mjs). */
function isExcludedRoute(routePath) {
	if (routePath === '/blog/') return true;
	if (/^\/blog\/(first-post|second-post|third-post|using-mdx|markdown-style-guide)\/$/.test(routePath)) return true;
	if (CANONICAL_OVERRIDES[routePath] !== undefined) return true;
	return false;
}

function* walk(dir) {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(full);
		else yield full;
	}
}

/** src/pages/guides/core-web-vitals.astro -> /guides/core-web-vitals/ */
function routeOf(file) {
	const rel = path.relative(PAGES_DIR, file).split(path.sep).join('/');
	if (!rel.endsWith('.astro')) return null; // rss.xml.js and friends are not pages
	const withoutExt = rel.slice(0, -'.astro'.length);
	const route = withoutExt === 'index' ? '' : withoutExt.replace(/\/index$/, '');
	return `/${route}/`.replace(/\/{2,}/g, '/');
}

/** Last commit date per tracked path, from a single git invocation. */
function gitDates() {
	const result = spawnSync(
		'git',
		['-c', 'core.quotepath=false', 'log', '--pretty=format:@@%cs', '--name-only'],
		{ cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
	);
	if (result.error || result.status !== 0) {
		throw new Error(
			`git log failed (${result.error?.message ?? `exit ${result.status}`}). ` +
				'This script needs a git checkout with history; refusing to emit guessed dates.',
		);
	}

	const dates = new Map();
	let current = null;
	for (const line of result.stdout.split('\n')) {
		if (line.startsWith('@@')) {
			current = line.slice(2).trim();
			continue;
		}
		const file = line.trim();
		if (!file || !current) continue;
		// git log walks newest first, so the first date seen for a path wins.
		if (!dates.has(file)) dates.set(file, current);
	}
	return dates;
}

function main() {
	const dates = gitDates();
	const manifest = {};
	const skipped = [];

	for (const file of walk(PAGES_DIR)) {
		const route = routeOf(file);
		if (route === null) continue;
		if (route === '/404/') continue; // a 404 page must never be advertised
		if (route.includes('[')) {
			skipped.push(route);
			continue;
		}
		if (isExcludedRoute(route)) continue;

		const rel = path.relative(REPO_ROOT, file).split(path.sep).join('/');
		const date = dates.get(rel);
		if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
			skipped.push(`${route} (no git date)`);
			continue;
		}
		manifest[route] = date;
	}

	const sorted = Object.fromEntries(Object.keys(manifest).sort().map((key) => [key, manifest[key]]));
	writeFileSync(OUT_FILE, `${JSON.stringify(sorted, null, '\t')}\n`, 'utf8');

	const values = Object.values(sorted);
	const distinct = new Set(values).size;
	console.log(
		`sitemap-lastmod: ${values.length} routes, ${distinct} distinct dates, ` +
			`${skipped.length} route(s) left without lastmod`,
	);
	for (const entry of skipped.slice(0, 10)) console.log(`  no lastmod: ${entry}`);
}

main();
