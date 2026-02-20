import { MapPinIcon, TicketIcon } from "phosphor-react-native";
import { Card, Separator, Text, XStack, YStack } from "tamagui";

const CardEvent = ({ onPress }: { onPress: () => void }) => {
  return (
    <Card
      backgroundColor={"white"}
      elevation={2}
      paddingVertical={20}
      paddingHorizontal={8}
      onPress={onPress}
    >
      <XStack gap={12}>
        <Card.Header>
          <Text fontSize={36} fontWeight="bold">
            ACDC
          </Text>
        </Card.Header>
        <Separator vertical />
        <Card.Footer>
          <YStack gap={10}>
            <Text fontSize={20} fontWeight="bold">
              12 Oct 2025 - 21:30
            </Text>
            <XStack gap={4}>
              <MapPinIcon size={20} color="black" />
              <Text fontSize={16}>Estadio River Plate</Text>
            </XStack>
            <XStack gap={4}>
              <TicketIcon size={20} color="black" />
              <Text fontSize={16}>2 entradas</Text>
            </XStack>
          </YStack>
        </Card.Footer>
      </XStack>
    </Card>
  );
};

export default CardEvent;
