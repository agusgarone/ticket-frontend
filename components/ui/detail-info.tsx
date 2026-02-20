import { Text, XStack } from "tamagui";

const DetailInfo = ({ label, value }: { label: string; value: string }) => {
  return (
    <XStack justify={"space-between"}>
      <Text fontSize={20}>{label}</Text>
      <Text fontSize={20}>
        <Text fontWeight="bold">{value}</Text>
      </Text>
    </XStack>
  );
};

export default DetailInfo;
