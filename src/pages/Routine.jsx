const morning = ['Cleanser', 'Moisturizer', 'Sunscreen']
const night = ['Cleanser', 'Serum', 'Moisturizer']

function Routine() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">Daily Skincare Routine</h1>

      <div className="row g-4 justify-content-center">
        <div className="col-12 col-md-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">
            <h3 className="mb-3">☀️ Morning Routine</h3>
            {morning.map((step, i) => (
              <div key={step} className="routine-step">
                <span className="me-2 text-muted">Step {i + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 col-md-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">
            <h3 className="mb-3">🌙 Night Routine</h3>
            {night.map((step, i) => (
              <div key={step} className="routine-step">
                <span className="me-2 text-muted">Step {i + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Routine
