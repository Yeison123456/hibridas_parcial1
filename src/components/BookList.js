'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import librosData from '@/data/libros.json';


function BookList() {
  const router = useRouter();
  const pathname = usePathname();
  const books = librosData?.books ?? [];


  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Lista de Libros</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length > 0 ? (
          books.map(book => (
            <div key={book.id} className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold mb-2">{book.title}</h3>
              <p className="text-gray-600 mb-4">Por {book.author}</p>
              <Link 
                href={`/libros/${book.id}`} 
                className="text-blue-500 hover:text-blue-700 font-medium"
              >
                Ver Detalles
              </Link>
            </div>
          ))
        ) : (
          <p>No hay libros disponibles.</p>
        )}
      </div>
      {pathname === '/libros' && (
        <button
          onClick={() => router.push('/')}
          className="mt-8 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Volver al home
        </button>
      )}
    </div>
  );
}

export default BookList;