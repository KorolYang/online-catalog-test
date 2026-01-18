"use client";

import { useRef, useEffect } from "react";

import Icon from "@/shared/ui/Icon";
import { useSearch } from "@/widgets/SearchInput/model/useSearch";

import s from "./SearchInput.module.css";
import clsx from "clsx";

export const SearchInput = () => {
  const {
    value,
    setValue,
    open,
    setOpen,
    activeIndex,
    filteredCategories,
    selectCategory,
    onKeyDown,
    debouncedValue,
  } = useSearch();

  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const activeItem = itemsRef.current[activeIndex];
    if (activeItem) {
      activeItem.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setOpen]);

  return (
    <div className={s.searchBar}>
      <h2 className={s.title}>Поиск</h2>

      <div className={clsx(s.fieldWrapper, open && s.active)} ref={containerRef}>
        <div className={s.field}>
          <input
            className={s.input}
            value={value}
            placeholder="Найти товар"
            onFocus={() => setOpen(true)}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <Icon name="search" className={s.icon} />
        </div>
        {open && (
          <ul ref={listRef} className={s.dropdown}>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category, index) => {
                const parts =
                  debouncedValue && debouncedValue !== ""
                    ? category.split(new RegExp(`(${debouncedValue})`, "i"))
                    : [category];

                return (
                  <li
                    key={category}
                    ref={(el) => (itemsRef.current[index] = el)}
                    className={`${s.item} ${index === activeIndex ? s.activeItem : ""}`}
                    onMouseDown={() => selectCategory(category)}
                  >
                    {parts.map((part, i) =>
                      debouncedValue &&
                      debouncedValue !== "" &&
                      new RegExp(debouncedValue, "i").test(part) ? (
                        <span key={i} className={s.highlight}>
                          {part}
                        </span>
                      ) : (
                        <span key={i}>{part}</span>
                      )
                    )}
                  </li>
                );
              })
            ) : (
              <li className={s.empty}>Категории не найдены</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};
