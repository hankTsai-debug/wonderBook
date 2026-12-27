import { useEffect, useMemo } from 'react'
import { DoubleSide } from 'three'
import { GLASS, Kit, LAMP, STEEL } from './kit.ts'

/** How each colour shines: glass and steel are smooth, lamps give a little light, paint is matt. */
function finish(c: string) {
  if (c === GLASS) return { roughness: 0.15, metalness: 0.1 }
  if (c === STEEL) return { roughness: 0.3, metalness: 0.55 }
  return { roughness: 0.75, metalness: 0 }
}

/**
 * A part drawn with the kit: build draws its shapes, and each colour becomes one mesh. Each Baked
 * has its own materials, so a machine that glows (the glint, the hover) does not light up another.
 * build must be the same function on every render (declare it outside the component).
 */
export default function Baked({ build }: { build: (k: Kit) => void }) {
  const parts = useMemo(() => {
    const k = new Kit()
    build(k)
    return k.bake()
  }, [build])
  useEffect(() => () => { for (const p of parts) p.g.dispose() }, [parts])
  return (
    <>
      {parts.map(({ c, g }) => (
        <mesh key={c} geometry={g}>
          {/* Half rings (mudguards, the bucket's sides) are open shapes, so both their faces are drawn. */}
          <meshStandardMaterial color={c} {...finish(c)} side={DoubleSide}
            emissive={c === LAMP ? c : '#000000'} emissiveIntensity={c === LAMP ? 0.5 : 0} />
        </mesh>
      ))}
    </>
  )
}
