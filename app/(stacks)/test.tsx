import { DialogErrorModal } from "@/components/ui/dialogs/error-modal";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TestScreen() {
  return (
    <SafeAreaView style={{ backgroundColor: "white", flex: 1 }}>
      <DialogErrorModal />
    </SafeAreaView>
  );
}
