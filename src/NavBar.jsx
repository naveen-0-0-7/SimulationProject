// import NCS from './resource/NCS.png';
import HTX from './resource/HTX.png'
import { Button } from './components/external/schadcnUI/button'
import { Link } from '@tanstack/react-router'
const mainNavItems = [
  { name: 'Docs', href: '/Docs' },
  { name: 'About', href: '/About' },
  {
    name: 'Works',
    href: '/Works',
  },
  {
    name: 'Contact',
    href: '/Contacts',
  },
]
export default function () {
  return (
    <div className="z-50 flex h-20 flex-1 place-content-end-safe bg-slate-50 border border-b-gray-100  px-8 py-4">
      <div className="nav">
        {/* logo */}
        
          <div className="nav place-content-start">
            <Link to={'/'}>
             <img
              src={HTX}
              alt="HTX Logo"
              className="h-15 w-30 object-contain pb-2"
             />
             </Link>
          </div>
       

        {/* {Navbar} */}
        {mainNavItems.map((item) => (
          <Button
            varient="ghost"
            key={item.name}
            className="inline-block h-15 bg-transparent align-middle text-lg"
          >
            <Link href={item.href} key={item.name}>
              {item.name}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  )
}
