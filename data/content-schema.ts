import { z } from "zod";

export const frontmatterSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(12),
  date: z.union([z.iso.date(), z.literal("[fecha pendiente]")]),
  tags: z.array(z.string().min(2)).nonempty(),
  order: z.number().int().positive(),
  draft: z.literal(true),
  author: z.string().min(3).optional(),
});
export type Frontmatter = z.infer<typeof frontmatterSchema>;
export const pendingPattern =
  /\[(?:[^"[\]\r\n]*(?:pendientes?|POR DEFINIR)|BORRADOR — revisar con un profesional antes de publicar)\]/gi;
