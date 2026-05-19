
"use client"
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from 'swiper/modules';

interface SliderPropsType{
    imagesarr:string[],
    spaceBetween?:number,
    slidesPerView?:number

}


export default function MySlider( {imagesarr,spaceBetween=100,slidesPerView=1} :SliderPropsType ){

  return (
    <Swiper
      
    //   onSlideChange={() => console.log('slide change')}
    //   onSwiper={(swiper) => console.log(swiper)}

    modules={[Navigation,Pagination]}
    loop
    navigation
    pagination={{clickable:true,bulletActiveClass:"bg-red-600! opacity-100! w-7! rounded-2xl!"}}
    
>
      

      {imagesarr.map(image=><SwiperSlide><img className='w-full h-150 object-cover  ' src={image} alt="image" /></SwiperSlide>)}
    </Swiper>
  );
};