import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { getAllUsers } from "../../services/getApi";
import Skeleton from "@mui/material/Skeleton";
import Avatar from "@mui/material/Avatar";
import "./users.css";
import { Link } from "react-router";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DeleteAlert from "../../components/deleteAlert/DeleteAlert";
import { deleteUser } from "../../services/deleteApi";
import Container from "@mui/material/Container";

const UserList = () => {
  const [rows, setRows] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState("id");
  const [deleteAlert, setDeleteAlert] = useState(false);

  useEffect(() => {
    getAllUsers(setRows, setIsLoading);
  }, []);
  useEffect(() => {
    if (!userId) {
      getAllUsers(setRows, setIsLoading);
    }
  }, [userId]);

  const deleteAlertOpen = (e, id) => {
    setDeleteAlert(true);
    setUserId(id);
  };
  const deleteAlertClose = () => {
    setDeleteAlert(false);
  };
  const deleteUserHandler = () => {
    console.log(userId);
    deleteUser(userId, setIsLoading);
    setUserId("");
    setDeleteAlert(false);
  };

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "avatar",
      headerName: "Avatar",
      sortable: false,
      width: 80,
      renderCell: (row) => (
        <div className="avatar">
          <Avatar sx={{ bgcolor: "blue", cursor: "pointer" }}>
            {(row.row.fristName[0] + row.row.lastName[0]).toUpperCase()}
          </Avatar>
        </div>
      ),
    },
    {
      field: "fristName",
      headerName: "First name",
      width: 150,
      editable: true,
    },
    {
      field: "lastName",
      headerName: "Last name",
      width: 150,
      editable: true,
    },
    {
      field: "job",
      headerName: "Job",
      width: 200,
      editable: true,
    },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (row) => {
        return (
          <div className="actionContainerUser">
            <Link to={`/editUser/${row.row.id}`}>
              <span className="editLinkUser">Edit</span>
            </Link>
            <DeleteOutlineIcon
              sx={{ cursor: "pointer" }}
              className="deleteIconUser"
              onClick={(e) => deleteAlertOpen(e, row.row.id)}
            />
          </div>
        );
      },
    },
  ];

  return (
    <Container>
      {isLoading ? (
        <Box sx={{ height: 400, width: "100%" }} className="usersContainer">
          <DeleteAlert
            show={deleteAlert}
            closeAlert={deleteAlertClose}
            deleteUser={deleteUserHandler}
          />
          <DataGrid
            rows={rows}
            columns={columns}
            pageSizeOptions={[5]}
            checkboxSelection
            disableSelectionOnClick
          />
        </Box>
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

export default UserList;
