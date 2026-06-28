export default function Footer() {
  return (
    <footer className="px-6 py-16 bg-text-primary text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="font-formula text-lg md:text-xl mb-4 opacity-90">
          P = ρ × g × H × Q × η<sub>t</sub> × η<sub>g</sub>
        </div>

        <p className="text-sm opacity-70 mb-8">
          Built to explain hydroelectric power generation
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#1D9E75]" />
            <span className="opacity-80">Gravitational / Civil</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#EF9F27]" />
            <span className="opacity-80">Mechanical</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#7F77DD]" />
            <span className="opacity-80">Electrical</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#888780]" />
            <span className="opacity-80">Physics constants</span>
          </div>
        </div>

        <p className="mt-10 text-xs opacity-50">
          HydroCalc — From gravity to the grid
        </p>
      </div>
    </footer>
  )
}
