import { categoryType } from "@/types/proudct.type";

export async function getAllCategories():Promise<categoryType[]|null>
{
    try {

        const res=await fetch("https://ecommerce.routemisr.com/api/v1/categories",{
            cache:"force-cache"
        }   )
        const finalres= await res.json();
        return  finalres.data;

        
    } catch (error) {

        console.log(error)
        return null;
        
    }
}