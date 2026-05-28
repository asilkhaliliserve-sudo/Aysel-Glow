import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const q1Options = ['Dry', 'Oily', 'Combination', 'Sensitive']
const q2Options = ['Never', 'Sometimes', 'Often']

function calcResult(q1, q2) {
  if (q1 === 'Sensitive') return 'Sensitive'
  if (q1 === 'Dry') return 'Dry'
  if (q1 === 'Oily' || q2 === 'Often') return 'Oily'
  if (q1 === 'Combination') return 'Combination'
  return 'Normal'
}

function Test() {
  const [q1, setQ1] = useState('')
  const [q2, setQ2] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!q1 || !q2) return
    const result = calcResult(q1, q2)
    navigate('/result', { state: { result } })
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-8 col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h1 className="text-center mb-4">Skin Type Test</h1>
            <form onSubmit={handleSubmit}>

              <p className="fw-bold mt-3">1. How does your skin feel?</p>
              {q1Options.map((opt) => (
                <label key={opt} className={`quiz-option ${q1 === opt ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="q1"
                    value={opt}
                    onChange={() => setQ1(opt)}
                  />
                  {opt}
                </label>
              ))}

              <p className="fw-bold mt-4">2. How often do you get acne?</p>
              {q2Options.map((opt) => (
                <label key={opt} className={`quiz-option ${q2 === opt ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="q2"
                    value={opt}
                    onChange={() => setQ2(opt)}
                  />
                  {opt}
                </label>
              ))}

              <div className="text-center mt-4">
                <button
                  type="submit"
                  className="btn-pink"
                  disabled={!q1 || !q2}
                >
                  See My Result
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Test
