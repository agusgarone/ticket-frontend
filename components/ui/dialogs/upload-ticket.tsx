import React, { useState } from "react";
import { Dialog } from "tamagui"; // or '@tamagui/dialog'
import CustomButton from "../custom-button";
import PlusButton from "../plus-button";

export function DialogUploadTicket() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog modal open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <PlusButton />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay
          bg="#9d9d9d"
          opacity={0.5}
          animateOnly={["transform", "opacity"]}
          enterStyle={{ opacity: 0 }}
          exitStyle={{ opacity: 0 }}
        />

        <Dialog.FocusScope focusOnIdle>
          <Dialog.Content
            // transition={[
            //   "quicker",
            //   {
            //     opacity: {
            //       overshootClamping: true,
            //     },
            //   },
            // ]}
            // enterStyle={{ x: 0, y: 20, opacity: 0 }}
            // exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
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
            <Dialog.Title fontSize={36} fontWeight="bold">
              Subí tu entrada para crear un evento.
            </Dialog.Title>
            <CustomButton onPress={() => {}}>Subir entrada</CustomButton>
          </Dialog.Content>
        </Dialog.FocusScope>
      </Dialog.Portal>
    </Dialog>
  );
}
