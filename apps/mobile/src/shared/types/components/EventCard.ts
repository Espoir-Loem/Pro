import type { Event } from "../index";
import type { Attendance } from "../hooks/useAttendance";
import type { EventDateParts } from "../utils/eventCard";

export type Props = { event: Event };

export type EventCoverProps = { event: Event; date: EventDateParts };

export type EventFooterProps = { event: Event; attendance: Attendance };
