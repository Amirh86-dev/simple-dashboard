import React, { useEffect, useState } from "react";
import "./widgets.css";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Avatar from "@mui/material/Avatar";
import Skeleton from "@mui/material/Skeleton";
import { getAllUsers } from "../../services/getApi";

const RightWidget = () => {
  const [users, setUsers] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getAllUsers(setUsers, setIsLoading);
  }, []);

  return (
    <>
      {isLoading ? (
        <div className="rightWidget">
          <h3 className="rightWidgetTitle">New join Members</h3>
          <ul className="rightWidgetList">
            {users.map((user) => (
              <li key={user.id} className="rightWidgetListItem">
                <Avatar
                  sx={{ bgcolor: "blue", cursor: "pointer" }}
                  className="rightWidgetItemImg"
                >
                  {(user.fristName[0] + user.lastName[0]).toUpperCase()}
                </Avatar>
                <div className="rightWidgetItemText">
                  <h4 className="rightWidgetItemTitle">{`${user.fristName} ${user.lastName}`}</h4>
                  <h5 className="rightWidgetItemJob">{user.job}</h5>
                </div>
                <button className="rightWidgetItemBtn">
                  <VisibilityIcon />
                </button>
              </li>
            ))}
          </ul>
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

export default RightWidget;
