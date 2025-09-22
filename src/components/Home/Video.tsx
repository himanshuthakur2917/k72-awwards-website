import React from 'react'
import HeroVideo from '../../assets/hero-video.mp4'

const Video = () => {
  return (
    <div className='h-full w-full object-cover'>
      <video autoPlay loop muted src={HeroVideo} />
    </div>
  )
}

export default Video
