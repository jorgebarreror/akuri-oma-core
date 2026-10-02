export type NotificationTone = "info" | "success" | "danger";

/** The single themed notification channel (no native dialogs). */
export function notify(tone: NotificationTone, message: string): void {
  void tone;
  void message;
}
