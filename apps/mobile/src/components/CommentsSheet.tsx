import { Modal, Pressable, Text, View } from "react-native";
import type { Video } from "../types";

type Props = { video: Video; visible: boolean; onClose: () => void };
type HeaderProps = { video: Video; onClose: () => void };

export function CommentsSheet({ video, visible, onClose }: Props) {
  return (
    <Modal {...modalProps(visible, onClose)}>
      <CommentsSheetContent video={video} onClose={onClose} />
    </Modal>
  );
}

function CommentsSheetContent({ video, onClose }: HeaderProps) {
  return (
    <View className="flex-1 justify-end bg-black/30">
      <View className="max-h-[70%] rounded-t-[22px] border-t border-white/10 bg-[#111318] p-4">
        <CommentsHeader video={video} onClose={onClose} />
        <CommentsEmpty />
      </View>
    </View>
  );
}

function modalProps(visible: boolean, onClose: () => void) {
  return {
    transparent: true,
    animationType: "slide" as const,
    visible,
    onRequestClose: onClose,
    accessibilityViewIsModal: true,
  };
}

function CommentsHeader({ video, onClose }: HeaderProps) {
  return (
    <View className="flex-row items-center gap-2 pb-3">
      <CommentsTitle video={video} />
      <CloseButton onClose={onClose} />
    </View>
  );
}

function CommentsTitle({ video }: { video: Video }) {
  return (
    <>
      <Text className="flex-1 text-[16px] font-extrabold text-white">Commentaires</Text>
      <Text className="text-[12px] text-white/60">{video.comments}</Text>
    </>
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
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

function CommentsEmpty() {
  return (
    <View className="min-h-[120px] items-center justify-center px-4">
      <Text className="text-center text-[13px] leading-5 text-white/60">
        Aucun commentaire affiché pour le moment.
      </Text>
    </View>
  );
}
