export const deleteUser = async (user, setLoad) => {
  await fetch(`http://localhost:8000/users/${user}`,{method:"DELETE"})
    .then((res) => res.json())
    .then((data) => {
      setLoad(false);
    });
};
