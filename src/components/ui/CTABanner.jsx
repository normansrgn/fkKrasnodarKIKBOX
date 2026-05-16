import { useState } from 'react'
import { Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import { ButtonPrimary } from './Button'

export default function CTABanner({
  title = 'Готовы выйти на ринг?',
  subtitle = 'Запишитесь на бесплатное пробное занятие. Первый шаг к чемпионству начинается сегодня.',
  showEmail = true,
}) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSent(true)
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-red-600/30 via-[#101018] to-orange-600/20 p-8 md:p-14">
            <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-red-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

            <div className="relative flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
              <div className="max-w-xl">
                <h2 className="text-2xl font-extrabold text-white md:text-4xl">{title}</h2>
                <p className="mt-3 text-white/70 md:text-lg">{subtitle}</p>
              </div>

              {showEmail ? (
                <form onSubmit={handleSubmit} className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row lg:mt-0">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="min-h-11 flex-1 rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-white placeholder:text-white/40 backdrop-blur-sm focus:border-orange-500/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#08080f] btn-hover"
                  >
                    {sent ? 'Отправлено!' : 'Подписаться'}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="mt-8 lg:mt-0">
                  <ButtonPrimary to="/contacts">Записаться сейчас</ButtonPrimary>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
