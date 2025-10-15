export const getFeaturesData = async (setState, setLoad) => {
  await fetch("http://localhost:8000/home")
    .then((res) => res.json())
    .then((data) => {
      setState(data.feature);
      setLoad(true);
    });
};
export const getChartHomeData = async (setState, setLoad) => {
  await fetch("http://localhost:8000/home")
    .then((res) => res.json())
    .then((data) => {
      setState(data.chart);
      setLoad(true);
    });
};
export const getAllUsers = async (setState, setLoad) => {
  await fetch("http://localhost:8000/users")
    .then((res) => res.json())
    .then((data) => {
      setState(data);
      setLoad(true);
    });
};
export const getAllTransActions = async (setState, setLoad) => {
  await fetch("http://localhost:8000/users?_embed=transActions")
    .then((res) => res.json())
    .then((data) => {
      setState(data);
      setLoad(true);
    });
};
export const getOneUser = async (userId, setState, setLoad) => {
  await fetch(`http://localhost:8000/users/${userId}`)
    .then((res) => res.json())
    .then((data) => {
      setState(data);
      setLoad(true);
    });
};
