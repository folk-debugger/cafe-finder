
import { useState } from 'react'
import { Capacitor } from '@capacitor/core'
import { Geolocation } from '@capacitor/geolocation'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')

const getMyLocation = async () => {
  try {
    setLoading(true)
    setError('')

    let position

    if (Capacitor.isNativePlatform()) {
      // Android app permission
      const permission = await Geolocation.requestPermissions()

      if (
        permission.location !== 'granted' &&
        permission.coarseLocation !== 'granted'
      ) {
        setError('Please allow location permission.')
        return
      }

      position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000
      })

    } else {
      // Browser location permission
      position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 15000
          }
        )
      })
    }

    const latitude = position.coords.latitude
    const longitude = position.coords.longitude

    setLocation(
      `Latitude: ${latitude.toFixed(5)}, Longitude: ${longitude.toFixed(5)}`
    )

  } catch (err) {
    setError(err.message || 'Unable to get your location.')

  } finally {
    setLoading(false)
  }
}

  const cafes = [
    { name: 'Brew Corner', rating: '4.5', reviews: '250', distance: '1.2 km' },
    { name: 'Coffee Culture', rating: '4.3', reviews: '180', distance: '2.0 km' },
    { name: 'The Coffee House', rating: '4.7', reviews: '320', distance: '2.5 km' }
  ]

  const filteredCafes = cafes.filter((cafe) =>
    cafe.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">

      <nav className="navbar">
        <h2>☕ CafeFinder</h2>
        <button onClick={getMyLocation} disabled={loading}>
  {loading ? 'Getting Location...' : 'My Location'}
</button>
{location && <p className="location-text">📍 {location}</p>}

{error && <p className="location-error">{error}</p>}
      </nav>

      <section className="hero">
        <h1>Find Your Perfect Cafe</h1>
        <p>Discover the best cafes around you.</p>

        <div className="search">
          <input
            type="text"
            placeholder="Search cafes or locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>
      </section>

      <section className="cafes">
        <h2>Explore Nearby Cafes</h2>
        <p>Your favourite coffee spot is waiting for you!</p>

        <div className="cafe-list">

          {filteredCafes.length > 0 ? (
            filteredCafes.map((cafe, index) => (
              <div className="cafe-card" key={index}>

                <div className="cafe-image">☕</div>

                <div className="cafe-info">
                  <h3>{cafe.name}</h3>
                  <p>⭐ {cafe.rating} ({cafe.reviews} reviews)</p>
                  <p>📍 {cafe.distance} away</p>
                </div>

                <button>Directions</button>

              </div>
            ))
          ) : (
            <p>No cafes found. Try another name!</p>
          )}

        </div>
      </section>

    </div>
  )
}

export default App

