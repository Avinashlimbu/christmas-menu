import type { CountdownData } from '../types'
import { daysUntil } from '../countdown'

// A rubber-stamp postmark in the envelope's corner: "18 days to go / あと18日", "Today!" on the day.
export default function Postmark(props: CountdownData) {
  const days = daysUntil(props.partyDate)
  const [big, en, jp] =
    days > 0
      ? [String(days), days === 1 ? props.dayToGo : props.daysToGo, props.jpDaysToGo.replace('{n}', String(days))]
      : days === 0
        ? ['', props.today, props.jpToday]
        : ['', props.after, props.jpAfter]

  return (
    <div className="postmark" role="img" aria-label={`${big} ${en}`.trim()}>
      {/* wavy cancellation lines, drawn by hand so they wobble a little */}
      <svg className="postmark-waves" viewBox="0 0 70 40" aria-hidden="true">
        <path d="M2 8 Q11 3 20 8 T38 8 T56 8 T70 7" />
        <path d="M2 20 Q11 15 20 20 T38 20 T56 21 T70 19" />
        <path d="M2 32 Q11 27 20 32 T38 31 T56 32 T70 32" />
      </svg>
      <div className={big ? 'postmark-ring' : 'postmark-ring no-number'}>
        {big && <b>{big}</b>}
        <span>{en}</span>
        <small>{jp}</small>
      </div>
    </div>
  )
}
