import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { sheetTabs } from "../sheetTabs";
import type { SheetTab, SheetTabDefinition } from "../sheetTabs";
import type { Video } from "../types";

type Props = { video: Video; visible: boolean; onClose: () => void };
type HeaderProps = { onClose: () => void };
type TabProps = { tab: SheetTabDefinition; active: boolean; onSelect: (tab: SheetTab) => void };

export function CommentsSheet({ video, visible, onClose }: Props) {
  return (
    <Modal {...modalProps(visible, onClose)}>
      <CommentsSheetContent video={video} onClose={onClose} />
    </Modal>
  );
}

function CommentsSheetContent({ video, onClose }: ContentProps) {
  const [activeTab, setActiveTab] = useState<SheetTab>("comments");
  return (
    <SheetContent video={video} activeTab={activeTab} onClose={onClose} onSelect={setActiveTab} />
  );
}

function SheetContent(props: SheetContentProps) {
  return (
    <View className="flex-1 justify-end bg-black/30">
      <SheetCard {...props} />
    </View>
  );
}

function SheetCard({ video, activeTab, onClose, onSelect }: SheetContentProps) {
  return (
    <View className="max-h-[70%] rounded-t-[22px] border-t border-white/10 bg-[#111318] p-4">
      <SheetHeader onClose={onClose} />
      <SheetTabs activeTab={activeTab} onSelect={onSelect} />
      <SheetPanel video={video} activeTab={activeTab} />
    </View>
  );
}

type ContentProps = { video: Video; onClose: () => void };

type SheetContentProps = {
  video: Video;
  activeTab: SheetTab;
  onClose: () => void;
  onSelect: (tab: SheetTab) => void;
};

function modalProps(visible: boolean, onClose: () => void) {
  return {
    transparent: true,
    animationType: "slide" as const,
    visible,
    onRequestClose: onClose,
    accessibilityViewIsModal: true,
  };
}

function SheetHeader({ onClose }: HeaderProps) {
  return (
    <View className="flex-row items-center gap-2 pb-3">
      <Text className="flex-1 text-[16px] font-extrabold text-white">Commentaires</Text>
      <CloseButton onClose={onClose} />
    </View>
  );
}

function CloseButton({ onClose }: HeaderProps) {
  return (
    <Pressable {...closeProps(onClose)}>
      <Text className="text-[12px] font-bold text-white/80">Fermer</Text>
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

function SheetTabs({ activeTab, onSelect }: SheetTabsProps) {
  return (
    <View className="mb-3 flex-row border-b border-white/10">
      {sheetTabs.map((tab) => renderSheetTab(tab, activeTab, onSelect))}
    </View>
  );
}

type SheetTabsProps = { activeTab: SheetTab; onSelect: (tab: SheetTab) => void };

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
    className: "min-h-[44px] flex-1 items-center justify-center px-1",
  };
}

function tabClass(active: boolean): string {
  return active
    ? "text-[11px] font-extrabold text-white"
    : "text-[11px] font-semibold text-white/55";
}

function SheetPanel({ video, activeTab }: { video: Video; activeTab: SheetTab }) {
  if (activeTab === "description") return <DescriptionPanel video={video} />;
  if (activeTab === "likes") return <LikesPanel video={video} />;
  if (activeTab === "views") return <ViewsPanel />;
  return <CommentsPanel video={video} />;
}

function DescriptionPanel({ video }: { video: Video }) {
  return <Text className="min-h-[120px] text-[13px] leading-5 text-white/80">{video.caption}</Text>;
}

function CommentsPanel({ video }: { video: Video }) {
  return <EmptyPanel message="Aucun commentaire affiché pour le moment." count={video.comments} />;
}

function LikesPanel({ video }: { video: Video }) {
  return <EmptyPanel message="Aucun like affiché pour le moment." count={video.likes} />;
}

function ViewsPanel() {
  return <EmptyPanel message="Aucune vue détaillée pour le moment." />;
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
      {count ? <Text className="mb-1 text-[14px] font-extrabold text-white">{count}</Text> : null}
      <Text className="text-center text-[13px] leading-5 text-white/60">{message}</Text>
    </>
  );
}
