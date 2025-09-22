import React, { useEffect, useState } from "react";
import "./features.css";
import Feature from "./Feature";
import { getFeaturesData } from "../../services/getApi";
import Skeleton from "@mui/material/Skeleton";

const Features = () => {
  const [data, setData] = useState([]);
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    getFeaturesData(setData, setIsLoad);
  }, []);

  console.log(data);

  return (
    <div className="feature">
      {isLoad ? (
        <>
        {data.map(feature=> <Feature key={feature.id} {...feature}/>)}
        </>
      ) : (
        <Skeleton
          sx={{ bgcolor: "grey.500" }}
          variant="rectangular"
          height={163}
          className="featureWrapper"
        />
      )}
    </div>
  );
};

export default Features;
