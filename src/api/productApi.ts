import axios from "axios";
import {
  FormProduct,
  AddProductTest, 
  Product, 
  Envelope,
} from "../Components/types";

const urlMy = "http://localhost:5094/api/";


export const productApi = axios.create({
  baseURL: urlMy,
});

export const getProductsApi = async (offset: number, limit: number) => {   
  
  const res = await productApi.get<Envelope<Product[]>>(
    `/products/all?offset=${offset}&limit=${limit}`);
  //console.log(res);    
  return res;
};
//getId
export const getProductIdApi = async (id: string) => {
 // console.log(id);
  
  const res = await productApi.get<Envelope<Product>>(`/products/${id}/one`);
 // console.log(res);
  
  return res;
};
//Add
export const addProductApi = async (product:FormProduct) => {
 // console.log(product);
  const newForm = new FormData();
  newForm.append("title", product.title);
  newForm.append("price", product.price.toString());
  newForm.append("description", product.description!.toString());
  newForm.append("avatar", product.avatar[0]);
  newForm.append("video", product.video[0]);
 // console.log(newForm);
  for (let i = 0; i < product.urlImages!.length; i++) {
    console.log(i);
    newForm.append("urlImages", product.urlImages[i]);
  }
  //console.log(newForm);
  const res = await productApi.post<Envelope<string>>(`/products/addproduct`,
    newForm
  );
  return res;
};

export const addProductTestApi = async (prod:Product) => {  
  const res = await productApi.post<Envelope<string>>(`/products/addproductTest`,
    prod,
    {
      headers: {
      "Content-Type": "application/json",
    },
    }
  ); 
// console.log(res);  
  return res.data.result;
};


//Test
export const TestProductApi = async (product: AddProductTest) => {
 // console.log(product);
  const res = await productApi.post(`/test`, product, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res;
};
//Delete
export const deleteProductApi = async (id: string) => {
//console.log(id);

  const res = await productApi.delete<Envelope<string>>(
    `/products/drop/${id}`
  );
 // console.log(res);

  return res;
};
