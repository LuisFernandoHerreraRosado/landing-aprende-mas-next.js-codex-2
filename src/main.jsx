import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Laptop,
  MapPin,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Star,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import './styles.css';

const whatsappUrl =
  'https://wa.me/51999999999?text=Hola%20Aprende%20Mas,%20quiero%20informes%20sobre%20sus%20cursos';

const navItems = ['Cursos', 'Metodologia', 'Modalidades', 'Horarios', 'Opiniones'];

const courses = [
  {
    icon: BookOpenCheck,
    title: 'Nivelacion escolar',
    text: 'Refuerzo en matematica, comunicacion, ciencias e ingles con seguimiento cercano.',
    tags: ['Primaria', 'Secundaria', 'Tareas'],
  },
  {
    icon: GraduationCap,
    title: 'Preparacion universitaria',
    text: 'Clases intensivas, simulacros y resolucion guiada para llegar con confianza al examen.',
    tags: ['Admision', 'Simulacros', 'Estrategia'],
  },
  {
    icon: BriefcaseBusiness,
    title: 'Habilidades para emprendedores',
    text: 'Talleres cortos de comunicacion, ventas, liderazgo, finanzas basicas y productividad.',
    tags: ['Ventas', 'Liderazgo', 'Finanzas'],
  },
];

const stats = [
  ['+15', 'talleres activos'],
  ['Online', 'y presencial'],
  ['Flexible', 'manana, tarde y noche'],
  ['100%', 'metodologia practica'],
];

const method = [
  ['Diagnostico claro', 'Identificamos el nivel actual y trazamos una ruta realista desde la primera sesion.'],
  ['Clases dinamicas', 'Explicaciones cortas, practica guiada, retos y materiales listos para repasar.'],
  ['Seguimiento humano', 'Avances visibles, retroalimentacion continua y comunicacion directa por WhatsApp.'],
];

const schedules = [
  'Turnos entre semana',
  'Sabados intensivos',
  'Clases particulares',
  'Grupos reducidos',
  'Refuerzo por temporada',
  'Talleres de 2 a 4 semanas',
];

const testimonials = [
  {
    name: 'Lucia R.',
    role: 'Madre de familia',
    quote: 'Mi hijo recupero confianza en matematica. Las clases son claras y el seguimiento por WhatsApp ayuda bastante.',
  },
  {
    name: 'Mateo P.',
    role: 'Postulante',
    quote: 'Los simulacros y la forma de resolver ejercicios me ordenaron la cabeza antes del examen.',
  },
  {
    name: 'Carla M.',
    role: 'Emprendedora',
    quote: 'El taller de ventas fue directo, practico y facil de aplicar desde la misma semana.',
  },
];

