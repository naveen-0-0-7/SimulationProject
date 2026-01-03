import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CircleX, CloudOff } from 'lucide-react'

export default function FailAlert() {
  return (
    <div className="grid col-2">
      <Alert className="bg-red-600">
        <CircleX />
        <AlertTitle className="text-white">Process Failed!</AlertTitle>
        <AlertDescription className="text-slate-100">
          Your CSV has not been Uploaded.Pls try again.
        </AlertDescription>
      </Alert>
        {/* <div className='bg-slate-50 pl-100 text-gray-600 border-0'>
            <CloudOff className='size-50'>
                M
            </CloudOff>
        </div> */}
    </div>
  )
}
