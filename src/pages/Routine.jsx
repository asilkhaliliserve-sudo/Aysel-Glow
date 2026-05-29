import { useState, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'

const skinTypes = ['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal']

const routines = {
  Dry: {
    morning: [
      'Gentle Creamy Cleanser',
      'Hydrating Toner',
      'Hyaluronic Acid Serum',
      'Rich Moisturizer',
      'Sunscreen SPF 30+',
    ],
    night: [
      'Oil-Based Cleanser',
      'Hydrating Toner',
      'Nourishing Serum (Hyaluronic Acid)',
      'Rich Night Cream',
      'Face Oil (optional)',
    ],
    tip: 'Avoid hot water and harsh cleansers — they strip your skin of natural oils.',
  },
  Oily: {
    morning: [
      'Foaming or Gel Cleanser',
      'Balancing Toner (Niacinamide)',
      'Lightweight Oil-Free Moisturizer',
      'Matte Sunscreen SPF 30+',
    ],
    night: [
      'Gel Cleanser',
      'Exfoliating Toner (BHA / Salicylic Acid)',
      'Lightweight Serum',
      'Oil-Free Moisturizer',
    ],
    tip: 'Do not skip moisturizer — skipping it signals your skin to produce even more oil.',
  },
  Combination: {
    morning: [
      'Gentle Balancing Cleanser',
      'Balancing Toner',
      'Lightweight Moisturizer',
      'Sunscreen SPF 30+',
    ],
    night: [
      'Gentle Cleanser',
      'Hydrating Toner',
      'Targeted Serum (hydrating on dry zones, BHA on T-zone)',
      'Lightweight Moisturizer',
    ],
    tip: 'Multi-mask once a week: clay on the T-zone, hydrating mask on dry cheeks.',
  },
  Sensitive: {
    morning: [
      'Fragrance-Free Gentle Cleanser',
      'Soothing Toner (Centella or Aloe)',
      'Calming Moisturizer',
      'Mineral Sunscreen SPF 30+',
    ],
    night: [
      'Fragrance-Free Gentle Cleanser',
      'Calming Serum (Centella / Niacinamide)',
      'Barrier Repair Cream',
    ],
    tip: 'Patch-test every new product on your inner arm before applying to your face.',
  },
  Normal: {
    morning: [
      'Gentle Cleanser',
      'Hydrating Toner',
      'Antioxidant Serum (Vitamin C)',
      'Balanced Moisturizer',
      'Sunscreen SPF 30+',
    ],
    night: [
      'Gentle Cleanser',
      'Toner',
      'Treatment Serum (Retinol or Peptides)',
      'Moisturizer',
    ],
    tip: 'Your skin is balanced — focus on prevention with antioxidants and consistent SPF.',
  },
}

function Routine() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramSkin = searchParams.get('skin')

  const testResultSkin = useRef(skinTypes.includes(paramSkin) ? paramSkin : null)
  const fromTest = testResultSkin.current !== null

  const [active, setActive] = useState(
    skinTypes.includes(paramSkin) ? paramSkin : 'Dry'
  )

  const routine = routines[active]

  const handleTab = (skin) => {
    setActive(skin)
    setSearchParams(skin !== paramSkin ? { skin } : {})
  }

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="mb-1">Skincare Routines</h1>
        {fromTest
          ? <p className="text-muted">Your result is <strong>{testResultSkin.current} Skin</strong> — browse other types with the tabs below</p>
          : <p className="text-muted">Select your skin type to see the recommended routine</p>
        }
      </div>

      <div className="routine-tabs mb-4">
        {skinTypes.map((skin) => (
          <button
            key={skin}
            onClick={() => handleTab(skin)}
            className={`routine-tab ${active === skin ? 'routine-tab-active' : ''}`}
          >
            {skin}
            {skin === testResultSkin.current && (
              <span className="routine-tab-badge">Your Result</span>
            )}
          </button>
        ))}
      </div>

      <div className="row g-4 justify-content-center">
        <div className="col-12 col-md-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">
            <h5 className="mb-3">☀️ Morning Routine</h5>
            {routine.morning.map((step, i) => (
              <div key={step} className="routine-step">
                <span className="me-2 text-muted">Step {i + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 col-md-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">
            <h5 className="mb-3">🌙 Night Routine</h5>
            {routine.night.map((step, i) => (
              <div key={step} className="routine-step">
                <span className="me-2 text-muted">Step {i + 1}</span>
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row justify-content-center mt-4">
        <div className="col-12 col-md-10">
          <div className="routine-tip">
            💡 <strong>Tip:</strong> {routine.tip}
          </div>
        </div>
      </div>

      <div className="text-center mt-4">
        <Link to="/test" className="btn btn-outline-secondary rounded-pill px-4">
          {fromTest ? 'Retake Test' : 'Take the Skin Test'}
        </Link>
      </div>
    </div>
  )
}

export default Routine
