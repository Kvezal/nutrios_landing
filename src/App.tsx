import { useEffect, useRef, useState, type ReactNode } from 'react'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import BookOpen from 'lucide-react/dist/esm/icons/book-open.mjs'
import BrainCircuit from 'lucide-react/dist/esm/icons/brain-circuit.mjs'
import CalendarDays from 'lucide-react/dist/esm/icons/calendar-days.mjs'
import Check from 'lucide-react/dist/esm/icons/check.mjs'
import ChefHat from 'lucide-react/dist/esm/icons/chef-hat.mjs'
import Clock3 from 'lucide-react/dist/esm/icons/clock-3.mjs'
import HeartHandshake from 'lucide-react/dist/esm/icons/heart-handshake.mjs'
import History from 'lucide-react/dist/esm/icons/history.mjs'
import MapPin from 'lucide-react/dist/esm/icons/map-pin.mjs'
import Menu from 'lucide-react/dist/esm/icons/menu.mjs'
import Refrigerator from 'lucide-react/dist/esm/icons/refrigerator.mjs'
import RefreshCw from 'lucide-react/dist/esm/icons/refresh-cw.mjs'
import ShieldCheck from 'lucide-react/dist/esm/icons/shield-check.mjs'
import Sparkles from 'lucide-react/dist/esm/icons/sparkles.mjs'
import Target from 'lucide-react/dist/esm/icons/target.mjs'
import Utensils from 'lucide-react/dist/esm/icons/utensils.mjs'
import X from 'lucide-react/dist/esm/icons/x.mjs'
import Zap from 'lucide-react/dist/esm/icons/zap.mjs'

type StartAction = {
  onStart: (trigger: HTMLButtonElement) => void
}

const startActionLabel = 'Начать персонализацию'

function ProductName() {
  return <span translate="no">NutriOS</span>
}

type RevealProps = {
  children: ReactNode
  className?: string
}

function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="На главную">
      <span className="brand__mark" aria-hidden="true">
        <span />
      </span>
      <ProductName />
    </a>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label">{children}</p>
}

function Header({ onStart }: StartAction) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Основная навигация">
          <a href="#system">Система</a>
          <a href="#how">Как это работает</a>
          <a href="#variants">Варианты</a>
          <a href="#safety">Безопасность</a>
        </nav>
        <button
          className="button button--compact site-header__cta"
          type="button"
          onClick={(event) => onStart(event.currentTarget)}
        >
          {startActionLabel}
          <span className="button__icon" aria-hidden="true">
            <ArrowRight />
          </span>
        </button>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        id="mobile-navigation"
        aria-label="Мобильная навигация"
      >
        <a href="#system" onClick={closeMenu}>
          Система
        </a>
        <a href="#how" onClick={closeMenu}>
          Как это работает
        </a>
        <a href="#variants" onClick={closeMenu}>
          Варианты
        </a>
        <a href="#safety" onClick={closeMenu}>
          Безопасность
        </a>
      </nav>
    </header>
  )
}

function Hero({ onStart }: StartAction) {
  return (
    <>
      <section className="hero" id="top">
        <div className="container hero__grid">
          <div className="hero__copy">
            <SectionLabel>Personal Nutrition OS</SectionLabel>
            <h1>
              <span>Ваше питание.</span>
              <span>В вашем ритме.</span>
            </h1>
            <p className="hero__lead">
              <ProductName /> учитывает цели, вкусы и планы на день, чтобы
              предлагать подходящие варианты именно сейчас.
            </p>
            <div className="hero__actions">
              <button
                className="button button--primary"
                type="button"
                onClick={(event) => onStart(event.currentTarget)}
              >
                {startActionLabel}
                <span className="button__icon" aria-hidden="true">
                  <ArrowRight />
                </span>
              </button>
              <a className="button button--secondary" href="#how">
                Посмотреть, как это работает
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <div className="product-shot product-shot--hero">
              <img
                src="/images/nutrios-today.webp"
                srcSet="/images/nutrios-today-480.webp 480w, /images/nutrios-today-768.webp 768w, /images/nutrios-today-1200.webp 1200w, /images/nutrios-today.webp 1536w"
                sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 860px) calc(100vw - 48px), (max-width: 1080px) 51vw, 694px"
                alt="Экран приложения с тремя вариантами обеда и планом текущего дня"
                width="1536"
                height="1024"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
      <ul className="container proof-strip" aria-label="Принципы продукта">
        <li>
          <Check aria-hidden="true" />
          Контекст вместо подсчётов
        </li>
        <li>
          <Check aria-hidden="true" />
          Несколько вариантов вместо предписаний
        </li>
        <li>
          <Check aria-hidden="true" />
          Решения без чувства вины
        </li>
      </ul>
    </>
  )
}

