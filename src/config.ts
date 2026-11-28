/**
 * Site-wide settings.
 */
export const config = {
  /** Where demo and pricing requests go. Also used for the email fallback and the links on the page. */
  contactEmail: 'pii.kavach@gmail.com',

  /**
   * Form relay that emails each request to contactEmail, so visitors don't need an email app.
   * FormSubmit (formsubmit.co) is free and needs no account: the first request sends a one-time
   * activation email to contactEmail, which must be confirmed. After that, FormSubmit gives you a
   * random alias; replace the address at the end of this URL with it to keep the email out of the
   * page source. Set to '' to only use the email app (mailto) fallback.
   */
  formEndpoint: 'https://formsubmit.co/ajax/pii.kavach@gmail.com',
};
