import { useLocalSearchParams } from "expo-router";
import { CompanyScreen } from "../../../src/screens/CompanyScreen";

export default function CompanyRoute() {
  const { name } = useLocalSearchParams<{ name: string }>();
  return <CompanyScreen name={name} />;
}
