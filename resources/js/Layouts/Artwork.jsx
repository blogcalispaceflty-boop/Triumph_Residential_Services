export function Botanical({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 180"
      className={`pointer-events-none ${className}`}
      fill="currentColor"
    >
      <path
        d="M215 12Q120 40 25 170"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M174 38Q120 8 87 40Q130 61 174 38M145 61Q91 40 65 75Q112 85 145 61M115 91Q60 71 35 110Q79 116 115 91M83 123Q35 104 8 145Q51 149 83 123M173 39Q180 91 147 116Q143 68 173 39M131 77Q151 125 113 148Q105 111 131 77M91 119Q105 162 65 180Q64 145 91 119" />
    </svg>
  );
}
export function Hacienda({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 150" className={className}>
      <path
        d="M35 135V70L120 28L205 70V135Z"
        fill="currentColor"
        className="text-background"
      />
      <path
        d="M24 72L120 19L216 72"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        className="text-accent"
      />
      <g fill="currentColor" className="text-secondary">
        <path d="M55 135V100a16 16 0 0 1 32 0v35Z" />
        <path d="M104 135V100a16 16 0 0 1 32 0v35Z" />
        <path d="M153 135V100a16 16 0 0 1 32 0v35Z" />
      </g>
    </svg>
  );
}
