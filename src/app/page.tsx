import { getallproject } from "@/services/Product.service";
import ProductCard from "./_components/ProductCard";


import image1 from "@/images/screen1.png"
import MySlider from './_components/MySlider';
import CategorySection from "./_components/CategorySection";
import { lazy, Suspense } from "react";
import { Oval } from "react-loader-spinner";
import { getMyToken } from "./utlis/getMyToken";

const LazyCategoryComp=lazy(()=>import("./_components/CategorySection"))
export default async function Home() {

  
const arr=[image1.src,image1.src,image1.src]

const products = await getallproject();





  return (
    <>

    <MySlider imagesarr={arr} spaceBetween={200} slidesPerView={2}/>

    
   <Suspense fallback={<div className="w-full h-30 bg-gray-500"><Oval
visible={true}
height="80"
width="80"
color="#4fa94d"
ariaLabel="oval-loading"
wrapperStyle={{}}
wrapperClass=""
/></div>}>

    <LazyCategoryComp/>

   </Suspense>

    <h2 className="p-5 container w-10/12 mx-auto font-bold  ">Featured Products</h2>
    <div className="container w-10/12 mx-auto p-5 grid gap-5 md:grid-cols-4 xl:grid-cols-5">

    {products?.map((proudct)=>< ProductCard key={proudct.id} product={proudct} />  )}
    </div>
    
    </>
    
  );
}
