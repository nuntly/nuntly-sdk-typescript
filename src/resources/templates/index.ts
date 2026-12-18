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
  CreateTemplateRequest,
  IdResponse,
  RenderTemplateRequest,
  RenderTemplateResponse,
  TemplateResponse,
  TemplatesResponseItem,
  UpdateTemplateRequest,
} from '../types.js';

import { TemplatesVersions } from './versions/index.js';

/**
 * Templates resource.
 */
export class Templates extends Resource {
  versions: TemplatesVersions;

  constructor(client: NuntlyClient) {
    super(client);
    this.versions = new TemplatesVersions(client);
  }

  /**
   * Creates a template for a broadcast or a transactional email, with a name and an optional alias. Write its content as versions, then publish one.
   *
   * POST /templates
   * @param body - CreateTemplateRequest
   * @param options - RequestOptions
   * @returns APIPromise<TemplateResponse>
   */
  create(body: CreateTemplateRequest, options?: RequestOptions): APIPromise<TemplateResponse> {
    return this._http
      .post<{ data: TemplateResponse }>({
        path: '/templates',
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Deletes a template and all its versions. Refused once any broadcast, sent ones included, uses the template or one of its versions.
   *
   * DELETE /templates/{templateId}
   * @param templateId - string
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  delete(templateId: string, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .delete<{ data: IdResponse }>({
        path: '/templates/{templateId}',
        pathParams: { templateId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists the templates of your organization, newest first, with their name, type, alias and whether a version has been published yet.
   *
   * GET /templates
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<TemplatesResponseItem>, TemplatesResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<TemplatesResponseItem>, TemplatesResponseItem> {
    return this._http.list<TemplatesResponseItem>({
      path: '/templates',
      query,
      options,
    });
  }

  /**
   * Renders content for a template with sample values, without storing it, and lists every refusal a version with that content would get. Use made-up sample values.
   *
   * POST /templates/{templateId}/render
   * @param templateId - string
   * @param body - RenderTemplateRequest
   * @param options - RequestOptions
   * @returns APIPromise<RenderTemplateResponse>
   */
  render(
    templateId: string,
    body: RenderTemplateRequest,
    options?: RequestOptions,
  ): APIPromise<RenderTemplateResponse> {
    return this._http
      .post<{ data: RenderTemplateResponse }>({
        path: '/templates/{templateId}/render',
        pathParams: { templateId },
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Retrieves a template with its name, its type, broadcast or transactional, its optional alias, and whether a version has been published yet.
   *
   * GET /templates/{templateId}
   * @param templateId - string
   * @param options - RequestOptions
   * @returns APIPromise<TemplateResponse>
   */
  retrieve(templateId: string, options?: RequestOptions): APIPromise<TemplateResponse> {
    return this._http
      .get<{ data: TemplateResponse }>({
        path: '/templates/{templateId}',
        pathParams: { templateId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Renames a template, or sets, changes or removes the alias you use to send it. An alias already used by another template is refused.
   *
   * PATCH /templates/{templateId}
   * @param templateId - string
   * @param body - UpdateTemplateRequest
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  update(templateId: string, body: UpdateTemplateRequest, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .patch<{ data: IdResponse }>({
        path: '/templates/{templateId}',
        pathParams: { templateId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
