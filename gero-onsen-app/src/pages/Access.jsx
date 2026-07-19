function Access() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>アクセス</h1>
        <p>下呂温泉(岐阜県下呂市)までの主な行き方をご紹介します。</p>
      </div>

      <div className="access-routes">
        <div className="route-card">
          <h3>🚃 電車でお越しの方</h3>
          <ul>
            <li>JR高山本線「下呂駅」下車、温泉街まで徒歩約10分</li>
            <li>名古屋駅からは特急「(ワイドビュー)ひだ」で約1時間30分〜2時間</li>
            <li>高山駅からは特急で約35〜45分</li>
            <li>大阪・新大阪方面からも特急「ひだ」の直通列車あり</li>
          </ul>
        </div>
        <div className="route-card">
          <h3>🚗 車でお越しの方</h3>
          <ul>
            <li>中央自動車道・中津川ICから国道257号・41号経由</li>
            <li>東海北陸自動車道・郡上八幡ICから国道256号経由</li>
            <li>名古屋方面から下道・高速あわせて約2時間が目安</li>
            <li>温泉街周辺には有料駐車場・旅館の駐車場あり</li>
          </ul>
        </div>
      </div>

      <div className="map-wrapper">
        <iframe
          title="下呂温泉の地図"
          src="https://www.google.com/maps?q=%E4%B8%8B%E5%91%82%E6%B8%A9%E6%B3%89&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="note">
        交通機関の時刻・運行状況は変更される場合があります。お出かけ前にJRおよび道路交通情報の公式サイトでご確認ください。
      </p>
    </div>
  )
}

export default Access
