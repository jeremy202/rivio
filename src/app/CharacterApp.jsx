import React, { useState, useRef, useEffect, useCallback } from 'react'
import styles from './CharacterApp.module.css'

/* ── Part SVGs ── */
const makeSVG = (content, vb = '0 0 80 80', w = 68, h = 68) => ({ content, vb, w, h })

const PART_SVGS = {
  Head: makeSVG(`<ellipse cx="40" cy="36" rx="22" ry="26" fill="#8B5E3C"/><ellipse cx="40" cy="28" rx="22" ry="19" fill="#9B6E4C"/><ellipse cx="18" cy="36" rx="4" ry="6" fill="#8B5E3C"/><ellipse cx="62" cy="36" rx="4" ry="6" fill="#8B5E3C"/><ellipse cx="40" cy="54" rx="13" ry="7" fill="#6a3e1e"/><ellipse cx="35" cy="48" rx="4" ry="3" fill="#5a2e0e"/><ellipse cx="45" cy="48" rx="4" ry="3" fill="#5a2e0e"/>`),
  Sunglasses: makeSVG(`<rect x="5" y="10" width="34" height="22" rx="6" fill="#2a2420" stroke="#6a5040" stroke-width="2"/><rect x="51" y="10" width="34" height="22" rx="6" fill="#2a2420" stroke="#6a5040" stroke-width="2"/><line x1="39" y1="20" x2="51" y2="20" stroke="#6a5040" stroke-width="2.5"/><rect x="8" y="13" width="28" height="16" rx="4" fill="#1a1410" opacity="0.6"/><rect x="54" y="13" width="28" height="16" rx="4" fill="#1a1410" opacity="0.6"/>`, '0 0 90 45', 80, 40),
  Hat: makeSVG(`<ellipse cx="50" cy="52" rx="46" ry="11" fill="#8a9c9a"/><rect x="20" y="14" width="60" height="40" rx="8" fill="#a0b0ae"/><ellipse cx="50" cy="14" rx="30" ry="9" fill="#a0b0ae"/><rect x="20" y="40" width="60" height="7" rx="2" fill="#7a8c8a"/>`, '0 0 100 64', 90, 56),
  Torso: makeSVG(`<rect x="6" y="6" width="68" height="68" rx="4" fill="#f2f0ee"/><text x="40" y="46" text-anchor="middle" font-size="30" font-weight="900" fill="#8aaa8a" font-family="serif">84</text><rect x="6" y="62" width="68" height="8" fill="#5a7a6a"/><rect x="6" y="56" width="68" height="5" fill="#e8e6e4"/>`),
  R_Upper_Arm: makeSVG(`<rect x="8" y="4" width="34" height="62" rx="8" fill="#f0eeed" stroke="#e0dedd" stroke-width="1"/><rect x="8" y="54" width="34" height="7" fill="#5a7a6a"/><rect x="8" y="47" width="34" height="6" fill="#e8e6e4"/>`, '0 0 50 85', 44, 76),
  R_Lower_Arm: makeSVG(`<rect x="12" y="2" width="26" height="58" rx="10" fill="#9B6E4C"/><ellipse cx="25" cy="62" rx="16" ry="9" fill="#8B5E3C"/><ellipse cx="25" cy="60" rx="12" ry="7" fill="#7B4E2C"/>`, '0 0 50 80', 44, 72),
  L_Upper_Arm: makeSVG(`<rect x="8" y="4" width="34" height="62" rx="8" fill="#f0eeed" stroke="#e0dedd" stroke-width="1"/><rect x="8" y="54" width="34" height="7" fill="#5a7a6a"/><rect x="8" y="47" width="34" height="6" fill="#e8e6e4"/>`, '0 0 50 85', 44, 76),
  L_Lower_Arm: makeSVG(`<rect x="12" y="2" width="26" height="58" rx="10" fill="#9B6E4C"/><ellipse cx="25" cy="62" rx="16" ry="9" fill="#8B5E3C"/><ellipse cx="25" cy="60" rx="12" ry="7" fill="#7B4E2C"/>`, '0 0 50 80', 44, 72),
  R_Upper_Leg: makeSVG(`<rect x="10" y="4" width="36" height="72" rx="10" fill="#6a88a0"/><rect x="10" y="4" width="36" height="10" rx="10" fill="#7898b0"/><line x1="20" y1="4" x2="20" y2="76" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><line x1="30" y1="4" x2="30" y2="76" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><line x1="40" y1="4" x2="40" y2="76" stroke="rgba(80,100,120,0.4)" stroke-width="1"/>`, '0 0 56 90', 50, 80),
  R_Lower_Leg: makeSVG(`<rect x="12" y="2" width="32" height="60" rx="8" fill="#6a88a0"/><line x1="22" y1="2" x2="22" y2="62" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><line x1="34" y1="2" x2="34" y2="62" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><rect x="6" y="64" width="44" height="20" rx="6" fill="#2a2420"/><ellipse cx="44" cy="74" rx="8" ry="10" fill="#2a2420"/><rect x="8" y="64" width="40" height="8" rx="4" fill="#3a3430"/>`, '0 0 56 90', 50, 80),
  L_Upper_Leg: makeSVG(`<rect x="10" y="4" width="36" height="72" rx="10" fill="#6a88a0"/><rect x="10" y="4" width="36" height="10" rx="10" fill="#7898b0"/><line x1="20" y1="4" x2="20" y2="76" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><line x1="30" y1="4" x2="30" y2="76" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><line x1="40" y1="4" x2="40" y2="76" stroke="rgba(80,100,120,0.4)" stroke-width="1"/>`, '0 0 56 90', 50, 80),
  L_Lower_Leg: makeSVG(`<rect x="12" y="2" width="32" height="60" rx="8" fill="#6a88a0"/><line x1="22" y1="2" x2="22" y2="62" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><line x1="34" y1="2" x2="34" y2="62" stroke="rgba(80,100,120,0.4)" stroke-width="1"/><rect x="6" y="64" width="44" height="20" rx="6" fill="#2a2420"/><ellipse cx="44" cy="74" rx="8" ry="10" fill="#2a2420"/><rect x="8" y="64" width="40" height="8" rx="4" fill="#3a3430"/>`, '0 0 56 90', 50, 80),
}

