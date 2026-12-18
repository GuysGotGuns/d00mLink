# D00mLink

A self-contained, free static NFC profile for GitHub Pages. No build step, subscriptions, tracking, third-party scripts or paid dependencies.

## 1. Personalise before publishing
Open `profile.js` using Notepad or another text editor. Replace the blank strings with any public contact details you choose. Leave fields empty to keep them inactive. Use full HTTPS URLs for LinkedIn and GitHub.

The "Save contact" button automatically generates a vCard from the same configuration, including your current website URL. The standalone `contact.vcf` is a fallback for browsers with JavaScript disabled; update it manually if you change your public contact details. The visible fallback name, title and bio in `index.html` can also be changed if desired.

Edit the project descriptions and add optional public repo links in `index.html`. Change colour values in `style.css` if you want a different palette.

## 2. Deploy on GitHub Pages for £0
1. Log in at https://github.com/ or create a free account.
2. Create a new **public** repository called `d00mlink`.
3. Extract the ZIP. Upload the files **inside** the extracted folder to the repository root (including index.html, style.css, app.js, profile.js, contact.vcf, favicon.svg and .nojekyll). Do not upload the ZIP itself. Commit to the main branch.
4. In the repository, select Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch, then main and /(root). Click Save.
6. GitHub will display the published URL once deployment finishes. Expect something like https://YOUR-USERNAME.github.io/d00mlink/ (replace the username).
7. Open that actual URL on your iPhone and check the design, social links and contact card before writing it to your implant.

GitHub's instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 3. Programme the URL
Once the implant has healed sufficiently and your installer has cleared normal use:
- Open NFC Tools on your iPhone > Write > Add a record > URL/URI.
- Enter the exact published GitHub Pages HTTPS URL; select Write and scan the implant.
- Verify by reading it again. Do not choose any permanent lock option.
- Keep the same URL when updating the page so you don't need to rewrite the implant.

## 4. Update your profile
Open the GitHub repository, click profile.js, use the pencil to edit, then commit. GitHub Pages will republish. To update project descriptions, edit index.html. Your existing NFC link will still work.

## Privacy
GitHub Pages and the free public repository are public. Anyone who knows the URL can access it without scanning your implant. Never include private network addresses, RFID UIDs, credentials, home address, or confidential personal details. The site has no analytics or accounts. The contact fields are initially blank because they were not supplied. No assumption about the implant's installation status is made.

Implant product specifications: https://dangerousthings.com/products/next-v2/
