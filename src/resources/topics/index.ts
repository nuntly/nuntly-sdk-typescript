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
  CreateTopicRequest,
  IdResponse,
  TopicResponse,
  TopicsResponseItem,
  UpdateTopicRequest,
} from '../types.js';

import { TopicsMemberships } from './memberships/index.js';

/**
 * Topics resource.
 */
export class Topics extends Resource {
  memberships: TopicsMemberships;

  constructor(client: NuntlyClient) {
    super(client);
    this.memberships = new TopicsMemberships(client);
  }

  /**
   * Creates a topic, such as a newsletter or product updates, that contacts can unsubscribe from without leaving your other emails. All start subscribed.
   *
   * POST /topics
   * @param body - CreateTopicRequest
   * @param options - RequestOptions
   * @returns APIPromise<TopicResponse>
   */
  create(body: CreateTopicRequest, options?: RequestOptions): APIPromise<TopicResponse> {
    return this._http
      .post<{ data: TopicResponse }>({
        path: '/topics',
        body,
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Deletes a topic. Refused while a contact is unsubscribed from it, or until every broadcast that uses the topic is sent or failed.
   *
   * DELETE /topics/{topicId}
   * @param topicId - string
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  delete(topicId: string, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .delete<{ data: IdResponse }>({
        path: '/topics/{topicId}',
        pathParams: { topicId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists your topics, newest first. Topics let contacts unsubscribe from one kind of email, such as a newsletter, and keep getting the others.
   *
   * GET /topics
   * @param query - CursorPageParams
   * @param options - RequestOptions
   * @returns PagePromise<CursorPage<TopicsResponseItem>, TopicsResponseItem>
   */
  list(
    query?: CursorPageParams,
    options?: RequestOptions,
  ): PagePromise<CursorPage<TopicsResponseItem>, TopicsResponseItem> {
    return this._http.list<TopicsResponseItem>({
      path: '/topics',
      query,
      options,
    });
  }

  /**
   * Retrieves a topic with its name and the dates it was created and last changed. List its memberships to see who unsubscribed from it.
   *
   * GET /topics/{topicId}
   * @param topicId - string
   * @param options - RequestOptions
   * @returns APIPromise<TopicResponse>
   */
  retrieve(topicId: string, options?: RequestOptions): APIPromise<TopicResponse> {
    return this._http
      .get<{ data: TopicResponse }>({
        path: '/topics/{topicId}',
        pathParams: { topicId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Renames a topic. Each topic name is unique in your organization, so a name already used by another topic is refused. Subscriptions are kept.
   *
   * PATCH /topics/{topicId}
   * @param topicId - string
   * @param body - UpdateTopicRequest
   * @param options - RequestOptions
   * @returns APIPromise<IdResponse>
   */
  update(topicId: string, body: UpdateTopicRequest, options?: RequestOptions): APIPromise<IdResponse> {
    return this._http
      .patch<{ data: IdResponse }>({
        path: '/topics/{topicId}',
        pathParams: { topicId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
