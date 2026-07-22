const items = ['REACT', 'TYPESCRIPT', 'JAVASCRIPT', 'HTML5', 'CSS3', 'VUE', 'NODE.JS', 'MYSQL', 'MONGODB', 'GIT'];

function Marquee() {
  const strip = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {strip.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
