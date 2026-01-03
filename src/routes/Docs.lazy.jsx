import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/Docs')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="relative overflow-hidden bg-slate-50 px-8 py-12 font-serif text-neutral-900">
      {/* subtle background glow */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-white/10" />

      <div className="relative mx-auto max-w-4xl">
        <h2 className="mb-6 text-center text-3xl font-semibold tracking-wide">
          Documentation
        </h2>

        <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-neutral-900">
          Upload simulation or experimental datasets and apply machine learning
          models to generate predictions, insights, and visualizations. This
          system is built for academic research and educational use.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1 */}
          <div className="rounded-xl border border-slate-500 bg-white/5 p-6 shadow-2xs shadow-slate-950 backdrop-blur hover:bg-gray-300 hover:shadow">
            <h3 className="mb-3 text-lg font-semibold">
              Supported File Format
            </h3>
            <p className="text-gray-500">
              Upload CSV files containing numerical data with clear column
              headers. Ensure consistency and avoid missing critical values.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-slate-500 bg-white/5 p-6 shadow-2xs shadow-slate-950 backdrop-blur hover:bg-gray-300 hover:shadow">
            <h3 className="mb-3 text-lg font-semibold">Data Processing Flow</h3>
            <ul className="list-disc space-y-1 pl-5 text-gray-500">
              <li>Upload CSV file</li>
              <li>Automatic data validation</li>
              <li>Preprocessing and normalization</li>
              <li>Model execution and prediction</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-slate-500 bg-white/5 p-6 shadow-2xs shadow-slate-950 backdrop-blur hover:bg-gray-300 hover:shadow">
            <h3 className="mb-3 text-lg font-semibold">
              Machine Learning Models
            </h3>
            <p className="text-gray-500">
              The platform supports Artificial Neural Networks (ANN) and Random
              Forest models for predictive analysis and performance evaluation.
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-xl border border-slate-500 bg-white/5 p-6 shadow-2xs shadow-slate-950 backdrop-blur hover:bg-gray-300 hover:shadow">
            <h3 className="mb-3 text-lg font-semibold">Important Notes</h3>
            <ul className="list-disc space-y-1 pl-5 text-gray-500">
              <li>Designed for academic and research purposes</li>
              <li>Data quality impacts prediction accuracy</li>
              <li>Invalid or large files may be rejected</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
