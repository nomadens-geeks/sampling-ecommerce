import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import { store } from './app/store';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.tsx'
import './index.css'

import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App acts as the "Layout" wrapper
    children: [
      {
        path: "/",
        element: <Home />,
      }
      ,
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/product/:id",
        element: <ProductDetail />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
      {/*<App />*/}
      <RouterProvider router={router} />
    </StrictMode>
  </Provider>
)
