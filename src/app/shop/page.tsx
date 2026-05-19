import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="container w-10/12 mx-auto py-8">
        <div className="text-center">Loading products...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
 
