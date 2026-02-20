import CustomButton from "@/components/ui/custom-button";
import CustomInput from "@/components/ui/custom-input";
import { useRouter } from "expo-router";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image, Separator, Text, useTheme, YStack } from "tamagui";

export default function AuthenticationScreen() {
  const theme = useTheme();
  const router = useRouter();

  const handleRegister = () => {
    router.push("/(stacks)/test");
  };

  return (
    <SafeAreaView style={{ backgroundColor: theme.white.name, flex: 1 }}>
      <YStack p={"$7"} items="center">
        <Image
          src="https://picsum.photos/200/300"
          width={70}
          height={70}
          objectFit="cover"
          rounded={"$2"}
        />
      </YStack>
      <YStack p={"$3"} gap={"$4"}>
        <Text
          color={"$accent1"}
          fontSize={36}
          fontWeight={"700"}
          self={"center"}
        >
          ¡Bienvenido!
        </Text>
        <Text color={"$accent1"} self={"center"} fontSize={16}>
          Crear una cuenta
        </Text>
      </YStack>
      <YStack p={"$3"} gap={"$4"}>
        <CustomInput placeholder={`Nombre y apellido`} />
        <CustomInput placeholder={`Contraseña`} />
        <CustomInput placeholder={`Confirmar contraseña`} />
      </YStack>
      <YStack p={"$3"} gap={"$6"}>
        <CustomButton rounded={"$2"} size={"$6"}>
          Registrarse
        </CustomButton>
        <Separator my={15} />
        <CustomButton rounded={"$2"} size={"$6"}>
          Acceder con Google
        </CustomButton>
      </YStack>
    </SafeAreaView>
  );
}
