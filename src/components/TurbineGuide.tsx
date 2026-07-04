import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { TURBINE_GROUPS, TURBINES, GENERATORS, PROJECT_CLASSES } from '../utils/turbines'

const categoryStyles = {
  impulse: { border: 'border-t-mechanical', badge: 'bg-mechanical-light text-mechanical' },
  reaction: { border: 'border-t-gravitational', badge: 'bg-gravitational-light text-gravitational' },
  other: { border: 'border-t-physics', badge: 'bg-physics-light text-physics' },
}

export default function TurbineGuide() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="turbines" className="px-6 py-20 bg-white border-y border-[#e0e0de]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-text-primary mb-3">
            Turbines &amp; Generators
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Match head height to turbine family, then select the generator suited to your project scale
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
          {TURBINE_GROUPS.map((group, gi) => {
            const styles = categoryStyles[group.category]
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: gi * 0.1 }}
                className={`rounded-xl border border-[#e0e0de] border-t-4 ${styles.border} bg-bg p-6`}
              >
                <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${styles.badge} mb-4`}>
                  {group.label}
                </span>

                <div className="space-y-4">
                  {group.types.map((id) => {
                    const t = TURBINES[id]
                    return (
                      <div key={id} className="rounded-lg bg-white border border-[#e0e0de] p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-text-primary text-sm">{t.name}</h3>
                          <span className="text-xs font-formula text-mechanical whitespace-nowrap">
                            {t.headMin}–{t.headMax} m
                          </span>
                        </div>
                        <p className="text-xs text-mechanical font-medium mb-1">{t.headClassLabel}</p>
                        <p className="text-xs text-text-secondary leading-relaxed mb-2">{t.description}</p>
                        {t.orientations && (
                          <p className="text-xs text-text-secondary">
                            Orientations: <span className="capitalize">{t.orientations.join(', ')}</span>
                          </p>
                        )}
                        <p className="text-xs text-physics mt-1">η ≈ {(t.defaultEta * 100).toFixed(0)}%</p>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {(Object.values(GENERATORS) as (typeof GENERATORS)[keyof typeof GENERATORS][]).map((g, i) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="rounded-xl border border-[#e0e0de] bg-bg p-6"
            >
              <h3 className="font-semibold text-electrical mb-2">{g.name}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-3">{g.description}</p>
              <p className="text-xs text-text-secondary">
                <span className="font-medium">Typical use:</span> {g.typicalUse}
              </p>
              <p className="text-xs font-formula text-electrical mt-2">η ≈ {(g.defaultEta * 100).toFixed(0)}%</p>
            </motion.div>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-text-primary text-center mb-6">
            Project Classification (India)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROJECT_CLASSES.map((pc, i) => (
              <motion.div
                key={pc.id}
                initial={{ opacity: 0, y: 15 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="rounded-xl border border-[#e0e0de] bg-white p-5 text-center"
              >
                <p className="text-2xl font-semibold text-gravitational mb-1">{pc.name}</p>
                <p className="font-formula text-sm text-mechanical mb-2">{pc.label}</p>
                <p className="text-xs text-text-secondary">{pc.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
