import { Email, GuidePage, pageMetadata } from "@/app/(ja)/works/amishirube/shared";

export const metadata = pageMetadata("terms/", "Amishirube terms of use, the one-time upgrade, restoring purchases and keeping your knitting records.", "en");

export default function TermsPage() {
  return (
    <GuidePage page="terms/" lang="en">
      <p>Amishirube is a knitting counter from Mika Spark Studio for iPhone and iPad. <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s standard end user license agreement (EULA)</a> applies to distribution through the App Store. The following notes explain the app’s features and payments.</p>
      <h2>Free use and the one-time upgrade</h2>
      <p>Your first project is free with no time limit. One in-app purchase lets you add more projects. There is no subscription or automatic renewal. Check the price and purchase terms on the App Store screen before buying.</p>
      <h2>Restores and refunds</h2>
      <p>With the same Apple Account you used to purchase, select <strong>Restore purchases</strong> in <strong>App Settings</strong>. To request a refund, <a href="https://reportaproblem.apple.com/">contact Apple</a>. If a refund or other change revokes your purchase, you can still open existing projects on your device but cannot add new ones.</p>
      <h2>Your records and voice commands</h2>
      <p>Restoring purchases restores the ability to add projects, not project data or photos. Keep separate copies of important photos. Background noise and how you speak may affect recognition, so check your counts at key points.</p>
      <h2>Contact</h2>
      <p>Mika Spark Studio<br /><Email lang="en" /></p>
      <p>Updated December 16, 2026</p>
    </GuidePage>
  );
}
