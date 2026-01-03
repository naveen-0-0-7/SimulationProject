import { HyperText } from './components/external/magic/hyper-text'
import Threads from './components/external/magic/Threads'
export default function Hero() {
  return (
    <>
      <section className="relative flex min-h-screen place-content-center overflow-hidden bg-scroll py-20 font-serif">
        <div
          className="pointer-events-none absolute inset-0 z-0"
          // style={{ width: '100%', height: '600px', position: '' }}
        >
          <Threads amplitude={2} distance={0.5} enableMouseInteraction={true} />
        </div>
        <div className="relative z-10 w-full max-w-3xl text-center">
          <HyperText className="text-7xl font-semibold text-neutral-700">
            From simulation data to predictive intelligence
          </HyperText>
          <HyperText className="mt-4 text-lg font-thin text-gray-900">
            Generate datasets from numerical simulations and apply ANN and
            Random Forest models to predict, analyze, and visualize system
            behavior.
          </HyperText>
          {/* <Button className="pt-2 border">Get Started{'>>>'}</Button> */}
        </div>
      </section>
    </>
  )
}
