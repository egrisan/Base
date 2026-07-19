import Card from '../components/Card.jsx'
import baths, { tegataInfo } from '../data/baths.js'

function Yumeguri() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>外湯めぐり</h1>
        <p>下呂温泉ならではの「湯めぐり手形」を使って、旅館や共同浴場の湯を巡ってみましょう。</p>
      </div>

      <section className="info-box">
        <h2>{tegataInfo.name}とは</h2>
        <p>{tegataInfo.howItWorks}</p>
        <dl className="info-grid">
          <div>
            <dt>料金</dt>
            <dd>{tegataInfo.price}</dd>
          </div>
          <div>
            <dt>有効期限</dt>
            <dd>{tegataInfo.validity}</dd>
          </div>
          <div>
            <dt>購入場所</dt>
            <dd>{tegataInfo.whereToBuy}</dd>
          </div>
        </dl>
        <p className="note">{tegataInfo.note}</p>
      </section>

      <div className="card-grid">
        {baths.map((bath) => (
          <Card
            key={bath.id}
            icon={bath.icon}
            title={bath.name}
            subtitle={bath.type}
            description={bath.description}
          />
        ))}
      </div>
    </div>
  )
}

export default Yumeguri
