![SaloneService Banner](images/Banner.png)

# SaloneService – Government Service Access Platform

**Government Services Made Easier for Everyone.**
# SaloneService — Government Service Access Platform

A responsive, multi-page front-end website built with **HTML5, CSS3 and vanilla JavaScript**, following the Web Design project direction.

## Pages
- `index.html` — Home
- `services.html` — Searchable and filterable service directory
- `service-detail.html` — Dynamic service details
- `offices.html` — Office directory information
- `downloads.html` — Sample downloadable resources
- `about.html` — About and objectives
- `contact.html` — Enquiry form with browser-side validation

## Run locally
Open `index.html` in a modern browser. No build tools or framework are required.

## Interactive features
1. Responsive mobile navigation.
2. Service directory keyword search.
3. Service category filter and URL query support.
4. Service detail content selected by URL parameter.
5. Enquiry form validation and feedback.
6. Downloadable sample resources.

## Important content note
This is an academic front-end demonstration, not an official government website. Service requirements, fees, office addresses, contacts and official forms are intentionally not presented as verified facts. Replace sample content with information verified directly from the responsible authorities before any real-world launch.

## Hero image
The homepage currently uses a remote Unsplash image URL as a temporary architectural background. Replace it with a licensed photograph of an appropriate Sierra Leone government building for final submission.


## Updated contact features
- Homepage hero now uses the supplied Sierra Leone government building photograph at `assets/sierra-leone-government-building.png`.
- Floating WhatsApp action opens `https://wa.me/23288178134` (the supplied number 088178134 with Sierra Leone country code +232).
- Floating local call action uses `tel:071665600`.
- The enquiry form still needs the recipient email address before a real email-delivery service can be configured. A static website cannot securely deliver email by itself; the project can use a hosted form endpoint (for example FormSubmit) once the receiver address is supplied and verified.


## Enquiry email delivery
- The contact form is configured to submit to `manehwisdom498@gmail.com` through FormSubmit (`https://formsubmit.co/`).
- On the first live submission, FormSubmit sends an activation/confirmation email to the recipient. The recipient must open that email and activate the form before messages can be delivered.
- Form delivery requires an internet connection and a deployed website (or a local environment allowed by the service). Test with a non-sensitive message after activation.
- This third-party service receives the submitted form fields. Do not collect sensitive personal or financial information through this student project form.


## Running and testing the email form
- Do not open `index.html` or `contact.html` by double-clicking the file (`file://`). FormSubmit requires the site to be served over HTTP/HTTPS.
- For local testing, run a local web server from the project folder, for example: `python -m http.server 8000`, then open `http://localhost:8000`.
- For public use, deploy the project to an HTTPS host such as GitHub Pages, Netlify or Vercel.
- The form uses FormSubmit's AJAX endpoint and displays success or failure feedback without navigating to a separate FormSubmit page.
- FormSubmit may require the recipient to activate the form through an email confirmation on first use. Delivery also depends on FormSubmit being available; a 522 page indicates a timeout at the FormSubmit host, not a browser-side website error.


## EmailJS setup for GitHub Pages
The contact form is switched from FormSubmit to the EmailJS browser SDK.
- Template ID from the supplied screenshot: `template_xk00yd7`.
- Service ID provisionally set to the latest ID supplied: `service_m39npp7`.
- Recipient is configured in the EmailJS template as `manehwisdom498@gmail.com`.
- Before publishing, replace `PASTE_NEW_EMAILJS_PUBLIC_KEY_HERE` in `assets/app.js` with the newly refreshed EmailJS **public** key.
- The earlier Account screenshot exposed the EmailJS private key. Refresh/rotate keys in EmailJS Account → General. Never put the private key in this website.
- Confirm `service_m39npp7` is the Gmail service connected to the intended account. An earlier screenshot also showed `service_o0vfl4s`; use the correct service ID if that earlier one is the actual connected Gmail service.
- Template variables expected: `{{name}}`, `{{email}}`, `{{time}}`, and `{{message}}`. The service/topic is included at the beginning of `message`.
- Template Reply To should be `{{email}}`; To Email should remain `manehwisdom498@gmail.com`.
- GitHub Pages serves static files over HTTPS, suitable for EmailJS. No private key or backend server is required.


## Final EmailJS public-key configuration
- EmailJS public key has been inserted into `assets/app.js`.
- Service ID: `service_m39npp7`.
- Template ID: `template_xk00yd7`.
- Recipient configured in EmailJS template: `manehwisdom498@gmail.com`.
- Keep the EmailJS private key secret; it is not used in this frontend project.
- Before publishing, verify the selected EmailJS service is the Gmail service and that the template fields are `name`, `email`, `time`, and `message`.
## Website Screenshots

### 1. Homepage
<img src="https://raw.githubusercontent.com/treviusmoriba-lang/SaloneService/main/screenshots/homepage.png" width="100%" alt="SaloneService Homepage">

### 2. Services Page
<img src="https://raw.githubusercontent.com/treviusmoriba-lang/SaloneService/main/screenshots/services.png" width="100%" alt="Services Page">

### 3. Government Offices
<img src="https://raw.githubusercontent.com/treviusmoriba-lang/SaloneService/main/screenshots/offices.png" width="100%" alt="Government Offices">

### 4. Downloads Page
<img src="https://raw.githubusercontent.com/treviusmoriba-lang/SaloneService/main/screenshots/downloads.png" width="100%" alt="Downloads Page">

### 5. About Page
<img src="https://raw.githubusercontent.com/treviusmoriba-lang/SaloneService/main/screenshots/about.png" width="100%" alt="About Page">

### 6. Project Wireframe
<img src="https://raw.githubusercontent.com/treviusmoriba-lang/SaloneService/main/screenshots/wireframe.png" width="100%" alt="Project Wireframe">