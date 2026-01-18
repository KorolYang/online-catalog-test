"use client";

import { useEffect, useState } from "react";

import { Product } from "@/entities/product/model/product.types";
import API from "@/shared/api";

export const usePromotions = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPromotions = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await API.products.getAll({ limit: 100 });

        const promoProducts = data.products.filter((product) => product.discountPercentage >= 15);

        setProducts(promoProducts);
      } catch {
        setError("Не удалось загрузить акции");
      } finally {
        setLoading(false);
      }
    };

    fetchPromotions();
  }, []);

  return {
    products,
    loading,
    error,
  };
};
