import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/spots', icon: '🏘️', label: '観光スポット' },
  { to: '/yumeguri', icon: '♨️', label: '外湯めぐり' },
  { to: '/gourmet', icon: '🍮', label: 'グルメ' },
  { to: '/access', icon: '🚃', label: 'アクセス' },
]

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <span className="hero-badge">日本三名泉のひとつ</span>
        <h1>下呂温泉へようこそ</h1>
        <p>
          岐阜県下呂市、飛騨川のほとりに湧く下呂温泉は、有馬温泉・草津温泉と並ぶ「日本三名泉」のひとつ。
          つるつるとした肌触りの美肌の湯と、飛騨の山々に囲まれた風情ある温泉街が魅力です。
        </p>
      </section>

      <div className="quick-links">
        {quickLinks.map((item) => (
          <Link key={item.to} to={item.to} className="quick-link">
            <span className="icon">{item.icon}</span>
            <span className="label">{item.label}</span>
          </Link>
        ))}
      </div>

      <section className="intro-section">
        <h2>下呂温泉ってどんなところ?</h2>
        <p>
          開湯の歴史は平安時代にまでさかのぼるといわれ、江戸時代の儒学者・林羅山が三名泉のひとつに数えたことでも知られています。
          飛騨川沿いには宿が立ち並び、噴泉池や共同浴場を巡る「外湯めぐり」、合掌造りの家屋が集まる合掌村、
          温泉街を見下ろす温泉寺など、温泉街を歩くだけでも楽しめるスポットが点在しています。
          下呂プリンや飛騨牛など、ご当地グルメも豊富です。
        </p>
      </section>
    </div>
  )
}

export default Home
