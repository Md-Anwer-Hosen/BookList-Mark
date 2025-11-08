import React from "react";
import Banner from "../../components/Banner/Banner";
import { useLoaderData } from "react-router";
import Books from "../Books/Books";

const Home = () => {
  const data = useLoaderData();

  return (
    <div>
      <Banner />
      <Books data={data} />
    </div>
  );
};

export default Home;
