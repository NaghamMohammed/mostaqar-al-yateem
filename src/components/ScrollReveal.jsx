import { useEffect, useRef } from 'react'

function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current

    if (!element) return

    // إذا كان المتصفح لا يدعم IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')

          // نوقف المراقبة بعد الظهور
          observer.unobserve(element)
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <Component
      ref={ref}
      className={`scroll-reveal scroll-reveal-${direction} ${className}`}
      style={{
        '--reveal-delay': `${delay}ms`,
      }}
      {...props}
    >
      {children}
    </Component>
  )
}

export default ScrollReveal