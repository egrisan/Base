import Card from '../components/Card.jsx'
import gourmet from '../data/gourmet.js'

function Gourmet() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>グルメ情報</h1>
        <p>温泉巡りの合間に楽しみたい、下呂温泉のご当地グルメをご紹介します。</p>
      </div>
      <div className="card-grid">
        {gourmet.map((item) => (
          <Card
            key={item.id}
            icon={item.icon}
            title={item.name}
            subtitle={item.category}
            description={item.description}
          />
        ))}
      </div>
    </div>
  )
}

export default Gourmet
