import React from "react";
import { IoMdStarHalf } from "react-icons/io";
import { Link } from "react-router-dom";

const Book = ({ book }) => {
  return (
    <div className="mt-5">
      {" "}
      <Link to={`/book/${book.bookId}`}>
        {" "}
        <div className="card bg-base-100  shadow-sm p-5 border-2">
          <figure className=" bg-base-200  md:p-6 rounded-md h-60 m-10 ">
            <img className="h-full " src={book.image} alt="Shoes" />
          </figure>
          <div className="card-body -mt-5">
            <div className="card-actions">
              <div className="badge badge-outline bg-base-200 text-green-600 font-semibold">
                {book.tags[0]}
              </div>
              <div className="badge badge-outline text-green-600 bg-base-200 font-semibold ">
                {book.tags[1]}
              </div>
            </div>
            <h2 className="card-title text-2xl">{book.bookName}</h2>
            <p className=" border-b border-base-400 border-dotted pb-4 font-semibold text-lg">
              By: {book.author}
            </p>
            <div className="flex justify-between items-center px-1">
              <p className="font-semibold font-md"> {book.category}</p>
              <p className="flex text-center items-center justify-end font-semibold font-md ">
                5.00 <IoMdStarHalf />
              </p>
            </div>
          </div>
        </div>{" "}
      </Link>
    </div>
  );
};

export default Book;
