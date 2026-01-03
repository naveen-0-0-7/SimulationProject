import { useEffect, useState } from 'react'
import { useRef } from 'react'
import OkCard from './okCard'
import { useMutation } from '@tanstack/react-query'
import postCSV from '../../API/MLModelTrain'
import SuccessAlert from './MyAlert'
// import { CircleX, CloudOff } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import FailAlert from './FailAlert'
// import Model from '@/Model'

export default function Drop() {
  // for popup
  const [confirmed, setConfirmed] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [closeAlert, setCloseAlert] = useState(true)

  const inputRef = useRef(null)

  // EVENT HANDLING:

  const handleWindowDrop = (e) => {
    e.preventDefault()
  }

  const dropHandler = (e) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles(files)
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
    console.log('uploadedFiles:', uploadedFiles, Array.isArray(uploadedFiles))
  }, [uploadedFiles])

  useEffect(() => {
    window.addEventListener('dragover', handleWindowDragOver)
    window.addEventListener('drop', handleWindowDrop)
    return () => {
      window.removeEventListener('drop', handleWindowDrop)
      window.removeEventListener('dragover', handleWindowDragOver)
    }
  }, [])
  // the above is for event handling
  const mutation = useMutation({
    mutationFn: (file) => postCSV(file),
    onSuccess: (data, variables, context) => {
      console.log(JSON.stringify(data, null, 1))
      console.log(JSON.stringify(variables, null, 1))
      console.log(JSON.stringify(context, null, 1))
    },
  })

  // this is for card components:
  function handleOnClickUpload() {
    setConfirmed(true)
  }

  const onCancle = () => {
    console.log('ON-CANCEL has been called!!')
    setConfirmed(false)
  }
  const onClickOk = () => {
    setConfirmed(false)
  }

  function onConfirm() {
    const file = uploadedFiles[0]
    mutation.mutate(uploadedFiles[0])
    setConfirmed(false)
  }

  function AlertHandeler() {
    setCloseAlert(false)
  }
  // function onClickNext() {
  //   confirmed && nagivate('/FormPage')
  // }

  return (
    <div className="bg-gray z-20 flex w-[75%] flex-col gap-5 border border-none bg-stone-50 p-10 shadow-[0_10px_30px_rgba(0,0,0,0.400)]">
      <label
        id="drop-zone"
        onDragOver={onDragOverHandler}
        onDrop={dropHandler}
        ref={inputRef}
        className="flex h-44 w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-center text-sm text-gray-600 transition hover:border-gray-400 hover:bg-gray-100"
      >
        <span className="text-base font-medium text-gray-900">
          Drop CSV files here
        </span>
        <span className="mt-1 text-xs text-gray-500">or click to upload</span>

        <input
          type="file"
          id="file-input"
          className="hidden"
          accept="text/csv"
          onChange={(e) => {
            setUploadedFiles(Array.from(e.target.files))
          }}
        />
      </label>

      <ul
        id="preview"
        className="min-h-12 w-full flex-wrap gap-2 rounded-xl border-2 bg-gray-50 px-3 py-2 text-sm text-gray-600 hover:bg-stone-200"
      >
        <li>
          <strong>Filename :</strong>
        </li>
        {uploadedFiles.map((file) => (
          <li key={file.name}>{file.name}</li>
        ))}
      </ul>

      <div className="flex justify-between gap-50">
        {uploadedFiles.length > 0 && (
          <button
            id="clear-btn"
            disabled={uploadedFiles.length === 0}
            onClick={handleOnClickUpload}
            className="${ uploadedFiles.length === 0 ? 'cursor-not-allowed hover:bg-amber-50' : 'bg-gray-400 hover:bg-amber-50' } self-end rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Upload
          </button>
        )}
        {mutation.isSuccess && (
          <Link to={'/FormPage'}>
            <button
              className="${ confirmed ===false ? 'cursor-not-allowed hover:bg-amber-50' : 'bg-gray-400 hover:bg-amber-50' } mr-4 self-start rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Next
            </button>
          </Link>
        )}
      </div>
      <OkCard confirmed={confirmed} onCancle={onCancle} onConfirm={onConfirm} />
      {mutation.isSuccess ? (
        <SuccessAlert AlertHandeler={AlertHandeler} />
      ) : null}
      {console.log(mutation.status)}
      {mutation.isError && <FailAlert />}
    </div>
  )
}
