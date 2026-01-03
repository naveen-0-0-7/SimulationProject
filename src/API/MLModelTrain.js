import api from './apiUrl'
export default async function postCSV(file) {
  // upload the files
  const formData = new FormData()
  formData.append('file', file)
  const res = await api.post('/upload', formData)
  console.log(res)
  return res
}

// train the model
export async function TrainModel() {
  const res = await api.post('/train')
  console.log(res.data)
  return res.data
}

// predict as batch
export async function predictBatch(file) {
  const formData = new FormData()
  formData.append('file', file)
  console.log('File : ', file)
  const res = await api.post('/predict', formData)
  console.log('Headers :', normalizeHeaders(res.data.header))
  console.log('\n')
  console.log('axois response predictedOutput : ', res.data.predictedOutput)
  console.log('\n')
  console.log('res :', res)
  return res.data
}

export function normalizeHeaders(rawHeaders) {
  if (!rawHeaders || rawHeaders.length === 0) return []

  return rawHeaders[0]
    .replace('[', '')
    .replace(']', '')
    .split(',')
    .map((h) => h.trim())
}
