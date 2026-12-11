import type { EventType, WebhookEventType } from '../shared/types.js';

/**
 * @example
 *     await nuntly.webhooks.create({
 *       name: 'Production webhook',
 *       endpointUrl: 'https://example.com/webhooks',
 *       events: ['email.sent'],
 *     });
 */
export interface CreateWebhookRequest {
  /** The name of the webhook */
  name?: string;
  /** The endpoint URL of the webhook. Must be an `https://` URL whose hostname contains a dot. */
  endpointUrl: string;
  /** The status of the webhook. */
  status?: 'enabled' | 'disabled';
  /** The event types to subscribe to */
  events: Array<WebhookEventType>;
}

export interface CreateWebhookResponse {
  /** The id of the webhook */
  id: string;
  /** The name of the webhook */
  name?: string;
  /** The endpoint URL of the webhook */
  endpointUrl: string;
  /** The status of the webhook. */
  status: 'enabled' | 'disabled' | 'revoked' | (string & {});
  /** The reason the webhook was disabled, or `null` if it is not disabled. */
  disabledReason: 'manual' | 'auto_consecutive_failures' | (string & {}) | null;
  /** The timestamp when the webhook was disabled, or `null` if it is not disabled. */
  disabledAt: string | null;
  /** The event types to subscribe to */
  events: Array<EventType | (string & {})>;
  /** The signing secret of the webhook. */
  signingSecret: string;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
}

export interface DeleteWebhookResponse {
  /** The id of the webhook */
  id: string;
}

/**
 * @example
 *     await nuntly.webhooks.update('wh_01ka8k8s80gvx9604cn9am5st4', {
 *       name: 'Production webhook',
 *       events: ['email.sent'],
 *     });
 */
export interface UpdateWebhookRequest {
  /** The name of the webhook */
  name?: string;
  /** The endpoint URL of the webhook. Must be an `https://` URL whose hostname contains a dot. */
  endpointUrl?: string;
  /** The event types to subscribe to */
  events?: Array<WebhookEventType>;
  /** The status of the webhook. */
  status?: 'enabled' | 'disabled';
  /** If true, a new signing secret will be generated */
  rotateSecret?: boolean;
}

export interface UpdateWebhookResponse {
  /** The id of the webhook */
  id: string;
  /** The signing secret of the webhook. */
  signingSecret?: string;
}

export interface WebhookResponse {
  /** The id of the webhook */
  id: string;
  /** The name of the webhook */
  name?: string;
  /** The endpoint URL of the webhook */
  endpointUrl: string;
  /** The event types to subscribe to */
  events: Array<EventType | (string & {})>;
  /** The status of the webhook. */
  status: 'enabled' | 'disabled' | 'revoked' | (string & {});
  /** The reason the webhook was disabled, or `null` if it is not disabled. */
  disabledReason: 'manual' | 'auto_consecutive_failures' | (string & {}) | null;
  /** The timestamp when the webhook was disabled, or `null` if it is not disabled. */
  disabledAt: string | null;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
}

/** A single item from WebhooksResponse. */
export interface WebhooksResponseItem {
  /** The id of the webhook */
  id: string;
  /** The name of the webhook */
  name?: string;
  /** The endpoint URL of the webhook */
  endpointUrl: string;
  /** The status of the webhook. */
  status: 'enabled' | 'disabled' | 'revoked' | (string & {});
  /** The reason the webhook was disabled, or `null` if it is not disabled. */
  disabledReason: 'manual' | 'auto_consecutive_failures' | (string & {}) | null;
  /** The timestamp when the webhook was disabled, or `null` if it is not disabled. */
  disabledAt: string | null;
  /** The event types to subscribe to */
  events: Array<EventType | (string & {})>;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
}
