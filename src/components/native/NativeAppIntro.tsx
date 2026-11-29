import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'

const SLIDES = [
  {
    title: 'أسطول المسافر',
    body: 'منصة موحّدة لإدارة مكاتب السفريات والحجوزات من الجوال.',
  },
  {
    title: 'حجوزات ومقاعد',
    body: 'اعرض الرحلات، احجز المقاعد، واطبع التذاكر وشاركها مع العملاء.',
  },
  {
    title: 'متابعة وتنسيق',
    body: 'تتبّع الرحلات، ونسّق مع الفريق — كل شيء من تطبيق واحد.',
  },
] as const

type Props = {
  onFinish: () => void
}

export function NativeAppIntro({ onFinish }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const syncIndex = useCallback(() => {
    const el = trackRef.current
    if (!el || !el.clientWidth) return
    const i = Math.round(el.scrollLeft / el.clientWidth)
    setIndex(Math.min(SLIDES.length - 1, Math.max(0, i)))
  }, [])

  const scrollTo = (i: number) => {
    const el = trackRef.current
    if (!el) return
    const next = Math.min(SLIDES.length - 1, Math.max(0, i))
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
    setIndex(next)
  }

  const isLast = index >= SLIDES.length - 1

  return (
    <div className="native-intro" role="dialog" aria-label="تعريف بالتطبيق">
      <button type="button" className="native-intro-skip" onClick={onFinish}>
        تخطّي
      </button>

      <div
        ref={trackRef}
        className="native-intro-track"
        dir="ltr"
        onScroll={syncIndex}
      >
        {SLIDES.map((slide) => (
          <section key={slide.title} className="native-intro-slide" dir="rtl">
            <div className="native-intro-logo-wrap">
              <img src="./app-icon.png" alt="" className="native-intro-logo" />
            </div>
            <h1>{slide.title}</h1>
            <p>{slide.body}</p>
          </section>
        ))}
      </div>

      <div className="native-intro-footer" dir="rtl">
        <div className="native-intro-dots" aria-hidden>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`native-intro-dot${i === index ? ' is-active' : ''}`}
              aria-label={`الشاشة ${i + 1}`}
              onClick={() => scrollTo(i)}
            />
          ))}
        </div>

        <p className="native-intro-hint">اسحب يميناً أو يساراً للتصفّح</p>

        <div className="native-intro-actions">
          {index > 0 ? (
            <button
              type="button"
              className="btn btn-ghost native-intro-nav"
              onClick={() => scrollTo(index - 1)}
            >
              <ChevronRight size={20} aria-hidden />
              السابق
            </button>
          ) : (
            <span />
          )}
          {isLast ? (
            <button type="button" className="btn btn-primary" onClick={onFinish}>
              ابدأ الاستخدام
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary native-intro-nav"
              onClick={() => scrollTo(index + 1)}
            >
              التالي
              <ChevronLeft size={20} aria-hidden />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}