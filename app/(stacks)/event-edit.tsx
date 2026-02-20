import CustomButton from "@/components/ui/custom-button";
import EditInput from "@/components/ui/edit-input";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, useTheme, YStack } from "tamagui";

export default function EventEditScreen() {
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
            Así esta el evento asociado al ticket que ingresaste, ¿queres
            modificar algún dato?
          </Text>
          <YStack gap={20}>
            <EditInput
              placeholder="Título del evento"
              label="Título del evento"
            />
            <EditInput
              placeholder="Fecha del evento"
              label="Fecha del evento"
            />
            <EditInput placeholder="Hora del evento" label="Hora del evento" />
            <EditInput
              placeholder="Lugar del evento"
              label="Lugar del evento"
            />
            <EditInput
              placeholder="Ciudad del evento"
              label="Ciudad del evento"
            />
            <EditInput placeholder="País del evento" label="País del evento" />
            <EditInput placeholder="Tipo de evento" label="Tipo de evento" />
          </YStack>
        </YStack>
        <CustomButton rounded={"$2"} size={"$6"}>
          Avanzar
        </CustomButton>
      </YStack>
    </SafeAreaView>
  );
}
