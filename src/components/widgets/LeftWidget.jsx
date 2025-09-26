import React, { useEffect, useState } from "react";
import "./widgets.css";
import Avatar from "@mui/material/Avatar";
import Button from "../button/Button";
import { getAllTransActions } from "../../services/getApi";
import Skeleton from "@mui/material/Skeleton";

const LeftWidget = () => {
  const [transActions, setTransActions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getAllTransActions(setTransActions, setIsLoading);
  }, []);

  return (
    <>
      {isLoading ? (
        <div className="leftWidget">
          <h3 className="leftWidgetTitle">Latest TransActions</h3>
          <table className="leftWidgetTable">
            <thead>
              <tr className="leftWidgetTableTr">
                <th className="leftWidgetTableTh">Customer</th>
                <th className="leftWidgetTableTh">Date</th>
                <th className="leftWidgetTableTh">Amount</th>
                <th className="leftWidgetTableTh">Status</th>
              </tr>
            </thead>

            <tbody>
              {transActions.map((transAction) =>
                transAction.transActions[0] ? transAction.transActions.map(item=>(
                  <tr className="leftWidgetTableTr">
                    <td className="leftWidgetTableTdCustomer">
                      <Avatar
                        sx={{ bgcolor: "blue", cursor: "pointer" }}
                        className="customerImg"
                      >
                        {(transAction.fristName[0] + transAction.lastName[0]).toUpperCase()}
                      </Avatar>
                      <span className="customerName">{(transAction.fristName + " " + transAction.lastName)}</span>
                    </td>
                    <td className="leftWidgetTableTdDate"> {item.date} </td>
                    <td className="leftWidgetTableTdAmount">${item.amount}</td>
                    <td className="leftWidgetTableTdStatus">
                      <Button type={item.status}>${item.status}</Button>
                    </td>
                  </tr>
                )) : (
                  <></>
                )
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <Skeleton
          sx={{ bgcolor: "grey.500", marginTop: "20px" }}
          variant="rectangular"
          height={320}
          className="featureWrapper"
        />
      )}
    </>
  );
};

export default LeftWidget;
