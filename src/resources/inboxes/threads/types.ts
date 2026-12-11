import type { ThreadResponse } from '../../threads/types.js';

export interface ThreadsQuery {
  /** The cursor to retrieve the next page of results */
  cursor?: string;
  /** The maximum number of results to return, from 1 to 30. Defaults to 30. */
  limit?: number;
  /** Comma-separated labels to filter by (AND logic). Threads with spam/trash are excluded by default unless explicitly requested via ?labels=spam or ?labels=trash. */
  labels?: string;
}

/** A single item from ThreadsResponse. */
export interface ThreadsResponseItem extends ThreadResponse {}
