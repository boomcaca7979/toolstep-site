// Draft package loader/builder shared by scripts/build-draft-index.mjs and the
// controlled publication workflow. Keeping validation and writing in one module
// means every publication entry point goes through the same shared gate.
import { existsSync, mkdirSync, rmdirSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DRAFT_STATUSES,
  REVIEW_STATUS_BY_STATE,
  canTransition,
  isPubliclyVisible,
  isValidIsoDate,
  validateStatusRecord,
} from '../../src/lib/drafts/status.js';

export const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const SITE = 'https://www.toolstep.top';
export const VERIFIED_ON = '2026-12-23';
export const VERIFIED_LABEL = 'Last verified: December 23, 2026';
export const FACT_TYPES = [
  'product-name',
  'model-capability',
  'api-availability',
  'price',
  'subscription-limit',
  'os-compatibility',
  'usb-thunderbolt',
  'display-spec',
  'commercial-license',
];
export const PUBLIC_GUIDE_IMAGE_PREFIX = '/images/guides/content-growth/';
export const SITE_ORIGIN = SITE;

const OLD_INTERNAL_LINKS_POLICY =
  'All links are planned. No live page links to an unpublished draft, so no dead links are introduced before editorial approval. Existing targets were verified against the current dist build.';
const PUBLISHED_INTERNAL_LINKS_POLICY =
  'Link rows use planned for unpublished source articles, live only when the source and draft target are both publicly visible, and withheld when a published source points to a target that is not public. No public page renders a link to an unpublished draft.';

export class DraftPackageError extends Error {
  constructor(errors) {
    super(`Draft package validation failed with ${errors.length} error(s)`);
    this.name = 'DraftPackageError';
    this.errors = errors;
  }
}

export function pathsForOptions(options = {}) {
  const root = path.resolve(options.root ?? DEFAULT_ROOT);
  const draftsDir = path.resolve(options.draftsDir ?? path.join(root, 'drafts'));
  return {
    root,
    draftsDir,
    metaDir: path.resolve(options.metaDir ?? path.join(draftsDir, 'meta')),
    schemaDir: path.resolve(options.schemaDir ?? path.join(draftsDir, 'schema')),
    publicDir: path.resolve(options.publicDir ?? path.join(root, 'public')),
    publicGuidesFile: path.resolve(options.publicGuidesFile ?? path.join(root, 'src', 'data', 'published-guides.json')),
    staticGuidesDir: path.resolve(options.staticGuidesDir ?? path.join(root, 'src', 'pages', 'guides')),
    expectedCount: Number(options.expectedCount ?? process.env.TOOLSTEP_EXPECTED_COUNT ?? 20),
    enforceStatusHistory: options.enforceStatusHistory !== false,
  };
}

const writeJson = (file, value) => {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
};

