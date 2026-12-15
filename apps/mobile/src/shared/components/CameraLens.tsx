import type { ComponentType } from "react";
import { visionCameraInstalled } from "../utils/cameraBackend";
import { ExpoCameraLens } from "./ExpoCameraLens";
import type { CameraLensProps } from "../types/components/CreatePage";

const VisionLens = visionCameraInstalled() ? require("./VisionCameraLens").VisionCameraLens : null;

/** Phone viewfinder: Skia-filtered vision-camera in a dev build, expo-camera in Expo Go. */
export const CameraLens: ComponentType<CameraLensProps> = VisionLens ?? ExpoCameraLens;
