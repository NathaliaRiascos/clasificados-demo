"use client"
import { useState } from "react";
import { products as mockProducts } from "@/data/products";
import { Product } from "@/types/product";
import Header from "@/components/organisms/Header";
import ProductGrid from "@/components/organisms/ProductGrid";
import Modal from "@/components/templates/Modal";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts: Product[] = mockProducts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        search={search}
        onSearchChange={setSearch}
        onOpenModal={() => setIsModalOpen(true)}
      />
      <ProductGrid products={filteredProducts} />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
