import { Email, GuidePage, pageMetadata } from "@/app/(ja)/works/amishirube/shared";

export const metadata = pageMetadata("privacy/", "How Amishirube handles project data, photos, on-device voice commands, purchases and support requests.", "en");

export default function PrivacyPage() {
  return (
    <GuidePage page="privacy/" lang="en">
      <p>Mika Spark Studio does not collect your knitting projects, photos or voice recordings through Amishirube. Here’s how the app handles your information.</p>
      <h2>Projects and photos</h2>
      <p>Amishirube stores project names, knitting settings, stitch and row counts, and action history in the app on your device so you can resume your work. The project album stores a copy of each photo you take or select, along with the date and time you added it, the row count and the photo category. The app does not send this data to our servers.</p>
      <p>The app asks for camera access when you take a photo. If you use the system photo picker, only the images you select are imported. Photos taken in Amishirube are not automatically saved to your Photos library.</p>
      <h2>Microphone and speech recognition</h2>
      <p>Voice control is optional. When you use it, the app asks for microphone and speech recognition permissions. Apple’s speech recognition processes audio on your device to recognize commands in the app language. If on-device recognition is unavailable, Amishirube does not switch to server-based recognition.</p>
      <p>The app does not save audio or transcripts. It saves changes such as updated counts in your project. You can change microphone, speech recognition and camera permissions in Settings. You can count by tapping without granting these permissions.</p>
      <h2>Storage and deletion</h2>
      <p>Data stays on your device until deleted. To delete a photo from the app, open it in the project album and tap <strong>Remove from album</strong>. This won’t affect an original in your Photos library. To remove all local projects and photos, choose <strong>Delete App</strong>, not <strong>Offload App</strong>.</p>
      <p>Amishirube has no cloud sync of its own. Depending on your settings, device backups such as <a href="https://support.apple.com/en-us/108770">iCloud Backup</a> may include app data. You can manage backups in your device settings.</p>
      <h2>In-app purchases</h2>
      <p>Apple handles payments and purchase history. Amishirube uses Apple’s StoreKit to check whether you can add more projects and to restore purchases. We do not receive your payment details, such as credit card numbers. See Apple’s <a href="https://www.apple.com/legal/privacy/data/en/app-store/">App Store &amp; Privacy</a>.</p>
      <h2>Advertising and analytics</h2>
      <p>No separate account is required. The app contains no ads or third-party analytics tools and does not track you for advertising. For this website, see our <a href="/privacy/" hrefLang="ja">website privacy policy (in Japanese)</a>.</p>
      <h2>Contact and updates</h2>
      <p>If you email us, we use your email address and the details you send to investigate and reply. You can also contact us to review or delete your inquiry information. We’ll post any changes to this policy here.</p>
      <p>Mika Spark Studio<br /><Email lang="en" /></p>
      <p>Updated December 16, 2026</p>
    </GuidePage>
  );
}
