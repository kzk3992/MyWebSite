import { Email, GuidePage, pageMetadata } from "@/app/(ja)/works/amishirube/shared";

export const metadata = pageMetadata("support/", "Get help with Amishirube voice commands, counting rows and stitches, project photos and restoring purchases. Contact Mika Spark Studio.", "en");

export default function SupportPage() {
  return (
    <GuidePage page="support/" lang="en">
      <p>Already halfway through a scarf? You can start tracking it in Amishirube without counting from the beginning.</p>
      <h2>How do I start in the middle of a project?</h2>
      <p>Tap the sliders at the top of the counter to open <strong>Project settings</strong>. Enter your project name and the number of <strong>Rows finished</strong>, then save. If you’ve finished 26 rows, enter 26. You’ll see row 27 up next. You can also set a pattern repeat and an interval for increases.</p>
      <h2>What can I say while I knit?</h2>
      <p>Tap <strong>Voice</strong> and allow microphone and speech recognition access when prompted. Wait until the app is listening, then say one short command at a time. Commands and spoken replies follow the app language: English, Japanese or Mandarin (Taiwan).</p>
      <dl>
        <div><dt>Next stitch</dt><dd>Add one stitch to the current row.</dd></div>
        <div><dt>Add three stitches</dt><dd>Add three stitches.</dd></div>
        <div><dt>Go back three stitches</dt><dd>Subtract three stitches.</dd></div>
        <div><dt>Next row</dt><dd>Finish one row and reset the stitch count to zero.</dd></div>
        <div><dt>Go back two rows</dt><dd>Undo two rows and reset the stitch count to zero.</dd></div>
        <div><dt>Undo</dt><dd>Restore the counts from before your last action.</dd></div>
        <div><dt>Where am I?</dt><dd>Hear your position and the next increase, if set.</dd></div>
      </dl>
      <p>“Next” adds one stitch. To advance a row, say “Next row.” You can only advance one row at a time. If the count changes by mistake, say “Undo.”</p>
      <h2>Why won’t voice control start, or why did it stop?</h2>
      <p>Your device needs on-device speech recognition for the app language. In Settings, check that Amishirube can use the microphone and speech recognition. End any calls or recordings and tap <strong>Voice</strong> again.</p>
      <p>Listening stops when you count manually, leave the counter or go about five minutes without a command. You can always use + and − for stitches, and <strong>Finish row</strong> or <strong>Unravel 1 row</strong> for rows.</p>
      <h2>How do I save a photo?</h2>
      <p>Tap the photo icon to open <strong>Project Album</strong>. Choose <strong>In Progress</strong> or <strong>Finished</strong>, then <strong>Take photo</strong> or <strong>Choose photo</strong>. Progress photos show how many rows you’d finished when you added the photo.</p>
      <p>If the camera won’t open, check its permission in Settings. Photos taken in the app stay in the project album and aren’t automatically saved to your Photos library.</p>
      <h2>Can I switch between projects?</h2>
      <p>Tap the project name to open <strong>Projects</strong>. Your first project is free with no time limit. A one-time purchase in <strong>App Settings</strong> unlocks additional projects. Each has its own counts and photos.</p>
      <h2>How do I restore a purchase?</h2>
      <p>Sign in to the App Store with the Apple Account you used to buy the upgrade. Connect to the internet and tap the gear, then <strong>App Settings → Restore purchases</strong>. This restores the feature, not your projects or photos. Please contact us before deleting the app to avoid losing your work.</p>
      <h2>Contact support</h2>
      <p>Please include your device model, iOS or iPadOS version, what you tapped and what happened. Don’t send passwords or payment details.</p>
      <p>Mika Spark Studio<br /><Email lang="en" /></p>
    </GuidePage>
  );
}
