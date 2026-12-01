import { useId } from 'react'
import styles from './seasonal-decoration.module.css'

const LONG_RAY_ANGLES = [0, 60, 120, 180, 240, 300]
const SHORT_RAY_ANGLES = [30, 90, 150, 210, 270, 330]

export function SummerSun() {
  const id = useId()
  const corona = `${id}-corona`
  const disc = `${id}-disc`
  const rayFill = `${id}-ray-fill`
  const shortRayFill = `${id}-short-ray-fill`
  const rim = `${id}-rim`
  const ray = `${id}-ray`
  const shortRay = `${id}-short-ray`

  return (
    <svg
      aria-hidden
      focusable="false"
      className={`${styles.summerSun} group-data-[collapsible=icon]:hidden`}
      viewBox="0 0 160 160"
    >
      <defs>
        <radialGradient id={corona}>
          <stop stopColor="#fff3a8" stopOpacity=".6" />
          <stop offset=".43" stopColor="#ffcb5c" stopOpacity=".44" />
          <stop offset=".7" stopColor="#f8a937" stopOpacity=".16" />
          <stop offset="1" stopColor="#ef8f30" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={disc} cx=".35" cy=".29" r=".75">
          <stop stopColor="#fff0a1" />
          <stop offset=".58" stopColor="#ffca60" />
          <stop offset="1" stopColor="#f6a142" />
        </radialGradient>
        <linearGradient id={rayFill} x1="79" y1="40" x2="83" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e9802f" />
          <stop offset=".55" stopColor="#fdb341" />
          <stop offset="1" stopColor="#ffdc71" />
        </linearGradient>
        <linearGradient
          id={shortRayFill}
          x1="77"
          y1="39"
          x2="84"
          y2="23"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f8a237" />
          <stop offset="1" stopColor="#ffe298" />
        </linearGradient>
        <linearGradient id={rim} x1="49" y1="48" x2="112" y2="114" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff1ba" />
          <stop offset=".44" stopColor="#ffc966" />
          <stop offset="1" stopColor="#e87b27" />
        </linearGradient>
        <path
          id={ray}
          fill={`url(#${rayFill})`}
          stroke="#d87a29"
          strokeOpacity=".38"
          strokeWidth=".7"
          d="M76.3 38.7C73.5 31.4 78.9 21.5 80.8 10.1C86.7 19.9 87.6 29.5 82.9 38.7C81.5 41.3 77.5 41.7 76.3 38.7Z"
        />
        <path
          id={shortRay}
          fill={`url(#${shortRayFill})`}
          stroke="#e6953c"
          strokeOpacity=".4"
          strokeWidth=".55"
          d="M77 37.7C75.7 33.4 78.6 27.1 83.1 22.8C84.6 27.7 85.3 33.1 82 37.9C80.7 39.9 77.7 39.8 77 37.7Z"
        />
      </defs>
      <circle
        className={`${styles.solarMotion} ${styles.solarCorona}`}
        cx="80"
        cy="80"
        r="73"
        fill={`url(#${corona})`}
      />
      <g className={`${styles.solarMotion} ${styles.solarRaysOuter}`}>
        {LONG_RAY_ANGLES.map((angle) => (
          <use key={angle} href={`#${ray}`} transform={`rotate(${angle} 80 80)`} />
        ))}
      </g>
      <g className={`${styles.solarMotion} ${styles.solarRaysInner}`}>
        {SHORT_RAY_ANGLES.map((angle) => (
          <use key={angle} href={`#${shortRay}`} transform={`rotate(${angle} 80 80)`} />
        ))}
      </g>
      <circle
        cx="80"
        cy="80"
        r="37"
        fill={`url(#${disc})`}
        stroke={`url(#${rim})`}
        strokeWidth="1.25"
      />
    </svg>
  )
}
