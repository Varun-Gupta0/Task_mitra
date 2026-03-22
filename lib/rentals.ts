import rentalsData from "@/data/rentals.json";
import type { Rental } from "./types";

export function getRentals(): Rental[] {
  return rentalsData as Rental[];
}
