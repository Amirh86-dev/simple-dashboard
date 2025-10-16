export const postOneUser = async (userInfo, setSuccsess) => {
  await fetch(`http://localhost:8000/users`, {
    method: "POST",
    body: JSON.stringify(userInfo),
  })
    .then((res) => res.json())
    .then((data) => {
      setSuccsess(true);
    });
};
