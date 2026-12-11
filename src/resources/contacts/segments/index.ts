import type { APIPromise, RequestOptions } from '../../../core/index.js';
import { Resource } from '../../../core/index.js';
import type {
  ContactSegmentMembershipIdResponse,
  ContactSegmentMembershipResponse,
  ContactSegmentsResponse,
} from '../../types.js';

/**
 * ContactsSegments resource.
 */
export class ContactsSegments extends Resource {
  /**
   * Adds a contact to a segment so the broadcasts sent to that segment reach it. Adding a contact that is already a member changes nothing.
   *
   * POST /contacts/{contactId}/segments/{segmentId}
   * @param contactId - string
   * @param segmentId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactSegmentMembershipResponse>
   */
  add(contactId: string, segmentId: string, options?: RequestOptions): APIPromise<ContactSegmentMembershipResponse> {
    return this._http
      .post<{ data: ContactSegmentMembershipResponse }>({
        path: '/contacts/{contactId}/segments/{segmentId}',
        pathParams: { contactId, segmentId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Lists every segment a contact belongs to, with the date it was added to each one, to see which segment broadcasts can reach the contact.
   *
   * GET /contacts/{contactId}/segments
   * @param contactId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactSegmentsResponse>
   */
  list(contactId: string, options?: RequestOptions): APIPromise<ContactSegmentsResponse> {
    return this._http
      .get<{ data: ContactSegmentsResponse }>({
        path: '/contacts/{contactId}/segments',
        pathParams: { contactId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Removes a contact from a segment, so the broadcasts sent to that segment no longer reach it. The contact and the segment are both kept.
   *
   * DELETE /contacts/{contactId}/segments/{segmentId}
   * @param contactId - string
   * @param segmentId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactSegmentMembershipIdResponse>
   */
  remove(
    contactId: string,
    segmentId: string,
    options?: RequestOptions,
  ): APIPromise<ContactSegmentMembershipIdResponse> {
    return this._http
      .delete<{ data: ContactSegmentMembershipIdResponse }>({
        path: '/contacts/{contactId}/segments/{segmentId}',
        pathParams: { contactId, segmentId },
        options,
      })
      .map((r) => r.data);
  }

  /**
   * Checks whether a contact belongs to a segment. Returns the date the contact was added, or a not found error when it is not a member.
   *
   * GET /contacts/{contactId}/segments/{segmentId}
   * @param contactId - string
   * @param segmentId - string
   * @param options - RequestOptions
   * @returns APIPromise<ContactSegmentMembershipResponse>
   */
  retrieve(
    contactId: string,
    segmentId: string,
    options?: RequestOptions,
  ): APIPromise<ContactSegmentMembershipResponse> {
    return this._http
      .get<{ data: ContactSegmentMembershipResponse }>({
        path: '/contacts/{contactId}/segments/{segmentId}',
        pathParams: { contactId, segmentId },
        options,
      })
      .map((r) => r.data);
  }
}
