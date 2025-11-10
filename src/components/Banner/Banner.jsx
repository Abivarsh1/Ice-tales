import { MdArrowRight, MdArrowRightAlt } from "react-icons/md";
import { Link } from "react-router";


const Banner = () => {


  return (
    <div className='w-full min-h-[646px] h-full 
    bg-[url("/banner_bg.jpg")] bg-cover bg-no-repeat flex items-center justify-center'>


      <div className="lg:container mx-auto">

        <div className="md:flex items-center justify-between 
        gap-8 space-y-8 md:space-y-0 w-full">





          {/* {left wrapper} */}

          <div className="max-w-[744px] w-full space-y-6 ">

            <h3 className="text-7xl text-white 
            font-berkshire-heading font-normal capitalize">vegan ice <br /> cream delights </h3>

            <p className="text-[22px] text-white font-archivo
             font-normal capitalize">Discover a world of tasty Vegan ice cream Flavors
              and desserts that everyone can enjoy
            </p>
            <Link className="max-w-[320px] w-full h-[75px] rounded-4xl bg-[#f83d8e] flex items-center
            justify-center gap-3 text-xl text-white font-archivo font-semibold capitalize">Explore Our vegan Flavors<MdArrowRightAlt size={'1.5rem'} color={'white'} /></Link>
          </div>


          {/* {right wrapper} */}


          <div className="relative max-w-[760px] w-full">

            <img className="min-w-[760px]
             w-full h-auto object-cover "
              src="/banner_image.png" alt="banner_image" />
            <div className="absolute top-0 left-10 w-[138px] h-[138px] bg-[#fbab2a] rounded-full
              flex items-center justify-center ">
              <h4 className="text-4xl text-white 
              font-archivo font-semibold capitalize flex flex-col items-center justify-center gap-1">20% <span className="text-3xl uppercase">off</span></h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner;