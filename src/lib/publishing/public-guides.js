// Build-time loader for the public published-guides manifest. The manifest is
// generated only from articles that passed the shared publication gate; every
// entry is re-checked here before Astro emits a page, so a tampered manifest
// fails the build instead of leaking an unreviewed draft.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { assertPubliclyVisible, PUBLIC_IMAGE_PREFIX } from '../drafts/status.js';

// Resolved from the build working directory rather than import.meta.url: the
// Astro bundler moves this module into dist/.prerender/chunks, so a URL
// relative to this file would point inside dist/ instead of the project root.
const PROJECT_ROOT = process.env.TOOLSTEP_ROOT ? path.resolve(process.env.TOOLSTEP_ROOT) : process.cwd();
const DEFAULT_MANIFEST_FILE = path.join(PROJECT_ROOT, 'src', 'data', 'published-guides.json');
const DEFAULT_PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

export function publishedGuidesFile() {
  return process.env.TOOLSTEP_PUBLIC_GUIDES_FILE
    ? path.resolve(process.env.TOOLSTEP_PUBLIC_GUIDES_FILE)
    : DEFAULT_MANIFEST_FILE;
}

export function publishedPublicDir() {
  return process.env.TOOLSTEP_PUBLIC_DIR
    ? path.resolve(process.env.TOOLSTEP_PUBLIC_DIR)
    : DEFAULT_PUBLIC_DIR;
}

export function loadPublishedGuides() {
  const file = publishedGuidesFile();
  if (!existsSync(file)) {
    throw new Error(`published guides manifest is missing: ${file}. Run node scripts/build-draft-index.mjs first.`);
  }
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`published guides manifest is unreadable: ${error.message}`);
  }
  if (!manifest || !Array.isArray(manifest.articles)) {
    throw new Error('published guides manifest must contain an articles array');
  }
  if (manifest.count !== manifest.articles.length) {
    throw new Error('published guides manifest count does not match articles length');
  }
  const publicDir = publishedPublicDir();
  const seenSlugs = new Set();
  const seenCanonical = new Set();
  const seenImages = new Set();
  for (const article of manifest.articles) {
    // Shared publication gate: status === published + humanReviewed/reviewer/date
    // + publishedAt consistency + reviewStatus match. Throws fail-closed.
    assertPubliclyVisible(article);
    if (typeof article.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
      throw new Error(`published guide slug is invalid: ${article.slug}`);
    }
    if (!article.seo || article.seo.canonicalPath !== `/guides/${article.slug}/`) {
      throw new Error(`published guide canonicalPath is not self-referential: ${article.slug}`);
    }
    if (article.seo.robots !== 'index, follow') {
      throw new Error(`published guide seo.robots must be "index, follow": ${article.slug}`);
    }
    if (article.publicImagePath !== `${PUBLIC_IMAGE_PREFIX}${path.basename(article.publicImagePath ?? '')}` ||
        !/^\/images\/guides\/content-growth\/[a-z0-9-]+\.svg$/.test(article.publicImagePath ?? '')) {
      throw new Error(`published guide image path is invalid: ${article.slug}`);
    }
    if (!existsSync(path.join(publicDir, article.publicImagePath.replace(/^\//, '')))) {
      throw new Error(`published guide public image is missing: ${article.publicImagePath}`);
    }
    if (typeof article.body !== 'string' || article.body.includes('drafts/assets/')) {
      throw new Error(`published guide body references private draft assets: ${article.slug}`);
    }
    if (!article.schema || !Array.isArray(article.schema['@graph'])) {
      throw new Error(`published guide schema is missing: ${article.slug}`);
    }
    if (seenSlugs.has(article.slug)) throw new Error(`duplicate published guide slug: ${article.slug}`);
    if (seenCanonical.has(article.seo.canonicalPath)) throw new Error(`duplicate published guide canonical: ${article.slug}`);
    if (seenImages.has(article.publicImagePath)) throw new Error(`duplicate published guide image: ${article.publicImagePath}`);
    seenSlugs.add(article.slug);
    seenCanonical.add(article.seo.canonicalPath);
    seenImages.add(article.publicImagePath);
  }
  return manifest.articles;
}
