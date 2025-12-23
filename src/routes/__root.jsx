import * as React from 'react'
import NavBar from '@/NavBar'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import Footer from '@/Footer.jsx'

export const Route = createRootRoute({
  component: Root,
})

function Root() {
  return (
    <React.Fragment>
      <NavBar/>
      <Outlet />
      <Footer/>
    </React.Fragment>
  )
}
