import React from 'react'
import './Programs.css'
import program1 from '../assets/program-1.png'
import program2 from '../assets/program-2.png'
import program3 from '../assets/program-3.png'
import programicon1 from '../assets/program-icon-1.png'
import programicon2 from '../assets/program-icon-2.png'
import programicon3 from '../assets/program-icon-3.png'

const Programs = () => {
  return (
    <div className='programs'>
        <div className='program'>
            <img src={program1}/>
            <div className='caption'>
                <img src={programicon1}/>
                <p>Graduation Degree</p>
            </div>
        </div>
        <div className='program'>
            <img src={program2}/>
            <div className='caption'>
                <img src={programicon2}/>
                <p>Masters Degree</p>
            </div>
        </div>
        <div className='program'>
            <img src={program3}/>
            <div className='caption'>
                <img src={programicon3}/>
                <p>Post Graduation</p>
            </div>
        </div>
      
    </div>
  )
}

export default Programs
