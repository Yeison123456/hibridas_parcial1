'use client';

import { useParams, useRouter } from 'next/navigation';
import librosData from '@/data/libros.json';


function BookDetails() {
  const params = useParams();
  const router = useRouter();
  const books = librosData?.books ?? [];
  
  const libro = books.find(libro => libro.id === Number(params.id));

  if (!libro) {
    return <div>Libro no encontrado</div>;
  }

  return (
    <div className="container mx-auto max-w-3xl p-6">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl text-black font-bold mb-4 text-center">{libro.title}</h1>
        <div className="space-y-4">
          <p className="text-gray-600"><span className="font-semibold">Autor:</span> {libro.author}</p>
          <p className="text-gray-600"><span className="font-semibold">Año:</span> {libro.year}</p>
          <p className="text-gray-600"><span className="font-semibold">Descripción:</span></p>
          <p className="text-gray-700">{libro.description}</p>
        </div>
        <button
          onClick={() => router.push('/libros')}
          className="mt-8 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Volver a la lista
        </button>
      </div>
    </div>
  );
}

export default BookDetails;