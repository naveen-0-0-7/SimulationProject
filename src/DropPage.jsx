import Drop from './components/MyUiComp/FileDropper'
import { BorderBeam } from "@/registry/magicui/border-beam"

export default function DropPage() {
  return (
    <BorderBeam className="p-10 place-content-center-safe">
      <Drop />
    </BorderBeam>
  )
}
