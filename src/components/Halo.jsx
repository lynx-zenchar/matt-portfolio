import '../styles/Halo.css'
// Reuse one curved fan of lines to form a radial engraving around the portrait.
export default function Halo() {
  return (
    <div className="halo">
      <svg viewBox="-300 -300 600 600" fill="none" aria-hidden="true">
        <defs>
          <g id="fan" strokeWidth=".65">
            {Array.from({ length: 15 }, (_, i) => (
              <path
                key={i}
                d={`M-55 -136 Q${-68 + i * 4} -188 0 ${-263 + i * 5} Q${68 - i * 4} -188 55 -136`}
              />
            ))}
          </g>
          <g id="spire">
            <path d="M-12 -213 0 -282 12 -213 0 -235Z" fill="#0b1a2e" />
            <path
              d="M0 -206V-298 M-5 -260 0 -271 5 -260 0 -249Z"
              fill="#a9cffd"
            />
            <circle cy="-230" r="3" fill="#fff" />
          </g>
        </defs>
        <g stroke="#2774d2" opacity=".75">
          <circle r="271" strokeDasharray="1 7" />
          <circle r="240" strokeWidth=".6" />
          <circle r="223" strokeDasharray="1 5" strokeWidth="6" />
          <circle r="210" />
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              rx="126"
              ry="253"
              transform={`rotate(${15 * i})`}
              strokeWidth=".55"
            />
          ))}
        </g>
        <g stroke="#3f93fb">
          {Array.from({ length: 24 }, (_, i) => (
            <use key={i} href="#fan" transform={`rotate(${15 * i})`} />
          ))}
          <circle r="182" strokeWidth="6" strokeDasharray="1 4" />
          <circle r="173" />
        </g>
        <g stroke="#a9cffd">
          {Array.from({ length: 8 }, (_, i) => (
            <use key={i} href="#spire" transform={`rotate(${45 * i})`} />
          ))}
          <circle r="164" strokeWidth="2" />
        </g>
      </svg>
      <img src="/mesoph.jpg" alt="Matthew Eleazar" />
    </div>
  )
}
