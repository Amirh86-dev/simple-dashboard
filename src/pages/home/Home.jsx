import React, { useEffect, useState } from "react";
import Features from "../../components/features/Features";
import Container from "@mui/material/Container";
import Chart from "../../components/chart/Chart";
import { getChartHomeData } from "../../services/getApi";

const Home = () => {
  const [dataChart, setDataChart] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getChartHomeData(setDataChart, setIsLoading);
  }, []);

  return (
    <Container>
      <Features />
      <Chart {...dataChart} loading={isLoading} />
    </Container>
  );
};

export default Home;
