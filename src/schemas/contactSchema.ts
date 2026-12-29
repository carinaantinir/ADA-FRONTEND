import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Ingresá tu nombre'),
  email: z.string().trim().email('Ingresá un correo válido'),
  service: z.string().min(1, 'Seleccioná un servicio'),
  message: z.string().trim()
    .min(10, 'Contame un poco más sobre tu proyecto')
    .max(1500, 'El mensaje es demasiado largo'),
})

export type ContactFormData = z.infer<typeof contactSchema>