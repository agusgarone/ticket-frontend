import CardEvent from "@/components/ui/card-event";
import { DialogUploadTicket } from "@/components/ui/dialogs/upload-ticket";
import ProfileButton from "@/components/ui/profile-button";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, useTheme, YStack } from "tamagui";

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();

  const handleCardEventPress = () => {
    router.push("/(stacks)/event-detail");
  };

  const handleProfileButtonPress = () => {
    router.push("/(stacks)/account");
  };

  return (
    <SafeAreaView style={{ backgroundColor: theme.white.name, flex: 1 }}>
      <YStack justify={"flex-end"} gap={60}>
        <ProfileButton onPress={handleProfileButtonPress} />
        <YStack paddingInline={20}>
          <Text fontSize={36} fontWeight="bold">
            Estos son tus eventos
          </Text>
        </YStack>
        <YStack paddingInline={20} gap={"$4"}>
          <CardEvent onPress={handleCardEventPress} />
          <CardEvent onPress={handleCardEventPress} />
          <CardEvent onPress={handleCardEventPress} />
        </YStack>
      </YStack>
      <DialogUploadTicket />
    </SafeAreaView>
  );
}
