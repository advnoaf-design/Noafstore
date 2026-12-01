const detail = document.querySelector('#itemDetail');
const callback = document.querySelector('#callback');
const form = document.querySelector('#callback-form');
const contact = document.querySelector('.floating-whatsapp').href;

function enquiryLink(message) {
  const url = new URL(contact);
  url.searchParams.set('text', message);
  return url.href;
}

document.querySelector('main').addEventListener('click', event => {
  const card = event.target.closest('.detail-card');
  if (!card) return;
  const name = card.querySelector('.item-name').textContent;
  const photo = detail.querySelector('#itemPhoto');
  photo.src = card.querySelector('img').src;
  photo.alt = name;
  detail.querySelector('#itemTitle').textContent = name;
  detail.querySelector('#itemDescription').textContent = card.dataset.description;
  detail.querySelector('#itemContact').href = enquiryLink(
    'Hello NOAF, please share the specifications for ' + name + '.'
  );
  detail.showModal();
});

for (const button of document.querySelectorAll('[data-callback]')) {
  button.addEventListener('click', () => {
    form.reset();
    callback.showModal();
  });
}

for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = `Callback requested by ${data.get('name')} at ${data.get('company')}. Phone: ${data.get('phone')}. Requirement: ${data.get('requirement')}`;
  window.open(enquiryLink(message), '_blank', 'noopener');
});