const PIVOT_MAP = {
  Head: 'bottom-center', Sunglasses: 'center', Hat: 'bottom-center', Torso: 'center-bottom',
  R_Upper_Arm: 'top-center', R_Lower_Arm: 'top-center', L_Upper_Arm: 'top-center', L_Lower_Arm: 'top-center',
  R_Upper_Leg: 'top-center', R_Lower_Leg: 'top-center', L_Upper_Leg: 'top-center', L_Lower_Leg: 'top-center',
}

const LOGIC_DESC = {
  Head: 'Stylized head with warm brown skin tone, beard, and prominent ears. Primary anchor for all facial props and accessories.',
  Sunglasses: 'Dark wraparound sunglasses. Attaches to the face layer at eye level with a center pivot point.',
  Hat: 'Grey fedora-style hat with a wide brim. Sits atop the head layer with a bottom-center pivot for tipping animations.',
  Torso: 'White mesh jersey, number 84, with green stripe details at hem. Parent bone for both arm chains.',
  R_Upper_Arm: 'Right upper arm sleeve with jersey detail. Rotates from shoulder socket with 180° range of motion.',
  R_Lower_Arm: 'Right forearm with skin tone. Hinges from elbow joint. Supports hand attachment at wrist.',
  L_Upper_Arm: 'Left upper arm sleeve. Mirrors R_Upper_Arm. Rotates from left shoulder socket.',
  L_Lower_Arm: 'Left forearm with skin tone. Hinges from left elbow. Supports hand attachment at wrist.',
  R_Upper_Leg: 'Right thigh segment in denim blue. Rotates from right hip socket for walk cycle.',
  R_Lower_Leg: 'Right shin and shoe. Hinges from right knee joint. Fixed shoe layer at base.',
  L_Upper_Leg: 'Left thigh in denim blue. Mirrors R_Upper_Leg. Rotates from left hip socket.',
  L_Lower_Leg: 'Left shin and shoe. Hinges from left knee joint. Fixed shoe layer at base.',
}

const PARTS = Object.keys(PIVOT_MAP)

/* ── Sub-components ── */

function SVGPart({ part }) {
  const data = PART_SVGS[part]
  if (!data) return null
  return (
    <svg viewBox={data.vb} width={data.w} height={data.h}
      dangerouslySetInnerHTML={{ __html: data.content }} />
  )
}

function PendingIcon() {
  return (
    <svg viewBox="0 0 52 52" width="38" height="38">
      <path d="M8 18L18 8L34 8L44 18L44 34L34 44L18 44L8 34Z" fill="none" stroke="#2e3e4e" strokeWidth="1.5"/>
      <circle cx="26" cy="26" r="7" fill="none" stroke="#2e3e4e" strokeWidth="1.5"/>
      <line x1="22" y1="22" x2="30" y2="30" stroke="#2e3e4e" strokeWidth="1.5"/>
      <line x1="30" y1="22" x2="22" y2="30" stroke="#2e3e4e" strokeWidth="1.5"/>
    </svg>
  )
}

