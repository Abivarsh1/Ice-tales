import SectionHeader from "../Share/SectionHeader/SectionHeader"
import Slider from "../Share/Slider/Slider"


const sliderData = [

    {
        image: '/popular_image_1.png',
        title: 'almond joy sundae',
        rating: 5,
        price: '$4.44',
    },
    {
        image: '/popular_image_2.png',
        title: 'Berry sorbet',
        rating: 5,
        price: '$4.44',
    },
    {
        image: '/popular_image_1.png',
        title: 'MInt chocolate chip',
        rating: 4,
        price: '$4.44',
    },
    {
        image: '/popular_image_1.png',
        title: 'Strawberry swirl',
        rating: 4.5,
        price: '$4.44',
    },
    {
        image: '/popular_image_1.png',
        title: 'vannila bean',
        rating: 5,
        price: '$4.44',
    },
]
const OurPopular = () => {

    return (
        <div className="w-full pt-[130px] pb-[130px]">

            <div className="lg:container mx-auto">


                <div>
                    <SectionHeader title={'our popular vegan treats'} 
                    subTitle={'check out our favorite vegan ice cream'}/>
                </div>
                <Slider sliderData={sliderData} />

            </div>
        </div>
    )
}

export default OurPopular