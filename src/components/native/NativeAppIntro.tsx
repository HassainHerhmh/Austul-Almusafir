import { useCallback, useRef, useState } from 'react'

const DRAG_MAX = 72

type Props = {
  onFinish: () => void
}

export function NativeAppIntro({ onFinish }: Props) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const startRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 })
  const surfaceRef = useRef<HTMLDivElement>(null)

  const clamp = (v: number) => Math.max(-DRAG_MAX, Math.min(DRAG_MAX, v))

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    setDragging(true)
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    }
    surfaceRef.current?.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const dx = e.clientX - startRef.current.x
    const dy = e.clientY - startRef.current.y
    setOffset({
      x: clamp(startRef.current.ox + dx),
      y: clamp(startRef.current.oy + dy * 0.45),
    })
  }

  const release = useCallback(() => {
    setDragging(false)
    setOffset({ x: 0, y: 0 })
  }, [])

  return (
    <div
      ref={surfaceRef}
      className="native-intro"
      role="dialog"
      aria-label="تعريف بالتطبيق"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <div
        className={`native-intro-bg${dragging ? ' is-dragging' : ''}`}
        style={{
          transform: `translate3d(${offset.x * 1.35}px, ${offset.y * 1.35}px, 0) scale(1.08)`,
        }}
        aria-hidden
      />

      <div className="native-intro-content" dir="rtl">
        <button type="button" className="native-intro-skip" onClick={onFinish}>
          تخطّي
        </button>

        <div className="native-intro-main">
          <div className="native-intro-logo-wrap">
            <img src="./app-icon.png" alt="" className="native-intro-logo" />
          </div>
          <h1>أسطول المسافر</h1>
          <p>
            منصة حجوزات وإدارة مكاتب السفريات — اسحب الخلفية يميناً أو يساراً ثم ابدأ
            الاستخدام.
          </p>
        </div>

        <button type="button" className="btn btn-primary native-intro-start" onClick={onFinish}>
          ابدأ الاستخدام
        </button>

        <p className="native-intro-hint">الشاشة ثابتة — الخلفية فقط تتحرك مع السحب</p>
      </div>
    </div>
  )
}