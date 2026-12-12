import { makeEnquiryUrl } from '../config/enquiry';

const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
const fullName = form?.querySelector<HTMLInputElement>('#enquiry-name');
const organisation = form?.querySelector<HTMLInputElement>('#enquiry-organisation');
const category = form?.querySelector<HTMLSelectElement>('#enquiry-type');
const message = form?.querySelector<HTMLTextAreaElement>('#enquiry-message');
const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

if (form && fullName && organisation && category && message && submit) {
  const requiredText = [
    { field: fullName, error: 'Enter your full name.' },
    { field: message, error: 'Enter your message.' },
  ];

  for (const { field } of requiredText) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  form.addEventListener('submit', event => {
    event.preventDefault();

    for (const { field, error } of requiredText) {
      field.setCustomValidity(field.value.trim() ? '' : error);
    }

    if (!form.checkValidity()) {
      const invalid = form.querySelector<HTMLElement>(':is(input, select, textarea):invalid');
      invalid?.focus();
      form.reportValidity();
      return;
    }

    window.location.assign(makeEnquiryUrl(fullName.value, organisation.value, category.value, message.value));
  });

  submit.disabled = false;
}
