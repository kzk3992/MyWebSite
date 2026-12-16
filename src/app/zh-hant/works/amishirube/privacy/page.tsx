import { Email, GuidePage, pageMetadata } from "@/app/(ja)/works/amishirube/shared";

export const metadata = pageMetadata("privacy/", "瞭解 Amishirube 如何處理作品資料、照片、裝置端語音辨識、App 內購買項目及客服來信。", "zh-Hant");

export default function PrivacyPage() {
  return (
    <GuidePage page="privacy/" lang="zh-Hant">
      <p>Mika Spark Studio 不會透過 Amishirube 蒐集你的編織作品、照片或錄音。以下說明 App 如何處理你的資料。</p>
      <h2>作品與照片</h2>
      <p>為了讓你從上次停下的地方接著織，作品名稱、編織設定、針數、段數和操作紀錄都會儲存在裝置上的 App 內。作品相簿會保留你拍攝或選取的照片副本，並記下加入的日期與時間、段數及照片類別。App 不會將這些資料傳送到本工作室的伺服器。</p>
      <p>拍照時，App 會詢問是否允許使用相機。透過系統的照片選擇器匯入時，只會讀取你選取的照片。在 App 內拍攝的照片不會自動存入裝置的「照片」圖庫。</p>
      <h2>麥克風與語音辨識</h2>
      <p>你可以自行決定是否使用語音操作。啟用時，App 會要求麥克風和語音辨識權限。App 使用 Apple 的語音辨識功能，在裝置上處理音訊，以辨識 App 顯示語言的指令。如果裝置端語音辨識無法使用，App 不會改用伺服器進行辨識。</p>
      <p>App 不會儲存錄音或逐字稿。執行指令後變更的針數和段數等資料會記錄在作品中。你可以在裝置的「設定」中變更麥克風、語音辨識和相機權限。即使不授權，仍可點按計數。</p>
      <h2>資料的保存與刪除</h2>
      <p>資料會保留在裝置上，直到你刪除為止。在作品相簿中開啟照片，點「從相簿移除」，即可刪除 App 內的照片，不會影響「照片」圖庫中的原始照片。若要刪除裝置上所有作品和照片，請選「刪除 App」，而不是「卸載 App」。</p>
      <p>Amishirube 本身不提供雲端同步功能。視裝置設定而定，<a href="https://support.apple.com/zh-tw/108770">iCloud 備份</a>等裝置備份可能包含 App 資料。你可以在裝置的「設定」中管理備份。</p>
      <h2>App 內購買項目</h2>
      <p>付款與購買紀錄由 Apple 管理。App 透過 Apple 的 StoreKit 確認購買狀態，讓你新增更多作品或回復購買項目。本工作室不會取得信用卡號等付款資訊。詳情請參閱 Apple 的<a href="https://www.apple.com/legal/privacy/data/zh-tw/app-store/">「App Store 與隱私權」</a>。</p>
      <h2>廣告與使用分析</h2>
      <p>使用本 App 不必另外註冊帳號。App 內沒有廣告或第三方分析工具，也不會為了廣告目的追蹤你。關於瀏覽本網站時的資料處理方式，請參閱<a href="/privacy/" hrefLang="ja">網站隱私權政策（日文）</a>。</p>
      <h2>聯絡與政策更新</h2>
      <p>你來信時，我們會使用你提供的電子郵件地址和來信內容，調查並回覆問題。若想查閱或刪除來信資料，也可透過以下信箱聯絡我們。政策如有更新，將公布於本頁。</p>
      <p>Mika Spark Studio<br /><Email lang="zh-Hant" /></p>
      <p>更新日期：2026 年 12 月 16 日</p>
    </GuidePage>
  );
}
