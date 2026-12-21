// A shared tooth pitch keeps the three wheels aligned as they turn.
const pitch = 8

function outline(teeth) {
  const step = 2 * Math.PI / teeth
  const root = teeth * pitch - 15
  const tip = teeth * pitch + 12
  function point(index, radius) {
    const angle = index * step
    return (radius * Math.cos(angle)).toFixed(2) + ' ' + (radius * Math.sin(angle)).toFixed(2)
  }

  let path = 'M' + point(-.31, root)
  for (let i = 0; i < teeth; i++) {
    path += ' L' + point(i - .15, tip) + ' L' + point(i + .15, tip)
    path += ' L' + point(i + .31, root)
    path += ' A' + root + ' ' + root + ' 0 0 1 ' + point(i + .69, root)
  }
  return path + 'Z'
}

const mainTeeth = 28
const wheels = [
  { name: 'frame', teeth: mainTeeth, direction: 0 },
  { name: 'upper', teeth: 10, direction: -42 },
  { name: 'lower', teeth: 8, direction: 137 },
]

function Wheel({ name, teeth, direction }) {
  const main = name === 'frame'
  const radius = pitch * teeth
  const ratio = mainTeeth / teeth
  const distance = main ? 0 : pitch * (teeth + mainTeeth)
  const x = distance * Math.cos(direction * Math.PI / 180)
  const y = distance * Math.sin(direction * Math.PI / 180)
  // Centre a gap on the other wheel's tooth. Smaller gears turn faster.
  const offset = main ? 0 : direction * (1 + ratio) + 180 / teeth
  const style = { '--rate': main ? 1 : -ratio, '--offset': offset + 'deg' }

  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <g className={'wheel wheel-' + name} style={style}>
        <path d={outline(teeth)} strokeLinejoin="round" strokeWidth="2" />
        <circle r={radius - 24} fill="var(--gear-face, #071122)" strokeWidth="1.5" />
        {main ? (
          <>
            <circle r="193" fill="none" strokeWidth="6" pathLength="140" strokeDasharray="0.22 .78" />
            <circle r="200" fill="none" strokeWidth="3.5" strokeLinecap="round"
              pathLength="100" strokeDasharray="12 2 1 2 1 7" />
          </>
        ) : (
          <>
            <circle r={radius * .36} strokeWidth="2" />
            <circle r={radius * .26} fill="var(--gear-hub, #050913)" stroke="none" />
            <circle r={radius * .54} pathLength="12" strokeWidth="4" strokeDasharray=".18 2.82" fill="none" />
          </>
        )}
      </g>
    </g>
  )
}

export default function Gear() {
  return (
    <svg className="gear-train" viewBox="-300 -300 600 600" aria-hidden="true">
      <defs>
        <linearGradient id="gear-edge" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--edge-start, #50fff2)" />
          <stop offset=".53" stopColor="var(--edge-middle, #309aff)" />
          <stop offset="1" stopColor="var(--edge-end, #ac77ff)" />
        </linearGradient>
        <linearGradient id="gear-metal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--metal-start, #0b505e)" />
          <stop offset=".53" stopColor="var(--metal-middle, #0b2145)" />
          <stop offset="1" stopColor="var(--metal-end, #38236d)" />
        </linearGradient>
      </defs>
      {wheels.map(wheel => <Wheel key={wheel.name} {...wheel} />)}
    </svg>
  )
}

export function BackgroundGear() {
  return (
    <svg viewBox="-112 -112 224 224" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={outline(12)} strokeLinejoin="round" />
      <circle r="72" strokeWidth="1" />
      <circle r="36" />
      <circle r="25" strokeWidth="1" />
      <circle r="55" pathLength="12" strokeWidth="10" strokeDasharray=".18 1.82" />
    </svg>
  )
}
