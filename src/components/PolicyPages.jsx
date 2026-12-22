import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import "../css/PolicyPages.css";

export function PrivacyPolicy() {
  return (
    <main className="policy-page" aria-labelledby="privacy-title">
      <Helmet>
        <title>Privacy Policy | Ty&apos;s Ginseng</title>
        <meta name="description" content="How Ty's Ginseng handles personal information and privacy requests." />
      </Helmet>
      <h1 id="privacy-title">Privacy Policy</h1>
      <p className="policy-updated">Last updated: December 21, 2026</p>
      <p>Ty&apos;s Ginseng uses information you provide to operate our website, respond to inquiries, and improve the user experience.</p>

      <h2>Information we collect and use</h2>
      <p>When you contact us or sign up for our newsletter, we receive the information you choose to provide, such as your name, email address, and message. We use this information to respond to you and send updates you request. You can unsubscribe from newsletters using the link in those emails.</p>
      <p>We have disabled Google Analytics and Microsoft Clarity, including click tracking, heatmaps, and session recordings.</p>

      <h2>Service providers and external websites</h2>
      <p>Information is processed by providers that support our website and newsletter services. Our shopping and newsletter links may take you to external services, including Barn2Door and Mailchimp. Information you submit on those services is subject to their privacy policies.</p>

      <h2>Your choices and privacy requests</h2>
      <p>See our <Link to="/cookies-policy">Cookies Policy</Link> for details about browser storage. For questions about your information, or to request access, correction, or deletion where applicable, email <a href="mailto:tylersaemrow@gmail.com">tylersaemrow@gmail.com</a>.</p>

      <h2>Policy updates</h2>
      <p>We may update this policy as our website or practices change. The date above identifies the latest revision.</p>
    </main>
  );
}

export function CookiesPolicy() {
  return (
    <main className="policy-page" aria-labelledby="cookies-title">
      <Helmet>
        <title>Cookies Policy | Ty&apos;s Ginseng</title>
        <meta name="description" content="Cookies and browser storage on the Ty's Ginseng website." />
      </Helmet>
      <h1 id="cookies-title">Cookies Policy</h1>
      <p className="policy-updated">Last updated: December 21, 2026</p>
      <p>We have disabled analytics for all visitors, including those who previously opted in.</p>

      <h2>What are cookies?</h2>
      <p>Cookies are small files stored in your browser when you visit a website. They can help a website recognize a browser and measure activity across visits. Similar technologies, such as local storage, can save information on your device.</p>

      <h2>How we use cookies and browser storage</h2>
      <ul>
        <li><strong>Website functionality:</strong> Our website uses local storage to remember cart contents and support administrator sign-in. Local storage stays in your browser until it is cleared or removed by the website.</li>
      </ul>

      <h2>Managing cookies</h2>
      <p>When you visit, the site attempts to delete old Google Analytics and Microsoft Clarity cookies it can access, along with your previous cookie preference.</p>
      <p>You can use your browser&apos;s privacy settings to block or delete cookies and clear local storage. Blocking storage may affect features such as remembering your cart or administrator sign-in. Deleting cookies alone does not prevent them from being set again on a later visit.</p>

      <h2>External services</h2>
      <p>When you follow links to our shopping, newsletter, or social media services, those services may use their own cookies. Review their policies to learn about their practices and controls.</p>

      <h2>More information</h2>
      <p>Read our <Link to="/privacy-policy">Privacy Policy</Link> for more about how information is used. For questions, email <a href="mailto:tylersaemrow@gmail.com">tylersaemrow@gmail.com</a>.</p>
    </main>
  );
}
