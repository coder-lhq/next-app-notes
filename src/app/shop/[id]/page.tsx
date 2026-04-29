"use client"
import { useParams } from "next/navigation"
export default function ShopPage() {
    const params = useParams()
    console.log("params", params);
    
  return (
    <div>
      ShopPage
    </div>
  );
}
