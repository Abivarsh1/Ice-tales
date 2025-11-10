import React from 'react'
import SectionHeader from '../Share/SectionHeader/SectionHeader'
import Slider from '../Share/Slider/Slider'


const BestIceCream = () => {


    const sliderData = [

    {
        image: '/best_image_1.png',
        title: 'almond joy sundae',
        rating: 5,
        price: '$4.44',
    },
    {
        image: '/best_image_2.png',
        title: 'Berry sorbet',
        rating: 5,
        price: '$4.44',
    },
    {
        image: '/best_image_3.png',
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
        image: '/popular_image_2.png',
        title: 'vannila bean',
        rating: 5,
        price: '$4.44',
    },
]


    return (

        <div className="w-full min-h-[913px] h-full pb-[130px] bg-white">

            <div className="lg:container mx-auto">


                <div>
                    <SectionHeader title={'Best vegan ice creams'}
                        subTitle={'our best-selling vegan ice cream and desserts'} />
                </div>
                <Slider sliderData={sliderData} />

            </div>
        </div>
    )
}

export default BestIceCream