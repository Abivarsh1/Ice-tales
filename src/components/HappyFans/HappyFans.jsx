import React from 'react'
import Slider from '../Share/Slider/Slider'
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import 'swiper/css';
import 'swiper/css/navigation';
import { useRef } from "react";
import { FaLongArrowAltLeft, FaLongArrowAltRight, FaStar } from "react-icons/fa";


const sliderData = [

    {
        description: 'Ruin your diet, not your taste bud!! Our vegan ice creams are a guilt-free indulgence that will leave you craving for more',
        image: '/happy_fans_1.jpg',
        rating: 4.5,
        client: 'peri james',
    },
    {
        description: 'Ruin your diet, not your taste bud!! Our vegan ice creams are a guilt-free indulgence that will leave you craving for more',
        image: '/happy_fans_2.jpg',
        rating: 4.5,
        client: 'Dulquer Salman',
    },
    {
        description: 'Ruin your diet, not your taste bud!! Our vegan ice creams are a guilt-free indulgence that will leave you craving for more',
        image: '/happy_fans_3.jpg',
        rating: 4.5,
        client: 'Subash Paulraj',
    },
    {
        description: 'Ruin your diet, not your taste bud!! Our vegan ice creams are a guilt-free indulgence that will leave you craving for more',
        image: '/happy_fans_1.jpg',
        rating: 4.5,
        client: 'Devaraj',
    },
]


const HappyFans = () => {


    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const breakPoints = {
        640: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },

    }
    return (
        <div className="w-full min-h-[913px] h-full pb-[130px] bg-white">

            <div className="lg:container mx-auto">

                <div className='flex items-center mb-10 justify-center gap-6 flex-col'>
                    <h3 className='text-5xl text-[#0f0200] font-berkshire-heading 
                    font-normal capitalize'>hear from our <span className='text-[#f83d8e]'> happy </span>fans</h3>
                </div>

                <div className="w-full h-full">

                    <Swiper className='w-full bg-none' modules={[Navigation]}

                        spaceBetween={30}
                        slidesPerView={3}
                        loop={true}
                        autoplay={{delay:3000}}
                        onInit={(swiper) => {

                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                            swiper.navigation.init();
                            swiper.navigation.update();

                        }}

                        breakpoints={breakPoints}>

                        {
                            sliderData?.map((item, index) => (

                                <SwiperSlide key={index}>

                                    <div className='flex flex-col gap-4 bg-white items-center justify-center
                                     rounded-3xl p-6 shadow-2xl border-b-2 border-b-[#f83d8e] shadow-[#5c5a5a]'>

                                        <p className='text-base text-[#646464] font-archivo font-normal'>{item?.description}</p>
                                        <div className='flex items-center gap-3'>
                                            <img className='w-[54px] h-[54px] object cover rounded-full' src={item?.image} alt={item?.client} />

                                            <div>
                                                <div className='flex items-center '>
                                                    {
                                                        [...Array(Math.ceil(item?.rating))].map((_, i) =>
                                                        (
                                                            <span key={i} className='text-[#fbab2a]'><FaStar /></span>
                                                        ))
                                                    }

                                                </div>
                                                <h4 className='text-lg text-[#f83d8e] font-archivo font-bold capitalize '>{item?.client}</h4>
                                                <span className='text-sm text-[#646464] font-archivo font-normal capitalize'>Happy Clients</span>

                                            </div>
                                        </div>

                                    </div>


                                </SwiperSlide>
                            ))
                        }

                        {/* {custom arrows} */}

                        <button ref={prevRef} className="absolute top-1/2 z-10 transform translate-y-1/2 text-3xl
                 text-white font-archivo font-semibold left-3 p-4 rounded-full bg-[#f83dbe] cursor-pointer ">
                            <FaLongArrowAltLeft /></button>
                        <button ref={nextRef} className="absolute top-1/2 z-10 transform translate-y-1/2 text-3xl
                 text-white font-archivo font-semibold right-3 p-4 rounded-full bg-[#f83dbe] cursor-pointer ">
                            <FaLongArrowAltRight />
                        </button>

                    </Swiper>



                </div>
            </div>
        </div>
    )
}

export default HappyFans