const stripMarkdown = (body) =>
  body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/^>\s?/gm, ' ')
    .replace(/[*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const countWords = (body) => {
  const text = stripMarkdown(body);
  if (!text) return 0;
  return text.split(/\s+/).filter((token) => /[A-Za-z0-9]/.test(token)).length;
};

const isAbsoluteHttps = (value) => typeof value === 'string' && value.startsWith('https://');

export function buildSchema(meta, wordCount) {
  const canonical = `${SITE}${meta.seo.canonicalPath}`;
  const organization = { '@type': 'Organization', name: 'ToolStep', url: `${SITE}/` };
  // Plain guides use BlogPosting. BreadcrumbList is kept. FAQPage is deliberately
  // omitted: Google no longer shows FAQ rich results, so it would only be markup
  // for search display. The editorial FAQ stays in the draft metadata / body.
  // datePublished, dateModified and image are omitted while unpublished
  // because no verified publication date, modification date, or hosted image
  // exists for a draft. Once a human has published the page, datePublished
  // and the public image are derived only from recorded publication fields.
  const isPublished = isPubliclyVisible(meta);
  const posting = {
    '@type': 'BlogPosting',
    '@id': `${canonical}#article`,
    headline: meta.title,
    description: meta.seo.description,
    inLanguage: 'en',
    creativeWorkStatus: isPublished ? 'Published' : 'Draft',
    dateCreated: meta.dateCreated,
    author: organization,
    publisher: organization,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    isPartOf: { '@type': 'WebSite', name: 'ToolStep', url: `${SITE}/` },
    keywords: meta.tags.join(', '),
    articleSection: meta.category,
    wordCount,
  };
  if (isPublished) {
    posting.datePublished = meta.publishedAt;
    posting.image = `${SITE}${meta.publicImagePath}`;
    if (meta.dateModified) posting.dateModified = meta.dateModified;
  }
  const graph = [
    posting,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/guides/` },
        { '@type': 'ListItem', position: 3, name: meta.title, item: canonical },
      ],
    },
  ];
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function validatePublishedSchema(schema, meta, wordCount) {
  const errors = [];
  if (!schema || typeof schema !== 'object') return ['schema is missing'];
  if (schema['@context'] !== 'https://schema.org') errors.push('schema @context must be https://schema.org');
  if (!Array.isArray(schema['@graph'])) return [...errors, 'schema @graph must be an array'];
  const postings = schema['@graph'].filter((node) => node?.['@type'] === 'BlogPosting');
  const breadcrumbs = schema['@graph'].filter((node) => node?.['@type'] === 'BreadcrumbList');
  if (postings.length !== 1) errors.push('schema must contain exactly one BlogPosting');
  if (breadcrumbs.length !== 1) errors.push('schema must contain exactly one BreadcrumbList');
  if (schema['@graph'].some((node) => node?.['@type'] === 'FAQPage')) errors.push('schema must not emit FAQPage');
  const posting = postings[0];
  const canonical = `${SITE}${meta.seo.canonicalPath}`;
  if (posting) {
    if (posting['@id'] !== `${canonical}#article`) errors.push('BlogPosting @id does not match canonical URL');
    if (posting.headline !== meta.title) errors.push('BlogPosting headline does not match title');
    if (posting.description !== meta.seo.description) errors.push('BlogPosting description does not match seo.description');
    if (posting.creativeWorkStatus !== 'Published') errors.push('BlogPosting creativeWorkStatus must be Published');
    if (posting.datePublished !== meta.publishedAt) errors.push('BlogPosting datePublished must match publishedAt');
    if (posting.image !== `${SITE}${meta.publicImagePath}`) errors.push('BlogPosting image must match the published public image URL');
    if (posting.mainEntityOfPage?.['@id'] !== canonical) errors.push('BlogPosting mainEntityOfPage must match canonical URL');
    if (posting.author?.name !== 'ToolStep' || posting.publisher?.name !== 'ToolStep') errors.push('BlogPosting author/publisher must be ToolStep');
    if (posting.wordCount !== wordCount) errors.push('BlogPosting wordCount does not match the built article');
    if (posting.dateModified !== undefined && !isValidIsoDate(posting.dateModified)) errors.push('BlogPosting dateModified is invalid');
  }
  const breadcrumb = breadcrumbs[0];
  if (breadcrumb) {
    const items = breadcrumb.itemListElement;
    if (!Array.isArray(items) || items.length !== 3 || items[2]?.item !== canonical || items[2]?.name !== meta.title) {
      errors.push('BreadcrumbList does not resolve Home -> Guides -> article canonical');
    }
  }
  return errors;
}

function validateArticle(meta, body, file, ctx, fail, options = {}) {
  const required = ['id', 'slug', 'title', 'status', 'humanReviewed', 'reviewStatus', 'category', 'tags', 'author', 'dateCreated', 'lastVerified', 'seo', 'excerpt', 'featuredImage', 'featuredImageAlt', 'faq', 'sources', 'factAudit', 'internalLinks'];
  for (const key of required) {
    if (meta[key] === undefined || meta[key] === null || meta[key] === '') fail(file, `missing required field "${key}"`);
  }
  if (!/^\d{2}$/.test(String(meta.id))) fail(file, 'id must be two digits, e.g. "02"');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug)) fail(file, 'slug must be lowercase kebab-case');
  for (const message of validateStatusRecord(meta)) fail(file, message);
  if (!isValidIsoDate(meta.dateCreated)) fail(file, 'dateCreated must be a real ISO date');
  if (meta.lastVerified !== VERIFIED_ON) fail(file, `lastVerified must be ${VERIFIED_ON}`);
  if (meta.author !== 'ToolStep') fail(file, 'author must be the confirmed organization "ToolStep" — do not invent a byline');
  if (!body.startsWith(`# ${meta.title}`)) fail(file, 'body must start with "# <title>"');
  if (!body.includes(VERIFIED_LABEL)) fail(file, `body must include "${VERIFIED_LABEL}"`);
  if (/\$\s?\d/.test(body)) fail(file, 'body hardcodes a dollar price — keep exact prices in the fact-audit register and point readers to the official pricing page');

  const seo = meta.seo ?? {};
  for (const key of ['title', 'description', 'canonicalPath', 'robots', 'ogTitle', 'ogDescription']) {
    if (!seo[key]) fail(file, `seo.${key} is missing`);
  }
  if (seo.title && seo.title.length > 65) fail(file, `seo.title is ${seo.title.length} chars (max 65)`);
  if (seo.description && (seo.description.length < 120 || seo.description.length > 160)) {
    fail(file, `seo.description is ${seo.description.length} chars (expected 120-160)`);
  }
  if (seo.canonicalPath !== `/guides/${meta.slug}/`) fail(file, 'seo.canonicalPath must be the self-referential planned path /guides/<slug>/');
  const expectedRobots = meta.status === 'published' ? 'index, follow' : 'noindex, nofollow';
  if (seo.robots !== expectedRobots) {
    fail(file, `seo.robots must be "${expectedRobots}" when status is "${meta.status}"`);
  }

  if (!meta.excerpt || typeof meta.excerpt !== 'string') fail(file, 'excerpt is missing');
  const imagePrefix = 'drafts/assets/images/';
  const draftImageRoot = path.join(ctx.draftsDir, 'assets', 'images');
  if (!meta.featuredImage || typeof meta.featuredImage !== 'string' || !meta.featuredImage.startsWith(imagePrefix)) {
    fail(file, `featuredImage must be a private draft asset path under ${imagePrefix}`);
  }
  if (!meta.featuredImageAlt || typeof meta.featuredImageAlt !== 'string') fail(file, 'featuredImageAlt is missing');
  let featuredImageExists = false;
  if (typeof meta.featuredImage === 'string' && meta.featuredImage.startsWith(imagePrefix)) {
    const imagePath = path.resolve(ctx.root, meta.featuredImage);
    const allowedRoot = `${path.resolve(draftImageRoot)}${path.sep}`;
    if (!imagePath.startsWith(allowedRoot)) {
      fail(file, `featuredImage escapes the private draft asset directory: ${meta.featuredImage}`);
    } else if (!existsSync(imagePath)) {
      fail(file, `featuredImage file does not exist: ${meta.featuredImage}`);
    } else if (!imagePath.endsWith('.svg')) {
      fail(file, `featuredImage must be an SVG draft asset: ${meta.featuredImage}`);
    } else if (!statSync(imagePath).isFile()) {
      fail(file, `featuredImage must be a regular file: ${meta.featuredImage}`);
    } else {
      featuredImageExists = true;
    }
    if (!body.includes(`](${meta.featuredImage})`)) {
      fail(file, 'body must render the same private featuredImage path as meta.featuredImage');
    }
  }

  if (meta.status === 'published') {
    const expectedPublicImage = `/images/guides/content-growth/${path.basename(meta.featuredImage ?? '')}`;
    if (!/^\/images\/guides\/content-growth\/[a-z0-9-]+\.svg$/.test(meta.publicImagePath ?? '')) {
      fail(file, 'published articles need publicImagePath under /images/guides/content-growth/ for schema image');
    } else if (meta.publicImagePath !== expectedPublicImage) {
      fail(file, `publicImagePath must be derived from the featured draft image (${expectedPublicImage})`);
    } else if (!featuredImageExists && !options.allowMissingPublicImage) {
      fail(file, 'published article source SVG is missing or invalid, so no public image can be published');
    }
    if (meta.dateModified !== undefined && meta.dateModified !== null) {
      if (!isValidIsoDate(meta.dateModified)) fail(file, 'dateModified must be an ISO date');
      if (isValidIsoDate(meta.dateCreated) && meta.dateModified < meta.dateCreated) fail(file, 'dateModified cannot be earlier than dateCreated');
      if (isValidIsoDate(meta.publishedAt) && meta.dateModified < meta.publishedAt) {
        fail(file, 'dateModified cannot be earlier than publishedAt');
      }
    }
  } else if (meta.publicImagePath != null) {
    fail(file, 'publicImagePath must be empty until the article is published');
  }
  if (meta.status === 'published' && !meta.publishedAt) {
    fail(file, 'publishedAt is required when status is published');
  }

  if (!Array.isArray(meta.tags) || meta.tags.length < 3) fail(file, 'at least 3 tags are required');
  if (!Array.isArray(meta.faq) || meta.faq.length < 2) fail(file, 'at least 2 FAQ entries are required');
  for (const [index, item] of (meta.faq ?? []).entries()) {
    if (!item.question || !item.answer) fail(file, `faq[${index}] needs question and answer`);
  }

  if (!Array.isArray(meta.sources) || meta.sources.length < 2) fail(file, 'at least 2 official sources are required');
  const sourceIds = new Set();
  for (const [index, source] of (meta.sources ?? []).entries()) {
    if (!source.id) fail(file, `sources[${index}].id is missing`);
    if (sourceIds.has(source.id)) fail(file, `duplicate source id ${source.id}`);
    sourceIds.add(source.id);
    if (!isAbsoluteHttps(source.url)) fail(file, `sources[${index}].url must be https`);
    if (!source.title || !source.publisher) fail(file, `sources[${index}] needs title and publisher`);
    if (source.accessedOn !== VERIFIED_ON) fail(file, `sources[${index}].accessedOn must be ${VERIFIED_ON}`);
    if (!source.scope) fail(file, `sources[${index}].scope is missing`);
  }

  if (!Array.isArray(meta.factAudit) || meta.factAudit.length < 3) fail(file, 'at least 3 fact-audit entries are required');
  for (const [index, fact] of (meta.factAudit ?? []).entries()) {
    if (!FACT_TYPES.includes(fact.factType)) fail(file, `factAudit[${index}].factType "${fact.factType}" is not an approved fact type`);
    if (!fact.claim || !fact.value || !fact.scope) fail(file, `factAudit[${index}] needs claim, value and scope`);
    if (fact.verifiedOn !== VERIFIED_ON) fail(file, `factAudit[${index}].verifiedOn must be ${VERIFIED_ON}`);
    if (!sourceIds.has(fact.sourceId)) fail(file, `factAudit[${index}].sourceId "${fact.sourceId}" does not match any source`);
    if (fact.sourceUrl && !isAbsoluteHttps(fact.sourceUrl)) fail(file, `factAudit[${index}].sourceUrl must be https`);
  }

  const links = meta.internalLinks ?? {};
  if (!Array.isArray(links.outbound) || links.outbound.length < 3) fail(file, 'internalLinks.outbound needs at least 3 entries');
  for (const [index, link] of (links.outbound ?? []).entries()) {
    if (!link.target || !link.anchor || !link.type || !link.reason) fail(file, `internalLinks.outbound[${index}] needs target, anchor, type and reason`);
    if (!['existing', 'draft'].includes(link.type)) fail(file, `internalLinks.outbound[${index}].type must be existing or draft`);
    if (link.status !== 'planned') fail(file, `internalLinks.outbound[${index}].status must be planned in source metadata; generated public output derives live/withheld`);
    if (typeof link.target !== 'string' || !/^\/[a-z0-9][a-z0-9/-]*\/$/.test(link.target)) {
      fail(file, `internalLinks.outbound[${index}].target must be a trailing-slash path`);
    }
  }
  if (!Array.isArray(links.plannedInbound) || links.plannedInbound.length < 2) fail(file, 'internalLinks.plannedInbound needs at least 2 entries');
}

