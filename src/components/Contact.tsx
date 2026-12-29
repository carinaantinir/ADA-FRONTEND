import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, useReducedMotion } from 'motion/react'
import { MessageCircle, Send, Mail, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { contactSchema } from '../schemas/contactSchema'
import type { ContactFormData } from '../schemas/contactSchema'

const services = [
{ es: 'Desarrollo de Software a Medida', en: 'Custom Software Development'},  
  { es: 'Desarrollo Full Stack', en: 'Full Stack Development' },
  { es: 'Diseño UX/UI', en: 'UX/UI Design' },
  { es: 'Automatización', en: 'Automation' },
  { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
  { es: 'Seguridad Digital', en: 'Digital Security' },
  { es: 'Digital Health', en: 'Digital Health' },
  { es: 'Otro proyecto', en: 'Other project' },
]

const fieldClass = `w-full rounded-xl border border-white/15
  bg-white/5 px-5 py-4 text-white outline-none
  transition-all placeholder:text-gray-500
  focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20`

export default function Contact() {
  const reduceMotion = useReducedMotion()
  const { i18n } = useTranslation()
  const isSpanish = i18n.language.startsWith('es')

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

    const selectedService = services.find(
      service => service.es === data.service
    )

    const serviceName = isSpanish
      ? data.service
      : selectedService?.en ?? data.service

    const message = isSpanish
      ? [
          '¡Hola, Carina!',
          '',
          `Mi nombre es ${data.name}.`,
          `Email: ${data.email}`,
          `Servicio: ${serviceName}`,
          '',
          `Mi proyecto: ${data.message}`,
        ].join('\n')
      : [
          'Hello, Carina!',
          '',
          `My name is ${data.name}.`,
          `Email: ${data.email}`,
          `Service: ${serviceName}`,
          '',
          `My project: ${data.message}`,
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
            {isSpanish ? 'CONTACTO' : 'CONTACT'}
          </span>

        <h2 className="mt-6 text-5xl font-light md:text-7xl">
  {isSpanish ? 'Todo empieza' : 'Everything starts'}
  <span className="block text-pink-400">
    {isSpanish ? 'aquí.' : 'here.'}
  </span>
</h2> 

          <p className="mt-8 max-w-lg text-xl
            leading-relaxed text-gray-400">
            {isSpanish
              ? 'Contame qué necesitás y encontremos juntos la solución tecnológica para tu proyecto.'
              : "Tell me what you need and let's find the right technology solution for your project."}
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
              {isSpanish ? 'Correo electrónico' : 'Email'}
            </a>

            <div className="flex items-center gap-4 text-gray-300">
              <MapPin className="text-pink-400" />
              {isSpanish
                ? 'Bariloche · Patagonia Argentina'
                : 'Bariloche · Argentine Patagonia'}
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
              {isSpanish ? 'Nombre' : 'Name'}
            </label>

            <input
              id="name"
              autoComplete="name"
              placeholder={isSpanish ? 'Tu nombre' : 'Your name'}
              {...register('name')}
              className={fieldClass}
            />

            {errors.name && (
              <p className="mt-2 text-sm text-pink-400">
                {isSpanish
                  ? errors.name.message
                  : 'Please enter a valid name.'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm">
              {isSpanish ? 'Correo electrónico' : 'Email'}
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder={isSpanish ? 'tu@email.com' : 'you@email.com'}
              {...register('email')}
              className={fieldClass}
            />

            {errors.email && (
              <p className="mt-2 text-sm text-pink-400">
                {isSpanish
                  ? errors.email.message
                  : 'Please enter a valid email address.'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="service" className="mb-2 block text-sm">
              {isSpanish ? 'Servicio' : 'Service'}
            </label>

            <select
              id="service"
              {...register('service')}
              className={fieldClass}
            >
              <option value="" className="bg-[#101322]">
                {isSpanish
                  ? 'Seleccioná un servicio'
                  : 'Select a service'}
              </option>

              {services.map((service) => (
                <option
                  key={service.es}
                  value={service.es}
                  className="bg-[#101322]"
                >
                  {isSpanish ? service.es : service.en}
                </option>
              ))}
            </select>

            {errors.service && (
              <p className="mt-2 text-sm text-pink-400">
                {isSpanish
                  ? errors.service.message
                  : 'Please select a service.'}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm">
              {isSpanish
                ? 'Contame sobre tu proyecto'
                : 'Tell me about your project'}
            </label>

            <textarea
              id="message"
              rows={5}
              placeholder={isSpanish
                ? '¿Qué te gustaría desarrollar?'
                : 'What would you like to develop?'}
              {...register('message')}
              className={`${fieldClass} resize-y`}
            />

            {errors.message && (
              <p className="mt-2 text-sm text-pink-400">
                {isSpanish
                  ? errors.message.message
                  : 'Please enter a message between 10 and 1500 characters.'}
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
            {isSpanish
              ? 'Enviar consulta por WhatsApp'
              : 'Send inquiry via WhatsApp'}
            <Send size={20} />
          </motion.button>

          <p className="text-center text-xs text-gray-400">
            {isSpanish
              ? 'Se abrirá WhatsApp con tu consulta preparada.'
              : 'WhatsApp will open with your inquiry ready to send.'}
          </p>

          {!validPhone && (
            <p role="alert" className="text-center text-sm text-pink-400">
              {isSpanish
                ? 'WhatsApp no está configurado correctamente.'
                : 'WhatsApp is not configured correctly.'}
            </p>
          )}
        </motion.form>

      </div>
    </section>
  )
}