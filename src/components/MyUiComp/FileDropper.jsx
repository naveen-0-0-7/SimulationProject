import { useEffect, useState } from 'react'
import { useRef } from 'react'

export default function Drop() {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const inputRef = useRef(null)

  const handleWindowDrop = (e) => {
    e.preventDefault()
  }

  const dropHandler = (e) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles(files)
    console.log(Array.isArray(files))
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
    return console.log(
      'uploadedFiles:',
      uploadedFiles,
      Array.isArray(uploadedFiles)
    )
  }, [uploadedFiles])

  useEffect(() => {
    window.addEventListener('dragover', handleWindowDragOver)
    window.addEventListener('drop', handleWindowDrop)

    return () => {
      window.removeEventListener('drop', handleWindowDrop)
      window.removeEventListener('dragover', handleWindowDragOver)
    }
  }, [])

  return (
    <div className="bg-gray- z-20 flex w-[75%] flex-col gap-5 rounded-2xl border border-gray-700 bg-stone-50 p-10 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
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
          multiple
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

      <button
        id="clear-btn"
        className="self-end rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-black"
      >
        Clear
      </button>
    </div>
  )
}
