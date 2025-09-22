import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'

const BottomText = () => {
  return (
    <div className='font-[Lusa-500] cursor-pointer flex gap-5'>
      <Button asChild variant={'outline'} size={'hmb'} className='text-[4rem] border-3 px-5  text-white uppercase'>
        <Link to='/projects'>Work</Link>
      </Button>
      <Button asChild variant={'outline'} size={'hmb'} className='text-[4rem] border-3 px-5  text-white uppercase'>
        <Link to='/agence'>Agency</Link>
      </Button>
    </div>
  )
}

export default BottomText
