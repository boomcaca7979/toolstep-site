#!/usr/bin/env node
/**
 * Controlled article state transition CLI.
 *
 * Usage:
 *   node scripts/draft-workflow.mjs <id> <draft|in_review|approved|published>
 *        [--reviewer "Name"] [--reviewed-at YYYY-MM-DD]
 *        [--review-source "Source"] [--review-time ISO-DATETIME]
 *        [--published-at YYYY-MM-DD]
 *        [--root <dir>] [--expected-count <n>]
 *
 * Everything goes through the shared state machine and full package validation.
 * reviewer is a recorded name string, not an authenticated identity.
 *
 * Only run this against real articles with an explicit, recorded approval
 * (reviewer, date, source and time) that matches the transition being made.
 */
import { DRAFT_STATUSES } from '../src/lib/drafts/status.js';
import { DraftPackageError } from './lib/draft-package.mjs';
import { transitionDraft } from './lib/draft-workflow.mjs';

function parseArgs(argv) {
  const positional = [];
  const options = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--reviewer') options.reviewedBy = argv[++i];
    else if (arg === '--reviewed-at') options.reviewedAt = argv[++i];
    else if (arg === '--review-source') options.reviewSource = argv[++i];
    else if (arg === '--review-time') options.reviewTime = argv[++i];
    else if (arg === '--published-at') options.publishedAt = argv[++i];
    else if (arg === '--root') options.root = argv[++i];
    else if (arg === '--drafts-dir') options.draftsDir = argv[++i];
    else if (arg === '--public-dir') options.publicDir = argv[++i];
    else if (arg === '--public-guides-file') options.publicGuidesFile = argv[++i];
    else if (arg === '--expected-count') options.expectedCount = argv[++i];
    else if (arg.startsWith('--')) throw new Error(`unknown_option:${arg}`);
    else positional.push(arg);
  }
  return { positional, options };
}

try {
  const { positional, options } = parseArgs(process.argv.slice(2));
  const [id, to] = positional;
  if (!id || !to) {
    console.error('Usage: node scripts/draft-workflow.mjs <id> <draft|in_review|approved|published> [--reviewer "Name"] [--reviewed-at YYYY-MM-DD] [--review-source "Source"] [--review-time ISO-DATETIME] [--published-at YYYY-MM-DD]');
    console.error(`Valid target statuses: ${DRAFT_STATUSES.join(', ')}`);
    process.exit(2);
  }
  if (options.expectedCount === undefined && process.env.TOOLSTEP_EXPECTED_COUNT) {
    options.expectedCount = process.env.TOOLSTEP_EXPECTED_COUNT;
  }
  const result = transitionDraft({ id, to, ...options });
  console.log(`Draft ${result.id} transitioned: ${result.from} -> ${result.to}`);
  console.log(`Draft package rebuilt: ${result.summary.drafts} drafts, ${result.summary.publicArticles} published article(s).`);
} catch (error) {
  if (error instanceof DraftPackageError) {
    console.error(`Transition rejected with ${error.errors.length} validation error(s):`);
    for (const message of error.errors) console.error(`  - ${message}`);
  } else {
    console.error(`Transition rejected: ${error.message}`);
  }
  process.exit(1);
}
