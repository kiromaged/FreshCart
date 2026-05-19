import { getAllCategories } from "@/services/Categories.service";
import React from "react";

export default async function CategoriesPage() {
  const categories = await getAllCategories();

  return (
    <div className="mx-9">
      <div className="flex justify-between">
        <h2 className="text-2xl">all categories</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
        {categories?.map((item) => (
          <div
            key={item._id}
            className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm"
          >
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl bg-gray-50">
              <img
                className="h-30 w-36 object-contain"
                src={item.image}
                alt={item.name}
              />
            </div>
            <h3 className="mt-4 font-semibold">{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
