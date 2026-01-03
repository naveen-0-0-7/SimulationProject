import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CheckCircle2Icon } from 'lucide-react'
export default function SuccessAlert(AlertHandeler) {
  return (
    <>
      {AlertHandeler ? (
        <Alert className="bg-green-600">
          <CheckCircle2Icon />
          <AlertTitle className="text-white">
            Success! Your changes have been saved
          </AlertTitle>
          <AlertDescription className="text-slate-100">
            Dataset uploaded successfully. Model training is now enabled.”
          </AlertDescription>
        </Alert>
      ) : null}
    </>
  )
}
