import { View } from "react-native";
import { branchCurveClass, branchLineClass, replyRailWidth } from "../utils/replyRail";
import type { ReplyBranchProps } from "../types/components/ReplyBranch";

export function ReplyBranch({ last, children }: ReplyBranchProps) {
  return (
    <View className="flex-row">
      <BranchRail last={last} />
      <View className="flex-1">{children}</View>
    </View>
  );
}

function BranchRail({ last }: { last: boolean }) {
  const line = branchLineClass(last);
  return (
    <View style={{ width: replyRailWidth }}>
      {line === null ? null : <View className={line} />}
      <View className={branchCurveClass()} />
    </View>
  );
}
