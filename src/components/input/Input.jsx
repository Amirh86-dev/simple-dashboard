import TextField from "@mui/material/TextField";
import React from "react";

const Input = ({ label, name, value, change , dis = false}) => {  
  return (
    <>
      <TextField
        variant="outlined"
        label={label}
        name={name}
        value={value}
        onChange={change}
        disabled={dis}
      />
    </>
  );
};

export default Input;
