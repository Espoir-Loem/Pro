import { Text, View } from "react-native";
import { documentMeta } from "../utils/mediaPost";
import { documentSummary } from "../utils/postAttachment";
import { colors } from "../utils/theme";
import type { SharedDocument } from "../types";
import type { Props } from "../types/components/PostAttachment";
import { AppIcon } from "./AppIcon";
import { PostPhotos } from "./PostPhotos";
import { PostPoll } from "./PostPoll";
import { SquircleView } from "./SquircleView";

/** Photos, poll or document shown under the text of a post. */
export function PostAttachment({ post }: Props) {
  const attachment = post.attachment;
  if (!attachment) return null;
  if (attachment.kind === "photo") return <PostPhotos photos={attachment.photos} />;
  if (attachment.kind === "poll") return <PostPoll post={post} options={attachment.options} />;
  return <PostDocument document={attachment.document} label={documentSummary(post)} />;
}

function PostDocument({ document, label }: { document: SharedDocument; label: string }) {
  return (
    <View accessible accessibilityLabel={label}>
      <SquircleView
        radius={14}
        fill={colors.warmSoft}
        className="flex-row items-center gap-3 p-3.5"
      >
        <AppIcon name="doc.text" size={22} tintColor={colors.warm} />
        <View className="flex-1">
          <Text className="text-base font-semibold text-ink">{document.title}</Text>
          <Text className="text-sm text-muted">{documentMeta(document)}</Text>
        </View>
      </SquircleView>
    </View>
  );
}
