import BookList from '@/components/BookList';
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <nav className="shadow-md p-4">
        <div className="container mx-auto flex justify-center gap-4">
          <Link 
            href="/libros" 
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Lista de Libros
          </Link>
          <Link 
            href="/libros/nuevo" 
            className="px-4 py-2 bg-green-500 text-black rounded-lg hover:bg-green-600 transition-colors"
          >
            Agregar Libro
          </Link>
        </div>
      </nav>

      <main className="container mx-auto mt-10 p-6">
        <BookList />
      </main>
    </div>
  );
}
