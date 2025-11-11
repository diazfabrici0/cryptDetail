import React from 'react'
import { CiHome, CiSettings } from 'react-icons/ci'

function SideBar() {
  return (

        <div className='bg-[#111826] border-t border-b border-l border-[#1D2C48] w-48 mt-4 p-4 rounded-tl-lg rounded-bl-lg'>
            <h1>Dashboard</h1>
            <div>
                <a href="/"><CiHome/> Home</a>
            </div>
            <div>
                <a href="/settings"><CiSettings />Settings</a>
            </div>
        </div>
  )
}

export default SideBar