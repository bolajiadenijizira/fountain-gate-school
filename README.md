# Fountain Gate website (plain HTML, CSS, JS)

Files: index.html, fees.html, pay.html, style.css, app.js, config.js. No install, no server.

## Edit
Open `config.js`: school details, fees, bank details, announcements, colors. Replace every [placeholder].

## Run
Double-click `index.html`. (The form only sends once it is online and connected, see below.)

## Publish (free)
GitHub Pages: upload all files to your repo (e.g. your Fountain-gate repo), Settings > Pages. Or Netlify / Cloudflare Pages: drag the folder in.

## Make the payment form send receipts to the school email
A website with no server cannot save uploads itself, so connect a form service:
1. Create a form on a form service that supports file uploads and emails you (Formspree, Web3Forms, Basin or similar). Set it to email fountaingatemontessorijalingo@gmail.com. Check their plan allows file attachments and your 5 MB limit.
2. Paste its address into `formEndpoint` in `config.js` (and `formAccessKey` if it gives you one).
3. Submit a test and confirm the email arrives with the photo attached.
Until then, the form shows a WhatsApp button so parents can still send proof.

## Privacy
Receipts go only to the school email, so keep that inbox limited to authorized staff and use a strong password with 2-step verification. Delete old receipts when no longer needed. Never ask for card numbers; online payment goes to the provider's own page.
The file checks in the browser (JPG/PNG/PDF, 5 MB) help parents but can be bypassed, so rely on your form service's own limits too.
