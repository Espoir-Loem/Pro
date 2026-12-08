import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { checkMessage, messageLimit } from "../utils/chat";
import { formatFeedDate } from "../utils/feedDate";
import type { ChatMessage } from "../types";
import type { Props } from "../types/components/ConversationSheet";
import { BottomSheet } from "./BottomSheet";
import { Composer } from "./Composer";
import { RichText } from "./RichText";
import { SheetHeader } from "./SheetHeader";

export function ConversationSheet({ conversation, messages, onSend, onClose }: Props) {
  if (conversation === null) return null;
  return (
    <BottomSheet visible onClose={onClose}>
      <SheetHeader onClose={onClose}>
        <Text className="text-[17px] font-extrabold text-ink">{conversation.name}</Text>
      </SheetHeader>
      <MessageList messages={messages} />
      <MessageComposer onSend={onSend} />
    </BottomSheet>
  );
}

function MessageList({ messages }: { messages: ChatMessage[] }) {
  if (messages.length === 0) return <EmptyMessages />;
  return (
    <ScrollView className="flex-1" contentContainerClassName="gap-2 py-3">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </ScrollView>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const mine = message.author === "me";
  return (
    <View className={mine ? "items-end" : "items-start"}>
      <Bubble body={message.body} mine={mine} />
      <Text className="mt-[2px] text-[10px] text-muted">{formatFeedDate(message.sentAt)}</Text>
    </View>
  );
}

function Bubble({ body, mine }: { body: string; mine: boolean }) {
  const frame = mine ? "bg-accent" : "bg-canvas";
  const tone = mine
    ? "text-[13px] leading-[18px] text-surface"
    : "text-[13px] leading-[18px] text-ink";
  return (
    <View className={`max-w-[85%] rounded-[14px] px-3 py-2 ${frame}`}>
      <RichText value={body} className={tone} />
    </View>
  );
}

function EmptyMessages() {
  return (
    <Text className="flex-1 py-3 text-[13px] text-muted">
      Aucun message dans cette conversation.
    </Text>
  );
}

function MessageComposer({ onSend }: { onSend: (body: string) => boolean }) {
  const [body, setBody] = useState("");
  const [notice, setNotice] = useState("");
  const change = (value: string) => {
    setBody(value);
    setNotice("");
  };
  const send = () => {
    if (onSend(body)) return done(setBody, setNotice);
    setNotice("Écrivez un message de 2000 caractères au plus.");
  };
  return <Composer {...composerProps(body, notice, change, send)} />;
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
    limit: messageLimit,
    valid: checkMessage(value).ok,
    placeholder: "Votre message",
    onChange,
    onSend,
  };
}

function done(setBody: (value: string) => void, setNotice: (value: string) => void) {
  setBody("");
  setNotice("Message envoyé.");
}
