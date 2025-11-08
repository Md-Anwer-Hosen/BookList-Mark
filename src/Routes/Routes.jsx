import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import BookDetails from "../pages/BookDetails/BookDetails";
import ReadList from "../pages/ReadList/ReadList";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch("/booksData.json").then((res) => res.json()),
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/book/:id",
        loader: () => fetch("/booksData.json").then((res) => res.json()),
        element: <BookDetails />,
      },
      {
        path: "/readList",
        loader: () => fetch("/booksData.json").then((res) => res.json()),
        element: <ReadList />,
      },
    ],
  },
]);
