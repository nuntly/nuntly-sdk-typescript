import type {
  ContactImportFile,
  ContactImportInitiator,
  ContactImportRows,
  ContactImportSegment,
  ContactImportStatus,
  ContactImportTopic,
} from '../../shared/types.js';

export interface ContactImportResponse {
  /** The id of the contact import. */
  id: string;
  /** The lifecycle state of the import. */
  status: ContactImportStatus | (string & {});
  /** Why the import failed. */
  failureReason: 'invalid_format' | 'file_too_large' | 'processing_timeout' | (string & {}) | null;
  /** What to do with a row whose address matches an existing contact: update it (upsert) or leave it unchanged (skip). */
  onConflict: 'upsert' | 'skip' | (string & {});
  /** The file format. */
  format: 'csv';
  /** The size of the file you will upload, in bytes, at most 20971520. The upload accepts no larger file. */
  declaredFileSize: number | null;
  /** Maps a header of the file to its target. Headers are compared after removing surrounding whitespace, letter case significant. Exactly one header maps to the email. Unmapped columns are ignored. */
  columnMapping: Record<
    string,
    { type: 'email' } | { type: 'unsubscribed' } | { type: 'property'; name: string }
  > | null;
  segments: Array<ContactImportSegment>;
  topics: Array<ContactImportTopic>;
  /** The received file. Null until processing starts. */
  file: ContactImportFile | null;
  rows: ContactImportRows;
  /** Requested segments, topics or properties that no longer existed while the import was processed. They were skipped. */
  unresolvedReferences: Array<
    | { type: 'segment'; id: string }
    | { type: 'topic'; id: string }
    | {
        type: 'property';
        /** The property name as requested. */
        name: string;
      }
  >;
  /** Who created the import. */
  initiator: ContactImportInitiator;
  /** When consent for the imported contacts was confirmed. */
  consentConfirmedAt: string | null;
  /** When processing started. */
  processingStartedAt: string | null;
  /** When the import reached its final state. */
  finishedAt: string | null;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
  /** Date at which the object was updated (ISO 8601 format) */
  updatedAt: string;
}

/** A single item from ContactImportsResponse. */
export interface ContactImportsResponseItem extends ContactImportResponse {}

/**
 * @example
 *     await nuntly.contacts.imports.create({
 *       columnMapping: { 'E-mail': { type: 'email' }, Plan: { type: 'property', name: 'plan' } },
 *     });
 */
export interface CreateContactImportRequest {
  /** What to do with a row whose address matches an existing contact: update it (upsert) or leave it unchanged (skip). Defaults to upsert. */
  onConflict?: 'upsert' | 'skip';
  /** The file format. Defaults to csv. */
  format?: 'csv';
  /** The size of the file you will upload, in bytes, at most 20971520. The upload accepts no larger file. */
  declaredFileSize?: number;
  /** Maps a header of the file to its target. Headers are compared after removing surrounding whitespace, letter case significant. Exactly one header maps to the email. Unmapped columns are ignored. */
  columnMapping?: Record<string, { type: 'email' } | { type: 'unsubscribed' } | { type: 'property'; name: string }>;
  /** Segments every imported contact is added to, at most 25. Duplicates are collapsed. */
  segments?: Array<ContactImportSegment>;
  /** Topic states applied to every imported contact, at most 25. Identical entries are collapsed; a topic listed with two states is refused. */
  topics?: Array<ContactImportTopic>;
}

export interface CreateContactImportResponse {
  /** The id of the contact import. */
  id: string;
  /** The lifecycle state of the import. */
  status: ContactImportStatus | (string & {});
  /** Why the import failed. */
  failureReason: 'invalid_format' | 'file_too_large' | 'processing_timeout' | (string & {}) | null;
  /** What to do with a row whose address matches an existing contact: update it (upsert) or leave it unchanged (skip). */
  onConflict: 'upsert' | 'skip' | (string & {});
  /** The file format. */
  format: 'csv';
  /** The size of the file you will upload, in bytes, at most 20971520. The upload accepts no larger file. */
  declaredFileSize: number | null;
  /** Maps a header of the file to its target. Headers are compared after removing surrounding whitespace, letter case significant. Exactly one header maps to the email. Unmapped columns are ignored. */
  columnMapping: Record<
    string,
    { type: 'email' } | { type: 'unsubscribed' } | { type: 'property'; name: string }
  > | null;
  segments: Array<ContactImportSegment>;
  topics: Array<ContactImportTopic>;
  /** The received file. Null until processing starts. */
  file: ContactImportFile | null;
  rows: ContactImportRows;
  /** Requested segments, topics or properties that no longer existed while the import was processed. They were skipped. */
  unresolvedReferences: Array<
    | { type: 'segment'; id: string }
    | { type: 'topic'; id: string }
    | {
        type: 'property';
        /** The property name as requested. */
        name: string;
      }
  >;
  /** Who created the import. */
  initiator: ContactImportInitiator;
  /** When consent for the imported contacts was confirmed. */
  consentConfirmedAt: string | null;
  /** When processing started. */
  processingStartedAt: string | null;
  /** When the import reached its final state. */
  finishedAt: string | null;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
  /** Date at which the object was updated (ISO 8601 format) */
  updatedAt: string;
  /** Where to post the file, as a multipart form. */
  uploadUrl: string;
  /** Form fields to post before the file, unchanged. The file must be the last field. */
  uploadFormFields: Record<string, string>;
  /** After this time the upload is refused. */
  expiresAt: string;
}
