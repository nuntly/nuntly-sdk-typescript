import type { APIPromise, CursorPage, CursorPageParams, PagePromise, RequestOptions } from '../../core/index.js';
import { Resource } from '../../core/index.js';
import type {
  ContactPropertiesResponseItem,
  ContactPropertyResponse,
  CreateContactPropertyRequest,
  IdResponse,
  UpdateContactPropertyRequest,
} from '../types.js';

/**
 * ContactProperties resource.
 */
export class ContactProperties extends Resource {
  /**
   * Creates a contact property, such as a plan or a first name, to store on your contacts and use in your templates. Its name and type are final.
   *
   * POST /contact-properties
   * @param body - CreateContactPropertyRequest
   * @param options - RequestOptions
   * @returns APIPromise<ContactPropertyResponse>
   */
  create(body: CreateContactPropertyRequest, options?: RequestOptions): APIPromise<ContactPropertyResponse> {
    return this._http
      .post<{ data: ContactPropertyResponse }>({
        path: '/contact-properties',
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Deletes a contact property you no longer use. Refused while a contact still has a value for it, so clear those values from your contacts first.
   *
   * DELETE /contact-properties/{contactPropertyId}
   * @param contactPropertyId - string
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  delete(contactPropertyId: string, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .delete<{ data: IdResponse }>({
        path: '/contact-properties/{contactPropertyId}',
        pathParams: { contactPropertyId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists the contact properties of your organization: the fields you store on each contact to personalize your broadcasts, newest first.
   *
   * GET /contact-properties
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<ContactPropertiesResponseItem>, ContactPropertiesResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<ContactPropertiesResponseItem>, ContactPropertiesResponseItem> {
    return this._http.list<ContactPropertiesResponseItem>({
      path: '/contact-properties',
      query,
      options,
    });
  }

  /**
   * Retrieves a contact property with its name, its type, its description and the default value that new contacts get when they do not set it.
   *
   * GET /contact-properties/{contactPropertyId}
   * @param contactPropertyId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactPropertyResponse>
   */
  retrieve(contactPropertyId: string, options?: RequestOptions): APIPromise<ContactPropertyResponse> {
    return this._http
      .get<{ data: ContactPropertyResponse }>({
        path: '/contact-properties/{contactPropertyId}',
        pathParams: { contactPropertyId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Changes the description or the default value of a contact property. Its name and its type are set when you create it and cannot change.
   *
   * PATCH /contact-properties/{contactPropertyId}
   * @param contactPropertyId - string
   * @param body - UpdateContactPropertyRequest
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  update(
    contactPropertyId: string,
    body: UpdateContactPropertyRequest,
    options?: RequestOptions,
  ): APIPromise<IdResponse> {
    return this._http
      .patch<{ data: IdResponse }>({
        path: '/contact-properties/{contactPropertyId}',
        pathParams: { contactPropertyId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
