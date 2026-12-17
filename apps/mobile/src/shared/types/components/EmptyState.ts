/** Action of an empty state: a retry, an authorization request or a way out. */
export type EmptyStateAction = { label: string; onPress: () => void };

/** Empty or unavailable list: a short title, an optional explanation, on a dark or light surface. */
export type EmptyStateProps = {
  title: string;
  detail?: string | undefined;
  tone?: "dark" | "light";
  action?: EmptyStateAction | undefined;
};
