import { useEffect, useState } from "react";
import axios from "axios";

export default function Catalog() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 mt-6">
      {books.map(book => (
        <div key={book.id} className="p-4 border rounded shadow hover:shadow-lg transition">
          <img src={book.image} alt={book.title} className="w-full h-40 object-cover mb-3 rounded" />
          <h3 className="font-bold">{book.title}</h3>
          <p className="text-gray-500">{book.author}</p>
          <p className="text-blue-600 font-semibold mt-2">₹{book.price}</p>
          <p className="text-gray-600 mt-2 text-sm">{book.description}</p>
        </div>
      ))}
    </div>
  );
}
