import React from 'react'
import Video from '../components/Home/Video'
import TopText from '../components/Home/TopText'
import BottomText from '../components/Home/BottomText'

const Home = () => {
  return (
    <div className='h-screen w-screen'>
      
      <div className='h-full w-full fixed'>
        <Video/>
      </div>
      <div className='h-full w-full relative flex flex-col items-center justify-between pb-3'>
        <TopText/>
        <BottomText/>
      </div>
      
    </div>
  )
}

export default Home
