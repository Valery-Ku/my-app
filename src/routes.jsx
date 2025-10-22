  import React from 'react';
  import { createBrowserRouter, RouterProvider } from 'react-router-dom';
  import Home from './pages/Home';
  import About from './pages/About/About';
  import breedsData from './data/breedsData';
  import ErrorPage from './pages/ErrorPage';
  import Loader from './components/Loader';
  import RootLayout from './layouts/RootLayout';
  import Breeds from './pages/Breeds';
  import BreedDetails, { breedDetailsLoader } from './pages/BreedDetails';
  import Register from './pages/Register';

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  export async function breedsLoader({ request }) {
    const url = new URL(request.url);
    const search = url.searchParams.get('search') || '';

    await delay(1000);

    const filtered = breedsData.filter(breed =>
      breed.name.toLowerCase().includes(search.toLowerCase())
    );

    return { breeds: filtered, search };
  }

  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'breeds', element: <Breeds />, loader: breedsLoader },
        { path: 'breeds/:breedId', element: <BreedDetails />, loader: breedDetailsLoader },
        { path: 'register', element: <Register /> },
      ],
    },
  ]);

  export default function Routes() {
    return <RouterProvider router={router} fallbackElement={<Loader />} />;
  }