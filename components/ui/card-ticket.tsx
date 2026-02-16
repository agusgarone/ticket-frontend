import { Card, Text, XStack, YStack } from "tamagui";

const CardTicket = () => {
  return (
    <Card
      backgroundColor={"white"}
      elevation={2}
      paddingBottom={20}
      paddingHorizontal={16}
    >
      <YStack items="center">
        <Card.Header>
          <Text fontSize={36} fontWeight="bold">
            Matias Garone
          </Text>
        </Card.Header>
        <Card.Footer width={"100%"}>
          <XStack
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <YStack items={"flex-start"}>
              <Text fontSize={16}>Sector</Text>
              <Text fontSize={20} fontWeight="bold">
                G7
              </Text>
            </YStack>
            <YStack items={"center"}>
              <Text fontSize={16}>Fila</Text>
              <Text fontSize={20} fontWeight="bold">
                28
              </Text>
            </YStack>
            <YStack items={"flex-end"}>
              <Text fontSize={16}>Asiento</Text>
              <Text fontSize={20} fontWeight="bold">
                14
              </Text>
            </YStack>
          </XStack>
        </Card.Footer>
      </YStack>
    </Card>
  );
};

export default CardTicket;
