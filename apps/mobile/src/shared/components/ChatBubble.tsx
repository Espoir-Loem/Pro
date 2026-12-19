import { Linking, Pressable, Text, View } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useCachedMedia } from "../hooks/useCachedMedia";
import { enhanceVideoPlayer } from "../utils/enhanceVideoPlayer";
import { mediaCache } from "../utils/mediaCacheClient";
import { formatFileSize, mediaBox } from "../utils/chatAttachment";
import { bubbleTime } from "../utils/conversation";
import { colors } from "../utils/theme";
import type {
  BubbleAttachmentProps,
  ChatBubbleProps,
  DocumentBubbleProps,
  MediaBubbleProps,
} from "../types/components/Conversation";
import { AppIcon } from "./AppIcon";
import { CachedImage } from "./CachedImage";
import { RichText } from "./RichText";
import { SquircleView } from "./SquircleView";
import { VoiceNotePlayer } from "./VoiceNotePlayer";

/** One message, as in WhatsApp: mine on the right, theirs on the left, hour in the corner. */
export function ChatBubble({ message }: ChatBubbleProps) {
  const mine = message.author === "me";
  const tone = mine ? "text-surface" : "text-ink";
  return (
    <View className={mine ? "items-end pl-12" : "items-start pr-12"}>
      <SquircleView
        radius={14}
        fill={mine ? colors.accent : colors.surface}
        className="max-w-full gap-1 px-2 py-1.5"
      >
        {message.attachment ? (
          <BubbleAttachment attachment={message.attachment} mine={mine} />
        ) : null}
        {message.body.length > 0 ? (
          <RichText value={message.body} className={`px-1 text-base ${tone}`} />
        ) : null}
        <View className="flex-row items-center justify-end gap-1 px-1">
          <Text className={`text-[11px] ${mine ? "text-surface/70" : "text-muted"}`}>
            {bubbleTime(message.sentAt)}
          </Text>
          {mine ? <AppIcon name="checkmark" size={14} tintColor={colors.surface} /> : null}
        </View>
      </SquircleView>
    </View>
  );
}

function BubbleAttachment({ attachment, mine }: BubbleAttachmentProps) {
  if (attachment.kind === "voice") {
    return <VoiceNotePlayer note={attachment} tone={mine ? "light" : "dark"} />;
  }
  if (attachment.kind === "document") return <DocumentBubble attachment={attachment} mine={mine} />;
  if (attachment.kind === "video") return <VideoBubble attachment={attachment} />;
  return <PhotoBubble attachment={attachment} />;
}

function PhotoBubble({ attachment }: MediaBubbleProps) {
  const box = mediaBox(attachment.width, attachment.height);
  return (
    <CachedImage
      source={{ uri: attachment.uri }}
      accessibilityLabel="Photo envoyée"
      style={{ ...box, borderRadius: 10 }}
      resizeMode="cover"
    />
  );
}

function VideoBubble({ attachment }: MediaBubbleProps) {
  const source = useCachedMedia(attachment.uri);
  const player = useVideoPlayer(source, enhanceVideoPlayer);
  const box = mediaBox(attachment.width, attachment.height);
  return (
    <VideoView
      player={player}
      nativeControls
      contentFit="cover"
      style={{ ...box, borderRadius: 10, overflow: "hidden" }}
    />
  );
}

function DocumentBubble({ attachment, mine }: DocumentBubbleProps) {
  const ink = mine ? colors.surface : colors.ink;
  const open = () => void openDocument(attachment.uri);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ouvrir ${attachment.name}`}
      onPress={open}
      className="w-[220px] flex-row items-center gap-2 rounded-[10px] p-2"
      style={{ backgroundColor: mine ? "rgba(255,255,255,0.12)" : colors.play }}
    >
      <AppIcon name="doc.text" size={28} tintColor={ink} />
      <View className="flex-1">
        <Text numberOfLines={1} className="text-sm font-semibold" style={{ color: ink }}>
          {attachment.name}
        </Text>
        <Text className="text-xs" style={{ color: ink, opacity: 0.7 }}>
          {formatFileSize(attachment.size)}
        </Text>
      </View>
    </Pressable>
  );
}

async function openDocument(uri: string): Promise<void> {
  const source = await mediaCache.resolve(uri);
  await Linking.openURL(source ?? uri).catch(() => undefined);
  mediaCache.release(uri);
}
