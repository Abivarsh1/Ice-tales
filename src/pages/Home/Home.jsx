import Banner from "../../components/Banner/Banner"
import BestIceCream from "../../components/BestIceCream/BestIceCream"
import HappyFans from "../../components/HappyFans/HappyFans"
import OurGuilt from "../../components/OurGuilt/OurGuilt"
import OurPopular from "../../components/OurPopular/OurPopular"
import TimeOffer from "../../components/TimeOffer/TimeOffer"


const Home = () => {
  return (
    <div>


      {/* {banner component} */}

      <div>
        <Banner />
      </div>

      {/* {our popular component} */}
      <div>
        <OurPopular />
      </div>

      {/* {our Guilt component} */}
      <div>
        <OurGuilt />
      </div>

      {/* {Time offer component} */}
      <div>
        <TimeOffer />
      </div>
            {/* {Time offer component} */}
      <div>
        <BestIceCream />
      </div>

           {/* {Time offer component} */}
      <div>
        <HappyFans />
      </div>



    </div>
  )
}

export default Home