function AssetCard({ part, revealed, selected, onClick }) {
  const hasSVG = !!PART_SVGS[part]
  return (
    <div
      className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
      onClick={onClick}
      style={{ opacity: revealed ? 1 : 0, animation: revealed ? 'cardIn .28s ease forwards' : 'none' }}
    >
      <div className={styles.cardThumb}>
        {revealed && hasSVG
          ? <SVGPart part={part} />
          : revealed
            ? <div className={styles.pendingWrap}><PendingIcon /><span className={styles.pendingLabel}>PENDING</span></div>
            : null
        }
      </div>
      <div className={styles.cardInfo}>
        <div className={styles.cardName}>{part}</div>
        <div className={styles.cardPivot}>
          <span className={styles.pivotDot} />
          {PIVOT_MAP[part]}
        </div>
      </div>
    </div>
  )
}

function Inspector({ part, onDownload, onCopy, copied }) {
  if (!part) return (
    <div className={styles.inspector}>
      <div className={styles.inspectorLabel}>COMPONENT INSPECTOR</div>
      <div className={styles.inspectorEmpty}>
        <svg viewBox="0 0 60 60" width="50" height="50">
          <circle cx="30" cy="30" r="26" fill="none" stroke="#1e3344" strokeWidth="1.5" strokeDasharray="5 4"/>
          <circle cx="30" cy="30" r="8" fill="none" stroke="#1e3344" strokeWidth="1.5"/>
          <line x1="22" y1="22" x2="16" y2="16" stroke="#1e3344" strokeWidth="1.5"/>
          <line x1="38" y1="22" x2="44" y2="16" stroke="#1e3344" strokeWidth="1.5"/>
          <line x1="22" y1="38" x2="16" y2="44" stroke="#1e3344" strokeWidth="1.5"/>
          <line x1="38" y1="38" x2="44" y2="44" stroke="#1e3344" strokeWidth="1.5"/>
        </svg>
        <p>Select a deconstructed component to view rigging parameters.</p>
      </div>
    </div>
  )

  const hasSVG = !!PART_SVGS[part]

  return (
    <div className={styles.inspector} key={part} style={{ animation: 'inspectorIn .2s ease' }}>
      <div className={styles.inspectorLabel}>COMPONENT INSPECTOR</div>

      <div className={styles.inspectorHeader}>
        <h2>{part.replace(/_/g, ' ')}</h2>
        <button className={styles.downloadBtn} onClick={() => onDownload(part)}>
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
            <path d="M10 3v10M6 9l4 4 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 16h14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className={styles.inspectorFormat}>FORMAT: SVG VECTOR</div>

      <div className={styles.inspectorPreview}>
        {hasSVG ? <SVGPart part={part} /> : <PendingIcon />}
      </div>

      <div className={styles.inspectorSectionLabel}>LOGIC DESCRIPTION</div>
      <p className={styles.inspectorDesc}>{LOGIC_DESC[part]}</p>

      <div className={styles.inspectorMeta}>
        <div className={styles.metaBox}>
          <div className={styles.metaLabel}>PIVOT</div>
          <div className={styles.metaVal} style={{ color: '#7060e8' }}>{PIVOT_MAP[part]}</div>
        </div>
        <div className={styles.metaBox}>
          <div className={styles.metaLabel}>STATUS</div>
          <div className={styles.metaVal} style={{ color: hasSVG ? '#05db64' : '#ff8c00' }}>
            {hasSVG ? 'Ready' : 'Pending'}
          </div>
        </div>
      </div>

      <button className={`${styles.copyBtn} ${copied ? styles.copyBtnDone : ''}`} onClick={() => onCopy(part)}>
        {copied
          ? <><svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M2 8l4 4 8-7" stroke="#05db64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> COPIED</>
          : <><svg viewBox="0 0 20 20" width="13" height="13" fill="none"><rect x="7" y="7" width="10" height="11" rx="2" stroke="#8090a0" strokeWidth="1.5"/><path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="#8090a0" strokeWidth="1.5"/></svg> COPY SVG SOURCE</>
        }
      </button>
    </div>
  )
}

/* ── Main App ── */
export default function CharacterApp() {
  const [phase, setPhase] = useState('upload')
  const [fileUrl, setFileUrl] = useState(null)
  const [fileName, setFileName] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const [identifying, setIdentifying] = useState(false)
  const [renderedCount, setRenderedCount] = useState(0)
  const [selectedPart, setSelectedPart] = useState(null)
  const [copied, setCopied] = useState(false)
  const [exportFormat, setExportFormat] = useState('rive')
  const fileRef = useRef()
  const timerRef = useRef()

  const handleFile = (f) => {
    if (!f || !f.type.match(/image\/(jpeg|png)/)) return
    setFileUrl(URL.createObjectURL(f))
    setFileName(f.name)
    setPhase('sheet')
    setRenderedCount(0)
    setSelectedPart(null)
    setCopied(false)
  }

  const identify = async () => {
    if (identifying) return
    setIdentifying(true)
    await new Promise(r => setTimeout(r, 1200))
    setPhase('assets')
    setIdentifying(false)
    setRenderedCount(0)
    let c = 0
    timerRef.current = setInterval(() => {
      c++; setRenderedCount(c)
      if (c >= PARTS.length) clearInterval(timerRef.current)
    }, 240)
  }

  useEffect(() => () => clearInterval(timerRef.current), [])

  const handleDownload = (part) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" data-part="${part}" data-pivot="${PIVOT_MAP[part]}" viewBox="0 0 80 80"><!-- ${part} rig-ready layer --></svg>`
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    a.download = `${part}.svg`
    a.click()
  }

  const handleCopy = (part) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" data-part="${part}" data-pivot="${PIVOT_MAP[part]}" viewBox="0 0 80 80"><!-- ${part} layer --></svg>`
    navigator.clipboard.writeText(svg).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExportAll = () => {
    const json = JSON.stringify({
      format: exportFormat,
      parts: PARTS.map(p => ({ name: p, pivot: PIVOT_MAP[p], status: PART_SVGS[p] ? 'ready' : 'pending' }))
    }, null, 2)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
    a.download = `rivio-rig-spec-${exportFormat}.json`
    a.click()
  }

  /* ── Upload Phase ── */
  if (phase === 'upload') return (
    <div className={styles.app}>
      <div className={styles.appHeader}>
        <div>
          <h1 className={styles.appTitle}>Character Deconstructor</h1>
          <p className={styles.appSubtitle}>AI-powered sheet deconstruction for rigging</p>
        </div>
      </div>

      <div className={styles.uploadLayout}>
        <div
          className={`${styles.dropZone} ${dragOver ? styles.dropZoneActive : ''}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
          onClick={() => fileRef.current?.click()}
        >
          <input ref={fileRef} type="file" accept="image/jpeg,image/png" style={{ display: 'none' }}
            onChange={e => handleFile(e.target.files[0])} />

          <div className={styles.dropIcon}>
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none">
              <path d="M12 3v12M8 7l4-4 4 4" stroke="#05db64" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="3" y="15" width="18" height="6" rx="2" stroke="#05db64" strokeWidth="1.8"/>
            </svg>
          </div>
          <div className={styles.dropTitle}>Upload a character sheet</div>
          <div className={styles.dropSub}>JPEG or PNG · T-pose or turnaround view</div>
          <div className={styles.dropHint}>Drag and drop or click to browse</div>
        </div>

        {/* Tips panel */}
        <div className={styles.tipsPanel}>
          <div className={styles.tipsPanelTitle}>
            <span className={styles.greenDot} />
            Best Results
          </div>
          {[
            { icon: '◉', title: 'T-Pose preferred', desc: 'Arms out, legs straight for best joint detection accuracy.' },
            { icon: '▣', title: 'Clean white background', desc: 'Minimal background noise improves edge detection significantly.' },
            { icon: '◈', title: 'High resolution', desc: 'At least 1000px on the longer side for clean SVG extraction.' },
            { icon: '◆', title: 'Single character per sheet', desc: 'One character per upload. Use batch mode for multiple.' },
          ].map(tip => (
            <div key={tip.title} className={styles.tipItem}>
              <span className={styles.tipIcon}>{tip.icon}</span>
              <div>
                <div className={styles.tipTitle}>{tip.title}</div>
                <div className={styles.tipDesc}>{tip.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  /* ── Sheet Phase ── */
  if (phase === 'sheet') return (
    <div className={styles.app}>
      <div className={styles.appHeader}>
        <div>
          <h1 className={styles.appTitle}>Character Deconstructor</h1>
          <p className={styles.appSubtitle}>{fileName}</p>
        </div>
        <button className={styles.resetBtn} onClick={() => setPhase('upload')}>
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
          New sheet
        </button>
      </div>

      <div className={styles.sheetLayout}>
        <div className={styles.sheetCard}>
          <div className={styles.sheetCardHeader}>
            <svg viewBox="0 0 14 14" width="12" height="12" fill="none">
              <path d="M2 2L6 2L7 3L12 3L12 12L2 12Z" fill="none" stroke="#607080" strokeWidth="1.3"/>
              <line x1="2" y1="5" x2="12" y2="5" stroke="#607080" strokeWidth="1"/>
            </svg>
            <span>SOURCE SHEET</span>
          </div>
          <div className={styles.sheetPreview}>
            <img src={fileUrl} alt="Character sheet" className={styles.sheetImg} />
          </div>
          <div className={styles.sheetActions}>
            <button
              className={styles.identifyBtn}
              onClick={identify}
              disabled={identifying}
            >
              {identifying ? (
                <>
                  <svg viewBox="0 0 22 22" width="17" height="17" style={{ animation: 'spin .8s linear infinite' }}>
                    <circle cx="11" cy="11" r="8" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2.5"/>
                    <path d="M11 3a8 8 0 0 1 8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                  Analysing…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" width="17" height="17" fill="none">
                    <rect x="3" y="3" width="14" height="14" rx="2" stroke="white" strokeWidth="1.6"/>
                    <rect x="7" y="7" width="6" height="6" rx="1" stroke="white" strokeWidth="1.4"/>
                    <line x1="10" y1="1" x2="10" y2="3.5" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
                    <line x1="10" y1="16.5" x2="10" y2="19" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
                    <line x1="1" y1="10" x2="3.5" y2="10" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
                    <line x1="16.5" y1="10" x2="19" y2="10" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  Identify Components
                </>
              )}
            </button>
          </div>
        </div>

        <Inspector part={null} />
      </div>
    </div>
  )

  /* ── Assets Phase ── */
  return (
    <div className={styles.app}>
      <div className={styles.appHeader}>
        <div>
          <h1 className={styles.appTitle}>Character Deconstructor</h1>
          <p className={styles.appSubtitle}>{fileName} · {Math.min(renderedCount, PARTS.length)} / {PARTS.length} parts rendered</p>
        </div>
        <div className={styles.headerActions}>
          {/* Export format selector */}
          <div className={styles.formatSelector}>
            {['rive', 'ae', 'svg', 'spine'].map(f => (
              <button
                key={f}
                className={`${styles.formatBtn} ${exportFormat === f ? styles.formatBtnActive : ''}`}
                onClick={() => setExportFormat(f)}
              >
                {f === 'ae' ? 'After Effects' : f.toUpperCase()}
              </button>
            ))}
          </div>
          <button className={styles.exportAllBtn} onClick={handleExportAll}>
            <svg viewBox="0 0 18 18" width="13" height="13" fill="none">
              <path d="M9 2v10M5 8l4 4 4-4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 14h14" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            Export {exportFormat === 'ae' ? 'AE' : exportFormat.toUpperCase()} Package
          </button>
          <button className={styles.resetBtn} onClick={() => setPhase('sheet')}>← Back</button>
        </div>
      </div>

      <div className={styles.assetsLayout}>
        {/* Grid */}
        <div className={styles.assetsGrid}>
          <div className={styles.gridHeader}>
            <div className={styles.gridHeaderLeft}>
              <svg viewBox="0 0 18 18" width="14" height="14" fill="none">
                <rect x="1" y="1" width="7" height="7" rx="1.5" stroke="#607080" strokeWidth="1.3"/>
                <rect x="10" y="1" width="7" height="7" rx="1.5" stroke="#607080" strokeWidth="1.3"/>
                <rect x="1" y="10" width="7" height="7" rx="1.5" stroke="#607080" strokeWidth="1.3"/>
                <rect x="10" y="10" width="7" height="7" rx="1.5" stroke="#607080" strokeWidth="1.3"/>
              </svg>
              EXTRACTED ASSETS
            </div>
            <span className={styles.renderCount}>{Math.min(renderedCount, PARTS.length)} / {PARTS.length} Rendered</span>
          </div>

          <div className={styles.cardGrid}>
            {PARTS.map((part, i) => (
              <AssetCard
                key={part}
                part={part}
                revealed={i < renderedCount}
                selected={selectedPart === part}
                onClick={() => setSelectedPart(selectedPart === part ? null : part)}
              />
            ))}
          </div>
        </div>

        {/* Inspector */}
        <Inspector
          part={selectedPart}
          onDownload={handleDownload}
          onCopy={handleCopy}
          copied={copied}
        />
      </div>
    </div>
  )
}
