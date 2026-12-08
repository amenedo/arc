import { contactSchema } from "@/lib/form-schemas";
import { receiveForm } from "@/lib/form-storage";

export function POST(request: Request) {
  return receiveForm(
    request,
    contactSchema,
    "contact_messages",
    ({ name, email, type, message }) => ({ name, email, inquiry_type: type, message }),
  );
}
