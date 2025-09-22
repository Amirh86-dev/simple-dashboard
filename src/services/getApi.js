export const getFeaturesData = async (setState, setLoad) => {
  await fetch("http://localhost:8000/Home")
    .then((res) => res.json())
    .then((data) => {
      setState(data.feature);
      setLoad(true);
    });
};
