import CardEvent from "@/components/ui/card-event";
import PlusButton from "@/components/ui/plus-button";
import ProfileButton from "@/components/ui/profile-button";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, useTheme, YStack } from "tamagui";

export default function HomeScreen() {
  const theme = useTheme();
  return (
    <SafeAreaView style={{ backgroundColor: theme.white.name, flex: 1 }}>
      <YStack justify={"flex-end"} gap={60}>
        <ProfileButton />
        <YStack paddingInline={20}>
          <Text fontSize={36} fontWeight="bold">
            Estos son tus eventos
          </Text>
        </YStack>
        <YStack paddingInline={20} gap={"$4"}>
          <CardEvent />
          <CardEvent />
          <CardEvent />
        </YStack>
      </YStack>
      <PlusButton />
    </SafeAreaView>
  );
}
