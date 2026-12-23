#!/usr/bin/env node
/**
 * Build the private draft content package and the public publication manifest.
 *
 * Inputs (all private, outside src/pages and public):
 *   drafts/meta/<id>.json        metadata, SEO, sources, fact audit, internal links
 *   drafts/articles/<id>-*.md    article body (Markdown, starts with "# Title")
 *
 * Outputs (derived; never copied into dist/ or public/):
 *   drafts/content-index.json    one row per draft + status
 *   drafts/sources.json          flattened source register
 *   drafts/fact-audit.json       flattened dynamic-fact register
 *   drafts/internal-links.json   internal link matrix with derived live/planned/withheld status
 *   drafts/status.json           draft vs published status register
 *   drafts/schema/<slug>.json    JSON-LD (BlogPosting + BreadcrumbList)
 *   drafts/drafts-bundle.json    full draft bodies for the authenticated preview API
 *   src/data/published-guides.json  public-only manifest of articles that pass the publish gate
 *   public/images/guides/content-growth/*.svg  public images for published articles only
 *
 * Validation is shared with scripts/lib/draft-package.mjs so build, workflow
 * transition and page generation all use the same publication gate. The script
 * fails loudly on missing/contradictory metadata. Run it after editing any
 * draft, or use scripts/draft-workflow.mjs for controlled state transitions.
 */
import { buildDraftPackage, DraftPackageError } from './lib/draft-package.mjs';

try {
  const built = buildDraftPackage({
    root: process.env.TOOLSTEP_ROOT,
    draftsDir: process.env.TOOLSTEP_DRAFTS_DIR,
    publicDir: process.env.TOOLSTEP_PUBLIC_DIR,
    publicGuidesFile: process.env.TOOLSTEP_PUBLIC_GUIDES_FILE,
    expectedCount: process.env.TOOLSTEP_EXPECTED_COUNT,
  });
  const { summary } = built;
  console.log(`Draft package built: ${summary.drafts} drafts, ${summary.sourceEntries} source entries (${summary.uniqueUrls} unique URLs), ${summary.factEntries} fact-audit entries, ${summary.outboundLinks} outbound links.`);
  console.log(`Fact types covered: ${summary.factTypesCovered.join(', ')}`);
  console.log(`Public guides manifest: ${summary.publicArticles} published article(s).`);
} catch (error) {
  if (error instanceof DraftPackageError) {
    console.error(`Draft index build failed with ${error.errors.length} error(s):`);
    for (const message of error.errors) console.error(`  - ${message}`);
    process.exit(1);
  }
  throw error;
}
