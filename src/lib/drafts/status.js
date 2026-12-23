// Publication-state rules for the private draft package.
//
// Publication lifecycle:
//   draft -> in_review -> approved -> published
//   in_review -> draft (changes requested)
//   approved -> in_review (review withdrawn)
//   published -> approved (unpublished)
//
// Two independent facts must both be true before a draft is allowed to be
// publicly visible, and the same gate governs assertPublishable:
//   1. its status has reached "approved" or "published", and
//   2. a human editor has signed off with a review record
//      (humanReviewed === true, reviewedBy, reviewedAt).
//
// A draft that is merely "approved" is not public. A record that was flipped
// to "published" without human review is not public. A record that claims
// humanReviewed === true without a reviewer and review date is invalid.
//
// This module only checks recorded facts. reviewedBy is an editor-supplied
// string in the draft metadata register; it is NOT an authenticated identity,
// SSO subject, or cryptographic signature. Passing this gate proves only that
// the state record is complete and internally consistent, not that the named
// person performed a review. The reviewer name and date must come from actual
// human editorial work, never from automation or a placeholder.

export const DRAFT_STATUSES = ['draft', 'in_review', 'approved', 'published'];

export const ALLOWED_TRANSITIONS = Object.freeze({
	draft: ['in_review'],
	in_review: ['draft', 'approved'],
	approved: ['in_review', 'published'],
	published: ['approved'],
});

export const REVIEW_STATUS_BY_STATE = Object.freeze({
	draft: 'pending_human_editorial_review',
	in_review: 'human_editorial_review_in_progress',
	approved: 'human_editorial_review_approved',
	published: 'published_after_human_review',
});

export const ROBOTS_BY_STATE = Object.freeze({
	draft: 'noindex, nofollow',
	in_review: 'noindex, nofollow',
	approved: 'noindex, nofollow',
	published: 'index, follow',
});

export const PUBLIC_IMAGE_PREFIX = '/images/guides/content-growth/';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATETIME = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/;
const PLACEHOLDER_REVIEWER = /^(unknown|tbd|n\/?a|placeholder|none|test|toolstep|reviewer|admin|editor|system|automation|automated|ai|bot|example)$/i;
const DRAFT_IMAGE_PREFIX = 'drafts/assets/images/';

// Strict ISO calendar date: format, real month/day, and no hidden rollover.
export function isValidIsoDate(value) {
	if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
	const [year, month, day] = value.split('-').map(Number);
	if (year < 2000 || year > 2100) return false;
	const date = new Date(Date.UTC(year, month - 1, day));
	return (
		date.getUTCFullYear() === year &&
		date.getUTCMonth() === month - 1 &&
		date.getUTCDate() === day
	);
}

// ISO 8601 date-time with an explicit timezone. Used only for the recorded
// approval time (reviewTime), which supplements the date-only reviewedAt.
export function isValidIsoDateTime(value) {
	if (typeof value !== 'string') return false;
	const match = ISO_DATETIME.exec(value);
	if (!match) return false;
	const [, datePart, hour, minute, second, zone] = match;
	if (!isValidIsoDate(datePart)) return false;
	if (Number(hour) > 23 || Number(minute) > 59 || Number(second) > 59) return false;
	if (zone !== 'Z') {
		const [offsetHour, offsetMinute] = zone.slice(1).split(':').map(Number);
		if (offsetHour > 14 || offsetMinute > 59) return false;
	}
	return !Number.isNaN(Date.parse(value));
}

// A truthful, human-readable approval source (for example an explicit Owner
// authorization). It is evidence metadata, not an authenticated identity.
export function isValidReviewSource(value) {
	if (typeof value !== 'string') return false;
	if (value !== value.trim()) return false;
	if (/[\u0000-\u001f\u007f]/.test(value)) return false;
	if (value.length < 2 || value.length > 160) return false;
	return !PLACEHOLDER_REVIEWER.test(value);
}

export function isRealReviewer(value) {
	if (typeof value !== 'string') return false;
	if (value !== value.trim()) return false;
	if (/[\u0000-\u001f\u007f]/.test(value)) return false;
	const name = value.trim();
	if (name.length < 2 || name.length > 100) return false;
	return !PLACEHOLDER_REVIEWER.test(name);
}

export function hasHumanReviewRecord(article) {
	if (!article || article.humanReviewed !== true) return false;
	return isRealReviewer(article.reviewedBy) && isValidIsoDate(article.reviewedAt);
}

export function canTransition(fromStatus, toStatus) {
	if (!DRAFT_STATUSES.includes(fromStatus) || !DRAFT_STATUSES.includes(toStatus)) return false;
	return ALLOWED_TRANSITIONS[fromStatus].includes(toStatus);
}

