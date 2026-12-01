import styles from './seasonal-decoration.module.css'

const effectClassName = `${styles.effect} group-data-[collapsible=icon]:hidden`

const FLAKES = [
  { left: '49%', size: 8, opacity: 0.39, duration: 21, delay: -5 },
  { left: '57%', size: 14, opacity: 0.37, duration: 28, delay: -14 },
  { left: '65%', size: 7, opacity: 0.45, duration: 24, delay: -8 },
  { left: '73%', size: 16, opacity: 0.43, duration: 26, delay: -15 },
  { left: '81%', size: 11, opacity: 0.38, duration: 29, delay: -12 },
  { left: '87%', size: 10, opacity: 0.48, duration: 23, delay: -14 },
  { left: '94%', size: 19, opacity: 0.39, duration: 33, delay: -12 },
  { left: '99%', size: 14, opacity: 0.45, duration: 25, delay: -18 },
]

const SPRIGS = [
  {
    id: 'foreground',
    leaves: [
      [5, 10],
      [12, 12],
      [20, 13],
      [27, 16],
      [36, 16],
      [43, 18],
    ],
  },
  {
    id: 'background',
    leaves: [
      [12, 11],
      [22, 14],
      [31, 16],
      [43, 15],
    ],
  },
] as const

/** Отрицательные задержки рассеивают снег с первого кадра. */
export function WinterSnowfall() {
  return (
    <span aria-hidden className={`${effectClassName} ${styles.snowfall}`}>
      {FLAKES.map(({ left, size, opacity, duration, delay }) => (
        <span
          key={left}
          className={styles.snowflake}
          style={{
            left,
            fontSize: size,
            opacity,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        >
          {'\u2744\uFE0E'}
        </span>
      ))}
    </span>
  )
}

export function SpringSprigs() {
  return (
    <span aria-hidden className={`${effectClassName} ${styles.springSprigs}`}>
      {SPRIGS.map(({ id, leaves }) => (
        <span key={id} className={styles.sprig}>
          {leaves.map(([top, size]) => (
            <span
              key={top}
              className={styles.sprigLeaf}
              style={{ top, width: size, height: size * 0.49 }}
            />
          ))}
        </span>
      ))}
    </span>
  )
}
