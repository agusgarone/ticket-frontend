import { PlusIcon } from "phosphor-react-native";
import { Button, ButtonProps } from "tamagui";

const PlusButton = (props: ButtonProps) => {
  return (
    <Button
      opacity={1}
      rounded={"$2"}
      position="absolute"
      width={"$8"}
      height={"$8"}
      style={{ bottom: 20, right: 20, backgroundColor: "#d9d9d9" }}
      {...props}
    >
      <PlusIcon size={32} color="white" />
    </Button>
  );
};

export default PlusButton;
