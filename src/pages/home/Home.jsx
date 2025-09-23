import React, { useEffect, useState } from "react";
import Features from "../../components/features/Features";
import Container from "@mui/material/Container";
import Chart from "../../components/chart/Chart";
import { getChartHomeData } from "../../services/getApi";
import './home.css'
import RightWidget from "../../components/widgets/RightWidget";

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
      <div className="homeWidgets">
        <RightWidget />
      </div>
    </Container>
  );
};

export default Home;
