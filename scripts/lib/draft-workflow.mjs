// Controlled draft state transitions. This is the only supported entry point
// for changing an article's publication state: it applies the shared
// applyStatusTransition rules, validates the whole package in memory, writes
// meta atomically, and regenerates private registers + public publication
// outputs. There is no direct "flip status" shortcut.
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { applyStatusTransition, DRAFT_STATUSES } from '../../src/lib/drafts/status.js';
import { buildDraftPackage, DraftPackageError, loadDraftPackage, pathsForOptions } from './draft-package.mjs';

export function transitionDraft({ id, to, reviewedBy, reviewedAt, reviewSource, reviewTime, publishedAt, ...packageOptions }) {
  if (typeof id !== 'string' || !/^\d{2}$/.test(id)) throw new Error('draft_id_invalid');
  if (!DRAFT_STATUSES.includes(to)) throw new Error(`draft_status_invalid:${to}`);
  const ctx = pathsForOptions(packageOptions);
  const metaFile = path.join(ctx.metaDir, `${id}.json`);
  const originalText = readFileSync(metaFile, 'utf8');
  const meta = JSON.parse(originalText);
  const candidate = applyStatusTransition(meta, to, { reviewedBy, reviewedAt, reviewSource, reviewTime, publishedAt });

  // Validate the candidate in the context of the whole package before touching
  // disk, so an invalid article/source/schema/image state cannot be persisted.
  const preview = loadDraftPackage({ ...packageOptions, metaOverrides: { [id]: candidate } });
  if (preview.errors.length) throw new DraftPackageError(preview.errors);

  const tmpFile = `${metaFile}.transition-tmp`;
  try {
    writeFileSync(tmpFile, `${JSON.stringify(candidate, null, 2)}\n`);
    renameSync(tmpFile, metaFile);
    const built = buildDraftPackage(packageOptions);
    return {
      id,
      from: meta.status,
      to: candidate.status,
      meta: candidate,
      summary: built.summary,
    };
  } catch (error) {
    // Restore the previous meta and regenerate derived files if a later write
    // step fails, keeping the package consistent.
    try {
      writeFileSync(metaFile, originalText);
      buildDraftPackage(packageOptions);
    } catch {
      // Surface the original error; the caller can re-run the builder.
    }
    throw error;
  }
}
