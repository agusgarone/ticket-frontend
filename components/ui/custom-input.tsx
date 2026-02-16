import { Input, XStack } from "tamagui";

type CustomInputProps = {
  placeholder?: string;
};

export default function CustomInput({ placeholder }: CustomInputProps) {
  return (
    <XStack gap="$2">
      <Input
        theme="input"
        flex={1}
        size="$6"
        placeholder={placeholder}
        borderRadius="$2"
        fontSize={14}
      />
    </XStack>
  );
}
