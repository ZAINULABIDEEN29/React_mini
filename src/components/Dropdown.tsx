import React from 'react'

interface DropDownProps{
    value:string;
    setValue:(value:string)=> void;
}

const Dropdown:React.FC<DropDownProps> = ({value,setValue}) => {
  return (
    <select
    value={value}
    onChange={(e)=> setValue(e.target.value)}
    className='w-full sm:w-auto px-4 py-2 border rounded-lg bg-white  shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
    >
        <option value="az">Sort by Name (A-Z)</option>
        <option value="za">Sort by Name (Z-A)</option>
        <option value="role">Sort by Role</option>
    </select>
  )
}

export default Dropdown
