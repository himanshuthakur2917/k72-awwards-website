import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'

const Projects = () => {
  return (
    <div className='h-screen w-screen bg-gray-100 flex flex-col items-center justify-center'>
      <h1 className='text-6xl font-bold mb-8 text-black'>Projects Page</h1>
      <p className='text-xl mb-8 text-gray-600'>This is the projects page content</p>
      
      <div className='flex gap-5'>
        <Button asChild variant={'outline'} size={'lg'} className='text-lg border-2 px-8 text-black'>
          <Link to='/'>Home</Link>
        </Button>
        <Button asChild variant={'outline'} size={'lg'} className='text-lg border-2 px-8 text-black'>
          <Link to='/agence'>Agency</Link>
        </Button>
      </div>
    </div>
  )
}

export default Projects
