import { View } from "react-native";
import { Slot, usePathname, useRouter } from "expo-router";
import { BackHeader } from "../../src/shared/components/BackHeader";
import { secondaryTitle } from "../../src/shared/utils/routes";

export default function SecondaryLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const back = () => (router.canGoBack() ? router.back() : router.replace("/"));
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <BackHeader title={secondaryTitle(pathname)} onBack={back} />
        <Slot />
      </View>
    </View>
  );
}
