import { Image as ExpoImage } from "expo-image";
import { TouchableOpacity } from "react-native";
import { createImage, Text, View, XStack } from "tamagui";

export const Image = createImage({
  Component: ExpoImage,
  resizeModePropName: "contentFit",
  objectPositionPropName: "contentPosition",
});

const ProfileButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <XStack paddingStart={20}>
      <TouchableOpacity onPress={onPress}>
        <XStack gap={18} items="center">
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            <Image
              src="https://picsum.photos/200/300"
              alt="Profile picture"
              width={40}
              height={40}
              contentFit="cover"
              accessibilityLabel="Profile picture"
            />
          </View>
          <Text fontSize={20} fontWeight="bold">
            Hola, Matias
          </Text>
        </XStack>
      </TouchableOpacity>
    </XStack>
  );
};

export default ProfileButton;
