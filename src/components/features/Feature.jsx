import React from "react";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import "./features.css"

const Feature = () => {
  return (
    <>
        <div className="featureWrapper">
          <span className="featureTitle">Revanue</span>
          <div className="featureInfo">
            <span className="featureInfoMoney">$2,415</span>
            <div className="featureInfoRate">
              <span className="featureInfoRateNumber">-11.4</span>
              <ArrowDownwardIcon className="featureInfoRateIcon negative" />
            </div>
          </div>
          <span className="featureSub">Compared to last month</span>
        </div>
    </>
  );
};

export default Feature;
