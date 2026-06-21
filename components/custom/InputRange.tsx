import React from 'react'
interface InputRange{
classname?:string;
}
const InputRange = ({classname}:InputRange) => {
  return (
        <input className={`cursor-pointer ${classname}`} type="range" />
    
  )
}

export default InputRange
