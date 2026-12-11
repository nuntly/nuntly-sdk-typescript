import type { APIPromise, RequestOptions } from '../../../core/index.js';
import { Resource } from '../../../core/index.js';
import type {
  ContactTopicMembershipsResponse,
  SetContactTopicMembershipRequest,
  SetContactTopicMembershipResponse,
} from '../../types.js';

/**
 * ContactsTopics resource.
 */
export class ContactsTopics extends Resource {
  /**
   * Lists every topic of your organization with whether a contact is subscribed to it, so you can show or manage its email preferences.
   *
   * GET /contacts/{contactId}/topics
   * @param contactId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactTopicMembershipsResponse>
   */
  list(contactId: string, options?: RequestOptions): APIPromise<ContactTopicMembershipsResponse> {
    return this._http
      .get<{ data: ContactTopicMembershipsResponse }>({
        path: '/contacts/{contactId}/topics',
        pathParams: { contactId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Subscribes a contact to a topic, or unsubscribes it. Broadcasts sent under a topic skip the contacts who unsubscribed from that topic.
   *
   * PUT /contacts/{contactId}/topics/{topicId}
   * @param contactId - string
   * @param topicId - string
   * @param body - SetContactTopicMembershipRequest
   * @param options - RequestOptions
   * @returns APIPromise<SetContactTopicMembershipResponse>
   */
  update(
    contactId: string,
    topicId: string,
    body: SetContactTopicMembershipRequest,
    options?: RequestOptions,
  ): APIPromise<SetContactTopicMembershipResponse> {
    return this._http
      .put<{ data: SetContactTopicMembershipResponse }>({
        path: '/contacts/{contactId}/topics/{topicId}',
        pathParams: { contactId, topicId },
        body,
        options,
      })
      .map((r) => r.data);
  }
}
