import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-950 text-blue-400 flex justify-around py-6 px-4 text-lg'>
        <div className='logo font-bold '>PassOG</div>
        <ul className='flex gap-5 font-bold'>
            <li>
                <a href="/">Home</a>
            </li>
            <li><a href="">About</a></li>
            <li><a href="">Contact</a></li>
        </ul>
        <a href='https://github.com/shivanshsrivastava282/PassOG' target='_blank' className=''>
          <img src="icons/github.png" height={32} width={32} className='invert ' alt="" />
        </a>

    </nav>
  )
}

export default Navbar
