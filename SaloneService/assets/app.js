// SaloneService front-end interactions (academic demonstration)
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });

const search = document.querySelector('#serviceSearch');
const filter = document.querySelector('#categoryFilter');
const cards = [...document.querySelectorAll('.service-card')];
const noResults = document.querySelector('#noResults');
function filterServices() {
  if (!cards.length) return;
  const term = (search?.value || '').toLowerCase().trim();
  const category = filter?.value || 'all';
  let visible = 0;
  cards.forEach(card => {
    const matches = card.textContent.toLowerCase().includes(term) && (category === 'all' || card.dataset.category === category);
    card.hidden = !matches; if (matches) visible++;
  });
  if (noResults) noResults.hidden = visible !== 0;
}
search?.addEventListener('input', filterServices);
filter?.addEventListener('change', filterServices);
const params = new URLSearchParams(location.search);
if (search && params.has('q')) { search.value = params.get('q'); filterServices(); }
if (filter && params.has('category')) { filter.value = params.get('category'); filterServices(); }

const detailData = {
  birth: ['Birth registration information','General guidance for people seeking information about birth registration.',['Ask the responsible civil registration authority for the current application process.','Confirm which supporting documents are required for the circumstances.','Check whether an appointment or in-person submission is needed.']],
  identity: ['National identity information','General guidance for national identity registration enquiries.',['Confirm eligibility and the current registration procedure with the responsible authority.','Ask which identity and supporting documents are required.','Verify current fees, service points and collection arrangements directly.']],
  business: ['Business registration information','General guidance for people preparing to register a business.',['Confirm the appropriate business structure and registration route.','Ask for the current document checklist and applicable fees.','Verify submission and collection procedures with the responsible authority.']],
  education: ['Education service enquiries','A starting point for questions about education-related public services.',['Identify the education service or programme relevant to your enquiry.','Contact the responsible office to confirm eligibility and documentation.','Verify dates, procedures and any applicable charges.']],
  public: ['Public service information','General guidance for locating public administration information.',['Identify the department responsible for the service.','Confirm the correct office, contact channel and opening hours.','Ask for current requirements before visiting.']],
  permits: ['Permits and licences','General guidance for permit and licence enquiries.',['Identify the permit or licence relevant to your activity.','Confirm the responsible authority and current application checklist.','Verify fees, validity period and renewal procedure.']]
};
const detailTitle = document.querySelector('#detailTitle');
if (detailTitle) {
  const item = detailData[params.get('id')] || detailData.public;
  detailTitle.textContent = item[0]; document.querySelector('#detailIntro').textContent = item[1];
  const list = document.querySelector('#detailRequirements'); list.innerHTML = '';
  item[2].forEach(text => { const li = document.createElement('li'); li.textContent = text; list.appendChild(li); });
}

// EmailJS configuration for the SaloneService enquiry form.
// Add the newly refreshed EmailJS public key before publishing.
const EMAILJS_PUBLIC_KEY = 'Vuqmd1OjfHFfq5fQi';
const EMAILJS_SERVICE_ID = 'service_m39npp7';
const EMAILJS_TEMPLATE_ID = 'template_xk00yd7';

const enquiryForm = document.querySelector('#enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', async event => {
    event.preventDefault();
    const feedback = document.querySelector('#formFeedback');

    if (!enquiryForm.checkValidity()) {
      feedback.textContent = 'Please complete all required fields with valid information.';
      feedback.className = 'form-feedback error';
      enquiryForm.reportValidity();
      return;
    }

    if (!window.emailjs || EMAILJS_PUBLIC_KEY === 'Vuqmd1OjfHFfq5fQi') {
      feedback.textContent = 'Email is not fully configured yet. Please contact us using WhatsApp or the call button.';
      feedback.className = 'form-feedback error';
      return;
    }

    const submitButton = enquiryForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    feedback.textContent = 'Sending your enquiry...';
    feedback.className = 'form-feedback';

    const values = new FormData(enquiryForm);
    const name = String(values.get('fullName') || '').trim();
    const email = String(values.get('email') || '').trim();
    const topic = String(values.get('topic') || '').trim();
    const enquiry = String(values.get('message') || '').trim();

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name,
        email,
        time: new Date().toLocaleString(),
        message: `Service/topic: ${topic}\n\nEnquiry:\n${enquiry}`
      }, { publicKey: EMAILJS_PUBLIC_KEY });

      feedback.textContent = 'Thank you. Your enquiry has been sent successfully.';
      feedback.className = 'form-feedback success';
      enquiryForm.reset();
    } catch (error) {
      console.error('EmailJS submission failed:', error);
      feedback.textContent = 'We could not send your enquiry. Please try again later, or contact us using the WhatsApp or call buttons.';
      feedback.className = 'form-feedback error';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
}
