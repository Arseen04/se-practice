/**
 * Public form receiver for the A.S. personal site.
 * Recipient is stored in Script Properties, never in the public website.
 */
function doPost(e) {
  var ok = false;
  try {
    var data = (e && e.parameter) || {};
    // Quietly discard bot submissions caught by the visually hidden honeypot.
    if (String(data.website || '').trim() !== '') return response_(true);

    var name = clean_(data.name, 80);
    var github = String(data.github || '').trim();
    var consent = String(data.consent || '') === 'yes';
    var profilePattern = /^https:\/\/github\.com\/[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?\/?$/;
    if (!name || !profilePattern.test(github) || !consent) return response_(false);

    var recipient = PropertiesService.getScriptProperties().getProperty('RECIPIENT_EMAIL');
    if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) throw new Error('Recipient email is not configured');
    var duplicateKey = Utilities.base64EncodeWebSafe(
      Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, github.toLowerCase())
    );
    var cache = CacheService.getScriptCache();
    if (cache.get(duplicateKey)) return response_(false);
    MailApp.sendEmail({
      to: recipient,
      subject: 'Portfolio contact request from ' + name,
      body: 'A visitor agreed to be contacted.\n\nName: ' + name + '\nGitHub: ' + github + '\n\nThis message was sent by the portfolio contact form.'
    });
    cache.put(duplicateKey, 'sent', 60);
    ok = true;
  } catch (err) {
    // Do not send exception details or submitted values back to the public page.
    console.error('Form submission failed: ' + err.message);
  }
  return response_(ok);
}

function clean_(value, maxLength) {
  return String(value || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, maxLength);
}

function response_(ok) {
  var payload = JSON.stringify({ type: 'portfolio-contact-result', ok: Boolean(ok) });
  var html = '<!doctype html><meta charset="utf-8"><script>parent.postMessage(' + payload + ', "*");</script>';
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