function WhatsAppButton({ children = 'Consultar por WhatsApp', variant = 'primary', className = '' }) {
  const styles =
    variant === 'light'
      ? 'bg-white text-ink hover:bg-paper'
      : variant === 'outline'
        ? 'border border-ocean/25 bg-white text-ocean hover:border-ocean hover:bg-ocean/5'
        : 'bg-coral text-white hover:bg-[#ef5945]';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold shadow-sm transition ${styles} ${className}`}
      aria-label={children}
    >
      <MessageCircle className="h-5 w-5" />
      <span>{children}</span>
    </a>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-ocean/15 bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-ocean">
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </div>
  );
}

function App() {
  return (
    <main className="bg-paper text-ink">
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Aprende Mas inicio">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-ocean text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-lg font-black leading-none">Aprende Mas</span>
              <span className="text-xs font-semibold text-ink/60">Cursos y capacitacion</span>
            </span>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold text-ink/70 hover:text-ocean">
                {item}
              </a>
            ))}
          </div>

          <WhatsAppButton className="hidden sm:inline-flex" />
        </nav>
      </header>

      <section id="inicio" className="relative isolate overflow-hidden bg-ink">
        <img
          src="/images/aprende-mas-hero.png"
          alt="Estudiantes aprendiendo en una clase dinamica de Aprende Mas"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,35,49,.94)_0%,rgba(17,35,49,.72)_42%,rgba(17,35,49,.18)_100%)]" />
        <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl pt-8 text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur">
              <Zap className="h-4 w-4 text-sun" />
              Horarios flexibles online y presencial
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.96] sm:text-6xl lg:text-7xl">
              Aprende Mas
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/88 sm:text-xl">
              Academia de cursos nivelatorios, preparacion universitaria y talleres cortos para emprendedores con metodologia dinamica, cercana y practica.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton>Quiero informacion</WhatsAppButton>
              <a
                href="#cursos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/18"
              >
                <PlayCircle className="h-5 w-5" />
                Ver cursos
              </a>
            </div>
            <div className="mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-md border border-white/14 bg-white/10 p-4 backdrop-blur">
                  <strong className="block text-2xl font-black text-sun">{value}</strong>
                  <span className="text-sm font-semibold text-white/75">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 sm:px-6 lg:px-8">
          {['Matematica', 'Comunicacion', 'Ciencias', 'Ingles', 'Admision', 'Ventas', 'Liderazgo'].map((item) => (
            <span key={item} className="rounded-full bg-paper px-4 py-2 text-sm font-bold text-ink/70">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="cursos" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>Programas</SectionEyebrow>
              <h2 className="text-3xl font-black leading-tight sm:text-5xl">Cursos para avanzar con estructura y confianza.</h2>
            </div>
            <WhatsAppButton variant="outline">Preguntar por vacantes</WhatsAppButton>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {courses.map(({ icon: Icon, title, text, tags }) => (
              <article key={title} className="rounded-md border border-ink/10 bg-white p-6 shadow-soft">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-md bg-ocean/10 text-ocean">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-ink/68">{text}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-paper px-3 py-1 text-xs font-bold text-ocean">
                      {tag}
                    </span>
                  ))}
                </div>
                <WhatsAppButton className="mt-6 w-full" variant="outline">
                  Consultar este curso
                </WhatsAppButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="metodologia" className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div>
            <SectionEyebrow>Metodologia</SectionEyebrow>
            <h2 className="text-3xl font-black leading-tight sm:text-5xl">Aprendizaje activo, explicaciones simples y practica constante.</h2>
            <div className="mt-8 space-y-4">
              {method.map(([title, text], index) => (
                <div key={title} className="flex gap-4 rounded-md border border-ink/10 bg-paper p-5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-sun text-sm font-black text-ink">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-black">{title}</h3>
                    <p className="mt-1 leading-7 text-ink/68">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/aprende-mas-hibrido.png"
              alt="Estudiante participando en una clase online con materiales de estudio"
              className="aspect-[4/5] w-full rounded-md object-cover shadow-soft"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-md bg-white p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <Target className="h-7 w-7 text-coral" />
                <p className="font-black">Rutas personalizadas segun objetivo, nivel y tiempo disponible.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="modalidades" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <SectionEyebrow>Modalidades</SectionEyebrow>
              <h2 className="text-3xl font-black leading-tight sm:text-5xl">Elige como aprender: online, presencial o combinado.</h2>
              <p className="mt-5 leading-8 text-ink/68">
                Aprende Mas se adapta al ritmo de estudiantes escolares, postulantes y emprendedores que necesitan avanzar sin detener sus otras responsabilidades.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton>Coordinar modalidad</WhatsAppButton>
                <WhatsAppButton variant="outline">Pedir horarios</WhatsAppButton>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [Laptop, 'Online en vivo', 'Clases interactivas con material digital y seguimiento despues de cada sesion.'],
                [MapPin, 'Presencial', 'Ambiente cercano, grupos reducidos y acompanamiento directo del docente.'],
                [Users, 'Grupal', 'Ideal para avanzar con companeros, dinamicas y metas compartidas.'],
                [HeartHandshake, 'Personalizado', 'Refuerzo puntual para examenes, tareas, admision o metas de negocio.'],
              ].map(([Icon, title, text]) => (
                <article key={title} className="rounded-md bg-white p-6 shadow-soft">
                  <Icon className="h-8 w-8 text-ocean" />
                  <h3 className="mt-4 text-lg font-black">{title}</h3>
                  <p className="mt-2 leading-7 text-ink/68">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <img
            src="/images/aprende-mas-talleres.png"
            alt="Taller de habilidades blandas para emprendedores"
            className="aspect-[5/4] w-full rounded-md object-cover shadow-soft"
          />
          <div className="flex flex-col justify-center">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-sun">
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              Talleres cortos
            </div>
            <h2 className="text-3xl font-black leading-tight sm:text-5xl">Habilidades blandas para emprender con mas claridad.</h2>
            <p className="mt-5 leading-8 text-white/76">
              Sesiones practicas de comunicacion, ventas, liderazgo, gestion del tiempo y finanzas basicas para aplicar en negocios reales.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {['Comunicacion efectiva', 'Ventas consultivas', 'Liderazgo practico', 'Organizacion financiera'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md bg-white/8 p-4">
                  <Check className="h-5 w-5 text-sun" />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>
            <WhatsAppButton className="mt-8 w-fit" variant="light">
              Consultar talleres
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section id="horarios" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <SectionEyebrow>Horarios</SectionEyebrow>
              <h2 className="text-3xl font-black leading-tight sm:text-5xl">Opciones pensadas para agendas reales.</h2>
              <p className="mt-5 leading-8 text-ink/68">
                Consulta disponibilidad por curso, sede, modalidad y objetivo. Te respondemos rapido por WhatsApp.
              </p>
              <WhatsAppButton className="mt-7">Ver disponibilidad</WhatsAppButton>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {schedules.map((item) => (
                <div key={item} className="flex min-h-28 flex-col justify-between rounded-md border border-ink/10 bg-paper p-5">
                  <CalendarClock className="h-7 w-7 text-coral" />
                  <span className="mt-4 font-black">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="opiniones" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow>Opiniones</SectionEyebrow>
            <h2 className="text-3xl font-black leading-tight sm:text-5xl">Personas que ya aprendieron con nosotros.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-md bg-white p-6 shadow-soft">
                <div className="mb-5 flex gap-1 text-sun">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="leading-8 text-ink/72">"{item.quote}"</p>
                <div className="mt-6 border-t border-ink/10 pt-5">
                  <h3 className="font-black">{item.name}</h3>
                  <p className="text-sm font-semibold text-ocean">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow>Preguntas frecuentes</SectionEyebrow>
            <h2 className="text-3xl font-black leading-tight sm:text-5xl">Respuestas rapidas antes de escribirnos.</h2>
          </div>
          <div className="mt-10 divide-y divide-ink/10 rounded-md border border-ink/10 bg-paper">
            {[
              ['Las clases son online o presenciales?', 'Ambas. Puedes elegir online en vivo, presencial o una modalidad combinada segun disponibilidad.'],
              ['Hay grupos pequenos?', 'Si. Trabajamos con grupos reducidos y tambien clases personalizadas para objetivos puntuales.'],
              ['Puedo empezar si estoy desde cero?', 'Si. Primero revisamos tu nivel y desde ahi organizamos una ruta clara de avance.'],
              ['Como consulto precios?', 'El canal mas rapido es WhatsApp. Indicanos el curso, modalidad y horario que necesitas.'],
            ].map(([question, answer]) => (
              <details key={question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black">
                  {question}
                  <ChevronRight className="h-5 w-5 shrink-0 transition group-open:rotate-90" />
                </summary>
                <p className="mt-3 leading-7 text-ink/68">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ocean py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black sm:text-4xl">Listo para aprender mas?</h2>
            <p className="mt-3 max-w-2xl text-white/80">
              Escribenos y recibe informacion de cursos, horarios, modalidades y vacantes disponibles.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton variant="light">Hablar con asesoria</WhatsAppButton>
            <WhatsAppButton variant="light">Pedir brochure</WhatsAppButton>
          </div>
        </div>
      </section>

      <footer className="bg-ink py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 text-sm sm:px-6 md:flex-row lg:px-8">
          <p className="font-bold">Aprende Mas - Academia de cursos y capacitacion</p>
          <p className="text-white/60">Cursos nivelatorios, preparacion universitaria y talleres para emprendedores.</p>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-soft transition hover:scale-105"
        aria-label="Abrir WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
