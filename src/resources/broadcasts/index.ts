import type {
  APIPromise,
  CursorPage,
  CursorPageParams,
  IdempotentRequestOptions,
  NuntlyClient,
  PagePromise,
  RequestOptions,
} from '../../core/index.js';
import { Resource } from '../../core/index.js';
import { withIdempotencyKey } from '../../lib/idempotency.js';
import type {
  BroadcastResponse,
  BroadcastsResponseItem,
  CreateBroadcastRequest,
  IdResponse,
  SendBroadcastRequest,
  SendBroadcastResponse,
  UpdateBroadcastRequest,
} from '../types.js';

import { BroadcastsRecipients } from './recipients/index.js';

/**
 * Broadcasts resource.
 */
export class Broadcasts extends Resource {
  recipients: BroadcastsRecipients;

  constructor(client: NuntlyClient) {
    super(client);
    this.recipients = new BroadcastsRecipients(client);
  }

  /**
   * Creates a draft broadcast to email your contacts: pick a sender on a verified domain, a template, a subject and an audience. Nothing is sent yet.
   *
   * POST /broadcasts
   * @param body - CreateBroadcastRequest
   * @param options - IdempotentRequestOptions
   * @returns APIPromise<BroadcastResponse>
   */
  create(body: CreateBroadcastRequest, options?: IdempotentRequestOptions): APIPromise<BroadcastResponse> {
    return this._http
      .post<{ data: BroadcastResponse }>({
        path: '/broadcasts',
        body,
        options: withIdempotencyKey(options),
        idempotent: true,
      })
      .map((r) => r.data);
  }

  /**
   * Deletes a draft, scheduled or failed broadcast. A broadcast that is sending or already sent stays in your history and cannot be deleted.
   *
   * DELETE /broadcasts/{broadcastId}
   * @param broadcastId - string
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  delete(broadcastId: string, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .delete<{ data: IdResponse }>({
        path: '/broadcasts/{broadcastId}',
        pathParams: { broadcastId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists your broadcasts, newest first, to follow what is still a draft, what is scheduled, what is sending and what has already been sent.
   *
   * GET /broadcasts
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<BroadcastsResponseItem>, BroadcastsResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<BroadcastsResponseItem>, BroadcastsResponseItem> {
    return this._http.list<BroadcastsResponseItem>({
      path: '/broadcasts',
      query,
      options,
    });
  }

  /**
   * Retrieves a broadcast to check where it stands: its status and since when, its sender, subject, template, audience and personalization values.
   *
   * GET /broadcasts/{broadcastId}
   * @param broadcastId - string
   * @param options - RequestOptions
   * @returns APIPromise<BroadcastResponse>
   */
  retrieve(broadcastId: string, options?: RequestOptions): APIPromise<BroadcastResponse> {
    return this._http
      .get<{ data: BroadcastResponse }>({
        path: '/broadcasts/{broadcastId}',
        pathParams: { broadcastId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Sends a broadcast to its audience right away, or schedules it for a later date. The request returns as soon as the send is accepted.
   *
   * POST /broadcasts/{broadcastId}/send
   * @param broadcastId - string
   * @param body - SendBroadcastRequest
   * @param options - IdempotentRequestOptions
   * @returns APIPromise<SendBroadcastResponse>
   */
  send(
    broadcastId: string,
    body?: SendBroadcastRequest,
    options?: IdempotentRequestOptions,
  ): APIPromise<SendBroadcastResponse> {
    return this._http
      .post<{ data: SendBroadcastResponse }>({
        path: '/broadcasts/{broadcastId}/send',
        pathParams: { broadcastId },
        body,
        options: withIdempotencyKey(options),
        idempotent: true,
      })
      .map((r) => r.data);
  }

  /**
   * Changes the sender, name, subject, template, audience or personalization of a draft or scheduled broadcast, or moves a scheduled one back to draft.
   *
   * PATCH /broadcasts/{broadcastId}
   * @param broadcastId - string
   * @param body - UpdateBroadcastRequest
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  update(broadcastId: string, body: UpdateBroadcastRequest, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .patch<{ data: IdResponse }>({
        path: '/broadcasts/{broadcastId}',
        pathParams: { broadcastId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
