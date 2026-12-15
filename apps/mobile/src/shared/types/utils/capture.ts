import type { AddKind } from "./addFlow";

export type CameraKind = Extract<AddKind, "video" | "photo">;

export type Facing = "back" | "front";

export type ShutterAction = "photo" | "start" | "stop";
