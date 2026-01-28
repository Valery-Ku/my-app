import React from 'react';
import { useLoaderData, Form, useNavigation, Link } from 'react-router-dom';
import Loader from '../components/Loader';

export default function Breeds() {
  const { breeds, search } = useLoaderData();
  const navigation = useNavigation();

  if (navigation.state === 'loading') {
    return <Loader />;
  }

  return (
    <div>
      <h1>Породы собак</h1>

      <Form role="search" method="get" style={{ marginBottom: '1rem' }}>
        <input
          id="search"
          name="search"
          defaultValue={search}
          placeholder="Поиск по породам"
          aria-label="Поиск по породам"
        />
        <button type="submit" disabled={navigation.state === 'loading'}>
          Поиск
        </button>
      </Form>

      {breeds.length === 0 ? (
        <p>Породы не найдены.</p>
      ) : (
        <ul>
          {breeds.map(breed => (
            <li key={breed.id}>
              <Link to={`/breeds/${breed.id}`}>
                <strong>{breed.name}</strong>
              </Link>
              : {breed.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import breedsData from '../data/breedsData';

export async function breedsLoader({ request }) {
  const url = new URL(request.url);
  const search = url.searchParams.get('search') || '';

  await new Promise(resolve => setTimeout(resolve, 1000));

  const filtered = breedsData.filter(breed =>
    breed.name.toLowerCase().includes(search.toLowerCase())
  );

  return { breeds: filtered, search };
}
