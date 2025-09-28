import React from 'react'
import { useParams } from 'react-router-dom'
function User() {
    const {userid} = useParams()
  return (
    <div className='h-10 bg-gray-700 text-white'>User : {userid}</div>
  )
}

export default User