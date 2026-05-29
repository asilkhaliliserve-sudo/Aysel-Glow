import { useLocation, Link } from 'react-router-dom'

const descriptions = {
  Dry: 'Your skin tends to feel tight and may flake. Focus on rich moisturizers and gentle cleansers.',
  Oily: 'Your skin produces extra oil which can lead to shine and breakouts. Look for lightweight, non-comedogenic products.',
  Combination: 'Your skin is oily in some areas (like the T-zone) and dry in others. You might need different products for different areas.',
  Sensitive: 'Your skin reacts easily to products or the environment. Stick to fragrance-free and gentle formulas.',
  Normal: 'Lucky you! Your skin is well-balanced. Keep up with a basic routine to maintain it.',
}

function Result() {
  const location = useLocation()
  const result = location.state?.result

  if (!result) {
    return (
      <div className="container my-5 text-center">
        <p>No result found. Please take the skin test first.</p>
        <Link to="/test" className="btn-pink mt-3">Go to Test</Link>
      </div>
    )
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-8 col-md-6">
          <div className="result-box">
            <p className="text-muted">Based on your answers, your skin may be:</p>
            <h2>{result} Skin</h2>
            <p className="mt-3">{descriptions[result]}</p>
            <div className="mt-4 d-flex flex-wrap gap-2 justify-content-center">
              <Link to={`/routine?skin=${result}`} className="btn-pink">See Routine</Link>
              <Link to="/test" className="btn btn-outline-secondary rounded-pill px-4">Retake Test</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Result
