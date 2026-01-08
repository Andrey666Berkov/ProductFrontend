import { createBrowserRouter, RouterProvider } from 'react-router'
import BasketPage from './Page/Basket/BasketPage.tsx'
import Layout from "./Page/Layout.tsx";
import { Provider } from "react-redux";
import store, { persistor } from "./Store/store.ts";
import { PersistGate } from 'redux-persist/integration/react';
import { ProductPage, } from './Page/StorePage/ProductPage.tsx';
import Registration from './Page/Auth/Registration.tsx';
import Login from './Page/Auth/Login.tsx';
import ErrorPage from './Page/StorePage/ErrorPage.tsx';
import LogOut from './Page/Auth/LogOut.tsx';
import { AddProductPage } from './Page/StorePage/AddProductPage.tsx';
import { TestPage } from './Page/StorePage/TestPage.tsx';
import StoreProducts from './Page/StorePage/StoreProduct/StoreProducts.tsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "store",
        element: <StoreProducts />,
      },
      {
        path: "basket",
        element: <BasketPage />
      },
      {
        path: "store/:id/product",
        element: <ProductPage />,

      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "registration",
        element: <Registration />,
      },
      {
        path: "test",
        element: <TestPage />,
      },
      {
        path: "error",
        element: <ErrorPage />,
      },
      {
        path: "logout",
        element: <LogOut />,
      },
      {
        path: "addproduct",
        element: <AddProductPage />,
      },
    ]
  }
])

const App = () => {

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>

        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  )
}
export default App
