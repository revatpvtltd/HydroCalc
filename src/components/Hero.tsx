import { scrollToSection } from '../utils/formatPower'

function WaterBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      <svg
        className="absolute bottom-0 left-0 w-[200%] water-wave"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#1D9E75"
          fillOpacity="0.08"
          d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-[200%] water-wave"
        style={{ animationDelay: '-4s', opacity: 0.6 }}
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#7F77DD"
          fillOpacity="0.06"
          d="M0,256L60,245.3C120,235,240,213,360,208C480,203,600,213,720,218.7C840,224,960,224,1080,213.3C1200,203,1320,181,1380,170.7L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <header className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden">
      <WaterBackground />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gravitational-light text-gravitational text-sm font-medium mb-6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" fill="currentColor" opacity="0.7" />
          </svg>
          Hydroelectric Engineering
        </div>

        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-text-primary mb-4">
          HydroCalc
        </h1>

        <p className="text-xl md:text-2xl text-text-primary font-medium mb-3">
          From gravity to the grid — understand every step.
        </p>

        <p className="text-base md:text-lg text-text-secondary mb-10">
          Correlating Gravitational · Mechanical · Electrical Engineering
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('learn')}
            className="px-8 py-3.5 rounded-xl bg-gravitational text-white font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            Start Learning
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="px-8 py-3.5 rounded-xl border border-[#e0e0de] bg-white text-text-primary font-medium hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Jump to Calculator
          </button>
        </div>
      </div>
    </header>
  )
}
