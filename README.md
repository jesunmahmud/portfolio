# Md. Jesun Mahmud Portfolio

A responsive personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. It contains no framework or backend dependency.

## Run locally

Open `index.html` directly or serve the folder with any static server.

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Update central information

Edit the `CONFIG` object in `script.js`:

- Personal information
- Social profile links
- Profile image
- CV PDF path
- Certificates
- Skills
- Projects
- Contact endpoint

## CV setup

The current CV is `assets/MD_Jesun_Mahmud_CV.pdf`, configured through `cvPdf` in `script.js`. Replace that path when you update the PDF.

The CV section embeds the PDF for preview and provides separate view and download links. If `cvPdf` is empty, the website shows a CV Coming Soon state.

## Contact setup

The form is truthful by default: without a configured endpoint, it opens the user's email application and clearly states that no automatic submission occurred.

To enable direct submission, set `contactEndpoint` to a secure Formspree endpoint or Vercel serverless endpoint. Do not place private API keys or secrets in `script.js`.

## Deployment

Deploy the repository to Vercel as a static site. The project uses hash navigation and relative asset paths.
