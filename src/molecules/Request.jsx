import Caption from "../atom/Caption";

const Requsest = ({ time, requester }) => {
  return (
    <div style={{ display: "flex" }}>
      <Caption color={"gray"} contents={"Requested at :"} />
      <Caption color={"black"} contents={time} />
      <Caption color={"gray"} contents={"by"} />
      <Caption color={"black"} contents={requester} />
    </div>
  );
};

export default Requsest;
