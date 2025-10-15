export const putOneUser = async (userId, userInfo, setSuccsess) => {
  await fetch(`http://localhost:8000/users/${userId}`, {
    method: "PUT",
    body: JSON.stringify(userInfo),
  })
    .then((res) => res.json())
    .then((data) => {
      setSuccsess(true);
    });
};
