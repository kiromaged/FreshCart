import { brandType } from "@/types/proudct.type";

export async function getAllBrands(): Promise<brandType[] | null> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
      cache: "force-cache",
    });

    const finalres = await res.json();
    return finalres.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}
