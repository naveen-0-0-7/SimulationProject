import { createLazyFileRoute } from '@tanstack/react-router'
import Hero from '@/Hero'
import { Link } from '@tanstack/react-router'
import { Button } from '@/components/external/schadcnUI/button'
// import { Button } from '@/components/external/schadcnUI/button'

export const Route = createLazyFileRoute('/')({
  component: Index,
})
export default function Index() {
  return (
    <div>
      <Hero />
      <div>
        <Link to={'/InputPage'}>
        <Button className="relative -top-24 mx-158 my-15 rounded-2xl border-2 px-10 py-5">
          Get Started {'>>>'}
        </Button>
        </Link>
      </div>
    </div>
  )
}
