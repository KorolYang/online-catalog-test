"use client";

import { useState, useEffect } from "react";

import API from "@/shared/api";
import { Product } from "@/shared/api/products/product.types";

export const useRelatedProducts = (category: string, excludeId?: number) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!category) return;

    const fetch = async () => {
      try {
        setLoading(true);
        const { data } = await API.products.getByCategory(category);
        setProducts(excludeId ? data.products.filter((p) => p.id !== excludeId) : data.products);
      } catch {
        setError("Ошибка загрузки похожих товаров");
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [category, excludeId]);

  return { products, loading, error };
};
