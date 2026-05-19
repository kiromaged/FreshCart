import { getAllBrands } from "@/services/Brands.service";
import React from "react";

export default async function BrandsPage() {
  const brands = await getAllBrands();

  return (
    <div className="mx-9">
      <div className="flex justify-between">
        <h2 className="text-2xl">shop by brand</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
        {brands?.map((brand) => (
          <div
            key={brand._id}
            className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm"
          >
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl bg-gray-50">
              <img
                className="h-16 w-20 object-contain"
                src={brand.image}
                alt={brand.name}
              />
            </div>
            <h3 className="mt-4 font-semibold">{brand.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
