import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, useReducedMotion } from 'motion/react'
import { MessageCircle, Send, Mail, MapPin } from 'lucide-react'
import { contactSchema } from '../schemas/contactSchema'
import type { ContactFormData } from '../schemas/contactSchema'

const services = [
  'Desarrollo Full Stack',
  'Diseño UX/UI',
  'Automatización',
  'Inteligencia Artificial',
  'Seguridad Digital',
  'Digital Health',
  'Otro proyecto',
]

const fieldClass = `w-full rounded-xl border border-white/15
  bg-white/5 px-5 py-4 text-white outline-none
  transition-all placeholder:text-gray-500
  focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20`

export default function Contact() {
  const reduceMotion = useReducedMotion()

  const phone = import.meta.env.VITE_WHATSAPP_NUMBER ?? ''
  const validPhone = /^\d{8,15}$/.test(phone)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      service: '',
      message: '',
    },
  })

  function onSubmit(data: ContactFormData) {
    if (!validPhone) return

    const message = [
      '¡Hola, Carina!',
      '',
      `Mi nombre es ${data.name}.`,
      `Email: ${data.email}`,
      `Servicio: ${data.service}`,
      '',
      `Mi proyecto: ${data.message}`,
    ].join('\n')

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="contacto"
      className="relative min-h-screen overflow-hidden
        px-6 py-24 md:px-16"
    >
      <div className="pointer-events-none absolute
        -left-40 top-20 h-96 w-96 rounded-full
        bg-pink-600/20 blur-[150px]"
      />

      <div className="pointer-events-none absolute
        -right-40 bottom-0 h-96 w-96 rounded-full
        bg-violet-600/20 blur-[150px]"
      />

      <div className="relative mx-auto grid max-w-7xl
        items-center gap-16 lg:grid-cols-2">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <span className="text-sm tracking-[0.4em] text-pink-400">
            05 / CONTACTO
          </span>

          <h2 className="mt-6 text-5xl font-light md:text-7xl">
            Construyamos
            <span className="block text-pink-400">
              tu próxima idea.
            </span>
          </h2>

          <p className="mt-8 max-w-lg text-xl
            leading-relaxed text-gray-400">
            Contame qué necesitás y encontremos juntos
            la solución tecnológica para tu proyecto.
          </p>

          <div className="mt-10 space-y-6">

            {validPhone && (
              <a
                href={`https://wa.me/${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4
                  text-gray-300 transition-colors hover:text-pink-400"
              >
                <MessageCircle className="text-pink-400" />
                WhatsApp
              </a>
            )}

            <a
              href="mailto:cariA.314@gmail.com"
              className="flex items-center gap-4
                text-gray-300 transition-colors hover:text-pink-400"
            >
              <Mail className="text-pink-400" />
              Correo electrónico
            </a>

            <div className="flex items-center gap-4 text-gray-300">
              <MapPin className="text-pink-400" />
              Bariloche · Patagonia Argentina
            </div>

          </div>
        </motion.div>

        <motion.form
          initial={reduceMotion ? false : { opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 rounded-3xl border
            border-pink-400/20 bg-white/5 p-6
            backdrop-blur-2xl md:p-10
            shadow-[0_0_50px_#ff5c9a10]"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm">
              Nombre
            </label>

            <input
              id="name"
              autoComplete="name"
              placeholder="Tu nombre"
              {...register('name')}
              className={fieldClass}
            />

            {errors.name && (
              <p className="mt-2 text-sm text-pink-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm">
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              {...register('email')}
              className={fieldClass}
            />

            {errors.email && (
              <p className="mt-2 text-sm text-pink-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="service" className="mb-2 block text-sm">
              Servicio
            </label>

            <select
              id="service"
              {...register('service')}
              className={fieldClass}
            >
              <option value="" className="bg-[#101322]">
                Seleccioná un servicio
              </option>

              {services.map((service) => (
                <option
                  key={service}
                  value={service}
                  className="bg-[#101322]"
                >
                  {service}
                </option>
              ))}
            </select>

            {errors.service && (
              <p className="mt-2 text-sm text-pink-400">
                {errors.service.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm">
              Contame sobre tu proyecto
            </label>

            <textarea
              id="message"
              rows={5}
              placeholder="¿Qué te gustaría desarrollar?"
              {...register('message')}
              className={`${fieldClass} resize-y`}
            />

            {errors.message && (
              <p className="mt-2 text-sm text-pink-400">
                {errors.message.message}
              </p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={!validPhone}
            whileHover={reduceMotion ? undefined : { scale: 1.02 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            className="flex w-full items-center justify-center
              gap-3 rounded-full bg-pink-400 px-8 py-4
              font-medium text-[#101322]
              shadow-[0_0_30px_#ff5c9a40]
              transition-colors hover:bg-pink-300
              disabled:cursor-not-allowed disabled:opacity-50"
          >
            Enviar consulta por WhatsApp
            <Send size={20} />
          </motion.button>

          <p className="text-center text-xs text-gray-400">
            Se abrirá WhatsApp con tu consulta preparada.
          </p>

          {!validPhone && (
            <p role="alert" className="text-center text-sm text-pink-400">
              WhatsApp no está configurado correctamente.
            </p>
          )}
        </motion.form>

      </div>
    </section>
  )
}