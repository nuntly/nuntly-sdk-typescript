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
  CreateSegmentRequest,
  IdResponse,
  SegmentResponse,
  SegmentsResponseItem,
  UpdateSegmentRequest,
} from '../types.js';

import { SegmentsMembers } from './members/index.js';

/**
 * Segments resource.
 */
export class Segments extends Resource {
  members: SegmentsMembers;

  constructor(client: NuntlyClient) {
    super(client);
    this.members = new SegmentsMembers(client);
  }

  /**
   * Creates a segment, a named group of contacts such as beta users or VIP customers. Add contacts to it, then send a broadcast to that group only.
   *
   * POST /segments
   * @param body - CreateSegmentRequest
   * @param options - RequestOptions
   * @returns APIPromise<SegmentResponse>
   */
  create(body: CreateSegmentRequest, options?: RequestOptions): APIPromise<SegmentResponse> {
    return this._http
      .post<{ data: SegmentResponse }>({
        path: '/segments',
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Deletes a segment and empties it, without deleting its contacts. Refused until every broadcast that targets the segment is sent or failed.
   *
   * DELETE /segments/{segmentId}
   * @param segmentId - string
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  delete(segmentId: string, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .delete<{ data: IdResponse }>({
        path: '/segments/{segmentId}',
        pathParams: { segmentId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists the segments of your organization, newest first. A segment lets a broadcast reach one group of contacts instead of your whole audience.
   *
   * GET /segments
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<SegmentsResponseItem>, SegmentsResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<SegmentsResponseItem>, SegmentsResponseItem> {
    return this._http.list<SegmentsResponseItem>({
      path: '/segments',
      query,
      options,
    });
  }

  /**
   * Retrieves a segment with its name and the dates it was created and last changed. List its members to see which contacts a broadcast would reach.
   *
   * GET /segments/{segmentId}
   * @param segmentId - string
   * @param options - RequestOptions
   * @returns APIPromise<SegmentResponse>
   */
  retrieve(segmentId: string, options?: RequestOptions): APIPromise<SegmentResponse> {
    return this._http
      .get<{ data: SegmentResponse }>({
        path: '/segments/{segmentId}',
        pathParams: { segmentId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Renames a segment. Each segment name is unique in your organization, so a name already used by another segment is refused. Its members are kept.
   *
   * PATCH /segments/{segmentId}
   * @param segmentId - string
   * @param body - UpdateSegmentRequest
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  update(segmentId: string, body: UpdateSegmentRequest, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .patch<{ data: IdResponse }>({
        path: '/segments/{segmentId}',
        pathParams: { segmentId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
