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
