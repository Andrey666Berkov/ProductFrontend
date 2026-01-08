import { Product } from "../types";

export const useFilterMy = (productsSort: Product[], filter: string) => {
  productsSort = filter
    ? productsSort.filter((c) => c.title.includes(filter))
    : productsSort;

  return productsSort;
};