const contextSignals = [
  {
    title: 'Ваши цели',
    text: 'Что важно именно сейчас',
    icon: Target,
  },
  {
    title: 'Вкусы и ограничения',
    text: 'Что подходит именно вам',
    icon: Utensils,
  },
  {
    title: 'История питания',
    text: 'Что уже было сегодня',
    icon: History,
  },
  {
    title: 'Продукты дома',
    text: 'Что можно использовать',
    icon: Refrigerator,
  },
  {
    title: 'Ритм дня',
    text: 'Планы, время и активность',
    icon: CalendarDays,
  },
]

function SystemSection() {
  return (
    <section className="section system-section" id="system">
      <div className="container">
        <Reveal className="section-heading section-heading--narrow">
          <SectionLabel>Контекстная система</SectionLabel>
          <h2>Один контекст. Несколько хороших решений.</h2>
          <p>
            Важные детали больше не разбросаны между дневником, рецептами,
            покупками и вашим расписанием.
          </p>
        </Reveal>

        <Reveal className="context-engine">
          <div className="context-engine__signals">
            {contextSignals.map(({ title, text, icon: Icon }) => (
              <div className="context-signal" key={title}>
                <Icon aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="context-engine__core">
            <span className="context-engine__icon" aria-hidden="true">
              <BrainCircuit />
            </span>
            <p>
              Контекст <ProductName />
            </p>
            <h3>Понимает ситуацию целиком</h3>
            <span className="context-engine__status">
              <RefreshCw aria-hidden="true" />
              Обновляется вместе с вашим днём
            </span>
          </div>

          <div className="context-engine__result">
            <div className="context-engine__result-head">
              <Sparkles aria-hidden="true" />
              <span>Подходит сейчас</span>
            </div>
            <h3>3 варианта на обед</h3>
            <ul>
              <li>
                <span>Лучший баланс</span>
                <small>20&nbsp;минут</small>
              </li>
              <li>
                <span>Самый быстрый</span>
                <small>8&nbsp;минут</small>
              </li>
              <li>
                <span>Из продуктов дома</span>
                <small>15&nbsp;минут</small>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const howSteps = [
  {
    number: '01',
    title: 'Расскажите немного о себе',
    text: 'Выберите цели, предпочтения и ограничения, которые важны именно сейчас.',
    icon: Target,
  },
  {
    number: '02',
    title: (
      <>
        <ProductName /> собирает контекст
      </>
    ),
    text: 'Система учитывает историю питания, планы на день и доступные продукты.',
    icon: BrainCircuit,
  },
  {
    number: '03',
    title: 'Получайте подходящие варианты',
    text: 'Выбирайте следующий шаг и корректируйте его вместе с системой, если день изменился.',
    icon: Sparkles,
  },
]

function HowItWorksSection() {
  return (
    <section className="section how-section" id="how">
      <div className="container">
        <Reveal className="section-heading section-heading--narrow">
          <SectionLabel>3 шага</SectionLabel>
          <h2>
            Начните с себя. <ProductName /> соберёт остальное.
          </h2>
          <p>
            Сначала задайте ориентир. Контекст будет дополняться постепенно,
            без длинной анкеты перед первым полезным результатом.
          </p>
        </Reveal>

        <Reveal>
          <ol className="how-steps">
            {howSteps.map(({ number, title, text, icon: Icon }) => (
              <li className="how-step" key={number}>
                <div className="how-step__meta">
                  <span>{number}</span>
                  <span className="how-step__icon" aria-hidden="true">
                    <Icon />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

function AdaptiveSection() {
  return (
    <section className="section adaptive-section" id="adaptive">
      <div className="container adaptive-section__grid">
        <Reveal className="adaptive-section__copy">
          <h2>Ваш день изменился. План тоже.</h2>
          <p>
            Добавьте то, что произошло, и <ProductName /> пересоберёт только
            следующие решения. Начинать день заново не придётся.
          </p>
          <ul className="benefit-list">
            <li>
              <Check aria-hidden="true" />
              Учитывает фактическое питание
            </li>
            <li>
              <Check aria-hidden="true" />
              Сохраняет ваши цели и предпочтения
            </li>
            <li>
              <Check aria-hidden="true" />
              Объясняет, что именно изменилось
            </li>
          </ul>
        </Reveal>

        <Reveal className="product-shot product-shot--adaptive">
          <img
            src="/images/nutrios-adaptive-day.webp"
            srcSet="/images/nutrios-adaptive-day-480.webp 480w, /images/nutrios-adaptive-day-768.webp 768w, /images/nutrios-adaptive-day-1200.webp 1200w, /images/nutrios-adaptive-day.webp 1536w"
            sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 860px) calc(100vw - 48px), (max-width: 1240px) 61vw, 750px"
            alt="Сценарий приложения: обед вне дома приводит к обновлению рекомендации на ужин"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </div>
    </section>
  )
}

const mealOptions = [
  {
    label: 'Лучший баланс',
    title: 'Тёплый боул с лососем',
    detail: 'Подходит к сегодняшнему рациону',
    icon: ChefHat,
  },
  {
    label: 'Самый быстрый',
    title: 'Тост с яйцом и авокадо',
    detail: 'Если времени почти нет',
    icon: Zap,
  },
  {
    label: 'Из продуктов дома',
    title: 'Паста с томатами и нутом',
    detail: 'Без лишних покупок',
    icon: Refrigerator,
  },
  {
    label: 'Можно заказать',
    title: 'Поке с тофу и овощами',
    detail: 'Если планы снова поменялись',
    icon: MapPin,
  },
]

function RecommendationsSection() {
  return (
    <section className="section recommendations-section" id="variants">
      <div className="container recommendations-section__header">
        <Reveal>
          <h2>Одна ситуация. Несколько хороших ответов.</h2>
          <p>
            <ProductName /> не диктует один правильный выбор. Он показывает
            варианты и оставляет решение за вами.
          </p>
        </Reveal>
      </div>

      <div className="container recommendations-section__grid">
        <Reveal className="meal-feature">
          <img
            src="/images/nutrios-salmon-bowl.webp"
            srcSet="/images/nutrios-salmon-bowl-480.webp 480w, /images/nutrios-salmon-bowl-768.webp 768w, /images/nutrios-salmon-bowl-1200.webp 1200w, /images/nutrios-salmon-bowl.webp 1448w"
            sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 860px) calc(100vw - 48px), (max-width: 1240px) 58vw, 690px"
            alt="Тёплый рисовый боул с лососем, огурцом и зеленью"
            width="1448"
            height="1086"
            loading="lazy"
            decoding="async"
          />
          <div className="meal-feature__caption">
            <div>
              <span>Лучший баланс</span>
              <h3>Тёплый боул с лососем</h3>
            </div>
            <p>
              <Clock3 aria-hidden="true" />
              25&nbsp;минут
            </p>
          </div>
        </Reveal>

        <Reveal className="meal-options">
          {mealOptions.map(({ label, title, detail, icon: Icon }, index) => (
            <article className={index === 0 ? 'meal-option meal-option--active' : 'meal-option'} key={label}>
              <span className="meal-option__icon">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <p>{label}</p>
                <h3>{title}</h3>
                <small>{detail}</small>
              </div>
              {index === 0 && <Check aria-label="Рекомендуемый вариант" />}
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function UnderstandingSection() {
  return (
    <section className="section understanding-section" id="understanding">
      <div className="container understanding-section__grid">
        <Reveal className="understanding-section__copy">
          <h2>Понимать, а не следовать вслепую.</h2>
          <p>
            Каждую рекомендацию можно открыть и увидеть простое объяснение без
            оценок, сложных терминов и давления.
          </p>
          <div className="learning-points">
            <span>
              <BookOpen aria-hidden="true" />
              Учитесь на собственном контексте
            </span>
            <span>
              <HeartHandshake aria-hidden="true" />
              Выбирайте без чувства вины
            </span>
          </div>
        </Reveal>

        <Reveal className="explanation">
          <div className="explanation__question">
            <span>Вы спросили</span>
            <p>Почему этот вариант?</p>
          </div>
          <div className="explanation__answer">
            <div className="explanation__answer-head">
              <span>
                <Sparkles aria-hidden="true" />
              </span>
              <div>
                <h3>
                  Объяснение <ProductName />
                </h3>
                <p>На основе вашего контекста</p>
              </div>
            </div>
            <p>
              Сегодня обед был плотнее обычного. Этот вариант легче, добавляет
              овощи и подходит для спокойного вечера дома.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const validationPoints = [
  {
    title: 'Рабочий сценарий',
    text: 'Контекст, перестройка дня и варианты решений показаны в интерфейсе выше.',
  },
  {
    title: 'Локальный контроль',
    text: 'Первый ориентир хранится только в этом браузере и не отправляется на сервер.',
  },
  {
    title: 'Честные границы',
    text: (
      <>
        <ProductName /> остаётся wellness- и education-продуктом без медицинских
        обещаний.
      </>
    ),
  },
]

function ValidationSection() {
  return (
    <section className="section validation-section" aria-labelledby="validation-title">
      <div className="container validation-section__grid">
        <Reveal className="validation-section__copy">
          <SectionLabel>Прозрачный статус</SectionLabel>
          <h2 id="validation-title">Что уже можно проверить.</h2>
          <p>
            <ProductName /> находится в ранней версии. Поэтому здесь только
            проверяемые свойства прототипа — без выдуманных отзывов, счётчиков и
            обещаний.
          </p>
        </Reveal>

        <Reveal>
          <ul className="validation-points">
            {validationPoints.map(({ title, text }) => (
              <li key={title}>
                <Check aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

const safetyPrinciples = [
  'Не ставит диагнозы и не интерпретирует симптомы',
  'Не лечит заболевания и не назначает лечебные диеты',
  'Не обещает медицинский или гарантированный результат',
  'Предлагает обратиться к специалисту, когда вопрос выходит за границы wellness',
]

function SafetySection() {
  return (
    <section className="section safety-section" id="safety">
      <div className="container">
        <Reveal className="section-heading section-heading--narrow">
          <SectionLabel>Честно о границах</SectionLabel>
          <h2>Помощник для повседневного питания, не врач.</h2>
          <p>
            <ProductName /> помогает организовывать питание и понимать привычки.
            Медицинские вопросы важно обсуждать с профильным специалистом.
          </p>
        </Reveal>

        <Reveal className="safety-panel">
          <div className="safety-panel__lead">
            <span>
              <ShieldCheck aria-hidden="true" />
            </span>
            <div>
              <h3>Wellness и образование</h3>
              <p>Прозрачные ограничения встроены в продуктовую логику.</p>
            </div>
          </div>
          <ul>
            {safetyPrinciples.map((principle) => (
              <li key={principle}>
                <Check aria-hidden="true" />
                {principle}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function FinalCta({ onStart }: StartAction) {
  return (
    <section className="section final-cta" id="final">
      <Reveal className="container final-cta__inner">
        <div>
          <h2>Соберите систему питания вокруг своей жизни.</h2>
          <p>
            Начните с целей и предпочтений. Остальной контекст <ProductName />
            будет уточнять постепенно.
          </p>
        </div>
        <button
          className="button button--primary"
          type="button"
          onClick={(event) => onStart(event.currentTarget)}
        >
          {startActionLabel}
          <span className="button__icon" aria-hidden="true">
            <ArrowRight />
          </span>
        </button>
      </Reveal>
    </section>
  )
}

function Landing({ onStart }: StartAction) {
  return (
    <>
      <Hero onStart={onStart} />
      <SystemSection />
      <HowItWorksSection />
      <AdaptiveSection />
      <RecommendationsSection />
      <UnderstandingSection />
      <ValidationSection />
      <SafetySection />
      <FinalCta onStart={onStart} />
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container site-footer__main">
        <div>
          <Brand />
          <p>Персональная система для повседневного питания.</p>
        </div>
        <nav aria-label="Навигация в подвале">
          <a href="#system">Система</a>
          <a href="#how">Как это работает</a>
          <a href="#variants">Варианты</a>
          <a href="#safety">Безопасность</a>
        </nav>
      </div>
      <div className="container site-footer__legal">
        <span>
          © 2026 <ProductName />
        </span>
        <span>Wellness / Education</span>
      </div>
    </footer>
  )
}

const setupStorageKey = 'nutrios:personalization:v1'

const setupChoices = [
  'Меньше думать о выборе еды',
  'Добавить разнообразия',
  'Планировать питание заранее',
  'Использовать продукты дома',
] as const

type SetupChoice = (typeof setupChoices)[number]
type SaveScope = 'device' | 'session'

type SetupModalProps = {
  initialChoice: SetupChoice | null
  onClose: () => void
  onSave: (choice: SetupChoice) => SaveScope
}

function isSetupChoice(value: unknown): value is SetupChoice {
  return setupChoices.some((choice) => choice === value)
}

function loadSetupChoice(): SetupChoice | null {
  try {
    const storedValue = window.localStorage.getItem(setupStorageKey)
    if (!storedValue) return null

    const parsedValue: unknown = JSON.parse(storedValue)
    if (
      typeof parsedValue === 'object' &&
      parsedValue !== null &&
      'goal' in parsedValue &&
      isSetupChoice(parsedValue.goal)
    ) {
      return parsedValue.goal
    }
  } catch {
    return null
  }

  return null
}

function SetupModal({ initialChoice, onClose, onSave }: SetupModalProps) {
  const [choice, setChoice] = useState<SetupChoice | null>(initialChoice)
  const [saveScope, setSaveScope] = useState<SaveScope | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const submitted = saveScope !== null

  useEffect(() => {
    headingRef.current?.focus()
  }, [submitted])

  const handleSubmit = () => {
    if (!choice) return

    setSaveScope(onSave(choice))
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="setup-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="setup-title"
        aria-describedby="setup-description"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
        >
          <X aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="setup-success">
            <span className="setup-success__icon">
              <Check aria-hidden="true" />
            </span>
            <p className="modal-kicker">Начало положено</p>
            <h2 id="setup-title" ref={headingRef} tabIndex={-1}>
              Первый ориентир добавлен.
            </h2>
            <p id="setup-description">
              {saveScope === 'device'
                ? 'Выбор сохранён только в этом браузере и не отправляется на сервер.'
                : 'Выбор останется в этой вкладке до её закрытия и не отправляется на сервер.'}
            </p>
            {choice && (
              <p className="setup-success__choice">
                <span>Ваш ориентир</span>
                <strong>{choice}</strong>
              </p>
            )}
            <button
              className="button button--primary modal-submit"
              type="button"
              onClick={onClose}
            >
              Вернуться на страницу
            </button>
          </div>
        ) : (
          <>
            <p className="modal-kicker">Первый ориентир</p>
            <h2 id="setup-title" ref={headingRef} tabIndex={-1}>
              Что для вас важнее сейчас?
            </h2>
            <p id="setup-description">
              Это ранняя локальная версия персонализации. Ответ останется в этом
              браузере и не будет отправлен на сервер.
            </p>
            <div className="setup-choices" role="group" aria-label="Варианты ответа">
              {setupChoices.map((item) => (
                <button
                  className={
                    choice === item
                      ? 'setup-choice setup-choice--selected'
                      : 'setup-choice'
                  }
                  type="button"
                  aria-pressed={choice === item}
                  onClick={() => setChoice(item)}
                  key={item}
                >
                  <span>{item}</span>
                  <span className="setup-choice__indicator" aria-hidden="true">
                    <Check />
                  </span>
                </button>
              ))}
            </div>
            <button
              className="button button--primary modal-submit"
              type="button"
              disabled={!choice}
              onClick={handleSubmit}
            >
              Сохранить ориентир
              <span className="button__icon" aria-hidden="true">
                <ArrowRight />
              </span>
            </button>
            <small className="modal-note">Ответ можно изменить при следующем открытии.</small>
          </>
        )}
      </div>
    </div>
  )
}

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [savedChoice, setSavedChoice] = useState<SetupChoice | null>(loadSetupChoice)
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null)

  const openSetup = (trigger: HTMLButtonElement) => {
    modalTriggerRef.current = trigger
    setModalOpen(true)
  }

  const closeSetup = () => setModalOpen(false)

  const saveSetupChoice = (choice: SetupChoice): SaveScope => {
    setSavedChoice(choice)

    try {
      window.localStorage.setItem(setupStorageKey, JSON.stringify({ goal: choice }))
      return 'device'
    } catch {
      return 'session'
    }
  }

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    const timeout = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView()
    }, 180)

    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (modalOpen || !modalTriggerRef.current) return

    const trigger = modalTriggerRef.current
    const frame = window.requestAnimationFrame(() => {
      if (document.contains(trigger)) trigger.focus()
      modalTriggerRef.current = null
    })

    return () => window.cancelAnimationFrame(frame)
  }, [modalOpen])

  useEffect(() => {
    if (!modalOpen) return

    document.body.classList.add('modal-open')
    const pageShell = document.querySelector<HTMLElement>('#page-shell')
    if (pageShell) pageShell.inert = true

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.classList.remove('modal-open')
      if (pageShell) pageShell.inert = false
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [modalOpen])

  return (
    <>
      <div id="page-shell">
        <a className="skip-link" href="#main-content">
          Перейти к содержимому
        </a>
        <Header onStart={openSetup} />
        <main id="main-content">
          <Landing onStart={openSetup} />
        </main>
        <Footer />
      </div>
      {modalOpen && (
        <SetupModal
          initialChoice={savedChoice}
          onClose={closeSetup}
          onSave={saveSetupChoice}
        />
      )}
    </>
  )
}

export default App
