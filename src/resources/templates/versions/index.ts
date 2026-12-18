import type {
  APIPromise,
  CursorPage,
  CursorPageParams,
  NuntlyClient,
  PagePromise,
  RequestOptions,
} from '../../../core/index.js';
import { Resource } from '../../../core/index.js';
import type {
  CreateTemplateVersionRequest,
  TemplateVersionIdResponse,
  TemplateVersionResponse,
  TemplateVersionsResponseItem,
} from '../../types.js';

import { TemplatesVersionsContent } from './content/index.js';

/**
 * TemplatesVersions resource.
 */
export class TemplatesVersions extends Resource {
  content: TemplatesVersionsContent;

  constructor(client: NuntlyClient) {
    super(client);
    this.content = new TemplatesVersionsContent(client);
  }

  /**
   * Creates a draft version of a template from a subject, HTML, optional text and variables. Unchanged content returns the latest version instead.
   *
   * POST /templates/{templateId}/versions
   * @param templateId - string
   * @param body - CreateTemplateVersionRequest
   * @param options - RequestOptions
   * @returns APIPromise<TemplateVersionResponse>
   */
  create(
    templateId: string,
    body: CreateTemplateVersionRequest,
    options?: RequestOptions,
  ): APIPromise<TemplateVersionResponse> {
    return this._http
      .post<{ data: TemplateVersionResponse }>({
        path: '/templates/{templateId}/versions',
        pathParams: { templateId },
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists the versions of a template, newest first, to compare drafts with the published version and see when each one was published.
   *
   * GET /templates/{templateId}/versions
   * @param templateId - string
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<TemplateVersionsResponseItem>, TemplateVersionsResponseItem>
   */
  list(
    templateId: string,
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<TemplateVersionsResponseItem>, TemplateVersionsResponseItem> {
    return this._http.list<TemplateVersionsResponseItem>({
      path: '/templates/{templateId}/versions',
      pathParams: { templateId },
      query,
      options,
    });
  }

  /**
   * Publishes a draft version so new broadcasts and new sends of the template use it. Its content is checked first, and a version that fails is refused.
   *
   * PATCH /templates/{templateId}/versions/{versionId}/publish
   * @param templateId - string
   * @param versionId - string
   * @param options - RequestOptions
   * @returns APIPromise<TemplateVersionIdResponse>
   */
  publish(templateId: string, versionId: string, options?: RequestOptions): APIPromise<TemplateVersionIdResponse> {
    return this._http
      .patch<{ data: TemplateVersionIdResponse }>({
        path: '/templates/{templateId}/versions/{versionId}/publish',
        pathParams: { templateId, versionId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Retrieves a template version with its subject, its status, its variables and the date it was published. Download its HTML and text separately.
   *
   * GET /templates/{templateId}/versions/{versionId}
   * @param templateId - string
   * @param versionId - string
   * @param options - RequestOptions
   * @returns APIPromise<TemplateVersionResponse>
   */
  retrieve(templateId: string, versionId: string, options?: RequestOptions): APIPromise<TemplateVersionResponse> {
    return this._http
      .get<{ data: TemplateVersionResponse }>({
        path: '/templates/{templateId}/versions/{versionId}',
        pathParams: { templateId, versionId },
        options,
      })
      .map((r) => r.data);
  }
}
