import type { DomainCreatedEvent, DomainDeletedEvent, DomainUpdatedEvent } from '../domains/types.js';
import type {
  EmailBouncedEvent,
  EmailClickedEvent,
  EmailComplainedEvent,
  EmailDeliveredEvent,
  EmailDeliveryDelayedEvent,
  EmailFailedEvent,
  EmailOpenedEvent,
  EmailRejectedEvent,
  EmailSentEvent,
} from '../emails/types.js';
import type { InboxResponse } from '../inboxes/types.js';
import type {
  MessageAgentTriggeredEvent,
  MessageReceivedEvent,
  MessageRejectedEvent,
  MessageSecurityFlaggedEvent,
  MessageSentEvent,
} from '../messages/types.js';

export interface BounceDetail {
  bounceType: 'Permanent' | 'Undetermined' | 'Transient' | (string & {});
  bounceSubType:
    | 'Undetermined'
    | 'General'
    | 'NoEmail'
    | 'Suppressed'
    | 'OnAccountSuppressionList'
    | 'MailboxFull'
    | 'MessageTooLarge'
    | 'CustomTimeoutExceeded'
    | 'ContentRejected'
    | 'AttachmentRejected'
    | 'AutoReply'
    | (string & {});
  bouncedRecipients: Array<{ email: string; action?: string; status?: string; diagnosticCode?: string }>;
  bouncedAt: string;
  feedbackId: string;
  reportingMta?: string;
  remoteMtaIp?: string;
}

export type BroadcastStatus = 'draft' | 'scheduled' | 'queued' | 'sending' | 'sent' | 'paused' | 'failed';

export interface ClickDetail {
  clickedAt: string;
  userAgent: string;
  link: string;
  linkTags?: Record<string, Array<string>>;
  isBotEvent?: 'Likely' | 'Unlikely' | (string & {});
}

export interface ComplaintDetail {
  complainedAt: string;
  complainedRecipients?: Array<{ email: string }>;
  complaintSubType?: 'OnAccountSuppressionList';
  complaintFeedbackType?: 'abuse' | 'auth-failure' | 'fraud' | 'not-spam' | 'other' | 'virus' | (string & {});
  feedbackId: string;
  userAgent?: string;
  receivedAt?: string;
}

export interface ContactImportFile {
  /** When the file was received. */
  receivedAt: string;
  /** The size of the received file, in bytes. */
  size: number;
  /** The SHA-256 of the file, in lowercase hexadecimal. Null until the whole file is read. */
  sha256: string | null;
}

export interface ContactImportInitiator {
  type: 'api_key' | 'user' | 'connected_app' | (string & {});
  /** The id of the API key or user. Kept after it is deleted. */
  id: string;
}

export interface ContactImportRows {
  /** The number of data rows. Null until the file structure is checked. */
  total: number | null;
  /** Rows that created a contact. */
  created: number;
  /** Rows that updated an existing contact. */
  updated: number;
  /** Rows left unchanged because the contact exists and onConflict is skip. */
  skipped: number;
  /** Rows that wrote nothing. */
  failed: number;
}

export interface ContactImportSegment {
  /** The id of a segment. */
  id: string;
}

export type ContactImportStatus = 'awaiting_upload' | 'processing' | 'completed' | 'failed' | 'expired' | 'canceled';

export interface ContactImportTopic {
  /** The id of a topic. */
  id: string;
  /** The subscribe/unsubscribe state. */
  state: 'subscribed' | 'unsubscribed';
}

export interface ContactSegmentsResponseItem {
  /** The id of the segment. */
  segmentId: string;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
}

export interface ContactTopicMembershipsResponseItem {
  /** The id of the topic. */
  topicId: string;
  /** The subscribe/unsubscribe state. */
  state: 'subscribed' | 'unsubscribed' | (string & {});
  /** How this state was derived: an explicit membership record, the organization default (subscribed, when no record exists), or a platform-wide opt-out, which overrides every other source. */
  source: 'explicit' | 'default' | 'platform_opt_out' | (string & {});
}

export interface DeliveryDelayDetail {
  delayedAt: string;
  delayType:
    | 'InternalFailure'
    | 'General'
    | 'MailboxFull'
    | 'SpamDetected'
    | 'RecipientServerError'
    | 'IPFailure'
    | 'TransientCommunicationFailure'
    | 'BYOIPHostNameLookupUnavailable'
    | 'Undetermined'
    | 'SendingDeferral'
    | (string & {});
  delayedRecipients: Array<{ email: string; status?: string; diagnosticCode?: string }>;
  deliveryStoppedAt: string;
  reportingMta: string;
}

export interface DeliveryDetail {
  deliveredAt: string;
  recipients: Array<string>;
  smtpResponse: string;
  remoteMtaIp: string;
  reportingMta: string;
  processingTime?: number;
}

