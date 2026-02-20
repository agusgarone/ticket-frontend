import CustomButton from "@/components/ui/custom-button";
import DetailInfo from "@/components/ui/detail-info";
import { SafeAreaView } from "react-native-safe-area-context";
import { Separator, Text, useTheme, YStack } from "tamagui";

export default function AccountScreen() {
  const theme = useTheme();
  return (
    <SafeAreaView style={{ backgroundColor: theme.white.name, flex: 1 }}>
      <YStack
        justify={"space-between"}
        flex={1}
        style={{ paddingBottom: 28 }}
        paddingInline={20}
      >
        <YStack gap={36}>
          <Text fontSize={36} fontWeight="bold">
            CUENTA
          </Text>
          <YStack gap={20}>
            <DetailInfo label="Email" value="juan.perez@example.com" />
            <DetailInfo label="Nombre y apellido" value="Juan Perez" />
            <DetailInfo label="Fecha de creación" value="2026-01-01" />
          </YStack>
          <Separator />
          <YStack gap={20}>
            <Text fontSize={16} fontWeight="bold">
              Integraciones
            </Text>
          </YStack>
        </YStack>
        <CustomButton rounded={"$2"} size={"$6"}>
          Cerrar sesión
        </CustomButton>
      </YStack>
    </SafeAreaView>
  );
}
