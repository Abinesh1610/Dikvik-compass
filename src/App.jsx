import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Compass, Crosshair, LocateFixed, RotateCcw, Smartphone, Navigation, Info, Sun, Moon, Signal, SignalZero } from 'lucide-react'

const CARDINALS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
const LABELS = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest']
const normalize = value => (value % 360 + 360) % 360
const getDirection = heading => Math.round(normalize(heading) / 45) % 8
const screenAngle = () => window.screen?.orientation?.angle ?? window.orientation ?? 0

function readHeading(event) {
  // iOS Safari exposes a calibrated compass heading directly.
  if (typeof event.webkitCompassHeading === 'number' && Number.isFinite(event.webkitCompassHeading)) {
    return normalize(event.webkitCompassHeading)
  }
  // Android/other browsers may expose absolute alpha (0° when device points north).
  if (typeof event.alpha === 'number' && event.absolute) {
    return normalize(360 - event.alpha + screenAngle())
  }
  return null
}

export default function App() {
  const [heading, setHeading] = useState(0)
  const [mode, setMode] = useState('manual')
  const [status, setStatus] = useState('Ready to connect')
  const [accuracy, setAccuracy] = useState('—')
  const [dark, setDark] = useState(true)
  const [sensorSupported, setSensorSupported] = useState(true)
  const [permission, setPermission] = useState('unknown')
  const [error, setError] = useState('')
  const [manual, setManual] = useState(0)
  const [lastUpdated, setLastUpdated] = useState('')
  const watchRef = useRef(false)
  const timeoutRef = useRef(null)

  const directionIndex = getDirection(heading)
  const ticks = useMemo(() => Array.from({ length: 72 }, (_, i) => i), [])

  const onOrientation = useCallback(event => {
    const next = readHeading(event)
    if (next === null) {
      setStatus('Waiting for absolute heading')
      return
    }
    setHeading(next)
    setManual(Math.round(next))
    setMode('live')
    setStatus('Live sensor connected')
    setAccuracy(typeof event.webkitCompassAccuracy === 'number' ? `±${Math.round(event.webkitCompassAccuracy)}°` : 'Active')
    setLastUpdated(new Date().toLocaleTimeString())
    setError('')
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }, [])

  useEffect(() => {
    setSensorSupported('DeviceOrientationEvent' in window)
    return () => {
      window.removeEventListener('deviceorientation', onOrientation)
      window.removeEventListener('deviceorientationabsolute', onOrientation)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [onOrientation])

  const enableCompass = async () => {
    setError('')
    if (!('DeviceOrientationEvent' in window)) {
      setSensorSupported(false)
      setStatus('Sensors not supported')
      setError('This browser or device does not provide orientation sensors. Use manual mode or try a compatible smartphone.')
      return
    }
    try {
      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        const result = await window.DeviceOrientationEvent.requestPermission()
        setPermission(result)
        if (result !== 'granted') {
          setStatus('Permission not granted')
          setError('Motion and orientation permission was not granted. Enable it in your browser settings and try again.')
          return
        }
      }
      window.removeEventListener('deviceorientation', onOrientation)
      window.removeEventListener('deviceorientationabsolute', onOrientation)
      window.addEventListener('deviceorientation', onOrientation, true)
      window.addEventListener('deviceorientationabsolute', onOrientation, true)
      watchRef.current = true
      setStatus('Waiting for sensor…')
      setMode('connecting')
      timeoutRef.current = setTimeout(() => {
        setMode(current => current === 'connecting' ? 'manual' : current)
        setStatus(current => current === 'Waiting for sensor…' ? 'No sensor reading' : current)
        setError(current => current || 'No absolute compass heading received. Your device may not have a magnetometer, or this browser may not expose absolute orientation.')
      }, 7000)
    } catch (err) {
      setStatus('Sensor access failed')
      setError(err?.message || 'Could not access device orientation. Check permissions and use a secure HTTPS connection.')
    }
  }

  const updateManual = value => {
    const next = normalize(Number(value))
    setManual(Math.round(next))
    setHeading(next)
    setMode('manual')
    setStatus('Manual simulation')
    setAccuracy('Demo')
    setError('')
  }

  const resetNorth = () => {
    if (mode === 'live') {
      setError('The live compass is aligned to magnetic north by your device sensor. For a manual test, use the slider below.')
    } else updateManual(0)
  }

  const calibrate = () => {
    if (mode === 'live') {
      setError('Calibration tip: move your phone slowly in a figure-eight motion, away from magnets, metal objects and electronics.')
    } else {
      updateManual(0)
      setError('Manual dial reset to north. Enable device sensors for live readings.')
    }
  }

  const shareHeading = async () => {
    const message = `My compass heading is ${Math.round(heading)}° (${LABELS[directionIndex]}).`
    try {
      if (navigator.share) await navigator.share({ title: 'Northstar Compass', text: message })
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(message)
        setError('Heading copied to clipboard.')
      } else setError(message)
    } catch (err) {
      if (err?.name !== 'AbortError') setError('Unable to share heading from this browser.')
    }
  }

  const isLive = mode === 'live'
  return (
    <main className={dark ? 'app dark' : 'app light'}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="shell">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Dikvex home"><span className="brand-icon"><Compass size={22}/></span><span><b>DIKVEX</b><small>PRECISION NAVIGATION</small></span></a>
          <div className="top-actions"><span className={`connection ${isLive ? 'online' : ''}`}><i />{isLive ? 'LIVE SENSOR' : mode === 'connecting' ? 'CONNECTING' : 'STANDBY'}</span><button className="icon-btn" onClick={() => setDark(v => !v)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button></div>
        </header>

        <section className="intro" id="home"><div className="eyebrow"><span className="eyebrow-line"/> YOUR PERSONAL NAVIGATION TOOL</div><h1>Find your <em>true direction.</em></h1><p>A beautifully simple digital compass, powered by your device's orientation sensors.</p></section>

        <section className="dashboard">
          <article className="compass-card glass-card">
            <div className="card-heading"><div><span className="section-kicker">LIVE INSTRUMENT</span><h2>Compass</h2></div><span className={`sensor-pill ${isLive ? 'active' : ''}`}><span className="pulse"/>{isLive ? 'Sensor active' : mode === 'connecting' ? 'Connecting' : 'Manual mode'}</span></div>
            <div className="reading"><div className="degrees">{String(Math.round(heading) % 360).padStart(3, '0')}<span>°</span></div><div className="direction-name">{LABELS[directionIndex]} <span>({CARDINALS[directionIndex]})</span></div></div>
            <div className="dial-wrap"><div className="dial-glow"/><div className="dial" aria-label={`Compass heading ${Math.round(heading)} degrees`}>
              <div className="dial-rotor" style={{ transform: `rotate(${-heading}deg)` }}>
                {ticks.map(i => <span key={i} className={`tick ${i % 9 === 0 ? 'major' : ''}`} style={{ transform: `translateX(-50%) rotate(${i * 5}deg)` }} />)}
                <span className="label north">N</span><span className="label east">E</span><span className="label south">S</span><span className="label west">W</span>
                <span className="intercardinal ne">NE</span><span className="intercardinal se">SE</span><span className="intercardinal sw">SW</span><span className="intercardinal nw">NW</span>
              </div>
              <div className="fixed-pointer"/><div className="needle"><span className="needle-north"/><span className="needle-south"/></div><div className="hub"><span/></div>
            </div></div>
            <div className="dial-caption"><span>0°</span><span>MAGNETIC HEADING</span><span>359°</span></div>
            <div className="instrument-actions"><button className="btn btn-primary" onClick={enableCompass}><Smartphone size={17}/>{isLive ? 'Reconnect sensor' : 'Enable live compass'}</button><button className="btn btn-secondary" onClick={calibrate}><RotateCcw size={16}/>Calibrate</button></div>
            {error && <div className="notice" role="status"><Info size={16}/><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss message">×</button></div>}
            <div className="sensor-foot"><span><span className={`status-dot ${isLive ? 'good' : ''}`}/>{status}</span><span>{lastUpdated ? `Updated ${lastUpdated}` : 'Awaiting reading'}</span></div>
          </article>

          <aside className="side-column">
            <article className="glass-card stats-card"><div className="card-heading"><div><span className="section-kicker">AT A GLANCE</span><h2>Readings</h2></div><Crosshair size={20} className="muted-icon"/></div>
              <div className="stat-row"><span className="stat-icon"><Navigation size={17}/></span><div><small>Heading</small><strong>{Math.round(heading)}°</strong></div><span className="stat-unit">DEG</span></div>
              <div className="stat-row"><span className="stat-icon"><Compass size={17}/></span><div><small>Direction</small><strong>{LABELS[directionIndex]}</strong></div><span className="stat-unit">{CARDINALS[directionIndex]}</span></div>
              <div className="stat-row"><span className="stat-icon">{isLive ? <Signal size={17}/> : <SignalZero size={17}/>}</span><div><small>Sensor accuracy</small><strong>{accuracy}</strong></div><span className="stat-unit">{isLive ? 'LIVE' : 'N/A'}</span></div>
              <div className="stat-row last"><span className="stat-icon"><LocateFixed size={17}/></span><div><small>Mode</small><strong>{isLive ? 'Device sensor' : 'Simulation'}</strong></div><span className="stat-unit">{isLive ? 'AUTO' : 'DEMO'}</span></div>
            </article>
            <article className="glass-card manual-card"><div className="card-heading"><div><span className="section-kicker">DESKTOP FRIENDLY</span><h2>Manual control</h2></div><span className="manual-tag">DEMO</span></div><p>Explore compass directions without a physical sensor.</p><div className="manual-value"><strong>{String(Math.round(heading) % 360).padStart(3, '0')}°</strong><span>{CARDINALS[directionIndex]}</span></div><input aria-label="Manual compass heading" type="range" min="0" max="359" value={Math.round(heading) % 360} onChange={e => updateManual(e.target.value)} style={{ '--range-progress': `${(heading / 359) * 100}%` }}/><div className="range-labels"><span>N · 0°</span><span>E · 90°</span><span>S · 180°</span><span>W · 270°</span></div><div className="manual-buttons"><button className="btn btn-secondary" onClick={() => updateManual(heading - 15)}>− 15°</button><button className="btn btn-secondary" onClick={() => updateManual(heading + 15)}>+ 15°</button><button className="btn btn-secondary" onClick={resetNorth}>Reset north</button></div></article>
            <article className="quick-tip"><div className="tip-icon"><Info size={17}/></div><div><b>For the best accuracy</b><p>Keep your phone flat and away from magnets, metal objects and electronic interference.</p></div></article>
          </aside>
        </section>

        <section className="directions-section"><div className="section-title"><div><span className="section-kicker">THE 8 POINTS OF A COMPASS</span><h2>Know your bearings.</h2></div><button className="share-btn" onClick={shareHeading}>Share heading <Navigation size={15}/></button></div><div className="direction-grid">{CARDINALS.map((point, i) => <button key={point} className={`direction-tile ${i === directionIndex ? 'selected' : ''}`} onClick={() => updateManual(i * 45)}><span>{point}</span><small>{LABELS[i]}</small><b>{i * 45}°</b></button>)}</div></section>
        <footer><div className="footer-brand"><Compass size={17}/> DIKVEX</div><span>Designed for direction. Built for discovery.</span><span>© {new Date().getFullYear()} DIKVEX</span></footer>
      </div>
    </main>
  )
}
