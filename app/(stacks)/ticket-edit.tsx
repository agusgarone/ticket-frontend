import CustomButton from "@/components/ui/custom-button";
import EditInput from "@/components/ui/edit-input";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, useTheme, YStack } from "tamagui";

export default function TicketEditScreen() {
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
          <Text fontSize={20} fontWeight="bold">
            Así esta el ticket que ingresaste, ¿queres modificar algún dato?
          </Text>
          <YStack gap={20}>
            <EditInput
              placeholder="Nombre y apellido"
              label="Nombre y apellido"
            />
            <EditInput placeholder="Sector" label="Sector" />
            <EditInput placeholder="Fila" label="Fila" />
            <EditInput placeholder="Asiento" label="Asiento" />
            <EditInput placeholder="Puerta" label="Puerta" />
          </YStack>
        </YStack>
        <CustomButton rounded={"$2"} size={"$6"}>
          Avanzar
        </CustomButton>
      </YStack>
    </SafeAreaView>
  );
}
