import React from 'react'
import { images } from './ImagePaths';

interface RenderImageOnScrollProps {
  idx: number;
}

const RenderImageOnScroll: React.FC<RenderImageOnScrollProps> = ({ idx }) => {


  return (
    <div>
      <img src={images[idx]} alt={`img-${idx}`} className='object-cover w-full h-full' />
    </div>
  )
}

export default RenderImageOnScroll

