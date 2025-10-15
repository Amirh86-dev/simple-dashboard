import React, { useEffect, useState } from "react";
import "./users.css";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import inputProps from "../../utility/defaultEditInput";
import { useNavigate, useParams } from "react-router";
import { getOneUser } from "../../services/getApi";
import Skeleton from "@mui/material/Skeleton";
import Input from "../../components/input/Input";
import { putOneUser } from "../../services/putApi";

const EditUser = () => {
  const inputs = inputProps;

  const paramsUrl = useParams();
  let navigate = useNavigate();

  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isChange, setIsChange] = useState(false);
  const [isReset, setIsReset] = useState(false);

  useEffect(() => {
    getOneUser(paramsUrl.id, setUser, setIsLoading);
    console.log(1);
  }, [isReset]);

  useEffect(() => {
    if (isChange) {
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }
  }, [isChange]);

  const editUserInfoHandler = (event) => {
    putOneUser(paramsUrl.id, user, setIsChange);
  };
  const resetInputHandler = (event) => {
    setIsReset((per) => !per);
  };

  const changeInputValueHandler = (event) => {
    setUser((per) => {
      return { ...per, [event.target.name]: event.target.value };
    });
  };

  return (
    <Container className="editParent">
      {isLoading ? (
        <div className="editBoxContainer">
          <h2 className="userTitle">Edit User Data</h2>
          <Alert
            severity="success"
            className={`succsessAlert ${isChange ? "show" : "hiden"}`}
          >
            This is a success Alert.
          </Alert>
          <div className="inputContainer">
            {inputs.map((input) => (
              <Input
                {...input}
                key={input.name}
                value={user[input.name]}
                change={changeInputValueHandler}
              />
            ))}
            <div className="buttonContainer">
              <Button
                onClick={editUserInfoHandler}
                color="success"
                variant="contained"
              >
                edit
              </Button>
              <Button onClick={resetInputHandler} variant="contained">
                reset
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Skeleton
          sx={{
            bgcolor: "grey.500",
            marginTop: "20px",
            height: 400,
            width: "100%",
          }}
          variant="rectangular"
          height={320}
          className="featureWrapper"
        />
      )}
    </Container>
  );
};

export default EditUser;
