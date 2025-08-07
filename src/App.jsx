import PartnerInfo from "./molecules/PartnerInfo";

function App() {
  return (
    <>
      <PartnerInfo
        number={"109"}
        src={
          "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.pinterest.com%2Fpin%2F643874077992132713%2F&psig=AOvVaw2huHkg_1FvHAO2xguOe0gE&ust=1754656086660000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCJjUwLjZ-I4DFQAAAAAdAAAAABAE"
        }
        name={"SM엔터테이먼트"}
      />
      <TypeButtons></TypeButtons>
      <Request requester={"집에가고싶음"} time={"00:00:00"}></Request>
    </>
  );
}

export default App;