function buildPublicBody(article, articleByCanonical, resolveLinkStatus, fail) {
  let body = article.body;
  const featured = article.featuredImage;
  const publicImage = article.publicImagePath;
  body = body.split(`](${featured})`).join(`](${publicImage})`);
  if (body.includes('drafts/assets/')) {
    fail(`schema/${article.slug}.json`, 'published body still references private draft assets after image publication');
  }
  for (const link of article.internalLinks.outbound) {
    if (link.type !== 'draft') continue;
    if (resolveLinkStatus(article, link) !== 'live') continue;
    const lines = body.split('\n');
    let matched = false;
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (!line.startsWith('- ')) continue;
      if (!line.includes(link.anchor)) continue;
      if (!line.includes(`(\`${link.target}\`)`) && !line.includes(`](${link.target})`)) continue;
      lines[i] = `- [${link.anchor}](${link.target}) — companion guide.`;
      matched = true;
      break;
    }
    if (!matched) {
      fail(`schema/${article.slug}.json`, `published body cannot resolve live internal link "${link.anchor}" -> ${link.target}`);
    }
    body = lines.join('\n');
  }
  return body;
}

export function loadDraftPackage(options = {}) {
  const ctx = pathsForOptions(options);
  const errors = [];
  const fail = (file, message) => errors.push(`${file}: ${message}`);

  const metaFiles = readdirSync(ctx.metaDir).filter((name) => name.endsWith('.json')).sort();
  if (metaFiles.length !== ctx.expectedCount) {
    fail('drafts/meta', `expected ${ctx.expectedCount} meta files, found ${metaFiles.length}`);
  }

  let previousStatusById = null;
  const previousStatusFile = path.join(ctx.draftsDir, 'status.json');
  if (ctx.enforceStatusHistory && existsSync(previousStatusFile)) {
    try {
      const previous = JSON.parse(readFileSync(previousStatusFile, 'utf8'));
      if (!previous || !Array.isArray(previous.articles)) throw new Error('missing articles array');
      previousStatusById = new Map(previous.articles.map((row) => [row.id, row.status]));
    } catch (error) {
      fail('drafts/status.json', `previous status register is unreadable: ${error.message}`);
    }
  }

  const overrides = options.metaOverrides ?? {};
  const articles = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenSeoTitles = new Set();
  const seenSeoDescriptions = new Set();
  const seenCanonicalPaths = new Set();
  const metaById = new Map();

  for (const metaFile of metaFiles) {
    const file = path.join(ctx.metaDir, metaFile);
    let meta;
    try {
      meta = JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
      fail(metaFile, `invalid JSON: ${error.message}`);
      continue;
    }
    if (overrides[meta.id]) meta = overrides[meta.id];
    metaById.set(meta.id, meta);
    if (previousStatusById) {
      const previous = previousStatusById.get(meta.id);
      if (previous === undefined) {
        if (meta.status !== 'draft') fail(metaFile, `new article must start in "draft" (found "${meta.status}")`);
      } else if (previous !== meta.status && !canTransition(previous, meta.status)) {
        fail(metaFile, `illegal status transition from "${previous}" to "${meta.status}"`);
      } else if (!DRAFT_STATUSES.includes(previous)) {
        fail(metaFile, `previous status register has invalid status "${previous}"`);
      }
    } else if (meta.status !== 'draft' && !options.allowNonDraftInitialState) {
      fail(metaFile, `initial draft package must start in "draft" (found "${meta.status}")`);
    }
    if (seenIds.has(meta.id)) fail(metaFile, `duplicate id ${meta.id}`);
    if (seenSlugs.has(meta.slug)) fail(metaFile, `duplicate slug ${meta.slug}`);
    if (seenCanonicalPaths.has(meta.seo?.canonicalPath)) fail(metaFile, `duplicate canonicalPath ${meta.seo?.canonicalPath}`);
    seenIds.add(meta.id);
    seenSlugs.add(meta.slug);
    seenCanonicalPaths.add(meta.seo?.canonicalPath);
    if (seenSeoTitles.has(meta.seo?.title)) fail(metaFile, `duplicate seo.title: ${meta.seo?.title}`);
    if (seenSeoDescriptions.has(meta.seo?.description)) fail(metaFile, `duplicate seo.description: ${meta.seo?.description}`);
    seenSeoTitles.add(meta.seo?.title);
    seenSeoDescriptions.add(meta.seo?.description);

    const bodyFile = meta.bodyFile ?? `articles/${meta.id}-${meta.slug}.md`;
    const bodyPath = path.join(ctx.draftsDir, bodyFile);
    if (!existsSync(bodyPath)) {
      fail(metaFile, `body file ${bodyFile} does not exist`);
      continue;
    }
    const body = readFileSync(bodyPath, 'utf8').trimEnd();
    validateArticle(meta, body, metaFile, ctx, fail, options);

    const wordCount = countWords(body);
    if (wordCount < 700) fail(metaFile, `article is only ${wordCount} words (floor: 700)`);

    const schema = buildSchema(meta, wordCount);
    if (isPubliclyVisible(meta)) {
      for (const message of validatePublishedSchema(schema, meta, wordCount)) {
        fail(metaFile, `schema invalid: ${message}`);
      }
    }
    const article = {
      ...meta,
      body,
      wordCount,
      readingTimeMinutes: Math.max(1, Math.round(wordCount / 220)),
      schema,
      canonicalUrl: `${SITE}${meta.seo.canonicalPath}`,
      publiclyVisible: isPubliclyVisible(meta),
      indexable: isPubliclyVisible(meta),
      inSitemap: isPubliclyVisible(meta),
    };
    articles.push(article);
  }

  // Slug/canonical collision with existing static guide routes.
  if (existsSync(ctx.staticGuidesDir)) {
    const staticGuideSlugs = new Set(
      readdirSync(ctx.staticGuidesDir)
        .filter((name) => name.endsWith('.astro') && !name.includes('['))
        .map((name) => name.slice(0, -'.astro'.length)),
    );
    for (const article of articles) {
      if (staticGuideSlugs.has(article.slug)) {
        fail(`meta/${article.id}.json`, `slug "${article.slug}" collides with an existing static guide route /guides/${article.slug}/`);
      }
    }
  }
  // Public image path collisions across articles.
  const seenPublicImages = new Set();
  for (const article of articles) {
    if (!article.publicImagePath) continue;
    if (seenPublicImages.has(article.publicImagePath)) {
      fail(`meta/${article.id}.json`, `publicImagePath "${article.publicImagePath}" collides with another article`);
    }
    seenPublicImages.add(article.publicImagePath);
  }

  articles.sort((a, b) => a.id.localeCompare(b.id));
  const articleByCanonical = new Map(articles.map((article) => [article.canonicalUrl, article]));

  const resolveLinkStatus = (article, link) => {
    if (!isPubliclyVisible(article)) return 'planned';
    if (link.type === 'existing') return 'live';
    const target = articleByCanonical.get(`${SITE}${link.target}`);
    return target && isPubliclyVisible(target) ? 'live' : 'withheld';
  };

  // Internal link plan (source metadata stays "planned"; generated status derives
  // from both source and target visibility so no public link points at a draft).
  const outbound = [];
  const inboundByTarget = new Map();
  for (const article of articles) {
    for (const link of article.internalLinks.outbound) {
      const row = {
        fromId: article.id,
        fromSlug: article.slug,
        fromStatus: article.status,
        target: link.target,
        anchor: link.anchor,
        type: link.type,
        status: resolveLinkStatus(article, link),
        reason: link.reason,
      };
      outbound.push(row);
      const current = inboundByTarget.get(link.target) ?? [];
      current.push({ fromId: article.id, fromSlug: article.slug, anchor: link.anchor });
      inboundByTarget.set(link.target, current);
    }
  }
  const anyPublished = articles.some((article) => isPubliclyVisible(article));
  const internalLinks = {
    generatedAt: VERIFIED_ON,
    policy: anyPublished ? PUBLISHED_INTERNAL_LINKS_POLICY : OLD_INTERNAL_LINKS_POLICY,
    outboundCount: outbound.length,
    draftToDraftCount: outbound.filter((row) => row.type === 'draft').length,
    draftToExistingCount: outbound.filter((row) => row.type === 'existing').length,
    outbound,
    inbound: [...inboundByTarget.entries()]
      .map(([target, links]) => ({ target, count: links.length, links }))
      .sort((a, b) => a.target.localeCompare(b.target)),
  };

  // Public manifest: only articles that pass the shared publication gate.
  const publicArticles = [];
  for (const article of articles) {
    if (!isPubliclyVisible(article)) continue;
    let schemaErrors = validatePublishedSchema(article.schema, article, article.wordCount);
    for (const message of schemaErrors) fail(`meta/${article.id}.json`, `published schema invalid: ${message}`);
    const publicBody = buildPublicBody(article, articleByCanonical, resolveLinkStatus, fail);
    publicArticles.push({
      id: article.id,
      slug: article.slug,
      title: article.title,
      seo: article.seo,
      excerpt: article.excerpt,
      category: article.category,
      tags: article.tags,
      author: article.author,
      dateCreated: article.dateCreated,
      dateModified: article.dateModified ?? null,
      publishedAt: article.publishedAt,
      lastVerified: article.lastVerified,
      lastVerifiedLabel: article.lastVerifiedLabel,
      featuredImageAlt: article.featuredImageAlt,
      publicImagePath: article.publicImagePath,
      imageUrl: `${SITE}${article.publicImagePath}`,
      canonicalUrl: article.canonicalUrl,
      wordCount: article.wordCount,
      readingTimeMinutes: article.readingTimeMinutes,
      status: article.status,
      humanReviewed: article.humanReviewed,
      reviewStatus: article.reviewStatus,
      reviewedBy: article.reviewedBy,
      reviewedAt: article.reviewedAt,
      reviewSource: article.reviewSource ?? null,
      reviewTime: article.reviewTime ?? null,
      schema: article.schema,
      body: publicBody,
    });
  }
  const publicManifest = {
    generatedAt: VERIFIED_ON,
    count: publicArticles.length,
    articles: publicArticles,
  };

  const countByStatus = Object.fromEntries(DRAFT_STATUSES.map((state) => [state, articles.filter((article) => article.status === state).length]));
  const allDraft = countByStatus.draft === articles.length;
  const allHumanReviewed = articles.every((article) => article.humanReviewed === true);

  const contentIndex = {
    generatedAt: VERIFIED_ON,
    count: articles.length,
    status: allDraft ? 'draft' : 'mixed',
    humanReviewed: allHumanReviewed,
    counts: countByStatus,
    policy: 'Articles are stored outside src/pages and public, are not built into dist, and are served only by the authenticated preview API. An article becomes publicly visible only after status === "published" and the shared human-review publication gate is met.',
    articles: articles.map((article) => ({
      id: article.id,
      slug: article.slug,
      title: article.title,
      seo: article.seo,
      excerpt: article.excerpt,
      featuredImage: article.featuredImage,
      featuredImageAlt: article.featuredImageAlt,
      canonicalUrl: article.canonicalUrl,
      status: article.status,
      humanReviewed: article.humanReviewed,
      reviewStatus: article.reviewStatus,
      category: article.category,
      tags: article.tags,
      author: article.author,
      dateCreated: article.dateCreated,
      lastVerified: article.lastVerified,
      lastVerifiedLabel: article.lastVerifiedLabel,
      wordCount: article.wordCount,
      readingTimeMinutes: article.readingTimeMinutes,
      sourceCount: article.sources.length,
      factCount: article.factAudit.length,
      outboundLinkCount: article.internalLinks.outbound.length,
      plannedInboundCount: article.internalLinks.plannedInbound.length,
      bodyFile: article.bodyFile ?? `articles/${article.id}-${article.slug}.md`,
      metaFile: `meta/${article.id}.json`,
      schemaFile: `schema/${article.slug}.json`,
    })),
  };

  const sources = {
    generatedAt: VERIFIED_ON,
    count: 0,
    uniqueUrls: 0,
    entries: [],
  };
  const urlSet = new Set();
  for (const article of articles) {
    for (const source of article.sources) {
      urlSet.add(source.url);
      sources.entries.push({
        articleId: article.id,
        articleSlug: article.slug,
        ...source,
      });
    }
  }
  sources.count = sources.entries.length;
  sources.uniqueUrls = urlSet.size;

  const factTypesCovered = [...new Set(articles.flatMap((article) => article.factAudit.map((fact) => fact.factType)))].sort();
  const factAudit = {
    generatedAt: VERIFIED_ON,
    verifiedOn: VERIFIED_ON,
    verifiedLabel: VERIFIED_LABEL,
    count: 0,
    factTypes: FACT_TYPES,
    factTypesCovered,
    entries: [],
  };
  for (const article of articles) {
    for (const fact of article.factAudit) {
      const source = article.sources.find((item) => item.id === fact.sourceId);
      factAudit.entries.push({
        articleId: article.id,
        articleSlug: article.slug,
        ...fact,
        sourceTitle: source?.title,
        sourceUrl: fact.sourceUrl ?? source?.url,
        publisher: source?.publisher,
      });
    }
  }
  factAudit.count = factAudit.entries.length;

  const status = {
    generatedAt: VERIFIED_ON,
    policy: 'Drafts are private by storage and by authenticated preview. noindex is defense in depth, not access control. Lifecycle: draft -> in_review -> approved -> published; no record may be approved without a recorded human review, and no record is public unless status === "published" and the shared publication gate passes.',
    reviewStatusByState: REVIEW_STATUS_BY_STATE,
    counts: {
      total: articles.length,
      ...countByStatus,
    },
    articles: articles.map((article) => ({
      id: article.id,
      slug: article.slug,
      status: article.status,
      humanReviewed: article.humanReviewed,
      reviewStatus: article.reviewStatus,
      reviewedBy: article.reviewedBy ?? null,
      reviewedAt: article.reviewedAt ?? null,
      reviewSource: article.reviewSource ?? null,
      reviewTime: article.reviewTime ?? null,
      publiclyVisible: isPubliclyVisible(article),
      indexable: isPubliclyVisible(article),
      inSitemap: isPubliclyVisible(article),
      publishedAt: article.publishedAt ?? null,
    })),
  };

  return {
    ctx,
    errors,
    articles,
    metaById,
    countByStatus,
    allDraft,
    allHumanReviewed,
    publicArticles,
    publicManifest,
    contentIndex,
    sources,
    factAudit,
    internalLinks,
    status,
    factTypesCovered,
    resolveLinkStatus,
  };
}

