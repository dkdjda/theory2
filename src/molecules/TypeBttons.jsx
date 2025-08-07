import PillButton from "./atom/PillButton";
const TypeBttons = () => {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <PillButton contents={"Account Type"} />
      <PillButton contents={"Grade"} />
    </div>
  );
};

export default TypeBttons;
