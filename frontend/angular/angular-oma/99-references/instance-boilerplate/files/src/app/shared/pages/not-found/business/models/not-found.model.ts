/** Page models (typed). The view consumes these through the state contract. */

export interface NotFoundData {
  /** The big code shown to the user (e.g. 404). */
  code: string;
  /** i18n key for the title. */
  titleKey: string;
  /** i18n key for the message. */
  messageKey: string;
}
