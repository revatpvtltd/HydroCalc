import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { EXAMPLE_PROJECTS, calcPower, type CalcParams } from '../utils/constants'
import { TURBINES, GENERATORS, classifyProject, getTurbineLabel } from '../utils/turbines'
import { formatPower, scrollToSection } from '../utils/formatPower'

interface ExampleProjectsProps {
  onLoad: (params: CalcParams) => void
}

const classColors = {
  micro: 'bg-physics-light text-physics',
  mini: 'bg-mechanical-light text-mechanical',
  small: 'bg-gravitational-light text-gravitational',
}

export default function ExampleProjects({ onLoad }: ExampleProjectsProps) {
  const { ref, isVisible } = useScrollAnimation()

  const handleLoad = (project: typeof EXAMPLE_PROJECTS[number]) => {
    onLoad({
      H: project.H,
      Q: project.Q,
      etaTurbine: project.etaTurbine,
      etaGenerator: project.etaGenerator,
      turbineType: project.turbineType,
      orientation: 'orientation' in project ? project.orientation : undefined,
      generatorType: project.generatorType,
    })
    setTimeout(() => scrollToSection('calculator'), 100)
  }

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-text-primary mb-3">
            Real-World Reference Examples
          </h2>
          <p className="text-text-secondary">
            Micro, mini, and small hydel schemes — load parameters into the calculator
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXAMPLE_PROJECTS.map((project, i) => {
            const result = calcPower(project.H, project.Q, project.etaTurbine, project.etaGenerator)
            const classification = classifyProject(result.electrical)
            const colorClass = classification ? classColors[classification.id] : classColors.micro

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl border border-[#e0e0de] bg-white p-6 flex flex-col"
              >
                <span className={`inline-block self-start text-xs font-medium px-2.5 py-1 rounded-full mb-2 ${colorClass}`}>
                  {project.label}
                </span>
                <span className="text-xs text-text-secondary font-formula mb-3">{project.classLabel}</span>

                <h3 className="font-semibold text-text-primary mb-4">{project.subtitle}</h3>

                <div className="space-y-2 text-sm text-text-secondary mb-4 flex-1">
                  <p>
                    <span className="font-medium text-mechanical">Turbine:</span>{' '}
                    {getTurbineLabel(project.turbineType, 'orientation' in project ? project.orientation : undefined)}
                  </p>
                  <p>
                    <span className="font-medium text-electrical">Generator:</span>{' '}
                    {GENERATORS[project.generatorType].name}
                  </p>
                  <p><span className="font-formula text-gravitational">H</span> = {project.H} m</p>
                  <p><span className="font-formula text-gravitational">Q</span> = {project.Q} m³/s</p>
                  <p><span className="font-formula text-mechanical">η_t</span> = {(project.etaTurbine * 100).toFixed(0)}%</p>
                  <p><span className="font-formula text-electrical">η_g</span> = {(project.etaGenerator * 100).toFixed(0)}%</p>
                  <p className="text-xs text-mechanical">{TURBINES[project.turbineType].headClassLabel}</p>
                </div>

                <div className="py-4 border-t border-[#e0e0de] mb-4">
                  <p className="text-xs text-text-secondary mb-1">Electrical Output</p>
                  <p className="text-2xl font-semibold tabular-nums text-gravitational">
                    {formatPower(result.electrical)}
                  </p>
                </div>

                <button
                  onClick={() => handleLoad(project)}
                  className="w-full py-2.5 rounded-lg border border-gravitational text-gravitational font-medium text-sm hover:bg-gravitational-light transition-colors cursor-pointer"
                >
                  Load into calculator
                </button>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
