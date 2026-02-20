import { WarningIcon } from "phosphor-react-native";
import React, { useState } from "react";
import { AlertDialog, Button, XStack, YStack } from "tamagui";
import CustomButton from "../custom-button";

export function DialogErrorModal() {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog>
      <AlertDialog.Trigger asChild>
        <Button>Show Alert</Button>
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay
          key="overlay"
          opacity={0.5}
          bg="#9d9d9d"
          enterStyle={{ opacity: 0 }}
          exitStyle={{ opacity: 0 }}
        />
        <AlertDialog.Content
          elevate
          key="content"
          gap={40}
          rounded={6}
          style={{
            backgroundColor: "white",
            paddingHorizontal: 20,
            paddingTop: 30,
            paddingBottom: 30,
            margin: 20,
          }}
        >
          <YStack gap={12}>
            <XStack items="center" gap={24}>
              <WarningIcon size={32} color="black" />
              <AlertDialog.Title
                fontSize={20}
                width="80%"
                lineHeight={28}
                fontWeight="bold"
              >
                Hubo un error al subir el archivo.
              </AlertDialog.Title>
            </XStack>
            <AlertDialog.Description fontSize={14} color="#808080">
              Por favor, intenta nuevamente.
            </AlertDialog.Description>
          </YStack>
          <AlertDialog.Action asChild>
            <CustomButton onPress={() => {}}>Cerrar</CustomButton>
          </AlertDialog.Action>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog>
  );
}
