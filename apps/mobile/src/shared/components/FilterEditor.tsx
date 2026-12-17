import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { Animated, Easing, Pressable, Text, TextInput, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import {
  clampParams,
  defaultCustomParams,
  filterParamSteps,
  formatParamValue,
} from "../utils/customFilters";
import { colors } from "../utils/theme";
import type {
  EditorPanelProps,
  EditorRowsProps,
  FilterEditorActionsProps,
  FilterEditorHeaderProps,
  FilterEditorProps,
  FilterParamRowProps,
  StepButtonProps,
} from "../types/components/CreatePage";
import type {
  CustomFilter,
  CustomFilterParams,
  FilterParamKey,
} from "../types/utils/customFilters";
import { AppIcon } from "./AppIcon";

/** Personal filter editor: sliders over the live preview, then save, delete or cancel. */
export function FilterEditor({ initial, onPreview, onSave, onDelete, onClose }: FilterEditorProps) {
  const [params, setParams] = useState(initial?.params ?? defaultCustomParams);
  const [name, setName] = useState(initial?.label ?? "");
  const reduce = useReducedMotion();
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => animateIn(progress, reduce), [progress, reduce]);
  const change = (key: FilterParamKey, value: number) =>
    changeParam(params, key, value, setParams, onPreview);
  const save = () => onSave(presetFrom(name, params, initial));
  return (
    <EditorPanel progress={progress} reduce={reduce}>
      <EditorHeader
        title={initial ? "Modifier le filtre" : "Créer un filtre"}
        name={name}
        onName={setName}
        onClose={onClose}
      />
      <EditorRows params={params} onChange={change} />
      <EditorActions
        onClose={onClose}
        onSave={save}
        onDelete={initial ? () => onDelete(initial.id) : undefined}
      />
    </EditorPanel>
  );
}

function EditorPanel({ progress, reduce, children }: EditorPanelProps) {
  return (
    <Animated.View
      style={editorStyle(progress, reduce)}
      className="absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-play/30 bg-black/90 px-5 pb-6 pt-3"
    >
      {children}
    </Animated.View>
  );
}

function EditorRows({ params, onChange }: EditorRowsProps) {
  return (
    <View>
      {filterParamSteps.map((step) => (
        <FilterParamRow
          key={step.key}
          step={step}
          value={params[step.key]}
          onChange={(value) => onChange(step.key, value)}
        />
      ))}
    </View>
  );
}

function presetFrom(
  name: string,
  params: CustomFilterParams,
  initial: CustomFilter | null,
): CustomFilter {
  return {
    id: initial?.id ?? `custom-${Date.now()}`,
    label: presetLabel(name),
    params: clampParams(params),
  };
}

function presetLabel(name: string): string {
  return name.trim() === "" ? "Mon filtre" : name.trim();
}

function changeParam(
  params: CustomFilterParams,
  key: FilterParamKey,
  value: number,
  setParams: Dispatch<SetStateAction<CustomFilterParams>>,
  onPreview: (params: CustomFilterParams | null) => void,
) {
  const next = clampParams({ ...params, [key]: value });
  setParams(next);
  onPreview(next);
}

function animateIn(progress: Animated.Value, reduce: boolean) {
  Animated.timing(progress, {
    toValue: 1,
    duration: reduce ? 120 : 220,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  }).start();
}

function editorStyle(progress: Animated.Value, reduce: boolean) {
  const translateY = reduce
    ? 0
    : progress.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });
  return { opacity: progress, transform: [{ translateY }] };
}

function EditorHeader({ title, name, onName, onClose }: FilterEditorHeaderProps) {
  return (
    <View>
      <View className="flex-row items-center justify-between">
        <Text className="text-base font-bold text-play">{title}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fermer"
          onPress={onClose}
          className="h-11 w-11 items-center justify-center"
        >
          <AppIcon name="xmark" size={20} tintColor={colors.play} />
        </Pressable>
      </View>
      <TextInput
        value={name}
        onChangeText={onName}
        placeholder="Nom du filtre"
        placeholderTextColor="#8A8A8A"
        className="mt-1 rounded-full bg-white/10 px-4 py-2 text-base text-play"
      />
    </View>
  );
}

function FilterParamRow({ step, value, onChange }: FilterParamRowProps) {
  return (
    <View className="flex-row items-center gap-2 py-1">
      <Text className="w-28 text-sm font-semibold text-play">{step.label}</Text>
      <StepButton
        icon="minus"
        label={`Diminuer ${step.label}`}
        onPress={() => onChange(value - step.step)}
      />
      <Text className="w-12 text-center text-sm text-play">{formatParamValue(step, value)}</Text>
      <StepButton
        icon="plus"
        label={`Augmenter ${step.label}`}
        onPress={() => onChange(value + step.step)}
      />
    </View>
  );
}

function StepButton({ icon, label, onPress }: StepButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="h-11 w-11 items-center justify-center rounded-full border border-play/40"
    >
      <AppIcon name={icon} size={18} tintColor={colors.play} />
    </Pressable>
  );
}

function EditorActions({ onClose, onSave, onDelete }: FilterEditorActionsProps) {
  return (
    <View className="mt-4 flex-row gap-3">
      {onDelete ? (
        <Pressable
          accessibilityRole="button"
          onPress={onDelete}
          className="h-11 flex-row items-center justify-center gap-1 rounded-full border border-play/40 px-3"
        >
          <AppIcon name="trash" size={16} tintColor={colors.play} />
          <Text className="text-sm font-semibold text-play">Supprimer</Text>
        </Pressable>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={onClose}
        className="h-11 flex-1 items-center justify-center rounded-full border border-play/40"
      >
        <Text className="text-sm font-semibold text-play">Annuler</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={onSave}
        className="h-11 flex-1 items-center justify-center rounded-full bg-play"
      >
        <Text className="text-sm font-bold text-ink">Enregistrer</Text>
      </Pressable>
    </View>
  );
}
