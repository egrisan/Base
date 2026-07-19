import Card from '../components/Card.jsx'
import spots from '../data/spots.js'

function Spots() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>観光スポット</h1>
        <p>温泉街の散策で立ち寄りたい、下呂温泉の代表的な観光スポットをご紹介します。</p>
      </div>
      <div className="card-grid">
        {spots.map((spot) => (
          <Card
            key={spot.id}
            icon={spot.icon}
            title={spot.name}
            description={spot.description}
            tags={spot.tags}
          />
        ))}
      </div>
    </div>
  )
}

export default Spots
