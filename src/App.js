import React from "react";
import { useRoutes } from "react-router";
import routes from "./routes";
import Layout from "./components/layout/Layout";

const App = () => {
  const router = useRoutes(routes);

  return (
    <>
      <Layout>{router}</Layout>
    </>
  );
};

export default App;
