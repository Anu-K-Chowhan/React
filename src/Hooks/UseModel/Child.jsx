import React from 'react'
import useModel from './useModel'

const Child = () => {
    const{open,handleOpen,handleClose}=useModel()
  return (
    <div>
        <h1>Child Component</h1>
        <button onClick={handleOpen}>open</button>
        {
            open && <div>
                Hii This mwsssage from Child Component
                <button onClick={handleClose}>Close</button>
            </div>
        }
    </div>
  )
}

export default Child