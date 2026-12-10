const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const serviceMenu = {
  hair: [
    ['Signature haircut', 'A consultation-led cut and finish.', 'From ₹800'],
    ['Wash & blow-dry', 'A fresh wash with a polished finish.', 'From ₹600'],
    ['Hair spa', 'A nourishing reset for your hair.', 'From ₹1,200'],
    ['Root touch-up', 'A tidy refresh for your colour.', 'From ₹1,500'],
    ['Global hair colour', 'A new shade, chosen with you.', 'From ₹3,500']
  ],
  skin: [
    ['Express clean-up', 'A quick cleanse and skin refresh.', 'From ₹700'],
    ['Glow facial', 'A relaxing facial tailored to your skin.', 'From ₹1,500'],
    ['Hydration ritual', 'A moisture-focused skin treatment.', 'From ₹1,800'],
    ['De-tan treatment', 'A refreshing treatment for dull-looking skin.', 'From ₹1,000']
  ],
  beauty: [
    ['Everyday makeup', 'A soft, polished look for your day.', 'From ₹1,500'],
    ['Party makeup', 'A look for your special occasion.', 'From ₹3,000'],
    ['Eyebrow shaping', 'A neat shape that suits your features.', 'From ₹150'],
    ['Manicure', 'A little care for your hands and nails.', 'From ₹500'],
    ['Bridal consultation', 'Let’s plan your special-day look.', 'On consultation']
  ]
};

const priceList = document.getElementById('price-list-items');
function renderPrices(category) {
  priceList.innerHTML = serviceMenu[category].map(([name, description, price]) => `
    <article class="price-row">
      <div><h3>${name}</h3><p>${description}</p></div>
      <strong>${price}</strong>
    </article>
  `).join('');
}
renderPrices('hair');

document.querySelectorAll('.price-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.price-tab').forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderPrices(tab.dataset.category);
  });
});

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const serviceSelect = document.querySelector('select[name="service"]');
    serviceSelect.value = link.dataset.service;
  });
});

const dateInput = document.getElementById('booking-date');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
dateInput.min = localToday;

document.getElementById('booking-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = Object.fromEntries(new FormData(form).entries());
  const message = [
    'Hello Lumé Beauty Studio! I would like to request an appointment.',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Service: ${data.service}`,
    `Preferred date: ${data.date}`,
    `Preferred time: ${data.time}`,
    data.message ? `Note: ${data.message}` : ''
  ].filter(Boolean).join('\n');

  // Demo behaviour: opens WhatsApp with the enquiry. Replace the number in this file with the salon's real number.
  const whatsappNumber = '919876543210';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  document.getElementById('form-feedback').textContent = 'Your enquiry is ready. WhatsApp will open so you can send it to the salon.';
  window.open(whatsappUrl, '_blank', 'noopener');
});

document.getElementById('year').textContent = new Date().getFullYear();