// Shared publication gate. Both isPubliclyVisible and assertPublishable use
// this exact predicate: status must be approved/published, a human review
// record must exist, and a published record must carry a publication date on
// or after the review date.
export function meetsPublicationGate(article) {
	if (!article) return false;
	if (article.status !== 'approved' && article.status !== 'published') return false;
	if (!hasHumanReviewRecord(article)) return false;
	if (article.status === 'published') {
		if (!isValidIsoDate(article.publishedAt)) return false;
		if (article.publishedAt < article.reviewedAt) return false;
	}
	return true;
}

export function isPubliclyVisible(article) {
	return Boolean(
		article &&
			article.status === 'published' &&
			article.reviewStatus === REVIEW_STATUS_BY_STATE.published &&
			meetsPublicationGate(article),
	);
}

export function isPreviewable(article) {
	return Boolean(article && typeof article.slug === 'string' && typeof article.body === 'string');
}

export function publicImagePathForDraft(article) {
	if (!article || typeof article.featuredImage !== 'string') return null;
	if (!article.featuredImage.startsWith(DRAFT_IMAGE_PREFIX)) return null;
	if (!article.featuredImage.endsWith('.svg')) return null;
	const basename = article.featuredImage.split('/').pop();
	if (!/^[a-z0-9-]+\.svg$/.test(basename)) return null;
	return `${PUBLIC_IMAGE_PREFIX}${basename}`;
}

export function assertPublishable(article) {
	if (!article) throw new Error('draft_not_found');
	if (article.status !== 'approved' && article.status !== 'published') {
		throw new Error(`draft_status_not_approved:${article.status}`);
	}
	if (article.humanReviewed !== true) {
		throw new Error('draft_not_human_reviewed');
	}
	if (!hasHumanReviewRecord(article)) {
		throw new Error('draft_review_record_missing');
	}
	if (article.status === 'published' && !isValidIsoDate(article.publishedAt)) {
		throw new Error('draft_published_at_missing');
	}
	if (article.status === 'published' && article.publishedAt < article.reviewedAt) {
		throw new Error('draft_published_before_review');
	}
	// Full record consistency: reviewStatus, placeholder fields, date order.
	const errors = validateStatusRecord(article).filter((message) => message !== 'article does not meet the shared publication gate');
	if (errors.length) {
		throw new Error(`draft_status_record_invalid:${errors.join('; ')}`);
	}
	return true;
}

// Gate for anything that is actually emitted as a public page or public index
// entry. Being "approved" is not enough: the record must be published AND pass
// the shared publication gate AND validate as a complete state record.
export function assertPubliclyVisible(article) {
	if (!article) throw new Error('draft_not_found');
	if (article.status !== 'published') {
		throw new Error(`draft_not_published:${article.status}`);
	}
	assertPublishable(article);
	if (!isPubliclyVisible(article)) {
		throw new Error('draft_not_publicly_visible');
	}
	return true;
}

