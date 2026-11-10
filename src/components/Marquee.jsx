export default function Marquee() {
  const phrase = 'CHANDAN P L — AI/ML ENGINEER — FULL-STACK DEVELOPER — SOFTWARE ENGINEER —'

  return (
    <div className="marquee" aria-label={phrase}>
      <div className="marquee__track" aria-hidden="true">
        {[0, 1, 2, 3].map((item) => (
          <span className="marquee__phrase" key={item}>{phrase}</span>
        ))}
      </div>
    </div>
  )
}
