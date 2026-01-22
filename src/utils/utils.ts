import { DayType } from "../domain/types.ts";

export function getDayType(date: Date): DayType {
  const day = date.getDay();
  return day === 0 || day === 6 ? "weekend" : "weekday";
}
