import { productType } from '@/types/proudct.type';
import { cache } from 'react';
export async function getallproject() : Promise< productType[]|undefined > {


    try {
        const  response= await fetch("https://ecommerce.routemisr.com/api/v1/products",{
            cache:"force-cache"
        })

   const finalres=await response.json()

return finalres.data;

    } catch (error) {

        console.log(error)
        
    }


}


export async function getProductById(id:string): Promise<productType|null > {

    try {

         const  response= await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`,{cache:"force-cache"})

   const finalres=await response.json()

return finalres.data;
        
    } catch (error) {

        console.log(error)
        return null
        
    }

}
