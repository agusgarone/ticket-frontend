import { Input, Text, XStack, YStack } from "tamagui";

type EditInputProps = {
  placeholder?: string;
  label?: string;
};

const EditInput = ({ placeholder, label }: EditInputProps) => {
  return (
    <YStack>
      <Text fontSize={11} color={"#808080"}>
        {label}
      </Text>
      <XStack>
        <Input
          theme="input"
          flex={1}
          size={10}
          placeholder={placeholder}
          fontSize={20}
          fontWeight="bold"
          color={"#000"}
          style={{
            padding: 0,
            paddingLeft: 0,
            paddingRight: 0,
            margin: 0,
            backgroundColor: "transparent",
          }}
        />
      </XStack>
    </YStack>
  );
};

export default EditInput;
