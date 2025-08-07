import { Check } from "lucide-react";
const Theory2 = (props) => {
  const theory2style = {
    display: "flex",
    flexdirection: "row",
    gap: "20px",
  };
  return (
    <span style={theory2style}>
      <Check color="skyblue" />
      {props.desc}
    </span>
  );
};
export default Theory2;
