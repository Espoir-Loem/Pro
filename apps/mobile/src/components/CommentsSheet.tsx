import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { sheetTabs } from "../sheetTabs";
import type { SheetTab, SheetTabDefinition } from "../sheetTabs";
import type { Video } from "../types";
import { BottomSheet } from "./BottomSheet";

type Props = { video: Video; visible: boolean; onClose: () => void };
type HeaderProps = { onClose: () => void };
type TabProps = { tab: SheetTabDefinition; active: boolean; onSelect: (tab: SheetTab) => void };

export function CommentsSheet({ video, visible, onClose }: Props) {
  return <CommentsSheetContent video={video} visible={visible} onClose={onClose} />;
}

function CommentsSheetContent({ video, visible, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<SheetTab>("comments");
  return <CommentsSheetBody {...{ video, visible, onClose, activeTab, setActiveTab }} />;
}

function CommentsSheetBody(props: CommentsSheetBodyProps) {
  return <BottomSheet {...bottomSheetProps(props)}>{renderSheetCardSections(props)}</BottomSheet>;
}

function bottomSheetProps({ visible, onClose }: CommentsSheetBodyProps) {
  return { visible, onClose };
}

function renderSheetCardSections(props: CommentsSheetBodyProps) {
  return <SheetCardSections {...sheetCardSectionsProps(props)} />;
}

function sheetCardSectionsProps({
  video,
  activeTab,
  onClose,
  setActiveTab,
}: CommentsSheetBodyProps) {
  return { video, activeTab, onClose, onSelect: setActiveTab };
}

type CommentsSheetBodyProps = {
  video: Video;
  visible: boolean;
  onClose: () => void;
  activeTab: SheetTab;
  setActiveTab: (tab: SheetTab) => void;
};

function SheetCardSections({ video, activeTab, onClose, onSelect }: SheetContentProps) {
  return (
    <>
      <SheetTop activeTab={activeTab} onSelect={onSelect} onClose={onClose} />
      <SheetPanel video={video} activeTab={activeTab} />
    </>
  );
}

function SheetTop({ activeTab, onSelect, onClose }: SheetTabsProps) {
  return (
    <View className="mb-3 flex-row items-center justify-between gap-[8px] border-b border-line">
      <SheetTabs activeTab={activeTab} onSelect={onSelect} />
      <CloseButton onClose={onClose} />
    </View>
  );
}

type SheetContentProps = {
  video: Video;
  activeTab: SheetTab;
  onClose: () => void;
  onSelect: (tab: SheetTab) => void;
};

function CloseButton({ onClose }: HeaderProps) {
  return (
    <Pressable {...closeProps(onClose)}>
      <Text className="text-[12px] font-bold text-muted">Fermer</Text>
    </Pressable>
  );
}

function closeProps(onClose: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Fermer",
    onPress: onClose,
    hitSlop: 8,
  };
}

function SheetTabs({ activeTab, onSelect }: SheetTabsSelectionProps) {
  return (
    <View className="flex-row items-center justify-start gap-[8px] shrink">
      {sheetTabs.map((tab) => renderSheetTab(tab, activeTab, onSelect))}
    </View>
  );
}

type SheetTabsSelectionProps = { activeTab: SheetTab; onSelect: (tab: SheetTab) => void };
type SheetTabsProps = SheetTabsSelectionProps & { onClose: () => void };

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

function SheetPanel({ video, activeTab }: { video: Video; activeTab: SheetTab }) {
  if (activeTab === "description") return <DescriptionPanel video={video} />;
  if (activeTab === "likes") return <LikesPanel video={video} />;
  return <CommentsPanel video={video} />;
}

function DescriptionPanel({ video }: { video: Video }) {
  return <Text className="min-h-[120px] text-[13px] leading-5 text-muted">{video.caption}</Text>;
}

function CommentsPanel({ video }: { video: Video }) {
  return <EmptyPanel message="Aucun commentaire affiché pour le moment." count={video.comments} />;
}

function LikesPanel({ video }: { video: Video }) {
  return <EmptyPanel message="Aucun like affiché pour le moment." count={video.likes} />;
}

function EmptyPanel({ message, count }: { message: string; count?: string }) {
  return (
    <View className="min-h-[120px] items-center justify-center px-4">
      <EmptyPanelContent message={message} {...(count === undefined ? {} : { count })} />
    </View>
  );
}

function EmptyPanelContent({ message, count }: { message: string; count?: string }) {
  return (
    <>
      {count ? <Text className="mb-1 text-[14px] font-extrabold text-ink">{count}</Text> : null}
      <Text className="text-center text-[13px] leading-5 text-muted">{message}</Text>
    </>
  );
}
