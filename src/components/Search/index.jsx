import Button  from '@mui/material/Button'
import React from 'react'
import { IoSearch } from 'react-icons/io5'

const Search = () => {
  return (
    <div className='searchBox w-[100%] h-[50px] bg-[#e5e5e5] rounded-[5px] relative p-2'>
        <input type='text' placeholder='Search for products...' 
        className='w-full h-[35px] focus:outline-none bg-inherit p-2 text-[15px]'/>
        <Button  className='!absolute  !rounded-full top-[5px] right-[5px] z-50 !w-[38px] !min-w-[38px] h-[35px] !text-black'> 
          <IoSearch className='text-[22px] text-black'/>
        </Button>
    </div>
  )
}

export default Search