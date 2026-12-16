import { Email, GuidePage, pageMetadata } from "@/app/(ja)/works/amishirube/shared";

export const metadata = pageMetadata("terms/", "Amishirube 使用條款、App 內買斷、回復購買項目和作品保存說明。", "zh-Hant");

export default function TermsPage() {
  return (
    <GuidePage page="terms/" lang="zh-Hant">
      <p>Amishirube 是 Mika Spark Studio 為 iPhone 和 iPad 推出的編織計數器。透過 App Store 發行時，適用 <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple 標準終端使用者授權合約（EULA）</a>。以下說明 App 功能與付款方式。</p>
      <h2>免費使用與一次買斷</h2>
      <p>第一件作品免費，不限時間。只要在 App 內購買一次，就能新增更多作品。無須訂閱，也不會自動續訂。付款前，請在 App Store 畫面上確認價格與購買條件。</p>
      <h2>回復購買項目與退款</h2>
      <p>使用購買時的 Apple 帳號登入後，請到「App 設定」選擇「回復購買項目」。若要申請退款，請<a href="https://reportaproblem.apple.com/">洽詢 Apple</a>。若因退款或其他原因導致購買失效，就無法再新增作品，但仍可開啟裝置上已有的作品。</p>
      <h2>作品紀錄與語音操作</h2>
      <p>回復購買項目只能回復新增多件作品的功能，無法還原作品資料或照片。重要照片請另外備份。環境音和說話方式都可能影響語音辨識，建議在編織的重要步驟核對針數與段數。</p>
      <h2>聯絡我們</h2>
      <p>Mika Spark Studio<br /><Email lang="zh-Hant" /></p>
      <p>更新日期：2026 年 12 月 16 日</p>
    </GuidePage>
  );
}
