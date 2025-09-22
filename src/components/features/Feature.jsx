import React from "react";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import "./features.css";

const editNumber = (num1) => {
  let num2 = "";

  if (num1 >= 1000) {
    num2 = String(num1)[0] + "," + (num1 % 1000);
  } else {
    num2 = num1;
  }

  return num2;
};

const Feature = ({ title, money, Rate, state }) => {
  const number = editNumber(money);
  return (
    <>
      <div className="featureWrapper">
        <span className="featureTitle">{title}</span>
        <div className="featureInfo">
          <span className="featureInfoMoney">${number}</span>
          <div className="featureInfoRate">
            <span className="featureInfoRateNumber">
              {state}
              {Rate}
            </span>
            {state === "-" ? <ArrowDownwardIcon className="featureInfoRateIcon negative" /> : <ArrowUpwardIcon className="featureInfoRateIcon positive" /> }
          </div>
        </div>
        <span className="featureSub">Compared to last month</span>
      </div>
    </>
  );
};

export default Feature;
