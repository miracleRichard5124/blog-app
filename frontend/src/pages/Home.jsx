import React from "react";
import Layout from "../components/Layout";

const Home = () => {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Welcome to the Home Page</h1>
      <p className="text-lg leading-relaxed">
        This is the Home page. You can customize this section with your latest posts,
        featured content, or anything you'd like users to see first.
      </p>
    </Layout>
  );
};

export default Home;
