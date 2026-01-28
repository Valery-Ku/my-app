import React from 'react';
import { useLoaderData, useNavigation } from 'react-router-dom';
import Loader from '../components/Loader';
import breedsData from '../data/breedsData';

export default function BreedDetails() {
  const breed = useLoaderData();
  const navigation = useNavigation();

  if (navigation.state === 'loading') {
    return <Loader />;
  }

  return (
    <div>
      <h1>{breed.name}</h1>
      <img
        src={breed.image}
        alt={breed.name}
        style={{ maxWidth: '300px', borderRadius: '8px', marginBottom: '1rem' }}
      />
      <p>{breed.description}</p>
    </div>
  );
}

export async function breedDetailsLoader({ params }) {
  const { breedId } = params;

  await new Promise(r => setTimeout(r, 500));

  const breed = breedsData.find(b => b.id === breedId);

  if (!breed) {
    throw new Response("Not Found", { status: 404 });
  }

  return breed;
}