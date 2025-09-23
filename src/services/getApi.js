export const getFeaturesData = async (setState, setLoad) => {
  await fetch("http://localhost:8000/Home")
    .then((res) => res.json())
    .then((data) => {
      setState(data.feature);
      setLoad(true);
    });
};
export const getChartHomeData = async (setState, setLoad) => {
  await fetch("http://localhost:8000/Home")
    .then((res) => res.json())
    .then((data) => {
      setState(data.chart);
      setLoad(true);
    });
};
export const getAllUsers = async (setState, setLoad) => {
  await fetch("http://localhost:8000/Users")
    .then((res) => res.json())
    .then((data) => {
      setState(data);
      setLoad(true);
    });
};
