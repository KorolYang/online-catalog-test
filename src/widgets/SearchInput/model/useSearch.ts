"use client";

import { useEffect, useMemo, useState } from "react";
import { useCategoriesStore } from "@/shared/store/categories";
import { useProductsStore } from "@/shared/store/products";

export const useSearch = () => {
  const [value, setValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState(value);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const { categories, fetchCategories } = useCategoriesStore();
  const { fetchByCategory, fetchProducts } = useProductsStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), 300);
    return () => clearTimeout(handler);
  }, [value]);

  const filteredCategories = useMemo(() => {
    if (!debouncedValue) return categories;

    return categories.filter((cat) =>
      cat.toLowerCase().includes(debouncedValue.toLowerCase())
    );
  }, [categories, debouncedValue]);

  useEffect(() => {
    if (value) setOpen(true);
    setActiveIndex(0);

    if (!value) {
      fetchProducts();
    }
  }, [value, fetchProducts]);

  const selectCategory = (category: string) => {
    setValue(category);
    setOpen(false);
    fetchByCategory(category);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) return;

    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        Math.min(prev + 1, filteredCategories.length - 1)
      );
    }

    if (e.key === "ArrowUp") {
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }

    if (e.key === "Enter" && filteredCategories.length > 0) {
      selectCategory(filteredCategories[activeIndex]);
    }

    if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return {
    value,
    setValue,
    open,
    setOpen,
    activeIndex,
    filteredCategories,
    selectCategory,
    onKeyDown,
    debouncedValue,
  };
};
