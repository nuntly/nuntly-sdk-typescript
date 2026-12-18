import type { TemplateRenderRefusal, VariableDeclaration } from '../shared/types.js';

/**
 * @example
 *     await nuntly.templates.create({
 *       name: 'Welcome email',
 *     });
 */
export interface CreateTemplateRequest {
  /** A name for the template, shown only to your team. */
  name: string;
  /** What the template is sent as. */
  type?: 'transactional' | 'broadcast';
  /** A unique name within the organization, usable in place of the template id. */
  alias?: string;
}

/**
 * @example
 *     await nuntly.templates.render('tpl_01kabn43yqyxn2bx4ve84mczd3', {
 *       subject: 'Verify your email address',
 *       html: '<h1>Welcome</h1><p>Thank you for signing up! Please verify your email address.</p>',
 *       text: 'Thank you for signing up! Please verify your email address.',
 *     });
 */
export interface RenderTemplateRequest {
  subject: string;
  html: string;
  /** The plain-text body. */
  text?: string;
  /** Variables the content may reference. More than 20 are listed as refusals; more than 100 make the request malformed. */
  variables?: Array<VariableDeclaration>;
  /** Made-up values to render the content with. Never stored. */
  sample?: {
    /** Sample values keyed by declared variable name. Null means no sample for that name. */
    variables?: Record<string, string | number | boolean | null>;
    /** Sample contact property values keyed by property name, `email` for the recipient address. Read for a broadcast template only. Null means no sample for that name. */
    contact?: Record<string, string | number | null>;
  };
}

export interface RenderTemplateResponse {
  /** The rendered subject. Absent when nothing was rendered or this part could not be rendered. */
  subject?: string;
  /** The rendered HTML body. Absent when nothing was rendered or this part could not be rendered. */
  html?: string;
  /** The rendered plain-text body, present only when a text body was submitted. Absent when nothing was rendered or this part could not be rendered. */
  text?: string;
  /** Every refusal the content would get, in order, at most 100. Empty when the content passes every check. */
  refusals: Array<TemplateRenderRefusal>;
  /** True when the refusal list was cut at 100 entries. */
  refusalsTruncated: boolean;
}

export interface TemplateResponse {
  /** The id of the template. */
  id: string;
  /** A name for the template, shown only to your team. */
  name: string;
  /** The lifecycle state of the template. */
  status: 'draft' | 'published' | (string & {});
  /** What the template is sent as. */
  type: 'transactional' | 'broadcast' | (string & {});
  /** A unique name within the organization, usable in place of the template id. */
  alias?: string;
  /** Date at which the object was created (ISO 8601 format) */
  createdAt: string;
  /** Date at which the object was updated (ISO 8601 format) */
  updatedAt: string;
}

/** A single item from TemplatesResponse. */
export interface TemplatesResponseItem extends TemplateResponse {}

/**
 * @example
 *     await nuntly.templates.update('tpl_01kabn43yqyxn2bx4ve84mczd3', {
 *       name: 'Welcome email',
 *     });
 */
export interface UpdateTemplateRequest {
  /** A name for the template, shown only to your team. */
  name?: string;
  /** Set to null to remove the alias. */
  alias?: string | null;
}
