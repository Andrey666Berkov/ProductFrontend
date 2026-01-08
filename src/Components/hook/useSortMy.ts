import { Product } from "../types";

export const useSortMy = (productsSort: ProductInBackand[], filter: string) => {
  productsSort = filter !== "Asc" ? productsSort.toReversed() : productsSort;

  return productsSort;
};

export const ProductInBackand = {
  
}
