import React from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
  return (
    <>
      <h1 className="text-center font-bold text-4xl m-7">Books</h1>
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-10">
        {data.map((b) => (
          <Book book={b} key={b.bookId}></Book>
        ))}
      </div>
    </>
  );
};

export default Books;
