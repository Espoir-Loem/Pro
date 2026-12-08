import { useLocalSearchParams } from "expo-router";
import { PersonScreen } from "../../../src/screens/PersonScreen";

export default function PersonRoute() {
  const { name } = useLocalSearchParams<{ name: string }>();
  return <PersonScreen name={name} />;
}
