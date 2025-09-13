'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

function BookForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.year) {
      window.alert('Por favor complete todos los campos');
      return;
    }
    
    const confirmed = window.confirm(
      `¿Desea agregar el siguiente libro?\n\n` +
      `Título: ${formData.title}\n` +
      `Autor: ${formData.author}\n` +
      `Año: ${formData.year}`
    );

    if (confirmed) {
      console.log('Libro agregado:', formData);
      router.push('/libros');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Agregar Nuevo Libro</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Título del Libro"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          name="author"
          placeholder="Autor"
          value={formData.author}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          name="year"
          placeholder="Año de Publicación"
          value={formData.year}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          type="submit" 
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
        >
          Agregar Libro
        </button>
      </form>
      <button
        onClick={() => router.push('/')}
        className="mt-8 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
      >
        Volver al home
      </button>
    </div>
  );
}

export default BookForm;