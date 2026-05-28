import { Link } from 'react-router-dom'
import skinImg from '/images/skin.jpeg'

function Home() {
  return (
    <>
      <section className="ag-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-md-6 text-center text-md-start mb-4 mb-md-0">
              <h1>Glow starts with care</h1>
              <p className="mb-4">Discover your perfect skincare routine</p>
              <Link to="/test" className="btn-pink">Start Skin Test</Link>
            </div>
            <div className="col-12 col-md-6 text-center">
              <img src={skinImg} alt="skincare" className="ag-hero-img" />
            </div>
          </div>
        </div>
      </section>

      <section className="container my-5">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="ag-card h-100">
              <h3>Skin Test</h3>
              <p>Find your skin type easily</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="ag-card h-100">
              <h3>Routine</h3>
              <p>Build a daily routine for healthy skin</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="ag-card h-100">
              <h3>Tips</h3>
              <p>Get the best skincare advice</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mb-5 text-center">
        <h2>About Aysel Glow</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
          Aysel Glow helps you understand your skin and create the perfect skincare routine.
        </p>
      </section>
    </>
  )
}

export default Home