// Returns human-readable state-consistency errors; empty array means valid.
// Used by the draft package builder and publication workflow so legal future
// states are accepted instead of being blocked by a hard-coded "must be draft"
// check.
export function validateStatusRecord(article) {
	const errors = [];
	if (!article || typeof article !== 'object') return ['article metadata is missing'];

	if (!DRAFT_STATUSES.includes(article.status)) {
		errors.push(`status "${article.status}" is not one of ${DRAFT_STATUSES.join(', ')}`);
		return errors;
	}

	const expectedReviewStatus = REVIEW_STATUS_BY_STATE[article.status];
	if (article.reviewStatus !== expectedReviewStatus) {
		errors.push(`reviewStatus must be "${expectedReviewStatus}" when status is "${article.status}"`);
	}

	const hasCreated = isValidIsoDate(article.dateCreated);

	if (article.status === 'draft' || article.status === 'in_review') {
		if (article.humanReviewed !== false) {
			errors.push(`humanReviewed must be false while status is "${article.status}" — only a recorded human editorial review may set it to true`);
		}
		if (article.reviewedBy != null || article.reviewedAt != null) {
			errors.push(`reviewedBy/reviewedAt must be empty while status is "${article.status}" — no review has been approved yet`);
		}
		if (article.reviewSource != null || article.reviewTime != null) {
			errors.push(`reviewSource/reviewTime must be empty while status is "${article.status}" — no review has been approved yet`);
		}
	} else {
		if (article.humanReviewed !== true) {
			errors.push(`humanReviewed must be true when status is "${article.status}" — a record cannot be approved or published without human review`);
		}
		if (!isRealReviewer(article.reviewedBy)) {
			errors.push(`reviewedBy must identify the human editor who reviewed this article when status is "${article.status}" (placeholder names are rejected; this is a recorded string, not an authenticated identity)`);
		}
		if (!isValidIsoDate(article.reviewedAt)) {
			errors.push(`reviewedAt must be a real ISO date (YYYY-MM-DD) when status is "${article.status}"`);
		} else if (hasCreated && article.reviewedAt < article.dateCreated) {
			errors.push('reviewedAt cannot be earlier than dateCreated');
		}
		if (article.reviewSource != null && !isValidReviewSource(article.reviewSource)) {
			errors.push('reviewSource must truthfully describe the approval source (placeholder values are rejected)');
		}
		if (article.reviewTime != null) {
			if (!isValidIsoDateTime(article.reviewTime)) {
				errors.push('reviewTime must be an ISO 8601 date-time with timezone');
			} else if (isValidIsoDate(article.reviewedAt) && article.reviewTime.slice(0, 10) !== article.reviewedAt) {
				errors.push('reviewTime date must match reviewedAt');
			}
		}
		if (article.status === 'approved' && article.publishedAt != null) {
			errors.push('publishedAt must be empty while status is "approved"');
		}
		if (article.status === 'published') {
			if (!isValidIsoDate(article.publishedAt)) {
				errors.push('publishedAt must be a real ISO date when status is "published"');
			} else {
				if (isValidIsoDate(article.reviewedAt) && article.publishedAt < article.reviewedAt) {
					errors.push('publishedAt cannot be earlier than reviewedAt');
				}
				if (hasCreated && article.publishedAt < article.dateCreated) {
					errors.push('publishedAt cannot be earlier than dateCreated');
				}
			}
		}
		if (!meetsPublicationGate(article)) {
			errors.push('article does not meet the shared publication gate');
		}
	}

	if (article.status === 'draft' && article.publishedAt != null) {
		errors.push('publishedAt must be empty while status is "draft"');
	}

	if (article.status === 'in_review' && article.publishedAt != null) {
		errors.push('publishedAt must be empty while status is "in_review"');
	}

	if (article.dateModified != null) {
		if (!isValidIsoDate(article.dateModified)) {
			errors.push('dateModified must be a real ISO date');
		} else if (hasCreated && article.dateModified < article.dateCreated) {
			errors.push('dateModified cannot be earlier than dateCreated');
		} else if (article.status === 'published' && isValidIsoDate(article.publishedAt) && article.dateModified < article.publishedAt) {
			errors.push('dateModified cannot be earlier than publishedAt');
		}
	}

	return errors;
}

function requireReviewInput(options) {
	const reviewedBy = typeof options.reviewedBy === 'string' ? options.reviewedBy.trim() : options.reviewedBy;
	const reviewedAt = options.reviewedAt;
	if (!isRealReviewer(reviewedBy)) throw new Error('draft_review_record_missing');
	if (!isValidIsoDate(reviewedAt)) throw new Error('draft_review_date_invalid');
	let reviewSource = null;
	let reviewTime = null;
	if (options.reviewSource != null) {
		reviewSource = typeof options.reviewSource === 'string' ? options.reviewSource.trim() : options.reviewSource;
		if (!isValidReviewSource(reviewSource)) throw new Error('draft_review_source_invalid');
	}
	if (options.reviewTime != null) {
		reviewTime = options.reviewTime;
		if (!isValidIsoDateTime(reviewTime)) throw new Error('draft_review_time_invalid');
		if (reviewTime.slice(0, 10) !== reviewedAt) throw new Error('draft_review_time_date_mismatch');
	}
	return { reviewedBy, reviewedAt, reviewSource, reviewTime };
}

