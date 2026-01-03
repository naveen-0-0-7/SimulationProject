import { useMutation } from '@tanstack/react-query'
import { createLazyFileRoute, ErrorComponent } from '@tanstack/react-router'
import { TrainModel } from '../../src/API/MLModelTrain'
import { useRef, useState, useEffect } from 'react'
import { predictBatch, normalizeHeaders } from '../API/MLModelTrain'
import PredictionTable from '../components/MyUiComp/Tabel'
export const Route = createLazyFileRoute('/FormPage')({
  component: MLInputForm,
})

function MLInputForm() {
  const inputRef = useRef(null)

  // states
  const [isMultiple, setisMultiple] = useState(false)
  const [files, uploadFile] = useState([])

  // event Handlers

  const handleWindowDrop = (e) => {
    e.preventDefault()
  }

  const dropHandler = (e) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    uploadFile(files)
  }

  const onDragOverHandler = (e) => {
    const fileItems = [...e.dataTransfer.items].filter(
      (item) => item.kind === 'file'
    )
    if (fileItems.length > 0) {
      e.preventDefault()
      const typeCSV = fileItems.some((item) => item.type === 'text/csv')
      e.dataTransfer.dropEffect = typeCSV ? 'copy' : 'none'
    }
  }

  const handleWindowDragOver = (e) => {
    const fileItems = [...e.dataTransfer.items].filter(
      (item) => item.kind === 'file'
    )
    if (fileItems.length > 0) {
      e.preventDefault()
    }
  }

  useEffect(() => {
    console.log('uploadedFiles:', files, Array.isArray(files))
  }, [files])

  useEffect(() => {
    window.addEventListener('dragover', handleWindowDragOver)
    window.addEventListener('drop', handleWindowDrop)
    return () => {
      window.removeEventListener('drop', handleWindowDrop)
      window.removeEventListener('dragover', handleWindowDragOver)
    }
  }, [])

  // API class:
  const mutation1 = useMutation({
    mutationFn: () => TrainModel(),
    onError: () => {
      console.log('Training Failed')
    },
  })

  const mutation2 = useMutation({
    mutationFn: (file) => predictBatch(file),

    onError: () => {
      console.log('Mutation failed')
    },
  })

  // logs:

  // console.log('File: ', files)
  // console.log('response :', mutation2.data)

  return (
    <>
      <div className="place-content sticky top-0 z-10 mb-6 flex items-center justify-between rounded-xl bg-white p-4 shadow">
        <h1 className="font-extrabold text-neutral-900">ML Prediction Input</h1>
        <button
          type="button"
          onClick={mutation1.mutate}
          className="rounded-lg bg-black px-6 py-2 text-white hover:bg-neutral-500"
        >
          {/* {console.log('CLICKED')} */}
          Train
        </button>
      </div>
      {/* {mutation.isSuccess && ( */}
      <div className="flex w-full place-content-center gap-100 bg-neutral-100 pt-15">
        <button
          type="radio"
          onClick={() => setisMultiple(true)}
          className="bg-slate my-4 rounded-xl border-dashed border-slate-900 px-10 py-5 text-neutral-800 shadow-2xl hover:bg-slate-200"
        >
          Multiple Input
        </button>
        <button
          type="radio"
          onClick={() => setisMultiple(false)}
          className="bg-slate my-4 rounded-xl border-dashed border-slate-900 px-10 py-5 text-neutral-800 shadow-2xl hover:bg-slate-200"
        >
          Single Input
        </button>
      </div>
      {/* // )} */}
      {mutation1.isSuccess && isMultiple === 'false' ? (
        <div className="min-h-screen w-full bg-neutral-100 p-6">
          {/* Top Bar */}
          <div className="rounded-2xl bg-white p-6 shadow">
            <div className="grid gap-4">
              {Array.from({ length: mutation1.data.col - 1 }).map(
                (_, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {/* Feature Name */}
                    <input
                      type="text"
                      placeholder={`Feature ${rowIndex + 1} name`}
                      className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-neutral-800 focus:border-black focus:outline-none"
                    />

                    {/* Feature Value */}
                    <input
                      type="number"
                      placeholder={`Value for feature ${rowIndex + 1}`}
                      className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-neutral-800 focus:border-black focus:outline-none"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-60 pt-20">
          <label
            id="drop-zone"
            onDragOver={onDragOverHandler}
            onDrop={dropHandler}
            ref={inputRef}
            className="flex h-44 w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-center text-sm text-gray-600 transition hover:border-gray-400 hover:bg-gray-100"
          >
            <span className="text-base font-medium text-gray-900">
              Click here to upload your Prediction CSV Data here
            </span>
            <span className="mt-1 text-xs text-gray-500">
              Only one File must be selected at onCancle
            </span>

            <input
              type="file"
              id="file-input"
              className="hidden"
              accept="text/csv"
              onChange={(e) => {
                uploadFile(Array.from(e.target.files))
              }}
            />
          </label>
          <ul
            id="preview"
            className="min-h-12 w-full flex-wrap gap-2 rounded-xl border-2 bg-gray-50 px-3 py-2 text-sm text-gray-600 hover:bg-stone-200"
          >
            <ul>
              <li>
                <strong>Filename :</strong>
              </li>
              {files.map((f) => (
                <li key={f.name}>{f.name}</li>
              ))}
            </ul>
          </ul>
          <div className="flex items-center justify-center pt-8">
            <button
              type="button"
              onClick={() => {
                mutation2.mutate(files[0])
              }}
              className="rounded-lg bg-gray-600 px-6 py-3 text-white hover:bg-neutral-950"
            >
              Predict
            </button>
          </div>
        </div>
      )}
      {mutation2.isSuccess && (
        <PredictionTable
          headers={normalizeHeaders(mutation2.data.header)}
          rows={mutation2.data.input}
          predictions={mutation2.data.predictedOutput}
        />
      )}
    </>
  )
}
