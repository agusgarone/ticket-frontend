import { PlusIcon } from "phosphor-react-native";
import { Button } from "tamagui";

const PlusButton = () => {
  return (
    <Button
      rounded={"$2"}
      theme="button"
      position="absolute"
      width={"$8"}
      height={"$8"}
      style={{ bottom: 20, right: 20 }}
    >
      <PlusIcon size={32} color="white" />
    </Button>
  );
};

export default PlusButton;
