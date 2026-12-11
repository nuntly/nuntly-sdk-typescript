import type {
  APIPromise,
  CursorPage,
  CursorPageParams,
  NuntlyClient,
  PagePromise,
  RequestOptions,
} from '../../core/index.js';
import { Resource } from '../../core/index.js';
import type {
  ContactResponse,
  ContactsResponseItem,
  CreateContactRequest,
  IdResponse,
  UpdateContactRequest,
} from '../types.js';

import { ContactsImports } from './imports/index.js';
import { ContactsSegments } from './segments/index.js';
import { ContactsTopics } from './topics/index.js';

/**
 * Contacts resource.
 */
export class Contacts extends Resource {
  imports: ContactsImports;
  segments: ContactsSegments;
  topics: ContactsTopics;

  constructor(client: NuntlyClient) {
    super(client);
    this.imports = new ContactsImports(client);
    this.segments = new ContactsSegments(client);
    this.topics = new ContactsTopics(client);
  }

  /**
   * Adds a contact to your audience from an email address, with optional property values to personalize your broadcasts. Each address is unique.
   *
   * POST /contacts
   * @param body - CreateContactRequest
   * @param options - RequestOptions
   * @returns APIPromise<ContactResponse>
   */
  create(body: CreateContactRequest, options?: RequestOptions): APIPromise<ContactResponse> {
    return this._http
      .post<{ data: ContactResponse }>({
        path: '/contacts',
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Removes a contact from your audience for good. Past broadcasts keep its address in their recipient list until your retention window ends.
   *
   * DELETE /contacts/{contactId}
   * @param contactId - string
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  delete(contactId: string, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .delete<{ data: IdResponse }>({
        path: '/contacts/{contactId}',
        pathParams: { contactId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists the contacts of your organization, newest first, with their email address and dates. Retrieve a contact to read its property values.
   *
   * GET /contacts
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<ContactsResponseItem>, ContactsResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<ContactsResponseItem>, ContactsResponseItem> {
    return this._http.list<ContactsResponseItem>({
      path: '/contacts',
      query,
      options,
    });
  }

  /**
   * Retrieves a contact with its email address, the dates it was added and last changed, and the property values used to personalize your broadcasts.
   *
   * GET /contacts/{contactId}
   * @param contactId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactResponse>
   */
  retrieve(contactId: string, options?: RequestOptions): APIPromise<ContactResponse> {
    return this._http
      .get<{ data: ContactResponse }>({
        path: '/contacts/{contactId}',
        pathParams: { contactId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Changes the property values of a contact, or removes one with a null value. The email address of a contact cannot change after it is added.
   *
   * PATCH /contacts/{contactId}
   * @param contactId - string
   * @param body - UpdateContactRequest
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  update(contactId: string, body: UpdateContactRequest, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .patch<{ data: IdResponse }>({
        path: '/contacts/{contactId}',
        pathParams: { contactId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
