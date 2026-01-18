// /products/categories

import { AxiosInstance } from "axios";

const categories = (instance: AxiosInstance) => ({
    getCategories() {
        return instance.get<string[]>("/products/category-list");
    }
});

export default categories;
