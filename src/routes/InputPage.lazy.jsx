import { createLazyFileRoute } from '@tanstack/react-router'
import Drop from '@/components/MyUiComp/FileDropper'
export const Route = createLazyFileRoute('/InputPage')({
  component: InputPage,
})

function InputPage() {
  return (
    <>
      <>
        <div className="grid gap-6">
          {/* Title */}
          <p className="mx-150 mt-20 place-content-center-safe text-center text-lg font-bold text-gray-500">
            Upload Simulation Data
          </p>
          <p className="text-center text-lg text-gray-950">
            Import your CSV file to begin data processing
          </p>

          {/* Drop area */}
          <div className="row-span-2 flex items-center justify-center">
            <Drop />
          </div>
        </div>
      </>
    </>
  )
}
