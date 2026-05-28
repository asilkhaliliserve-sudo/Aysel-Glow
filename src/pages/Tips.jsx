const tips = [
  {
    title: 'Hydration',
    body: 'Drink enough water every day to keep your skin fresh and glowing.',
  },
  {
    title: 'Sunscreen',
    body: 'Always apply sunscreen before going outside, even on cloudy days.',
  },
  {
    title: 'Clean Skin',
    body: 'Wash your face twice daily to remove dirt and oil.',
  },
]

function Tips() {
  return (
    <div className="container my-5 text-center">
      <h1 style={{ color: '#e89ab0' }} className="mb-5">Skincare Tips</h1>
      <div className="row g-4 justify-content-center">
        {tips.map((tip) => (
          <div key={tip.title} className="col-12 col-md-8 col-lg-6">
            <div className="tip-box">
              <h3>{tip.title}</h3>
              <p>{tip.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tips
