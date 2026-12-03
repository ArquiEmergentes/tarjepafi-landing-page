/**
 * TarjePAFI Landing Page - translations (TS-CON03).
 * English (en_US) is the default language; Spanish (es_419) is the alternative.
 * Kept as a JS object (not JSON files) so the page also works when opened from disk.
 */
const TRANSLATIONS = {
  en: {
    "meta.title": "TarjePAFI - NFC Credentials and IoT for University Management",
    "meta.description": "TarjePAFI combines NFC credentials and IoT readers to automate attendance, control access and monitor occupancy at universities, with real-time dashboards.",

    "a11y.skip": "Skip to main content",
    "a11y.language": "Language",
    "a11y.openMenu": "Open menu",
    "a11y.closeMenu": "Close menu",
    "a11y.close": "Close",

    "nav.label": "Main",
    "nav.features": "Features",
    "nav.how": "How it works",
    "nav.segments": "Segments",
    "nav.faq": "FAQ",
    "nav.team": "Team",

    "cta.webApp": "Go to web app",
    "cta.seeFeatures": "See features",

    "hero.title": "Attendance, access and occupancy in a single credential",
    "hero.text": "Manage presence control, facility security and real-time monitoring of university spaces through NFC credentials and integrated IoT devices.",
    "hero.badge": "NFC credential + IoT",
    "hero.alt": "A student taps an NFC credential on an IoT reader at a campus entrance",

    "eco.title": "One ecosystem for your campus",
    "eco.text": "Connect academic control, physical infrastructure and campus services in a unified digital environment, ensuring security, traceability and seamless integration.",
    "eco.badge": "Connected campus",
    "eco.alt": "Students using their NFC credentials at the campus entrances",

    "features.title": "Main features",
    "features.subtitle": "Comprehensive tools designed to optimize management and the campus experience.",
    "features.f1.title": "Attendance tracking",
    "features.f1.text": "Automatic, instant check-in for students and teachers using NFC technology.",
    "features.f2.title": "Access control",
    "features.f2.text": "Permission validation for labs, classrooms and restricted areas in under a second.",
    "features.f3.title": "Space booking",
    "features.f3.text": "Efficient management and scheduling of study rooms, auditoriums and academic venues.",
    "features.f4.title": "Occupancy monitoring",
    "features.f4.text": "Real-time view of occupancy levels for safety and emergency prevention.",
    "features.f5.title": "Analytics dashboards",
    "features.f5.text": "Consolidated metrics and key indicators for strategic decision-making.",
    "features.f6.title": "NFC credential and IoT readers",
    "features.f6.text": "Distributed hardware infrastructure for fast, secure and idempotent reads.",

    "how.title": "How it works",
    "how.s1.title": "1. NFC credential",
    "how.s1.text": "The user taps their NFC card or physical credential on the venue's reader.",
    "how.s2.title": "2. IoT reader",
    "how.s2.text": "The device processes and validates identity and access permissions in under 1.5 seconds.",
    "how.s3.title": "3. Web dashboard",
    "how.s3.text": "Information syncs automatically to update records and analytics reports.",

    "segments.title": "Who is TarjePAFI for?",
    "segments.admin.title": "Administrators and university management",
    "segments.admin.text": "Supervise security, optimize the use of spaces and get consolidated campus reports.",
    "segments.admin.badge": "University management",
    "segments.admin.alt": "University administrators reviewing attendance and occupancy dashboards",
    "segments.student.title": "Students",
    "segments.student.text": "Access authorized venues and check in to class quickly, simply and reliably.",
    "segments.student.badge": "Student experience",
    "segments.student.alt": "Student tapping an NFC credential on a reader to enter a campus building",

    "faq.title": "Frequently asked questions",
    "faq.subtitle": "Answers to the most common questions about how TarjePAFI works and what it costs.",
    "faq.q1": "What is TarjePAFI?",
    "faq.a1": "TarjePAFI is a platform that combines NFC credentials, IoT readers and a web dashboard so universities can manage attendance, access to venues, space bookings and occupancy from one place.",
    "faq.q2": "How is attendance recorded?",
    "faq.a2": "Students and teachers tap their credential on the classroom reader during the attendance window. The system records a single attendance per session, keeping the original time of the read.",
    "faq.q3": "What happens if a reader loses its connection?",
    "faq.a3": "Readers keep working offline: they store each read locally and send it to the platform as soon as the connection is restored, so no attendance or access event is lost.",
    "faq.q4": "How much does TarjePAFI cost?",
    "faq.a4": "The cost depends on the number of readers, venues and users on each campus. Write to us and we will prepare a proposal tailored to your institution.",
    "faq.q5": "Who can see the information collected?",
    "faq.a5": "Only authorized administrative staff can sign in to the web platform, and every access event is kept in an audit log to protect the privacy of students and staff.",
    "faq.q6": "Can I book a study room with my credential?",
    "faq.a6": "Yes. Once booked, the room is activated when you tap your credential on its reader. Bookings not activated within the first 10 minutes are released so other students can use the space.",

    "team.title": "Our team",
    "videoTeam.title": "About the team",
    "videoProduct.title": "About the product",

    "footer.privacy": "Privacy",
    "footer.webApp": "Web app",
    "footer.social": "Social media",

    "privacy.title": "Privacy notice",
    "privacy.text": "PAFI Solutions uses the information collected by the platform only to manage attendance, access and occupancy on campus, and does not share it with third parties."
  },

  es: {
    "meta.title": "TarjePAFI - Credenciales NFC e IoT para la Gestión Universitaria",
    "meta.description": "TarjePAFI integra credenciales NFC y lectores IoT para automatizar la asistencia, controlar accesos y monitorear el aforo en universidades, con dashboards en tiempo real.",

    "a11y.skip": "Saltar al contenido principal",
    "a11y.language": "Idioma",
    "a11y.openMenu": "Abrir menú",
    "a11y.closeMenu": "Cerrar menú",
    "a11y.close": "Cerrar",

    "nav.label": "Principal",
    "nav.features": "Funcionalidades",
    "nav.how": "Cómo funciona",
    "nav.segments": "Segmentos",
    "nav.faq": "FAQ",
    "nav.team": "Equipo",

    "cta.webApp": "Ir a la web app",
    "cta.seeFeatures": "Ver funcionalidades",

    "hero.title": "Asistencia, accesos y aforo en una sola credencial",
    "hero.text": "Gestione el control de presencia, la seguridad de recintos y el monitoreo de espacios universitarios en tiempo real mediante credenciales NFC y dispositivos IoT integrados.",
    "hero.badge": "Credencial NFC + IoT",
    "hero.alt": "Un estudiante acerca su credencial NFC a un lector IoT en el ingreso del campus",

    "eco.title": "Un solo ecosistema para tu campus",
    "eco.text": "Conecte el control académico, la infraestructura física y los servicios del campus en un entorno digital unificado, garantizando seguridad, trazabilidad e integración fluida.",
    "eco.badge": "Campus conectado",
    "eco.alt": "Estudiantes usando sus credenciales NFC en los ingresos del campus",

    "features.title": "Funcionalidades principales",
    "features.subtitle": "Herramientas integrales diseñadas para optimizar la gestión y experiencia en el campus.",
    "features.f1.title": "Registro de asistencia",
    "features.f1.text": "Marcación automática e instantánea para estudiantes y docentes mediante tecnología NFC.",
    "features.f2.title": "Control de accesos",
    "features.f2.text": "Validación de permisos en laboratorios, aulas y zonas restringidas en sub-segundos.",
    "features.f3.title": "Reserva de espacios",
    "features.f3.text": "Gestión y programación eficiente de salas de estudio, auditorios y recintos académicos.",
    "features.f4.title": "Monitoreo de aforo",
    "features.f4.text": "Visualización del nivel de ocupación en tiempo real para seguridad y prevención de emergencias.",
    "features.f5.title": "Dashboards analíticos",
    "features.f5.text": "Consolidación de métricas e indicadores clave para la toma de decisiones estratégicas.",
    "features.f6.title": "Credencial NFC y lectores IoT",
    "features.f6.text": "Infraestructura de hardware distribuida para una lectura rápida, segura e idempotente.",

    "how.title": "Cómo funciona",
    "how.s1.title": "1. Credencial NFC",
    "how.s1.text": "El usuario aproxima su tarjeta NFC o credencial física al punto de lectura del recinto.",
    "how.s2.title": "2. Lector IoT",
    "how.s2.text": "El dispositivo procesa y valida la identidad y permisos de acceso en menos de 1.5 segundos.",
    "how.s3.title": "3. Dashboard web",
    "how.s3.text": "La información se sincroniza automáticamente para actualizar registros y reportes analíticos.",

    "segments.title": "¿Para quién es TarjePAFI?",
    "segments.admin.title": "Administradores y gestión universitaria",
    "segments.admin.text": "Supervise la seguridad, optimice el uso de espacios y obtenga reportes consolidados del campus.",
    "segments.admin.badge": "Gestión universitaria",
    "segments.admin.alt": "Administradores universitarios revisando dashboards de asistencia y aforo",
    "segments.student.title": "Estudiantes",
    "segments.student.text": "Acceda a recintos autorizados y registre asistencia de forma rápida, simple y confiable.",
    "segments.student.badge": "Experiencia estudiantil",
    "segments.student.alt": "Estudiante acercando su credencial NFC a un lector para ingresar a un edificio del campus",

    "faq.title": "Preguntas frecuentes",
    "faq.subtitle": "Respuestas a las dudas más comunes sobre el funcionamiento y los costos de TarjePAFI.",
    "faq.q1": "¿Qué es TarjePAFI?",
    "faq.a1": "TarjePAFI es una plataforma que combina credenciales NFC, lectores IoT y un dashboard web para que las universidades gestionen la asistencia, los accesos a recintos, las reservas de espacios y el aforo desde un solo lugar.",
    "faq.q2": "¿Cómo se registra la asistencia?",
    "faq.a2": "Estudiantes y docentes acercan su credencial al lector del aula durante la ventana de asistencia. El sistema registra una única asistencia por sesión y conserva la hora original de la lectura.",
    "faq.q3": "¿Qué pasa si un lector pierde la conexión?",
    "faq.a3": "Los lectores siguen funcionando sin conexión: guardan cada lectura localmente y la envían a la plataforma apenas se restablece la conexión, por lo que no se pierde ningún evento de asistencia o acceso.",
    "faq.q4": "¿Cuánto cuesta TarjePAFI?",
    "faq.a4": "El costo depende de la cantidad de lectores, recintos y usuarios de cada campus. Escríbenos y prepararemos una propuesta a la medida de tu institución.",
    "faq.q5": "¿Quién puede ver la información recolectada?",
    "faq.a5": "Solo el personal administrativo autorizado puede ingresar a la plataforma web, y cada evento de acceso queda registrado en un log de auditoría para proteger la privacidad de estudiantes y colaboradores.",
    "faq.q6": "¿Puedo reservar una sala de estudio con mi credencial?",
    "faq.a6": "Sí. Una vez reservada, la sala se activa al acercar tu credencial a su lector. Las reservas que no se activan en los primeros 10 minutos se liberan para que otros estudiantes puedan usar el espacio.",

    "team.title": "Equipo de trabajo",
    "videoTeam.title": "Sobre el equipo",
    "videoProduct.title": "Sobre el producto",

    "footer.privacy": "Privacidad",
    "footer.webApp": "Web app",
    "footer.social": "Redes sociales",

    "privacy.title": "Aviso de privacidad",
    "privacy.text": "PAFI Solutions usa la información que recolecta la plataforma únicamente para gestionar la asistencia, los accesos y el aforo del campus, y no la comparte con terceros."
  }
};