export type DomainReceivingStatus = 'disabled' | 'bootstrapping' | 'pending' | 'active' | 'failed';

export type DomainSendingStatus = 'enabled' | 'disabled' | 'paused';

export type DomainStatus = 'bootstrapping' | 'pending' | 'success' | 'failed' | 'temporary_failure';

export type EmailStatus =
  | 'queued'
  | 'scheduled'
  | 'processed'
  | 'failed'
  | 'sending'
  | 'sent'
  | 'delivered'
  | 'bounced'
  | 'complained'
  | 'canceled'
  | 'rejected';

export type EventType =
  | 'email.queued'
  | 'email.scheduled'
  | 'email.processed'
  | 'email.sending'
  | 'email.sent'
  | 'email.delivered'
  | 'email.opened'
  | 'email.clicked'
  | 'email.bounced'
  | 'email.complained'
  | 'email.rejected'
  | 'email.deliveryDelayed'
  | 'email.failed'
  | 'email.renderingFailed'
  | 'email.subscribed'
  | 'email.unsubscribed'
  | 'message.received'
  | 'message.security.flagged'
  | 'message.agent.triggered'
  | 'message.sent'
  | 'message.rejected'
  | 'domain.created'
  | 'domain.updated'
  | 'domain.deleted';

export interface FailureDetail {
  error: Record<string, unknown>;
}

export interface IdResponse {
  /** The id of the resource. */
  id: string;
}

export interface InboundEventData {
  orgId: string;
  domainId: string;
  domainName: string;
  inboxId: string;
  threadId: string;
  messageId: string;
  from: string;
  subject: string;
  agentId?: string;
}

/** A single item from InboxesResponse. */
export interface InboxesResponseItem extends InboxResponse {}

export interface OpenDetail {
  openedAt: string;
  userAgent: string;
  isBotEvent?: 'Likely' | 'Unlikely' | (string & {});
}

export interface RejectDetail {
  reason: string;
}

export interface SendMessageResponse {
  /** The id of the message */
  id: string;
  /** The id of the thread. */
  threadId: string;
  /** The RFC 5322 Message-ID header. */
  messageId: string;
  /** The subject of the message. */
  subject: string;
}

export interface Tag {
  /** The name of the tag */
  name: string;
  /** The tag to add to the email */
  value: string;
}

export interface TemplateRenderRefusal {
  /** The refusal code. */
  code:
    | 'template_version_variable_limit_reached'
    | 'template_version_variable_name_invalid'
    | 'template_version_variable_duplicate'
    | 'template_version_variable_default_type_mismatch'
    | 'template_version_variable_default_too_large'
    | 'template_version_subject_empty'
    | 'template_version_html_empty'
    | 'template_version_placeholder_unsupported'
    | 'template_version_unsubscribe_placeholder_missing'
    | 'template_version_too_large'
    | 'template_version_too_many_properties'
    | 'template_version_undeclared_variable'
    | 'template_version_undefined_property'
    | 'template_version_rendered_too_large'
    | (string & {});
  /** A short, human-readable summary of the refusal. */
  title: string;
  /** The part of the content the refusal applies to. */
  part?: 'subject' | 'html' | 'text' | (string & {});
  /** The construct as written in the content. */
  token?: string;
  /** The variable or contact property name the refusal applies to. */
  name?: string;
  /** The limit the content exceeds. */
  limit?: number;
}

export interface VariableDeclaration {
  /** The variable name, case-sensitive. */
  name: string;
  /** The variable type. */
  type: 'string' | 'number' | 'boolean';
  /** Used when a broadcast sets no value. */
  default?: string | number | boolean;
}

/**
 * The events a webhook can deliver. A webhook receives only the types it subscribes to,
 * so a handler that switches on `type` keeps a default branch.
 */
export type WebhookEvent =
  | EmailSentEvent
  | EmailDeliveredEvent
  | EmailOpenedEvent
  | EmailClickedEvent
  | EmailBouncedEvent
  | EmailComplainedEvent
  | EmailRejectedEvent
  | EmailDeliveryDelayedEvent
  | EmailFailedEvent
  | MessageReceivedEvent
  | MessageSecurityFlaggedEvent
  | MessageAgentTriggeredEvent
  | MessageSentEvent
  | MessageRejectedEvent
  | DomainCreatedEvent
  | DomainUpdatedEvent
  | DomainDeletedEvent;

export type WebhookEventType =
  | 'email.sent'
  | 'email.delivered'
  | 'email.opened'
  | 'email.clicked'
  | 'email.bounced'
  | 'email.complained'
  | 'email.rejected'
  | 'email.deliveryDelayed'
  | 'email.failed'
  | 'message.received'
  | 'message.security.flagged'
  | 'message.agent.triggered'
  | 'message.sent'
  | 'message.rejected'
  | 'domain.created'
  | 'domain.updated'
  | 'domain.deleted';
