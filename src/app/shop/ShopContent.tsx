"use client"

import { getallproject } from "@/services/Product.service";
import ProductCard from "../_components/ProductCard";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { productType } from "@/types/proudct.type";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [products, setProducts] = useState<productType[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<productType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const data = await getallproject();
      setProducts(data || []);
      setLoading(false);
    }
    loadProducts();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand?.name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [searchQuery, products]);

  if (loading) {
    return (
      <div className="container w-10/12 mx-auto py-8">
        <div className="text-center">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="container w-10/12 mx-auto py-8">
      <h1 className="text-3xl font-bold mb-4 text-center">
        {searchQuery ? `Search Results for "${searchQuery}"` : 'Shop All Products'}
      </h1>
      
      {searchQuery && (
        <p className="text-center text-gray-600 mb-8">
          Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>
      )}
      
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500">No products found matching "{searchQuery}"</p>
          <p className="text-gray-400 mt-2">Try searching with different keywords</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-4 xl:grid-cols-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
