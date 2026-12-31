import { layout } from './blog-render.mjs';

const documents = [
  {
    url: '/privacy-policy/',
    title: 'Privacy policy',
    description: 'How CartIQ handles website visits, launch emails, receipt photos, AI scanning and account deletion, and how to exercise your rights.',
    content: `<p class="lead">You can use the website calculators without joining CartIQ. If you scan a receipt in the app, the photo leaves your device and AI providers read it. A clear scan can be saved automatically.</p>
<p class="panel"><strong>Before you scan</strong> — cover names, card and loyalty details, barcodes linked to you, delivery addresses and prescription or other sensitive information. If you cannot cover these details, skip the upload.</p>
<h2>Who is responsible?</h2>
<p>Daniel Warnock, trading as CartIQ in the UK, is the controller for this website, the waiting list and the CartIQ app, including beta testing. Email CONTACT about any use of your information. This notice covers the UK GDPR, the Data Protection Act 2018 and the UK rules on electronic communications, as amended.</p>
<h2 id="website">Website and email updates</h2>
<p><strong>Browsing.</strong> Hostinger serves the website and images. Its systems may log your IP address, browser, requested page, time and errors. Google receives connection details including your IP address and browser when your browser requests Google Fonts. Our legitimate interests are delivering readable pages, maintaining availability and preventing abuse.</p>
<p><strong>Cookies and storage.</strong> Our website code uses no advertising pixels or analytics cookies. Calculators work in your browser and do not send the figures you enter to CartIQ. Hosting services may use essential security cookies. The app uses device storage for sign-in and session settings. Clearing site data can sign you out but does not erase server records.</p>
<p><strong>Waiting list.</strong> By selecting “Join the CartIQ waiting list” you consent to emails about launch and possible early access. The form requires a name (a nickname is fine), email and an interest to tailor invitations. Hostinger’s PocketBase stores these, the interest message, sign-up time and, for new entries, the wording version. Joining is optional. There is no general newsletter subscription. To stop, reply “unsubscribe” or email CONTACT at any time.</p>
<h2 id="receipts">Your account and receipts</h2>
<p><strong>Providing the app.</strong> We rely on performing our contract with you for the account and features you request. We receive your name, email and account ID from you or your sign-in provider. Without sign-in details we cannot provide a personal account. We store your budgets, points, preferences, purchases, corrections, category breakdowns and comparison results as you use those features.</p>
<p><strong>Optional AI scanning.</strong> We rely on your consent to send photos for AI reading. When you approve a scan, Base44 stores the photos privately and passes them to OpenAI and potentially Anthropic if readings disagree. They may see everything visible in the image. A scan can involve multiple readings and automated retries. You can decline, or email us to withdraw consent for further processing. Withdrawal cannot undo processing already carried out. You can still use the website calculators.</p>
<p>We extract retailer, branch, date, products, sizes, quantities, prices, discounts and totals. We use these details to provide your spending history and estimates under our contract. The app flags uncertain scans for review. You can correct an error in Receipts or ask us for help. We do not use this analysis to make decisions with legal or similarly significant effects, or to infer your health, religion or other sensitive traits.</p>
<p><strong>Price comparisons.</strong> We compare your basket with product and price records from receipts, manually entered historical prices and retailer information. Our legitimate interest in providing useful comparisons to shoppers means we may reuse product descriptions, packs, prices, offers, retailer and date to match products and improve the shared catalogue. We treat linkable source records as personal data. Other shoppers may see product prices and estimates, never your account details, photos or personal shopping history through this feature. You can object to this reuse.</p>
<p><strong>Notifications.</strong> If you opt in, we use your permission to store a push subscription and device identifier and send scan status updates via your browser or device provider. Turn these off in device settings or contact us to remove the registration.</p>
<h2>Support, security and payments</h2>
<p>For our legitimate interests in fixing errors, protecting accounts and handling disputes, we use support messages, scan status, diagnostic results, timestamps, error logs and relevant account records. Authorised administrators may inspect relevant records and images to investigate a problem. We use legal obligation where required to respond to rights requests, maintain statutory records or comply with a binding demand.</p>
<p>Where Apple subscriptions are available, Apple handles payment under its own <a href="https://www.apple.com/uk/legal/privacy/">privacy policy</a>. We use membership status and transaction identifiers as needed to provide paid access under the contract. We do not need your full payment card details.</p>
<h2>Who receives information and where?</h2>
<p>In addition to the providers above, Base44 hosts app accounts, files and processing jobs. Email delivery, infrastructure and support providers may process relevant information for us. We may disclose necessary details to professional advisers for legal claims or to authorities where the law requires it. We do not sell personal data or provide identifiable shopping histories to advertisers.</p>
<p>Providers and their subcontractors may process data outside the UK, including in the EEA and the US. UK adequacy regulations cover the EEA and eligible US organisations under the UK Extension to the EU–US Data Privacy Framework. For other restricted transfers we require appropriate safeguards, such as the UK International Data Transfer Agreement or the UK Addendum to EU standard contractual clauses, with a transfer assessment where required. Email us for the arrangements for a particular provider and a copy of applicable safeguards. See also <a href="https://base44.com/about-us/legal/dpa">Base44’s processing terms</a>.</p>
<h2 id="retention">How long we keep information</h2>
<ul>
<li>We keep waiting-list details until you withdraw, the launch and invitation emails finish or the project ends, whichever comes first. We may keep minimal consent evidence and a suppression entry while needed to demonstrate compliance and respect your opt-out.</li>
<li>We keep your account, budgets and purchase history while providing your account. Photos and scan records can remain linked for review, corrections and rescans until removal or account closure. Discarding a scan clears it from the queue but may leave a stored file. Contact us to remove the underlying image, including an abandoned upload.</li>
<li>We retain identifiable price sources while needed to check matches and investigate errors. We remove the link or delete the record when that purpose ends. Genuinely anonymous price statistics can remain indefinitely.</li>
<li>We keep push registrations while enabled and valid. We retain logs and correspondence for investigation and resolution, then only as needed for outstanding disputes, applicable claims periods or statutory duties. Restricted backup copies may remain until the backup cycle replaces them.</li>
</ul>
<h2 id="rights">Your rights and complaints</h2>
<p>Email CONTACT to ask for access, correction, deletion, restriction or a portable copy of eligible data. You can object to processing based on legitimate interests, stop direct marketing at any time and withdraw consent without affecting earlier lawful use. Some rights depend on the circumstances. We may need to verify your identity and normally respond within one month. We will explain any lawful extension or refusal.</p>
<p>To close an account, choose <strong>Request account deletion</strong> in the app or email us. This starts a manual process covering your login, photos and linked records. Save anything you need first. Cancel any Apple subscription separately.</p>
<p>To complain, email us with what happened. We will acknowledge your complaint within 30 days, investigate, keep you informed and explain the outcome without undue delay. You can also <a href="https://ico.org.uk/make-a-complaint/">complain to the Information Commissioner’s Office</a> or seek a judicial remedy.</p>
<p>CartIQ is designed for household shoppers. If a child has submitted information you think we should remove, please contact us. We will highlight material changes before they take effect and seek fresh consent where required.</p>`
  },
  {
    url: '/data-use-agreement/',
    title: 'Data use agreement',
    description: 'What you can upload to CartIQ, how grocery prices contribute to comparisons and how to stop sharing information.',
    content: `<p class="lead">This agreement explains what you allow CartIQ to do with your shopping data, what stays private and what other shoppers may see.</p>
<h2>When this applies</h2>
<p>This agreement is between you and Daniel Warnock trading as CartIQ in the UK. It applies when you accept it for the CartIQ app. Reading this page, using a free website calculator or joining the waiting list does not accept the agreement, start a subscription or give permission to scan receipts.</p>
<p>The <a href="/privacy-policy/">privacy policy</a> explains our legal grounds and your rights. Accepting this agreement does not give blanket consent to processing. We ask separately for optional scanning, notifications and launch emails.</p>
<h2>What you can upload</h2>
<p>Use your own shopping records or records you have authority to use. Remove other people’s information. Cover names, home addresses, payment and loyalty identifiers, personal barcodes, prescription details and anything else sensitive before uploading. Avoid including people or documents in the background. If you cannot remove those details, do not upload the image.</p>
<p>Keep your login secure. Tell us promptly if someone else has access or if you uploaded private information by mistake. Send the receipt date and retailer so we can locate it without another copy of the image.</p>
<h2>What you allow us to do</h2>
<p>You retain any rights you have in your material. You give us limited, non-exclusive, royalty-free permission to store, copy, process and display it to deliver your account, check errors, provide support and maintain the comparisons described below. We may use service providers for these tasks. Permission extends only as far as needed for those purposes and ends when the material is removed, subject to lawful retention. It does not override your data protection rights.</p>
<p>When you choose AI scanning, Base44 stores the photos and sends them to OpenAI and potentially Anthropic to read the receipt. Clear results can save automatically. Review flagged scans and correct mistakes. You can decline further scans or withdraw permission by emailing CONTACT. An upload already sent cannot be recalled.</p>
<h2>What contributes to comparisons</h2>
<p>For example, a receipt showing two litres of milk at £1.65 can help match that product and show a price for that retailer and date. Another shopper should see the product and price without learning who bought it or what else was in the basket.</p>
<p>We may use product descriptions, quantities, pack sizes, discounts, prices, dates and retailer details to check and improve catalogue entries. We keep account links and source records private. We do not give other shoppers access to your photos, personal budget or full purchases. You can object to catalogue reuse by emailing us.</p>
<p>We may publish or license price trends and statistics only where people cannot reasonably be identified, including by linking the results with other available information. Removing a name alone is insufficient. This agreement does not authorise selling identifiable or pseudonymous customer records, targeted advertising or training general-purpose AI models on your receipts.</p>
<h2>Using the estimates</h2>
<p>Basket comparisons are in beta. Matches can be incomplete and a different pack size, branch, date, loyalty price or promotion can change the result. A split shop may involve extra travel costs. Check current prices and availability before travelling. We welcome corrections. Please do not submit invented prices, try to identify other shoppers or access anyone else’s records.</p>
<h2>Ending use and resolving problems</h2>
<p>You can stop using CartIQ at any time. Save any records you need and select <strong>Request account deletion</strong> or email CONTACT. Removal is manual. We will deal with linked personal records as explained in the <a href="/privacy-policy/#retention">retention section</a>. We cannot identify and remove your contribution from genuinely anonymous statistics. Deleting the app does not close the account. Manage any paid plan separately in <a href="https://apps.apple.com/account/subscriptions">Apple subscriptions</a>.</p>
<p>We will explain material changes before they apply and request new agreement or consent where necessary. We will not use an update to retrospectively expand permissions over your data. Contact us with any concern. Nothing here limits your statutory consumer rights, our duty to use reasonable care and skill, any liability that cannot lawfully be excluded, or your right to bring a claim in your local courts.</p>`
  }
];

export function legalPages() {
  return Object.fromEntries(documents.map(({ url, title, description, content }) => {
    const sections = [];
    const html = content.replaceAll('CONTACT', '<a href="mailto:Info@cartiq.tech">Info@cartiq.tech</a>')
      .replace(/<h2(?: id="([^"]+)")?>([^<]+)<\/h2>/g, (_, id, heading) => {
        const anchor = id || 'section-' + (sections.length + 1);
        sections.push(`<li><a href="#${anchor}">${heading}</a></li>`);
        return `<h2 id="${anchor}">${heading}</h2>`;
      });
    const body = `<article class="reading">
<p class="kicker">CartIQ · Version 1.0 · 31 December 2026</p>
<h1>${title}</h1>
${html.replace('</p>', '</p><details><summary>On this page</summary><ol>' + sections.join('') + '</ol></details>')}
<p class="end"><a href="#main-content">Back to top</a></p>
</article>`;
    return [url, layout({ url, title: title + ' | CartIQ', description, body,
      schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: title, dateModified: '2026-12-31' } })];
  }));
}
