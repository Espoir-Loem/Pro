import { useState } from "react";
import { Text, View } from "react-native";
import { checkComment, commentLimit } from "../utils/comments";
import { formatFeedDate } from "../utils/feedDate";
import type { Comment } from "../types";
import type { Props } from "../types/components/CommentPanel";
import { Composer } from "./Composer";
import { RichText } from "./RichText";

export function CommentPanel({ video, social }: Props) {
  const [body, setBody] = useState("");
  const [notice, setNotice] = useState("");
  const comments = social.commentsFor(video.id);
  const change = (value: string) => {
    setBody(value);
    setNotice("");
  };
  const send = () => {
    if (social.addComment(video.id, body)) return done(setBody, setNotice);
    setNotice("Écrivez un commentaire de 500 caractères au plus.");
  };
  return (
    <>
      <Composer {...composerProps(body, notice, change, send)} />
      {comments.length === 0 ? <EmptyComments /> : <CommentList comments={comments} />}
    </>
  );
}

function composerProps(
  value: string,
  notice: string,
  onChange: (value: string) => void,
  onSend: () => void,
) {
  return {
    value,
    notice,
    limit: commentLimit,
    valid: checkComment(value).ok,
    placeholder: "Votre commentaire",
    onChange,
    onSend,
  };
}

function done(setBody: (value: string) => void, setNotice: (value: string) => void) {
  setBody("");
  setNotice("Commentaire publié.");
}

function CommentList({ comments }: { comments: Comment[] }) {
  return (
    <View className="mt-3 gap-2">
      {comments.map((comment) => (
        <CommentRow key={comment.id} comment={comment} />
      ))}
    </View>
  );
}

function CommentRow({ comment }: { comment: Comment }) {
  return (
    <View className="gap-1 rounded-[12px] bg-canvas p-2">
      <Text className="text-[12px] font-bold text-ink">{comment.author}</Text>
      <RichText value={comment.body} className="text-[13px] leading-[18px] text-ink" />
      <Text className="text-[10px] text-muted">{formatFeedDate(comment.publishedAt)}</Text>
    </View>
  );
}

function EmptyComments() {
  return (
    <Text className="mt-3 text-[13px] text-muted">Aucun commentaire affiché pour le moment.</Text>
  );
}
