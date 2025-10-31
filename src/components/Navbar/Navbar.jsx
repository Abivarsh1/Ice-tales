import React, { useState } from 'react'
import { BsCart } from 'react-icons/bs';
import { CiSearch } from 'react-icons/ci';
import { GoArrowRight } from 'react-icons/go';
import { MdArrowDropDown, MdArrowDropUp } from 'react-icons/md';
import { Link, NavLink } from 'react-router';

const navLinks = [
    { id: 1, title: 'Home', path: '/' },
    { id: 2, title: 'About us', path: '/about' },
    { id: 3, title: 'Pages', path: '/pages' },
    { id: 4, title: 'Blog', path: '/blog' },
    { id: 5, title: 'FAQ', path: '/faqs' },

]

const Navbar = () => {

    const [activeLink, setActiveLink] = useState(false);
    const [activeSearch, setActiveSearch] = useState(false);



    return (

        <div className='w-full bg-white flex items-center justify-center h-[90px]'>


            <div className="lg:container mx-auto">


                <div className="flex items-center justify-between md:gap-10 gap-6">



                    {/* {logo wrapper} */}

                    <div>
                        <Link to={'/'}><img src="src/assets/logo.png" alt='logo image' /></Link>
                    </div>

                    {/* {right side wrapper} */}

                    <div className='flex items-center justify-between md:gap-10 gap-6'>


                        {/* {navbar menu} */}

                        <nav className='flex items-center gap-8'>

                            {
                                navLinks.map((link) => (
                                    <NavLink
                                        onClick={() => {
                                            link?.id === 3 && setActiveLink(!activeLink)
                                        }}
                                        key={link.id}
                                        to={link.path || '#'}
                                        className={({ isActive }) =>
                                            isActive ? 'text-base font-archivo font-semibold text-[#f83d8e] flex items-center gap-3'
                                                : 'text-xl font-archivo font-semibold text-[#0f0200] capitalize flex items-center gap-3'
                                        }
                                    >


                                        {link.title}

                                        {

                                            link?.id == 3 && (
                                                <span>
                                                    {
                                                        activeLink ? <MdArrowDropUp size={'1.8rem'} />
                                                            : <MdArrowDropDown size={'1.8rem'} />
                                                    }
                                                </span>
                                            )

                                        }
                                    </NavLink>
                                ))
                            }

                        </nav>

                        <div className='flex items-center md:gap-10 gap-6'>
                            <button onClick={() => setActiveSearch(true)} className='bg-none border-none cursor-pointer'><CiSearch color='#0f0200' size={'1.5rem'} /></button>
                            <Link to={'/cart'} className='relative'><BsCart color='#0f0200' size={'2rem'} />
                                <span className='absolute -bottom-[5px] -right-[5px] rounded-full bg-[#863292] w-[18px] h-[18px] text-sm
                          font-archivo font-normal flex 
                          items-center justify-center text-white'>0</span></Link>
                            <Link to={'/contact'} className='px-6 py-4 rounded-2xl bg-[#863292] text-base flex gap-3
                          items-center justify-center text-white'>contact us<GoArrowRight /></Link>

                        </div>
                    </div>

                </div>
            </div>

            {/* Search box */}
            <div className={`absolute  w-full right-[23%] max-w-[650px] px-4 py-3 h-auto bg-white shadow-2xl
                 flex flex-col gap-6 rounded-2xl ${activeSearch ? '-top-2.5' : '-top-[200px]'} transition-all duration-500 ease-in-out`}  >

                <h3 className='text-2xl text-[#f83d8e] font-berkshire-heading font-semibold '>Search product</h3>
                <form action="" className='w-full flex items-center gap-6 h-[70px]' >
                    <input type='text' className='max-w-[450px] w-full h-full border-none bg-none rounded-3xl 
                    outline-none pl-2.5 text-base font-berkshire-heading capitalize text-white bg-[#f83d8e]' placeholder='Search..' />

                    <button type='submit' onClick={() => setActiveSearch(false)}
                        className='max-w-[100px] w-full h-full bg-[#f83d8e] 
                        cursor-pointer text-base text-white font-berkshire-heading
                         font-semibold capitalize rounded-2xl'>
                        <CiSearch color='#0f0200' size={'1.9rem'} />
                    </button>
                </form>

            </div>
        </div>
    )
}

export default Navbar;