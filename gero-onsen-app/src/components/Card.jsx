function Card({ icon, title, subtitle, description, tags }) {
  return (
    <article className="card">
      <div className="card-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        <p>{description}</p>
        {tags && tags.length > 0 && (
          <ul className="card-tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default Card
