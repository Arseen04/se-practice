# Connect the contact form to email

The form asks for the visitor's name and GitHub profile URL. After the visitor consents, the receiver sends these details to the email address stored in your Google Apps Script project settings. The recipient address is not embedded in the public site or repository. Google Apps Script sends the email under the deploying account; keep the account secure and delete messages when they are no longer needed.

## One-time setup

1. Open [Google Apps Script](https://script.google.com/) while signed in to the Google account that should receive the form messages. Create a new project.
2. Replace the editor contents with [`google-apps-script.gs`](google-apps-script.gs) and save.
3. Open **Project Settings → Script Properties** and add `RECIPIENT_EMAIL` with the destination address as its value. The property stays in your Google project; do not paste the address into public site code.
4. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and **Who has access** to `Anyone`. Deploy and authorize the requested mail-sending permission. Anyone can call this public endpoint, so the receiver validates inputs, hides bot submissions, and suppresses duplicate GitHub submissions for one minute.
5. Copy the deployed URL ending in `/exec`. In `site/app.js`, set `CONTACT_ENDPOINT` to that URL. This is the endpoint the page uses for email delivery.
6. Upload the updated website assets to the hosting document root. Submit a synthetic test entry, check that the email arrives, then delete it.

If you edit the Apps Script after deployment, create a new version and update the deployment. The setup notice remains visible until `CONTACT_ENDPOINT` is configured. Never claim the form is live until the test email arrives.

## Data and abuse controls

The form has required consent, length and GitHub URL validation in the browser and receiver, plus a visually hidden honeypot. The receiver limits the name length, accepts only a GitHub profile URL, suppresses duplicate profiles for a minute, and returns no submitted values. The public endpoint can still be abused with varied submissions; monitor incoming mail and disable the deployment if needed. Do not collect sensitive data in this form. Google Apps Script quotas and account policy may affect delivery.
