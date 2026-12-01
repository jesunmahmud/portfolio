# Md. Jesun Mahmud — Portfolio

A responsive personal portfolio for Md. Jesun Mahmud, a Computer Science and Engineering student at Daffodil International University. The site presents his education, technical skills, academic projects and presentations, certificates, CV, and contact options.

## Features

- Responsive dark-themed layout with desktop navigation and a mobile menu.
- Single-page navigation using section anchors.
- Hero section with rotating typing text and social profile links.
- About section and undergraduate/HSC/SSC education timeline.
- Skills and academic project cards rendered from JavaScript configuration.
- Academic presentations and certificate gallery.
- Certificate lightbox with original-image download.
- CV PDF preview, open-in-new-tab link, and download link.
- Contact form with client-side validation.
- Scroll reveal, card hover animation, back-to-top button, and reduced-motion support.
- SEO metadata, Open Graph tags, Twitter card, Person structured data, `robots.txt`, and `sitemap.xml`.

## Technology

- Semantic HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome 6.5.1 and Google Fonts (loaded from CDNs)

No frontend framework, package manager, or build step is required. Google Fonts and Font Awesome need an internet connection; the page content and local assets are served from this project.

## Run locally

You can open `index.html` directly, or serve the project folder locally. For example, with Python installed:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. VS Code's Live Server extension can also be used.

## Project structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── robots.txt
├── sitemap.xml
└── assets/
    ├── profile.jpg
    ├── hsc.jpg
    ├── ssc.jpg
    └── MD_Jesun_Mahmud_CV.pdf
```

## Portfolio content

### Education

- B.Sc. in Computer Science and Engineering — Daffodil International University; currently studying; Student ID 242-15-364.
- HSC — Khulna Govt. Model School and College; GPA 4.75/5.00.
- SSC — Metro Police Line High School; GPA 5.00/5.00.

### Skills

The skills list and current proficiency descriptions are maintained in `CONFIG.skills` in `script.js`. It includes C, C++, Java, JavaScript, computer science fundamentals, Microsoft Office, Cisco Packet Tracer, Git/GitHub, VS Code, and Flex/Bison.

### Academic projects

Project cards are defined in `CONFIG.projects` in `script.js`:

- Movie Rating Database Management System
- Application of Data Structures in Agri-Business Problem Solving
- Networking Lab Activities with Cisco Packet Tracer

These are presented as academic projects. Repository links are not shown unless actual project URLs are added to the configuration and the rendering is updated to use them.

## Updating the site

### Social links, skills, projects, and certificates

Edit the `CONFIG` object near the top of `script.js`:

- `social`: Facebook, WhatsApp, LinkedIn, Telegram, GitHub, and email. Empty values are omitted from the page.
- `skills`: skill categories, item names, and proficiency descriptions.
- `projects`: project titles, categories, descriptions, technologies, and status.
- `certificates`: certificate titles and image paths.
- `cvPdf`: path to the CV PDF.
- `contactEndpoint`: optional contact form endpoint.

External social links open in a new tab with `noopener noreferrer`. Update profile text, page metadata, and structured data in `index.html` when personal details change. Update the profile image path in the hero image markup in `index.html` if you replace the image.

### CV

The current CV is `assets/MD_Jesun_Mahmud_CV.pdf`. Its path is configured by `cvPdf` in `script.js`. Replace the file or update this path when publishing a newer CV. The preview is embedded in the CV section, with separate view and download actions. If `cvPdf` is empty, the page keeps the CV-unavailable placeholder and hides the CV links.

### Contact form

The form validates name, email, subject, and message in the browser.

By default, `contactEndpoint` is empty. The form then opens a prefilled email in the visitor's email application and explicitly says no automatic submission was made. It does not send messages by itself.

To enable direct sending, configure a suitable endpoint (for example, Formspree or a Vercel serverless function) in `contactEndpoint`. The endpoint must accept a JSON `POST` containing `name`, `email`, `subject`, and `message`, and return a successful HTTP status when the message has been accepted. Do not put private API keys or secrets in client-side JavaScript.

## Deployment

This is a static website and can be deployed to Vercel by importing the repository. No build command or output directory is needed; serve the project root. The canonical URL, Open Graph URLs, sitemap, and robots sitemap reference currently use:

`https://portfolio-jesun.vercel.app/`

Update those URLs in `index.html`, `sitemap.xml`, and `robots.txt` if the production domain changes.
