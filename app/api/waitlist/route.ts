import { waitlistSchema } from "@/lib/form-schemas";
import { receiveForm } from "@/lib/form-storage";

export function POST(request: Request) {
  return receiveForm(request, waitlistSchema, "waitlist", ({ email }) => ({ email }));
}
