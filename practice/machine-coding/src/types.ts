export interface BuildMeta {
  /** Plan day this build belongs to (0 = backlog). */
  day: number;
  title: string;
  /** Company or source from the question bank. */
  source?: string;
}
