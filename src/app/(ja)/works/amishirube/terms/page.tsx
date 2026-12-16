import { Email, GuidePage, pageMetadata } from "../shared";

export const metadata = pageMetadata("terms/", "あみしるべの利用条件、アプリ内購入、購入の復元、作品の保管について。");

export default function TermsPage() {
  return (
    <GuidePage page="terms/">
      <p>「あみしるべ」はMika Spark Studioが提供するiPhone・iPad向け編み物カウンターです。App Storeでの配信にあたっては、<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Appleの標準エンドユーザ使用許諾契約（EULA）</a>が適用されます。以下は、本アプリの機能とお支払いに関するご案内です。</p>
      <h2>無料で使える範囲と買い切り購入</h2>
      <p>1作品目に利用期限はありません。2作品目以降の追加は、一度のアプリ内購入で利用できるようになります。定期購読や自動更新はありません。価格と購入条件は購入時にApp Storeの画面でご確認ください。</p>
      <h2>購入の復元・返金</h2>
      <p>購入時と同じApple Accountをお使いの場合、「アプリ設定」の「購入を復元」から購入状態を確認できます。返金の申請は<a href="https://reportaproblem.apple.com/">Appleの窓口</a>で行ってください。返金などで購入が無効になると、新しい作品は追加できなくなります。端末に保存された作成済みの作品は引き続き開けます。</p>
      <h2>記録と音声操作</h2>
      <p>購入の復元で戻るのは複数作品を追加する機能であり、作品データや写真ではありません。大切な写真は別途お手元にも保管してください。音声認識は周囲の音や話し方によって結果が変わるため、節目で目数・段数をお確かめください。</p>
      <h2>お問い合わせ</h2>
      <p>Mika Spark Studio<br /><Email /></p>
      <p>2026年12月15日 作成／2026年12月16日 更新</p>
    </GuidePage>
  );
}