function syncPublicImages(ctx, publicArticles) {
  const targetDir = path.join(ctx.publicDir, 'images', 'guides', 'content-growth');
  const targetRoot = `${path.resolve(targetDir)}${path.sep}`;
  const expected = new Map();
  for (const article of publicArticles) {
    const basename = path.basename(article.publicImagePath);
    if (article.publicImagePath !== `${PUBLIC_GUIDE_IMAGE_PREFIX}${basename}`) {
      throw new Error(`invalid public image path for ${article.slug}`);
    }
    if (!/^[a-z0-9-]+\.svg$/.test(basename)) throw new Error(`invalid public image filename for ${article.slug}`);
    const source = path.resolve(ctx.root, findDraftFeaturedImage(ctx, article));
    const target = path.resolve(ctx.publicDir, article.publicImagePath.replace(/^\//, ''));
    if (!target.startsWith(targetRoot)) throw new Error(`public image target escapes content-growth: ${article.publicImagePath}`);
    if (!existsSync(source)) throw new Error(`missing draft image for published article ${article.slug}: ${source}`);
    expected.set(target, source);
  }

  if (existsSync(targetDir)) {
    if (!statSync(targetDir).isDirectory()) throw new Error('public content-growth image path is not a directory');
    for (const entry of readdirSync(targetDir, { withFileTypes: true })) {
      const full = path.join(targetDir, entry.name);
      if (entry.isDirectory() || entry.isSymbolicLink()) {
        throw new Error(`unexpected entry in public content-growth image directory: ${entry.name}`);
      }
      if (!expected.has(full)) unlinkSync(full);
    }
  }
  for (const [target, source] of expected.entries()) {
    mkdirSync(targetDir, { recursive: true });
    writeFileSync(target, readFileSync(source));
  }
  if (existsSync(targetDir) && readdirSync(targetDir).length === 0) rmdirSync(targetDir);
}

function findDraftFeaturedImage(ctx, article) {
  // publicArticles intentionally omit the private draft path so the public
  // manifest never carries it. Recover the matching draft asset by article id.
  const meta = JSON.parse(readFileSync(path.join(ctx.metaDir, `${article.id}.json`), 'utf8'));
  return meta.featuredImage;
}

export function buildDraftPackage(options = {}) {
  const loaded = loadDraftPackage(options);
  if (loaded.errors.length) throw new DraftPackageError(loaded.errors);
  const { ctx, articles, sources, factAudit, internalLinks, publicArticles, publicManifest } = loaded;

  // 1. Per-article schema files
  mkdirSync(ctx.schemaDir, { recursive: true });
  for (const article of articles) {
    writeJson(path.join(ctx.schemaDir, `${article.slug}.json`), article.schema);
  }

  // 2. Generated private registers
  writeJson(path.join(ctx.draftsDir, 'content-index.json'), loaded.contentIndex);
  writeJson(path.join(ctx.draftsDir, 'sources.json'), sources);
  writeJson(path.join(ctx.draftsDir, 'fact-audit.json'), factAudit);
  writeJson(path.join(ctx.draftsDir, 'internal-links.json'), internalLinks);
  writeJson(path.join(ctx.draftsDir, 'status.json'), loaded.status);
  writeJson(path.join(ctx.draftsDir, 'drafts-bundle.json'), {
    generatedAt: VERIFIED_ON,
    count: articles.length,
    articles,
  });

  // 3. Public publication outputs. Only articles passing the shared gate are
  // emitted; retracted/draft articles disappear on the next sync.
  writeJson(ctx.publicGuidesFile, publicManifest);
  syncPublicImages(ctx, publicArticles);

  return {
    ...loaded,
    summary: {
      drafts: articles.length,
      sourceEntries: sources.entries.length,
      uniqueUrls: sources.uniqueUrls,
      factEntries: factAudit.entries.length,
      outboundLinks: internalLinks.outboundCount,
      publicArticles: publicArticles.length,
      factTypesCovered: loaded.factTypesCovered,
    },
  };
}

// Used by the transition workflow to validate a candidate state before writing
// meta, and by tests to simulate transitions without touching the real drafts.
export function validateCandidatePackage(options) {
  const loaded = loadDraftPackage(options);
  return loaded.errors;
}
