import {
  Calendar,
  CalendarRange,
  Crown,
  Flame,
  Star,
  Tag,
  Ticket,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react"

export type NavLink = {
  href: string
  label: string
}

export type Course = {
  title: string
  age: string
  description: string
  image: string
  Icon: LucideIcon
}

export type CourseCategory = {
  label: string
  courses: Course[]
}

export type ScheduleDay = {
  day: string
  classes: {
    time: string
    name: string
  }[]
}

export type TeamMember = {
  photo: string
  name: string
  role: string
  bio: string
}

export const brand = {
  name: "New Generation Dance",
  shortName: "New Generation Dance",
  tagline: "",
  logo: "",
  phone: "+39 388 145 3761",
  phoneHref: "tel:+393881453761",
  whatsappHref: "https://wa.me/393881453761",
  email: "marysasso@outlook.com",
  emailHref: "mailto:marysasso@outlook.com",
  instagramHref: "",
  facebookHref: "https://www.facebook.com/people/Daniele-Mary/pfbid02Rr3MbCxSXyY2TbbAV4aeSqsF5Mkc2Nbiwey9E8yGNxo2uWQDnhfUEG6yHXapNzTMl/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Via%20F.%20Barbato%2C%2044%2C%2084016%20Pagani%20SA%2C%20Italy",
  primaryLocation: "Via F. Barbato, 44",
  secondaryLocation: "84016 Pagani SA",
  cityLine: "Italy",
  hours:
    "Lunedì: 10:00-22:00\n" +
    "Martedì: 10:00-22:00\n" +
    "Mercoledì: 10:00-22:00\n" +
    "Giovedì: 10:00-22:00\n" +
    "Venerdì: 10:00-22:00\n" +
    "Sabato: 10:00-13:00\n" +
    "Domenica: Chiuso",
  copyright: " 2026 New Generation Dance",
}

export const navLinks: NavLink[] = [
  { href: "#chi-siamo", label: "Chi Siamo" },
  { href: "#corsi", label: "Corsi" },
  { href: "#orari", label: "Orari" },
  { href: "#prezzi", label: "Prezzi" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contatti", label: "Contatti" },
]

export const stats = [
  { number: "3", label: "CORSI" },
  { number: "TUTTI I LIVELLI", label: "PERCORSI ACCESSIBILI" },
  { number: "PROVA", label: "LEZIONE DISPONIBILE" },
  { number: "INFO", label: "SU RICHIESTA" },
]

export const courseCategories: CourseCategory[] = [
  {
    label: "New Generation Dance",
    courses: [
      {
        title: "Hip Hop",
        age: "Tutti i livelli",
        description: "Lezioni energiche per sviluppare ritmo, coordinazione e presenza scenica.",
        image: "/sunriseforever-bounce-5277075.jpg",
        Icon: Flame,
      },
      {
        title: "Danza Moderna",
        age: "Tutti i livelli",
        description: "Un percorso tecnico ed espressivo pensato per movimento, musicalità e creatività.",
        image: "/newgeneration/pilates.jpg",
        Icon: Wind,
      },
      {
        title: "Pilates",
        age: "Tutti i livelli",
        description: "Allenamento mirato per postura, controllo, forza e benessere del corpo.",
        image: "/karenbond-ballet-1409894.jpg",
        Icon: Star,
      },
    ],
  },
]

export const featuredGalleryPhotos: { src: string; alt: string }[] = [
  { src: "/newgeneration/nostrimomenti.jpg", alt: "New Generation Dance momento 1" },
  { src: "/newgeneration/nostrimomenti2.jpg", alt: "New Generation Dance momento 2" },
  { src: "/newgeneration/nostrimomenti3.jpg", alt: "New Generation Dance momento 3" },
]

export const allGalleryPhotos = [
  "/group_outside_.jpg", "/inside_school_children_lesson.jpg", "/male_female_duo.jpg",
  "/outside_event_students.jpg", "/solo_female_air_dance.jpg", "/student_green_dress.jpg",
  "/air_dance_student.jpg", "/collage_children_group.jpg", "/group_male_female_stuends_stage.jpg",
  "/IMG_8356.JPG.webp", "/IMG_8357.JPG.webp", "/IMG_8359.JPG.webp", "/IMG_8360.JPG.webp",
  "/IMG_8363.JPG.webp", "/IMG_8364.JPG.webp", "/IMG_8367.JPG.webp", "/IMG_8368.JPG.webp",
  "/IMG_8369.JPG.webp", "/IMG_8370.JPG.webp", "/IMG_8371.JPG.webp", "/IMG_8373.JPG.webp",
  "/IMG_8377.JPG.webp", "/IMG_8378.JPG.webp", "/IMG_8379.JPG.webp", "/IMG_8380.JPG.webp",
  "/IMG_8382.JPG.webp", "/IMG_8383.JPG.webp", "/IMG_8385.JPG.webp", "/IMG_8387.JPG.webp",
  "/IMG_8390.JPG.webp", "/IMG_8396.JPG.webp", "/IMG_8402.JPG.webp", "/IMG_8413.webp",
  "/additional/saggio-ateneo-agropoli-1.webp", "/additional/saggio-ateneo-agropoli-2.webp",
  "/additional/performance-ateneo-agropoli.webp", "/additional/spettacolo-fine-anno-ateneo-1.webp",
  "/additional/spettacolo-fine-anno-ateneo-3.webp", "/additional/spettacolo-fine-anno-ateneo.webp",
  "/additional/danza-femminile-sedia-agropoli.webp", "/additional/female-perform-sitting-chair.webp",
  "/additional/female-solo.webp", "/additional/females-group-perform.webp",
  "/additional/females-perform-stage.webp", "/additional/females-performs3.webp",
  "/additional/group-performance-4.webp", "/additional/group-performance-all-black.webp",
  "/additional/groupd-perform-1.webp", "/additional/kid-perform-solo.webp",
  "/additional/kid-solo-performance.webp", "/additional/kids-group-performance.webp",
  "/additional/kids-performance.webp", "/additional/kids-performance1.webp",
  "/additional/m-f-performa1.webp", "/additional/male-dancer.webp",
  "/additional/male-fdemale-performance4.webp", "/additional/male-female-ballet-1.webp",
  "/additional/coppia-balletto-ateneo-agropoli.webp",
  "/additional/coppia-balletto-ateneo-agropoli-3.webp",
  "/additional/duo-danza-ateneo-agropoli.webp", "/additional/gruppo-misto-performance-ateneo.webp",
  "/additional/coppia-performance-ateneo-cilento.webp",
  "/additional/coppia-danza-moderna-agropoli.webp",
  "/additional/coppia-danza-moderna-agropoli-1.webp",
  "/additional/coppia-danza-moderna-agropoli-2.webp",
  "/additional/coppia-danza-moderna-agropoli-4.webp",
  "/additional/coppia-performance-palcoscenico-1.webp",
  "/additional/coppia-performance-palcoscenico-2.webp",
  "/additional/coppia-performance-palcoscenico-3.webp",
  "/additional/coppia-danza-ateneo.webp", "/additional/gruppo-misto-danza-ateneo-3.webp",
  "/additional/danzatore-performance-agropoli-2.webp",
  "/additional/danzatore-solo-ateneo-agropoli.webp",
  "/additional/danzatore-solo-palcoscenico-agropoli.webp",
  "/additional/danzatore-solo-palcoscenico-agropoli-1.webp",
  "/additional/duo-misto-performance-ateneo.webp",
  "/additional/uomo-danza-performance-agropoli.webp",
  "/additional/performance-danza-ateneo-agropoli.webp",
  "/additional/due-ragazze-palcoscenico-ateneo.webp",
  "/additional/donna-danza-performance-agropoli-3.webp",
  "/additional/donna-danza-rosso-ateneo-agropoli.webp",
  "/additional/donne-performance-ateneo-agropoli-2.webp",
]

export const salaArmoniaSchedule: ScheduleDay[] = [
  {
    day: "LUNEDÌ",
    classes: [{ time: "10:00-22:00", name: "Disponibilità corsi" }],
  },
  {
    day: "MARTEDÌ",
    classes: [{ time: "10:00-22:00", name: "Disponibilità corsi" }],
  },
  {
    day: "MERCOLEDÌ",
    classes: [{ time: "10:00-22:00", name: "Disponibilità corsi" }],
  },
  {
    day: "GIOVEDÌ",
    classes: [{ time: "10:00-22:00", name: "Disponibilità corsi" }],
  },
  {
    day: "VENERDÌ",
    classes: [{ time: "10:00-22:00", name: "Disponibilità corsi" }],
  },
  {
    day: "SABATO",
    classes: [{ time: "10:00-13:00", name: "Disponibilità corsi" }],
  },
  {
    day: "DOMENICA",
    classes: [{ time: "Chiuso", name: "Nessuna attività" }],
  },
]

export const salaRitmoSchedule = salaArmoniaSchedule

export const scheduleBookingServices = [
  "Richiedi disponibilità corsi",
  "Informazioni su lezioni e iscrizioni",
  "Prenota una prova",
]

export const scheduleContactInfo = {
  address: "Via F. Barbato, 44, 84016 Pagani SA, Italy",
  phone: "+39 388 145 3761",
}

export const pricingCards = [
  { Icon: Ticket, title: "Lezione Singola", description: "Ideale per provare un corso prima di iscriverti. Nessun impegno, massima flessibilità." },
  { Icon: Calendar, title: "Abbonamento Mensile", description: "La soluzione più flessibile per chi vuole allenarsi con regolarità ogni mese." },
  { Icon: CalendarRange, title: "Abbonamento Semestrale", description: "Sei mesi di lezioni con un risparmio rispetto all'abbonamento mensile." },
  { Icon: Crown, title: "Abbonamento Annuale", description: "La scelta di chi vuole dare continuità al proprio percorso. Massimo risparmio." },
]

export const pricingHighlights = [
  { Icon: Tag, title: "Informazioni Personalizzate", description: "Contattaci per ricevere dettagli su corsi, disponibilità e formule di iscrizione." },
  { Icon: Users, title: "Percorsi per Tutti", description: "I corsi sono pensati per diversi livelli di esperienza, con indicazioni fornite direttamente dalla scuola." },
]
