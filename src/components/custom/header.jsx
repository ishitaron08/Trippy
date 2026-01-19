import React from 'react'
import logo from '@/assets/trippy-logo.png'
import { Button } from '@/components/ui/button.jsx'

function header() {
  return (
    <div className='p-3 flex justify-between items-center shadow-lg px-10 '>
      <img src={logo} alt="img" className="h-13 w-auto" />
      <Button>Sign In</Button>
    </div>
  )
}

export default header
