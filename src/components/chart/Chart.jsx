import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./chart.css";
import Skeleton from "@mui/material/Skeleton";

const Chart = ({ title, data, loading }) => {
  
  return (
    <>
      {loading ? (
        <div className="chart">
          <h3 className="chartTitle">{title}</h3>
          <ResponsiveContainer width="100%" height={260} aspect={4}>
            <LineChart data={data}>
              <XAxis dataKey="name" stroke="#5550bd" />
              <Line type="monotone" dataKey="Sales" stroke="#5550bd" />
              <Tooltip />
              <CartesianGrid stroke="#aaa" strokeDasharray="10" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <Skeleton
          sx={{ bgcolor: "grey.500" ,marginTop: "20px" }}
          variant="rectangular"
          height={320}
          className="featureWrapper"
        />
      )}
    </>
  );
};

export default Chart;
