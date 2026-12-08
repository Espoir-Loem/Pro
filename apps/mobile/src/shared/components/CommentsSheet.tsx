import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { sheetTabs } from "../utils/sheetTabs";
import type { SheetTab, SheetTabDefinition } from "../types/utils/sheetTabs";
import type { Video } from "../types";
import { BottomSheet } from "./BottomSheet";
import { CommentPanel } from "./CommentPanel";
import { SheetHeader } from "./SheetHeader";
import type { Props, ContentProps, TabProps } from "../types/components/CommentsSheet";

export function CommentsSheet({ video, visible, onClose, social }: Props) {
  const [activeTab, setActiveTab] = useState<SheetTab>("comments");
  return (
    <CommentsSheetContent
      {...{ video, visible, onClose, social, activeTab, onSelect: setActiveTab }}
    />
  );
}

function CommentsSheetContent({
  video,
  visible,
  onClose,
  social,
  activeTab,
  onSelect,
}: ContentProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <SheetHeader onClose={onClose}>
        <SheetTabs activeTab={activeTab} onSelect={onSelect} />
      </SheetHeader>
      <SheetPanel video={video} activeTab={activeTab} social={social} />
    </BottomSheet>
  );
}

function SheetTabs({
  activeTab,
  onSelect,
}: {
  activeTab: SheetTab;
  onSelect: (tab: SheetTab) => void;
}) {
  return (
    <View className="flex-row items-center justify-start gap-[8px] shrink">
      {sheetTabs.map((tab) => renderSheetTab(tab, activeTab, onSelect))}
    </View>
  );
}

function renderSheetTab(
  tab: SheetTabDefinition,
  activeTab: SheetTab,
  onSelect: (tab: SheetTab) => void,
) {
  return (
    <SheetTabButton key={tab.key} tab={tab} active={tab.key === activeTab} onSelect={onSelect} />
  );
}

function SheetTabButton({ tab, active, onSelect }: TabProps) {
  return (
    <Pressable {...tabProps(tab, active, onSelect)}>
      <Text className={tabClass(active)}>{tab.label}</Text>
    </Pressable>
  );
}

function tabProps(tab: SheetTabDefinition, active: boolean, onSelect: (tab: SheetTab) => void) {
  return {
    accessibilityRole: "tab" as const,
    accessibilityState: { selected: active },
    accessibilityLabel: tab.label,
    onPress: () => onSelect(tab.key),
    className: "min-h-[44px] items-center justify-center px-1",
  };
}

function tabClass(active: boolean): string {
  return active ? "text-[11px] font-extrabold text-ink" : "text-[11px] font-semibold text-muted";
}

function SheetPanel({
  video,
  activeTab,
  social,
}: Omit<ContentProps, "visible" | "onClose" | "onSelect">) {
  if (activeTab === "description") return <DescriptionPanel video={video} />;
  if (activeTab === "likes") return <LikesPanel video={video} />;
  return <CommentPanel video={video} social={social} />;
}

function DescriptionPanel({ video }: { video: Video }) {
  return <Text className="min-h-[120px] text-[13px] leading-5 text-muted">{video.caption}</Text>;
}

function LikesPanel({ video }: { video: Video }) {
  return <EmptyPanel message="Aucun like affiché pour le moment." count={video.likes} />;
}

function EmptyPanel({ message, count }: { message: string; count: string }) {
  return (
    <View className="min-h-[120px] items-center justify-center px-4">
      <Text className="mb-1 text-[14px] font-extrabold text-ink">{count}</Text>
      <Text className="text-center text-[13px] leading-5 text-muted">{message}</Text>
    </View>
  );
}