// Single controlled state-transition function. Callers must use this rather
// than editing status fields by hand: it enforces ALLOWED_TRANSITIONS, clears
// stale review/publication fields, keeps seo.robots and publicImagePath in step
// with the state, and validates the resulting record before returning it.
export function applyStatusTransition(article, targetStatus, options = {}) {
	if (!article || typeof article !== 'object') throw new Error('draft_not_found');
	const fromStatus = article.status;
	if (!canTransition(fromStatus, targetStatus)) {
		throw new Error(`illegal_status_transition:${fromStatus}->${targetStatus}`);
	}
	const currentErrors = validateStatusRecord(article);
	if (currentErrors.length) {
		throw new Error(`invalid_current_status_record:${currentErrors.join('; ')}`);
	}

	const next = { ...article, seo: { ...(article.seo ?? {}) } };
	const clearReview = () => {
		next.humanReviewed = false;
		next.reviewedBy = null;
		next.reviewedAt = null;
		next.reviewSource = null;
		next.reviewTime = null;
		next.publishedAt = null;
		next.publicImagePath = null;
		next.seo.robots = ROBOTS_BY_STATE[targetStatus];
	};

	if (targetStatus === 'draft') {
		if (options.reviewedBy != null || options.reviewedAt != null || options.reviewSource != null || options.reviewTime != null || options.publishedAt != null) {
			throw new Error('review_or_publish_fields_unexpected');
		}
		clearReview();
		next.status = 'draft';
		next.reviewStatus = REVIEW_STATUS_BY_STATE.draft;
		next.dateModified = next.dateModified ?? null;
	} else if (targetStatus === 'in_review') {
		if (options.reviewedBy != null || options.reviewedAt != null || options.reviewSource != null || options.reviewTime != null || options.publishedAt != null) {
			throw new Error('review_or_publish_fields_unexpected');
		}
		clearReview();
		next.status = 'in_review';
		next.reviewStatus = REVIEW_STATUS_BY_STATE.in_review;
	} else if (targetStatus === 'approved') {
		if (options.publishedAt != null) throw new Error('draft_published_at_unexpected');
		let reviewedBy;
		let reviewedAt;
		let reviewSource = null;
		let reviewTime = null;
		if (article.status === 'published') {
			// Unpublishing keeps the recorded human review and only clears the
			// publication fields; the reviewer may not be swapped on retraction.
			if (!hasHumanReviewRecord(article)) throw new Error('draft_review_record_missing');
			if (options.reviewedBy != null && options.reviewedBy !== article.reviewedBy) throw new Error('draft_review_record_immutable');
			if (options.reviewedAt != null && options.reviewedAt !== article.reviewedAt) throw new Error('draft_review_record_immutable');
			if (options.reviewSource != null && options.reviewSource !== article.reviewSource) throw new Error('draft_review_record_immutable');
			if (options.reviewTime != null && options.reviewTime !== article.reviewTime) throw new Error('draft_review_record_immutable');
			reviewedBy = article.reviewedBy;
			reviewedAt = article.reviewedAt;
			reviewSource = article.reviewSource ?? null;
			reviewTime = article.reviewTime ?? null;
		} else {
			({ reviewedBy, reviewedAt, reviewSource, reviewTime } = requireReviewInput(options));
		}
		next.status = 'approved';
		next.reviewStatus = REVIEW_STATUS_BY_STATE.approved;
		next.humanReviewed = true;
		next.reviewedBy = reviewedBy;
		next.reviewedAt = reviewedAt;
		next.reviewSource = reviewSource;
		next.reviewTime = reviewTime;
		next.publishedAt = null;
		next.publicImagePath = null;
		next.seo.robots = ROBOTS_BY_STATE.approved;
	} else if (targetStatus === 'published') {
		// Only an already approved record with a complete human review can publish.
		if (!meetsPublicationGate(article) || article.status !== 'approved') {
			throw new Error('draft_not_approved_for_publication');
		}
		if (options.reviewedBy !== undefined && options.reviewedBy !== article.reviewedBy) {
			throw new Error('draft_review_record_immutable');
		}
		if (options.reviewedAt !== undefined && options.reviewedAt !== article.reviewedAt) {
			throw new Error('draft_review_record_immutable');
		}
		if (options.reviewSource !== undefined && options.reviewSource !== article.reviewSource) {
			throw new Error('draft_review_record_immutable');
		}
		if (options.reviewTime !== undefined && options.reviewTime !== article.reviewTime) {
			throw new Error('draft_review_record_immutable');
		}
		if (!isValidIsoDate(options.publishedAt)) throw new Error('draft_published_at_missing');
		if (options.publishedAt < article.reviewedAt) throw new Error('draft_published_before_review');
		if (isValidIsoDate(article.dateCreated) && options.publishedAt < article.dateCreated) {
			throw new Error('draft_published_before_created');
		}
		const imagePath = publicImagePathForDraft(article);
		if (!imagePath) throw new Error('draft_public_image_path_invalid');
		next.status = 'published';
		next.reviewStatus = REVIEW_STATUS_BY_STATE.published;
		next.humanReviewed = true;
		next.publishedAt = options.publishedAt;
		next.publicImagePath = imagePath;
		next.seo.robots = ROBOTS_BY_STATE.published;
	}

	const errors = validateStatusRecord(next);
	if (errors.length) {
		throw new Error(`invalid_status_transition_result:${errors.join('; ')}`);
	}
	return next;
}

export function statusLabel(article) {
	// "published" and "approved" are labels for states that passed the gate.
	// A record marked published without human review is still a draft.
	if (isPubliclyVisible(article)) return 'published';
	if (article?.status === 'approved' && meetsPublicationGate(article)) return 'approved';
	if (article?.status === 'in_review' && article?.humanReviewed === false) return 'in_review';
	return 'draft';
}
