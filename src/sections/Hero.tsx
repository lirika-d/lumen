import { Container } from '@/components/Container'

export function Hero() {
  return (
    <section className="relative min-h-screen bg-ink text-milk">
      <Container className="flex min-h-screen flex-col justify-between py-10 md:py-14">
        <header className="flex items-baseline justify-between">
          <span className="font-display text-2xl font-semibold tracking-wide">LUMEN</span>
          <span className="text-xs uppercase tracking-[0.35em] text-milk/60">
            Архитектурный свет
          </span>
        </header>
        <div className="py-16 md:py-24">
          <h1 className="font-display text-[15vw] font-medium leading-[0.95] tracking-tight md:text-[9.5vw]">
            LIGHT
            <br />
            SHAPES
            <br />
            <span className="text-glow">SPACE.</span>
          </h1>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-milk/70 md:text-base">
            Свет — не прибор в пространстве, а материал, из которого оно сделано. Мы проектируем
            свет так же тщательно, как архитекторы проектируют стены.
          </p>
          <a
            href="#demo"
            className="w-fit border-b border-milk/40 pb-1 text-xs uppercase tracking-[0.3em] transition-colors duration-300 hover:border-glow hover:text-glow"
          >
            Смотреть, как это работает
          </a>
        </div>
      </Container>
    </section>
  )
}
