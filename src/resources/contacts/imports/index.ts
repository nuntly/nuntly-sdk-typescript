import type {
  APIPromise,
  CursorPage,
  CursorPageParams,
  IdempotentRequestOptions,
  PagePromise,
  RequestOptions,
} from '../../../core/index.js';
import { Resource } from '../../../core/index.js';
import { withIdempotencyKey } from '../../../lib/idempotency.js';
import type {
  ContactImportResponse,
  ContactImportsResponseItem,
  CreateContactImportRequest,
  CreateContactImportResponse,
} from '../../types.js';

/**
 * ContactsImports resource.
 */
export class ContactsImports extends Resource {
  /**
   * Starts a contact import from a CSV file and returns where to upload it. Post the upload form fields, then the file of up to 20 MB, before the link expires.
   *
   * POST /contacts/imports
   * @param body - CreateContactImportRequest
   * @param options - IdempotentRequestOptions
   * @returns APIPromise<CreateContactImportResponse>
   */
  create(
    body: CreateContactImportRequest,
    options?: IdempotentRequestOptions,
  ): APIPromise<CreateContactImportResponse> {
    return this._http
      .post<{ data: CreateContactImportResponse }>({
        path: '/contacts/imports',
        body,
        options: withIdempotencyKey(options),
        idempotent: true,
      })
      .map((r) => r.data);
  }

  /**
   * Lists your contact imports, most recent first, with the status, the file and how many rows were added, updated, skipped or failed in each.
   *
   * GET /contacts/imports
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<ContactImportsResponseItem>, ContactImportsResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<ContactImportsResponseItem>, ContactImportsResponseItem> {
    return this._http.list<ContactImportsResponseItem>({
      path: '/contacts/imports',
      query,
      options,
    });
  }

  /**
   * Retrieves a contact import to follow its progress: its status, its file, and how many rows were added, updated, skipped or failed.
   *
   * GET /contacts/imports/{importId}
   * @param importId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactImportResponse>
   */
  retrieve(importId: string, options?: RequestOptions): APIPromise<ContactImportResponse> {
    return this._http
      .get<{ data: ContactImportResponse }>({
        path: '/contacts/imports/{importId}',
        pathParams: { importId },
        options,
      })
      .map((r) => r.data);
  }
}
