import CardTicket from "@/components/ui/card-ticket";
import { ClockIcon, MapPinIcon } from "phosphor-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Separator, Text, useTheme, XStack, YStack } from "tamagui";

export default function EventDetailScreen() {
  const theme = useTheme();
  return (
    <SafeAreaView style={{ backgroundColor: theme.white.name, flex: 1 }}>
      <YStack
        gap={54}
        paddingInline={20}
        style={{ paddingBottom: 28, paddingTop: 60 }}
      >
        <YStack justify={"center"} items={"center"} gap={20}>
          <Text fontSize={36} fontWeight="bold">
            ACDC
          </Text>
          <Text fontSize={20} fontWeight="bold">
            12 Octubre 2025
          </Text>
        </YStack>
        <XStack width={"100%"} justify={"space-between"}>
          <XStack gap={6}>
            <ClockIcon size={20} />
            <Text fontSize={16} fontWeight="bold">
              21:30
            </Text>
          </XStack>
          <XStack gap={6}>
            <MapPinIcon size={20} />
            <Text fontSize={16} fontWeight="bold">
              Estadio River Plate
            </Text>
          </XStack>
        </XStack>
      </YStack>
      <YStack gap={28} paddingInline={20}>
        <Separator />
        <YStack gap={28}>
          <Text fontSize={16} fontWeight={"700"}>
            Tus entradas
          </Text>
          <CardTicket />
          <CardTicket />
        </YStack>
        <Separator />
      </YStack>
    </SafeAreaView>
  );
}
