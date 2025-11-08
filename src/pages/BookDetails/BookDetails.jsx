import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoreDb } from "../../utilities/addTodb";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();

  const singleBook = data.find((book) => book.bookId === bookId);

  if (!singleBook) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl font-bold text-red-600">Book not found!</h2>
        <p className="text-gray-500 mt-2">Please go back to Home page.</p>
      </div>
    );
  }

  const {
    bookName,
    image,
    review,
    author,
    publisher,
    tags,
    category,
    totalPages,
    rating,
    yearOfPublishing,
  } = singleBook;

  const handleMarkAsRead = (id) => {
    addToStoreDb(id);
  };

  return (
    <div className="card bg-base-100 shadow-sm sm:flex-col flex flex-col items-center justify-center w-full px-0 mx-0 border-1 md:flex-row">
      <div className="w-full md:w-1/2 p-6 flex items-center justify-center bg-base-200 rounded-md">
        <figure className="w-[400px] ">
          <img src={image} alt="" />
        </figure>
      </div>

      <div className="card-body w-full md:w-1/2">
        <h2 className="card-title text-2xl font-semibold">{bookName}</h2>
        <h3 className="text-lg ">By : {author}</h3>
        <div className="divider -m-2"></div>
        <h3>{category}</h3>
        <div className="divider -m-2"></div>

        <p>
          <span className="font-bold">Review : </span>
          {review}
        </p>
        <div className="flex gap-5">
          {tags.map((t, i) => (
            <span
              className="bg-base-200 text-green-500 px-3 py-1 font-bold rounded-xl"
              key={i}
            >
              #{t}
            </span>
          ))}
        </div>
        <div className="divider"></div>

        <div className="font-semibold gap-2 text-md">
          <p>Number of Pages : {totalPages}</p>
          <p>Publisher : {publisher}</p>
          <p>Year Of Publishing: {yearOfPublishing}</p>
          <p>Rating : {rating}</p>
        </div>

        <div className="card-actions mt-5 ">
          <button
            className="btn btn-outline"
            onClick={() => handleMarkAsRead(bookId)}
          >
            Mark As Read
          </button>

          <button className="btn btn-active btn-info">Add to Wish list</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
