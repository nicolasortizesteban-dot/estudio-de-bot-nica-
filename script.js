/**
  Herbario Digital y Asistente Botánico - Motor de Lógica e Interactividad
  Código robusto, modular y autónomo para un funcionamiento fluido en el navegador.
*/

// --- DATABASE DE ESPECÍMENES (HERBARIO DIGITAL) ---
const SPECIMENS_DB = {
  sphagnum: {
    id: "sphagnum",
    name: "Musgo de Turbera",
    scientificName: "Sphagnum magellanicum",
    division: "Briófitas (Plantas No Vasculares)",
    family: "Sphagnaceae",
    habitat: "Turberas, zonas pantanosas y bosques húmedos ácidos",
    description: "Planta clave en la regulación del ciclo del agua global. Carece de tejidos conductores verdaderos (xilema/floema) y raíces. Absorbe agua directamente por capilaridad y puede retener hasta 20 veces su peso seco en agua gracias a células especializadas vacías (hialocitos).",
    importance: "Formador de turba, sumidero masivo de carbono y excelente indicador de la salud del ecosistema hídrico.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto text-emerald-700">
        <!-- Fondo de musgo -->
        <path d="M 40 180 Q 50 160 45 140 T 40 100 Q 50 80 40 60" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <path d="M 100 180 Q 95 150 105 120 T 100 70 Q 110 50 102 30" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <path d="M 150 180 Q 140 160 148 130 T 142 90 Q 155 70 145 45" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <!-- Ramificaciones y hojas diminutas (filidios) -->
        <path d="M 100 120 Q 120 115 125 105" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M 100 90 Q 80 85 75 75" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <!-- Esporófito cápsula -->
        <circle cx="102" cy="30" r="8" fill="#b91c1c"/>
        <line x1="102" y1="38" x2="102" y2="50" stroke="#b91c1c" stroke-width="2"/>
        <!-- Rizoides basales -->
        <path d="M 100 180 Q 90 190 85 195 M 100 180 Q 105 192 115 198" fill="none" stroke="#78350f" stroke-width="2"/>
      </svg>
    `,
    hotspots: [
      { top: "15%", left: "51%", title: "Esporófito (Cápsula)", text: "Estructura diploide que se desarrolla sobre el gametófito. Contiene esporas que se liberan de forma explosiva al madurar para la reproducción asexual por dispersión." },
      { top: "50%", left: "62%", title: "Filidios (Falsas Hojas)", text: "Estructuras laminares de una sola capa de células. Contienen clorocitos (células fotosintéticas vivas verdes) e hialocitos (células vacías grandes que almacenan agua)." },
      { top: "90%", left: "50%", title: "Rizoides (Anclaje)", text: "Filamentos pluricelulares que sirven de anclaje físico al sustrato. No cumplen función activa de absorción hídrica, la cual ocurre directamente por todo el cuerpo del musgo." }
    ]
  },
  helecho: {
    id: "helecho",
    name: "Helecho Común",
    scientificName: "Pteridium aquilinum",
    division: "Pteridófitas (Plantas Vasculares sin Semillas)",
    family: "Dennstaedtiaceae",
    habitat: "Sotobosques húmedos, laderas sombrías y suelos descalcificados",
    description: "Planta vascular primitiva con un ciclo de vida con alternancia de generaciones independiente. Posee xilema y floema verdaderos para el transporte hídrico y de nutrientes, lo que le permite alcanzar mayor altura que las briófitas. Se reproduce por esporas.",
    importance: "Estabilizador de suelos forestales y representante fósil de los grandes bosques carboníferos de la era Paleozoica.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto text-emerald-800">
        <!-- Tallo subterráneo (Rizoma) -->
        <path d="M 20 170 Q 100 165 180 180" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
        <!-- Raíces del rizoma -->
        <path d="M 50 170 Q 45 185 40 190 M 110 167 Q 115 188 110 195" fill="none" stroke="#78350f" stroke-width="2"/>
        <!-- Fronda principal -->
        <path d="M 100 165 C 100 120 120 70 140 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <!-- Pinnas (hojas laterales) -->
        <path d="M 112 130 Q 140 110 160 115" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <path d="M 107 105 Q 135 85 150 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <path d="M 104 150 Q 70 135 55 145" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <path d="M 102 120 Q 68 105 50 110" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <!-- Soros (puntos reproductivos en reverso de hojas) -->
        <circle cx="135" cy="113" r="2" fill="#b91c1c"/>
        <circle cx="145" cy="114" r="2" fill="#b91c1c"/>
        <circle cx="130" cy="87" r="2" fill="#b91c1c"/>
      </svg>
    `,
    hotspots: [
      { top: "25%", left: "70%", title: "Frondas (Hojas Divididas)", text: "Grandes hojas fotosintéticas divididas en pinnas. Poseen una cutícula cerosa protectora para evitar la deshidratación y albergan estomas activos en el envés." },
      { top: "58%", left: "68%", title: "Soros (Esporangios)", text: "Agrupaciones de esporangios localizadas en el envés de los frondes. Contienen y maduran las esporas haploides que darán origen al gametófito (protalo)." },
      { top: "85%", left: "50%", title: "Rizoma (Tallo Subterráneo)", text: "Tallo perenne subterráneo que crece horizontalmente. Almacena almidón y de él brotan tanto las raíces verdaderas como los nuevos frondes cada primavera." }
    ]
  },
  pino: {
    id: "pino",
    name: "Pino Silvestre",
    scientificName: "Pinus sylvestris",
    division: "Gimnospermas (Plantas con Semilla Desnuda)",
    family: "Pinaceae",
    habitat: "Montañas frías, suelos arenosos o boreales de Eurasia",
    description: "Gran conífera adaptada a climas extremos y sequías fisiológicas invernales. Sus hojas en forma de aguja reducen la superficie de transpiración. Presenta canales resiníferos que actúan como defensa antiséptica y anticongelante.",
    importance: "Alta importancia forestal, captura masiva de carbono, y producción de madera y resinas industriales.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto">
        <!-- Tronco leñoso -->
        <path d="M 100 190 L 100 40" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
        <!-- Copa cónica verde -->
        <polygon points="100,20 60,80 140,80" fill="#15803d"/>
        <polygon points="100,60 50,130 150,130" fill="#16a34a"/>
        <polygon points="100,100 40,170 160,170" fill="#15803d"/>
        <!-- Piña (cono) -->
        <path d="M 100 130 Q 115 140 110 150 Z" fill="#b45309" stroke="#78350f" stroke-width="1"/>
      </svg>
    `,
    hotspots: [
      { top: "35%", left: "40%", title: "Acículas (Hojas Aciculares)", text: "Hojas delgadas y alargadas con una cutícula extremadamente gruesa, estomas hundidos y baja relación superficie-volumen para evitar la pérdida hídrica." },
      { top: "70%", left: "55%", title: "Estróbilo Femenino (Piña)", text: "Cono leñoso donde se forman los óvulos de forma expuesta (semillas desnudas, sin ovario protector). Al madurar, libera piñones alados dispersados por el viento." },
      { top: "85%", left: "50%", title: "Xilema Secundario (Madera)", text: "Estructura vascular altamente lignificada compuesta principalmente de traqueidas que conducen agua y proveen el soporte mecánico para alcanzar grandes alturas." }
    ]
  },
  girasol: {
    id: "girasol",
    name: "Girasol",
    scientificName: "Helianthus annuus",
    division: "Angiospermas (Dicotiledóneas)",
    family: "Asteraceae",
    habitat: "Zonas templadas, campos de cultivo abiertos y soleados",
    description: "Planta herbácea anual caracterizada por su inflorescencia compuesta y su heliotropismo (gira siguiendo el movimiento solar en su etapa juvenil). Presenta semillas con dos cotiledones (dicotiledónea) protegidas dentro de un fruto seco de tipo aquenio.",
    importance: "Principal recurso agrícola para la extracción de aceite vegetal comestible, biodiésel y alimentación apícola.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto">
        <!-- Tallo robusto -->
        <line x1="100" y1="190" x2="100" y2="80" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
        <!-- Hojas alternas -->
        <path d="M 100 140 Q 60 130 50 110 Q 80 120 100 140" fill="#15803d"/>
        <path d="M 100 110 Q 140 100 150 80 Q 120 90 100 110" fill="#15803d"/>
        <!-- Gran Flor (Inflorescencia) -->
        <!-- Pétalos externos -->
        <circle cx="100" cy="70" r="32" fill="#fbbf24"/>
        <!-- Disco central -->
        <circle cx="100" cy="70" r="20" fill="#78350f"/>
        <!-- Semillas en desarrollo -->
        <circle cx="100" cy="70" r="14" fill="#1e293b" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
      </svg>
    `,
    hotspots: [
      { top: "35%", left: "50%", title: "Capítulo (Inflorescencia)", text: "Falsa flor compuesta por cientos de flores diminutas: flores liguladas periféricas (pétalos amarillos estériles) y flores del disco centrales fértiles." },
      { top: "58%", left: "70%", title: "Hojas Dicotiledóneas", text: "Hojas anchas con nerviación reticulada (en red) y estomas distribuidos mayoritariamente en el envés para una óptima regulación del dióxido de carbono." },
      { top: "85%", left: "50%", title: "Tallo Herbáceo Macizo", text: "Tallo erecto y piloso con haces vasculares organizados en un anillo concéntrico (eustela), típico de las plantas dicotiledóneas." }
    ]
  },
  orquidea: {
    id: "orquidea",
    name: "Orquídea Mariposa",
    scientificName: "Phalaenopsis amabilis",
    division: "Angiospermas (Monocotiledóneas)",
    family: "Orchidaceae",
    habitat: "Dosel de selvas tropicales húmedas (hábito epífito)",
    description: "Planta epífita (crece sobre otras plantas sin parasitarlas) altamente especializada. Presenta hojas coriáceas con un solo cotiledón (monocotiledónea), flores con simetría bilateral (cigomorfas) y raíces adaptadas a captar humedad del aire.",
    importance: "Joyas de la biodiversidad tropical y de enorme valor en la horticultura ornamental y estudios evolutivos de polinización.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto">
        <!-- Hojas basales gruesas -->
        <ellipse cx="100" cy="160" rx="40" ry="15" fill="#14532d"/>
        <!-- Vara floral -->
        <path d="M 100 150 Q 80 100 110 50" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
        <!-- Raíces aéreas colgantes -->
        <path d="M 80 170 Q 70 190 60 195 M 100 170 Q 105 192 110 198 M 120 170 Q 130 188 135 195" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <!-- Flor de orquídea -->
        <!-- Sépalos/Pétalos blancos -->
        <circle cx="110" cy="50" r="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
        <ellipse cx="94" cy="50" rx="10" ry="6" fill="#f8fafc"/>
        <ellipse cx="126" cy="50" rx="10" ry="6" fill="#f8fafc"/>
        <!-- Labelo -->
        <path d="M 105 55 Q 110 70 115 55 Z" fill="#b91c1c"/>
      </svg>
    `,
    hotspots: [
      { top: "25%", left: "55%", title: "Labelo y Cigomorfía", text: "Pétalo inferior altamente modificado en color y forma para servir de pista de aterrizaje a polinizadores y guiar el acceso al néctar." },
      { top: "80%", left: "50%", title: "Hojas Monocotiledóneas", text: "Hojas carnosas y alargadas con nervadura paralela (paralelinervias) y carencia de pecíolo, características morfológicas de monocotiledóneas." },
      { top: "90%", left: "35%", title: "Velamen en Raíz Aérea", text: "Tejido epidérmico esponjoso multicelular que recubre la raíz. Absorbe agua ambiental por capilaridad de forma instantánea y protege contra la radiación solar." }
    ]
  },
  diente_leon: {
    id: "diente_leon",
    name: "Diente de León",
    scientificName: "Taraxacum officinale",
    division: "Angiospermas (Dicotiledóneas)",
    family: "Asteraceae",
    habitat: "Prados, bordes de caminos y jardines (planta cosmopolita)",
    description: "Planta herbácea perenne con una raíz pivotante profunda. Es famosa por su estrategia de dispersión de semillas mediante un vilano que actúa como paracaídas. Al ser dañada, secreta un látex blanco amargo rico en compuestos de defensa.",
    importance: "Planta medicinal tradicional, excelente recurso melífero temprano y modelo de estudio de dispersión aerodinámica.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto">
        <!-- Raíz pivotante profunda -->
        <path d="M 100 140 Q 100 170 95 195" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
        <!-- Roseta basal de hojas aserradas -->
        <path d="M 100 140 Q 60 135 40 145 M 100 140 Q 140 135 160 145" fill="none" stroke="#15803d" stroke-width="4"/>
        <path d="M 100 140 Q 75 115 60 120 M 100 140 Q 125 115 140 120" fill="none" stroke="#15803d" stroke-width="4"/>
        <!-- Tallo floral (escapo) hueco -->
        <line x1="100" y1="140" x2="100" y2="70" stroke="#16a34a" stroke-width="4"/>
        <!-- Inflorescencia o pomo de vilanos (Vilano de algodón) -->
        <circle cx="100" cy="70" r="22" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4,4"/>
        <circle cx="100" cy="70" r="10" fill="#cbd5e1"/>
      </svg>
    `,
    hotspots: [
      { top: "35%", left: "50%", title: "Vilano / Papus", text: "Estructura plumosa compuesta de cerdas finas unidas al fruto seco (aquenio). Funciona como un paracaídas impulsado por corrientes de aire térmicas." },
      { top: "70%", left: "30%", title: "Roseta Basal", text: "Disposición de las hojas aserradas a ras de suelo que evita ser cortadas por herbívoros y capta la máxima luz disponible al bloquear otras plantas." },
      { top: "85%", left: "50%", title: "Raíz Pivotante Profunda", text: "Raíz central gruesa que se hunde verticalmente en el suelo. Almacena inulina y nutrientes, permitiéndole rebrotar fácilmente tras daños superficiales." }
    ]
  },
  ginkgo: {
    id: "ginkgo",
    name: "Ginkgo",
    scientificName: "Ginkgo biloba",
    division: "Gimnospermas (Clado Ginkgophyta)",
    family: "Ginkgoaceae",
    habitat: "Originario de China, ampliamente cultivado en áreas urbanas mundiales",
    description: "Considerado un 'fósil viviente' único, sin parientes vivos cercanos. Árbol dioico (con individuos macho y hembra separados). Sus singulares hojas en forma de abanico presentan venas dicotómicas que no forman una red.",
    importance: "Extrema resistencia a la contaminación urbana, alta longevidad, y gran valor en la medicina botánica y la paleobotánica.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto text-emerald-800">
        <!-- Tronco leñoso principal -->
        <path d="M 100 190 Q 98 120 102 50" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
        <!-- Ramas -->
        <path d="M 100 120 Q 125 100 140 105" fill="none" stroke="#78350f" stroke-width="3"/>
        <path d="M 100 90 Q 70 70 55 75" fill="none" stroke="#78350f" stroke-width="3"/>
        <!-- Hoja de Ginkgo en abanico -->
        <path d="M 55 75 Q 45 45 25 55 C 35 65 45 70 55 75" fill="#22c55e" stroke="currentColor" stroke-width="1"/>
        <path d="M 140 105 Q 165 85 175 95 C 160 105 150 110 140 105" fill="#22c55e" stroke="currentColor" stroke-width="1"/>
      </svg>
    `,
    hotspots: [
      { top: "35%", left: "18%", title: "Hoja Flabelada", text: "Hojas con forma de abanico y un lóbulo central hendido (biloba). Presentan nervadura dicotómica paralela que brota radialmente desde la base del pecíolo." },
      { top: "60%", left: "51%", title: "Braquiblastos", text: "Pequeños brotes o ramas cortas de crecimiento extremadamente lento sobre las cuales se agrupan las hojas y los órganos reproductores masculinos o femeninos." },
      { top: "50%", left: "80%", title: "Semillas Carnosas Dioicas", text: "Semillas producidas solo por árboles femeninos. Poseen una envoltura externa carnosa (sarcotesta) rica en ácido butírico, que genera un olor rancio muy característico al madurar." }
    ]
  },
  loto: {
    id: "loto",
    name: "Loto Sagrado",
    scientificName: "Nelumbo nucifera",
    division: "Angiospermas (Dicotiledóneas)",
    family: "Nelumbonaceae",
    habitat: "Estanques acuáticos, lagunas y pantanos someros de clima templado-cálido",
    description: "Planta acuática arraigada famosa por su capacidad de termorregulación floral y la repelencia al agua de sus hojas (efecto loto). Crece a partir de rizomas enterrados en el lodo subacuático de los que surgen largos pecíolos huecos.",
    importance: "Símbolo cultural de pureza, modelo biológico de nanomateriales autolimpiantes y alimento comestible en Asia.",
    diagramSvg: `
      <svg viewBox="0 0 200 200" class="w-full h-64 mx-auto">
        <!-- Línea de agua -->
        <line x1="20" y1="130" x2="180" y2="130" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8,4"/>
        <!-- Rizoma bajo el lodo -->
        <ellipse cx="100" cy="180" rx="35" ry="12" fill="#d97706"/>
        <!-- Pecíolos -->
        <path d="M 90 180 Q 70 120 60 70" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
        <path d="M 110 180 Q 130 110 140 85" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
        <!-- Gran hoja circular flotante/aérea -->
        <ellipse cx="60" cy="70" rx="30" ry="10" fill="#15803d" stroke="#16a34a" stroke-width="1"/>
        <!-- Flor de loto abierta -->
        <!-- Pétalos rosa -->
        <path d="M 140 85 C 120 70 120 40 140 40 C 160 40 160 70 140 85" fill="#f43f5e" stroke="#db2777" stroke-width="1"/>
        <path d="M 140 85 C 130 80 125 65 130 55 C 145 60 140 85 140 85" fill="#fda4af"/>
        <path d="M 140 85 C 150 80 155 65 150 55 C 135 60 140 85 140 85" fill="#fda4af"/>
      </svg>
    `,
    hotspots: [
      { top: "35%", left: "30%", title: "Efecto Loto (Superhidrofobicidad)", text: "Hojas recubiertas de microestructuras de cera que impiden que el agua se extienda. Al rodar, las gotas recogen toda la suciedad y limpian la superficie de forma pasiva." },
      { top: "50%", left: "70%", title: "Termorregulación Floral", text: "La flor mantiene una temperatura constante de 30-35°C mediante respiración celular mitocondrial, atrayendo insectos polinizadores en noches frías." },
      { top: "90%", left: "50%", title: "Aerenquima en Rizoma", text: "Tejido de aireación con grandes lagunas celulares que transporta oxígeno gaseoso a las raíces sumergidas en lodos profundos anóxicos." }
    ]
  }
};

// --- ATLAS ANATÓMICO INTERACTIVO: DATABASE DE ILUSTRACIONES (3 MODELOS AVANZADOS) ---
const ATLAS_DB = {
  ill1: {
    title: "Ilustración 1: Anatomía y Fisiología Vegetal Avanzada",
    svg: `
      <svg viewBox="0 0 800 500" class="w-full h-full text-slate-800 select-none">
        <!-- Background -->
        <rect width="800" height="500" rx="12" fill="#fafbfb" stroke="#e2e8f0" stroke-width="2"/>
        
        <!-- Grid Dividers -->
        <line x1="400" y1="0" x2="400" y2="500" stroke="#cbd5e1" stroke-dasharray="6,4" stroke-width="2"/>
        <line x1="0" y1="250" x2="800" y2="250" stroke="#cbd5e1" stroke-dasharray="6,4" stroke-width="2"/>
        
        <!-- Label Headers -->
        <text x="20" y="30" font-family="Outfit" font-size="14" font-weight="bold" fill="#047857">1. La Célula Vegetal (Detalle Funcional)</text>
        <text x="420" y="30" font-family="Outfit" font-size="14" font-weight="bold" fill="#047857">2. Estructura del Tronco (Tejidos)</text>
        <text x="20" y="280" font-family="Outfit" font-size="14" font-weight="bold" fill="#047857">3. Órganos: Raíz, Hoja, Flor, Fruto</text>
        <text x="420" y="280" font-family="Outfit" font-size="14" font-weight="bold" fill="#047857">4. Yemas (Análisis de Desarrollo)</text>

        <!-- Quadrant 1: Cell -->
        <g transform="translate(10, 20)">
          <!-- Hexagonal cell wall -->
          <polygon points="120,80 180,60 260,80 280,140 220,190 140,170" fill="#f0fdf4" stroke="#15803d" stroke-width="6"/>
          <polygon points="122,82 178,63 258,82 277,138 219,187 142,168" fill="none" stroke="#86efac" stroke-width="3"/>
          <!-- Vacuole -->
          <path d="M 150 110 C 160 90 200 90 220 110 C 240 130 220 170 180 160 C 150 150 140 130 150 110 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" opacity="0.8"/>
          <text x="175" y="135" font-family="Inter" font-size="10" fill="#0369a1">Vacuola</text>
          <!-- Chloroplasts -->
          <ellipse cx="140" cy="90" rx="15" ry="8" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
          <ellipse cx="240" cy="110" rx="14" ry="7" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
          <ellipse cx="200" cy="170" rx="16" ry="8" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
          <!-- Nucleus -->
          <circle cx="210" cy="85" r="14" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.5"/>
          <circle cx="210" cy="85" r="5" fill="#7c3aed"/>
        </g>

        <!-- Quadrant 2: Trunk -->
        <g transform="translate(420, 20)">
          <!-- Wood stump 3D effect -->
          <!-- Top ellipse -->
          <ellipse cx="180" cy="140" rx="110" ry="50" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>
          <!-- Concentric rings -->
          <ellipse cx="180" cy="140" rx="90" ry="41" fill="none" stroke="#d97706" stroke-width="2"/>
          <ellipse cx="180" cy="140" rx="70" ry="32" fill="none" stroke="#d97706" stroke-width="1.5"/>
          <ellipse cx="180" cy="140" rx="50" ry="23" fill="none" stroke="#d97706" stroke-width="1"/>
          <ellipse cx="180" cy="140" rx="30" ry="14" fill="none" stroke="#d97706" stroke-width="1"/>
          <!-- Side cylinder -->
          <path d="M 70 140 L 70 190 C 70 215 290 215 290 190 L 290 140" fill="none" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <path d="M 70 140 C 70 165 290 165 290 140" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="4,2"/>
          
          <!-- Zoom circles for xylem & phloem -->
          <circle cx="95" cy="70" r="28" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Xylem detail (vessel elements with arrows up) -->
          <line x1="85" y1="85" x2="85" y2="55" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <line x1="95" y1="85" x2="95" y2="55" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <line x1="105" y1="85" x2="105" y2="55" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
          <path d="M 81 65 L 85 55 L 89 65 M 91 65 L 95 55 L 99 65 M 101 65 L 105 55 L 109 65" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>
          <text x="82" y="93" font-family="Inter" font-size="7" font-weight="bold" fill="#0284c7">XILEMA</text>
          
          <circle cx="265" cy="70" r="28" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Phloem detail (sieve tubes with arrows down) -->
          <line x1="255" y1="55" x2="255" y2="85" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
          <line x1="265" y1="55" x2="265" y2="85" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
          <line x1="275" y1="55" x2="275" y2="85" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
          <path d="M 251 75 L 255 85 L 259 75 M 261 75 L 265 85 L 269 75 M 271 75 L 275 85 L 279 75" fill="none" stroke="#ea580c" stroke-width="2" stroke-linecap="round"/>
          <text x="252" y="93" font-family="Inter" font-size="7" font-weight="bold" fill="#ea580c">FLOEMA</text>
        </g>

        <!-- Quadrant 3: Organs -->
        <g transform="translate(10, 270)">
          <!-- Leaf Section -->
          <g transform="translate(10, 20)">
            <rect width="70" height="40" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
            <line x1="0" y1="8" x2="70" y2="8" stroke="#16a34a" stroke-width="1.5"/>
            <!-- Palisade layer -->
            <rect x="5" y="11" width="10" height="18" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
            <rect x="18" y="11" width="10" height="18" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
            <rect x="31" y="11" width="10" height="18" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
            <rect x="44" y="11" width="10" height="18" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
            <text x="22" y="38" font-family="Inter" font-size="8" font-weight="bold" fill="#15803d">HOJA</text>
          </g>

          <!-- Root Section -->
          <g transform="translate(110, 10)">
            <path d="M 130 10 Q 130 50 120 80 Q 130 90 135 100" fill="none" stroke="#78350f" stroke-width="3"/>
            <!-- Root hairs -->
            <path d="M 127 30 L 115 28 M 128 45 L 112 43 M 129 60 L 110 58" stroke="#9a3412" stroke-width="1"/>
            <path d="M 131 25 L 143 23 M 129 40 L 145 38 M 126 55 L 142 53" stroke="#9a3412" stroke-width="1"/>
            <!-- Root cap (Cofia) -->
            <path d="M 120 80 Q 123 93 120 100 Q 115 90 120 80" fill="#ca8a04" stroke="#854d0e" stroke-width="1"/>
            <text x="108" y="112" font-family="Inter" font-size="8" font-weight="bold" fill="#78350f">RAÍZ</text>
          </g>

          <!-- Flower -->
          <g transform="translate(200, 15)">
            <!-- Stem -->
            <line x1="40" y1="60" x2="40" y2="90" stroke="#16a34a" stroke-width="3"/>
            <!-- Petals -->
            <path d="M 40 50 C 15 35 15 15 40 30 C 65 15 65 35 40 50" fill="#fda4af" stroke="#db2777" stroke-width="1.5"/>
            <path d="M 40 50 C 15 65 15 85 40 70 C 65 85 65 65 40 50" fill="#fda4af" stroke="#db2777" stroke-width="1.5"/>
            <!-- Pistil (Ovary) -->
            <ellipse cx="40" cy="50" rx="8" ry="14" fill="#a7f3d0" stroke="#059669" stroke-width="1.5"/>
            <!-- Stamens -->
            <path d="M 32 50 Q 25 35 28 30" fill="none" stroke="#ca8a04" stroke-width="1.5"/>
            <circle cx="28" cy="30" r="2.5" fill="#eab308"/>
            <path d="M 48 50 Q 55 35 52 30" fill="none" stroke="#ca8a04" stroke-width="1.5"/>
            <circle cx="52" cy="30" r="2.5" fill="#eab308"/>
            <text x="25" y="105" font-family="Inter" font-size="8" font-weight="bold" fill="#be185d">FLOR</text>
          </g>

          <!-- Tomato Fruit (Exo, Meso, Endo) -->
          <g transform="translate(295, 20)">
            <!-- Tomato shape cross-section -->
            <circle cx="40" cy="40" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
            <circle cx="40" cy="40" r="34" fill="#fee2e2"/>
            <!-- Inner chambers -->
            <path d="M 40 15 C 20 20 20 35 25 40 C 20 45 20 60 40 65 C 60 60 60 45 55 40 C 60 35 60 20 40 15 Z" fill="#ef4444" opacity="0.8"/>
            <!-- Seeds -->
            <circle cx="26" cy="28" r="2" fill="#facc15"/>
            <circle cx="54" cy="28" r="2" fill="#facc15"/>
            <circle cx="28" cy="52" r="2" fill="#facc15"/>
            <circle cx="52" cy="52" r="2" fill="#facc15"/>
            <text x="23" y="100" font-family="Inter" font-size="8" font-weight="bold" fill="#991b1b">FRUTO</text>
          </g>
        </g>

        <!-- Quadrant 4: Buds -->
        <g transform="translate(420, 270)">
          <!-- Wood Bud (left) -->
          <g transform="translate(40, 10)">
            <!-- branch -->
            <path d="M 10 90 L 50 90 L 50 110 L 10 110" fill="#78350f"/>
            <!-- bud scales shape -->
            <path d="M 40 90 Q 60 40 50 10 Q 30 50 40 90" fill="#a16207" stroke="#713f12" stroke-width="2"/>
            <!-- interior green leaves preformed -->
            <path d="M 42 70 Q 52 48 45 25 Q 38 48 42 70" fill="#4ade80" stroke="#15803d" stroke-dasharray="2,2"/>
            <text x="15" y="115" font-family="Inter" font-size="8" font-weight="bold" fill="#713f12">Yema de Madera</text>
          </g>

          <!-- Floral Bud (right) -->
          <g transform="translate(190, 10)">
            <!-- branch -->
            <path d="M 10 90 L 50 90 L 50 110 L 10 110" fill="#78350f"/>
            <!-- bud scales shape (broader, rounded) -->
            <path d="M 30 90 C 0 65 15 20 30 10 C 45 20 60 65 30 90" fill="#a16207" stroke="#713f12" stroke-width="2"/>
            <!-- interior flower preformed pink -->
            <path d="M 30 75 C 18 55 22 35 30 20 C 38 35 42 55 30 75" fill="#f472b6" stroke="#be185d" stroke-dasharray="2,2"/>
            <text x="5" y="115" font-family="Inter" font-size="8" font-weight="bold" fill="#713f12">Yema Floral</text>
          </g>
        </g>
      </svg>
    `,
    hotspots: [
      { id: "cel_pared", top: "26%", left: "19%", category: "Célula Vegetal", name: "Pared Celular (Fuerza Estructural)", scientific: "Murus cellulae", definition: "Estructura rígida extracelular compuesta principalmente por microfibrillas de celulosa embebidas en una matriz de hemicelulosa, pectina y, en tejidos de soporte maduros, lignina.", function: "Proporciona soporte mecánico, mantiene la forma celular, protege contra patógenos y resiste la enorme presión hidrostática interna (presión de turgencia), evitando la lisis osmótica celular." },
      { id: "cel_cloroplasto", top: "33%", left: "31%", category: "Célula Vegetal", name: "Cloroplastos (Motores de Síntesis)", scientific: "Chloroplastus", definition: "Plástido especializado de doble membrana que contiene su propio genoma y un sistema membranoso interno de sacos aplanados denominados tilacoides apilados en grana.", function: "Lugar donde se lleva a cabo la fotosíntesis. La fase luminosa ocurre en las membranas tilacoidales (absorción de luz por clorofila y producción de ATP y NADPH), y la fase oscura o Ciclo de Calvin ocurre en el estroma (fijación de CO₂ en carbohidratos)." },
      { id: "cel_vacuola", top: "35%", left: "22%", category: "Célula Vegetal", name: "Vacuola Central (Turgencia y Almacén)", scientific: "Vacuola", definition: "Orgánulo celular de gran volumen (puede ocupar hasta el 90% del espacio celular) limitado por una membrana selectiva denominada tonoplasto.", function: "Almacena agua, sales minerales, proteínas de reserva, pigmentos hidrosolubles (antocianinas) y metabolitos de defensa. Es la responsable de generar la presión osmótica que empuja al citoplasma contra la pared celular (turgencia), vital para sostener erguidas a las plantas no leñosas." },
      { id: "tron_xilema", top: "14%", left: "62%", category: "Tejidos del Tronco", name: "Xilema (Transporte de Savia Bruta)", scientific: "Xylem", definition: "Tejido conductor complejo constituido por células conductoras muertas en su madurez funcional (traqueidas y elementos de vaso) con gruesas paredes secundarias lignificadas.", function: "Se encarga del transporte a larga distancia, de forma unidireccional y ascendente (desde las raíces hasta el dosel aéreo), de agua y nutrientes minerales disueltos (savia bruta), impulsado principalmente por la tensión generada por la transpiración en las hojas." },
      { id: "tron_cambium", top: "28%", left: "72%", category: "Tejidos del Tronco", name: "Cambium Vascular (Meristemo Secundario)", scientific: "Cambium vasculare", definition: "Capa cilíndrica microscópica de células meristemáticas (embrionarias) altamente activas dispuesta lateralmente en tallos y raíces de plantas leñosas.", function: "Es el tejido responsable del crecimiento secundario en grosor del árbol. Realiza divisiones celulares periclinales continuas para generar xilema secundario (madera) hacia el interior del tronco y floema secundario (líber) hacia el exterior." },
      { id: "tron_floema", top: "14%", left: "83%", category: "Tejidos del Tronco", name: "Floema (Distribución de Savia Elaborada)", scientific: "Phloem", definition: "Tejido conductor vivo constituido por elementos de tubo criboso (células sin núcleo ni orgánulos mayores al madurar) íntimamente acoplados a células acompañantes o anexas nucleadas.", function: "Conduce de manera bidireccional los productos solubles de la fotosíntesis (savia elaborada rica en sacarosa, aminoácidos y hormonas) desde los órganos fuente fotosintéticos (hojas) hacia los órganos sumidero de consumo o almacenamiento (raíces, flores, frutos y yemas)." },
      { id: "org_hoja", top: "62%", left: "7%", category: "Órganos Vegetativos", name: "Hoja (Centro de Intercambio Gaseoso)", scientific: "Folium", definition: "Órgano lateral de crecimiento limitado, generalmente plano y verde, altamente optimizado para interceptar la radiación solar. Consta de cutícula, epidermis (con estomas) y mesófilo (empalizada y esponjoso).", function: "Es el principal órgano fotosintético de la planta y el centro de regulación transpiratoria. Sus estomas en la epidermis controlan de forma dinámica la entrada de CO₂ indispensable para la fotosíntesis a cambio de la liberación regulada de vapor de agua (control hídrico)." },
      { id: "org_raiz", top: "72%", left: "16%", category: "Órganos Vegetativos", name: "Raíz y Cofia (Anclaje y Absorción)", scientific: "Radix", definition: "Órgano vegetativo subterráneo con geotropismo positivo. Presenta pelos absorbentes microscópicos epidérmicos y una cubierta terminal protectora en el ápice denominada cofia o caliptra (Root cap zone).", function: "La raíz ancla físicamente la planta al sustrato y absorbe activamente agua y solutos minerales. La cofia o caliptra protege el delicado meristemo apical contra la fricción del suelo durante el crecimiento longitudinal, segregando mucílagos lubricantes." },
      { id: "org_flor", top: "63%", left: "29%", category: "Órganos Reproductores", name: "Flor (Aparato Reproductivo)", scientific: "Flos", definition: "Brote o rama modificada de crecimiento limitado que porta las hojas reproductivas especializadas: sépalos, pétalos, estambres (andróceo) y pistilo (gineceo).", function: "Facilita la reproducción sexual. Los estambres producen polen (gametófitos masculinos) y el pistilo alberga los óvulos en el ovario. Tras la polinización y la fecundación, los óvulos formarán semillas y el ovario se transformará en el fruto." },
      { id: "org_fruto", top: "65%", left: "41%", category: "Órganos Reproductores", name: "Fruto (Protección y Dispersión)", scientific: "Fructus", definition: "Órgano derivado de la maduración de las paredes del ovario de la flor tras la fecundación. Estructurado en tres capas concéntricas: exocarpio (piel), mesocarpio (pulpa) y endocarpio (protección seminal).", function: "Protege de forma mecánica a las semillas en desarrollo contra la desecación y patógenos, y promueve activamente su dispersión posterior mediante la atracción de animales frugívoros (endozoocoria) o adaptaciones de viento." },
      { id: "yem_madera", top: "62%", left: "57%", category: "Análisis de Yemas", name: "Yema de Madera (Crecimiento Vegetativo)", scientific: "Gemma vegetativa", definition: "Brote embrionario latente cubierto por escamas protectoras coriáceas (perulas) que contiene un meristemo apical caulinar y primordios foliares jóvenes.", function: "Tiene como destino biológico exclusivo el alargamiento longitudinal del tallo principal o la formación de ramas laterales cubiertas de hojas nuevas, impulsando el crecimiento vegetativo volumétrico de la planta." },
      { id: "yem_floral", top: "62%", left: "75%", category: "Análisis de Yemas", name: "Yema Floral (Potencial Reproductivo)", scientific: "Gemma florifera", definition: "Brote embrionario robusto y redondeado que alberga en su interior primordios de flores preformadas en miniatura (sépalos, pétalos, estambres, pistilos) protegidos bajo brácteas coriáceas.", function: "Su destino biológico es la inducción de la floración y fructificación. No produce ramas ni follaje vegetativo corriente; en su lugar, se abre en inflorescencias que inician el ciclo reproductivo anual." }
    ]
  },
  ill2: {
    title: "Ilustración 2: Tipos de Raíces de Árboles y sus Asociaciones Microbianas",
    svg: `
      <svg viewBox="0 0 800 500" class="w-full h-full text-slate-800 select-none">
        <!-- Background -->
        <rect width="800" height="500" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
        
        <!-- Ground Line divider (Suelo) -->
        <rect x="0" y="240" width="800" height="260" fill="#efe5d9"/>
        <line x1="0" y1="240" x2="800" y2="240" stroke="#7c2d12" stroke-width="4"/>
        
        <!-- Stylized Tree -->
        <!-- Canopy (Copa verde) -->
        <path d="M 80 180 C 40 180 30 110 70 80 C 60 40 110 20 150 50 C 180 20 240 30 230 70 C 270 90 260 160 220 170 C 240 200 180 220 150 190 C 120 220 70 210 80 180 Z" fill="#15803d" stroke="#14532d" stroke-width="3" opacity="0.9"/>
        <!-- Trunk leñoso -->
        <path d="M 135 240 L 142 160 L 158 160 L 165 240 Z" fill="#78350f" stroke="#451a03" stroke-width="2"/>

        <!-- Underground Root System -->
        <!-- Raíz Principal (Pivotante profunda) -->
        <path d="M 150 240 C 150 290 145 350 148 470" fill="none" stroke="#7c2d12" stroke-width="8" stroke-linecap="round"/>
        <!-- Raíces Secundarias (Laterales superficiales) -->
        <path d="M 150 250 C 90 260 60 280 20 320" fill="none" stroke="#7c2d12" stroke-width="5" stroke-linecap="round"/>
        <path d="M 150 260 C 210 270 250 290 320 330" fill="none" stroke="#7c2d12" stroke-width="5" stroke-linecap="round"/>
        <path d="M 148 310 C 95 330 70 360 35 410" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>
        <path d="M 149 340 C 190 365 230 400 270 450" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>

        <!-- Magnified Callout circle 1: Mycorrhizae -->
        <circle cx="560" cy="130" r="75" fill="#fafaf9" stroke="#0284c7" stroke-width="3"/>
        <path d="M 310 325 C 400 290 440 200 495 160" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,4"/>
        <text x="500" y="75" font-family="Outfit" font-size="11" font-weight="bold" fill="#0369a1">A. MICORRIZAS (Simbiosis Hongo-Raíz)</text>
        <!-- Root section in callout -->
        <path d="M 500 135 Q 560 130 620 125" fill="none" stroke="#a16207" stroke-width="12" stroke-linecap="round"/>
        <!-- Fungal mantle and hyphae (Micelio externo) -->
        <path d="M 495 136 C 530 110 560 150 590 115 C 610 140 625 120 635 125" fill="none" stroke="#cbd5e1" stroke-width="2"/>
        <!-- External mycelium exploring soil -->
        <path d="M 530 134 Q 520 100 505 90 M 560 130 Q 570 170 580 190 M 585 126 Q 610 95 625 80" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M 545 132 Q 565 95 550 75 M 510 135 Q 490 150 495 180" fill="none" stroke="#94a3b8" stroke-width="1.5"/>

        <!-- Magnified Callout circle 2: Associated Bacteria -->
        <circle cx="560" cy="350" r="75" fill="#fafaf9" stroke="#10b981" stroke-width="3"/>
        <path d="M 215 400 C 310 420 400 410 495 380" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4,4"/>
        <text x="500" y="295" font-family="Outfit" font-size="11" font-weight="bold" fill="#047857">B. BACTERIAS ASOCIADAS (Rizoplano)</text>
        <!-- Root section in callout with nodules -->
        <path d="M 500 350 Q 560 350 620 350" fill="none" stroke="#059669" stroke-width="10" stroke-linecap="round"/>
        <!-- Bacterial nodules / PGPR colonies -->
        <circle cx="525" cy="345" r="4" fill="#6ee7b7" stroke="#047857" stroke-width="1"/>
        <circle cx="545" cy="355" r="5" fill="#6ee7b7" stroke="#047857" stroke-width="1"/>
        <circle cx="565" cy="346" r="4" fill="#6ee7b7" stroke="#047857" stroke-width="1"/>
        <circle cx="590" cy="354" r="5" fill="#6ee7b7" stroke="#047857" stroke-width="1"/>
        <!-- Tiny free-living bacteria in rhizoplane -->
        <ellipse cx="515" cy="320" rx="3" ry="1.5" fill="#34d399" transform="rotate(30, 515, 320)"/>
        <ellipse cx="550" cy="325" rx="3" ry="1.5" fill="#34d399"/>
        <ellipse cx="585" cy="320" rx="3" ry="1.5" fill="#34d399" transform="rotate(-40, 585, 320)"/>
        <ellipse cx="535" cy="380" rx="3" ry="1.5" fill="#34d399" transform="rotate(15, 535, 380)"/>
        <ellipse cx="575" cy="382" rx="3" ry="1.5" fill="#34d399"/>

        <!-- Labels on layout -->
        <text x="30" y="225" font-family="Inter" font-size="11" font-weight="bold" fill="#14532d">ZONA COPA (Fotosíntesis activa)</text>
        <text x="30" y="265" font-family="Inter" font-size="11" font-weight="bold" fill="#78350f">ZONA SUELO (Sustrato de Enraizamiento)</text>
      </svg>
    `,
    hotspots: [
      { id: "rad_principal", top: "72%", left: "19%", category: "Sistema Radicular", name: "Raíz Principal (Anclaje y Profundidad)", scientific: "Radix primaria", definition: "Eje radicular central preponderante que se origina directamente a partir de la radícula del embrión de la semilla, hundiéndose verticalmente en el sustrato.", function: "Penetra profundamente en las capas inferiores del suelo para dotar al árbol de un sólido anclaje mecánico contra vientos fuertes y acceder a mantos acuíferos subterráneos permanentes durante sequías extremas." },
      { id: "rad_secundaria", top: "58%", left: "12%", category: "Sistema Radicular", name: "Raíces Secundarias (Exploración Horizontal)", scientific: "Radices secundariae", definition: "Ramificaciones laterales endógenas que brotan a partir del periciclo de la raíz principal y se extienden horizontal o radialmente.", function: "Exploran de manera extensiva las capas superiores y más fértiles del suelo (que concentran la mayor cantidad de materia orgánica en descomposición y oxígeno disuelto) para maximizar la colecta de agua de lluvia reciente." },
      { id: "rad_hairs", top: "78%", left: "32%", category: "Sistema Radicular", name: "Raicillas y Pelos Absorbentes", scientific: "Pili radicales", definition: "Pequeñas raíces terciarias cubiertas de extensiones tubulares microscópicas de las células de la epidermis radicular.", function: "Incrementan drásticamente (hasta 400 veces) la superficie de contacto útil entre la raíz y la solución del suelo, facilitando la absorción masiva de agua por ósmosis y iones minerales por transporte activo." },
      { id: "rad_mico", top: "26%", left: "70%", category: "Asociaciones Simbióticas", name: "Micorrizas (Simbiosis Fúngica Beneficiosa)", scientific: "Mycorrhiza", definition: "Asociación mutualista de carácter íntimo entre las hifas de ciertos hongos del suelo y las células de las raíces finas del árbol.", function: "El hongo despliega una inmensa red de filamentos microscópicos (micelio externo explorador) que capta Fósforo (P), Nitrógeno (N) y micronutrientes de microporos inaccesibles para la raíz, cediéndolos al árbol. A cambio, el árbol transfiere carbohidratos solubles generados en la fotosíntesis." },
      { id: "rad_bacter", top: "70%", left: "70%", category: "Asociaciones Simbióticas", name: "Bacterias Asociadas y PGPR", scientific: "Rhizobacteria", definition: "Colonias de bacterias fijadoras de nitrógeno (ej. Rhizobium) y bacterias promotoras del crecimiento vegetal (PGPR) asentadas en el rizoplano.", function: "Fijan el nitrógeno gaseoso inerte del aire del suelo (N₂) convirtiéndolo en amonio asimilable por la planta. Además, las bacterias PGPR sintetizan fitohormonas (como auxinas estimulantes de raíces) y solubilizan minerales bloqueados del suelo." }
    ]
  },
  ill3: {
    title: "Ilustración 3: Yemas Vegetativas y Yemas de Flor (Diferencias)",
    svg: `
      <svg viewBox="0 0 800 500" class="w-full h-full text-slate-800 select-none">
        <!-- Background -->
        <rect width="800" height="500" rx="12" fill="#fafbfb" stroke="#e2e8f0" stroke-width="2"/>
        
        <!-- Center line vertical -->
        <line x1="400" y1="40" x2="400" y2="460" stroke="#e2e8f0" stroke-width="2"/>
        
        <!-- Left Side: Yema Vegetativa -->
        <g transform="translate(40, 20)">
          <text x="20" y="30" font-family="Outfit" font-size="16" font-weight="bold" fill="#047857">A. YEMA VEGETATIVA (Brote de Hojas)</text>
          
          <!-- Outer slender bud drawing -->
          <g transform="translate(40, 60)">
            <!-- Branch segment -->
            <path d="M 0 300 Q 120 280 120 320" fill="none" stroke="#78350f" stroke-width="12" stroke-linecap="round"/>
            <path d="M 80 295 L 100 200" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
            
            <!-- Slender pointed bud scales (escamas protectoras) -->
            <path d="M 85 200 Q 65 100 100 40 Q 135 110 115 200 Z" fill="#b45309" stroke="#78350f" stroke-width="3"/>
            <path d="M 90 200 Q 80 120 100 70 Q 120 120 110 200" fill="#a16207" stroke="#78350f" stroke-width="2"/>
            
            <!-- Interior cross section overlay (visible as cutaway) -->
            <path d="M 92 180 Q 85 130 100 90 Q 115 130 108 180 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <!-- Preformed leaves (primordios foliares) -->
            <path d="M 95 160 Q 90 120 98 105" fill="none" stroke="#15803d" stroke-width="2"/>
            <path d="M 105 160 Q 110 120 102 105" fill="none" stroke="#15803d" stroke-width="2"/>
            <!-- Apical meristem (meristemo apical caulinar) -->
            <ellipse cx="100" cy="170" rx="5" ry="8" fill="#4ade80" stroke="#15803d" stroke-width="1"/>
            
            <!-- Bullet descriptors -->
            <text x="160" y="60" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">1. FORMA: Puntiaguda / Esbelta</text>
            <text x="160" y="100" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">2. CONTENIDO: Primordios foliares</text>
            <text x="160" y="140" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">3. DESTINO: Tallos, ramas y hojas</text>
            <text x="160" y="180" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">4. TAMAÑO: Pequeño y estrecho</text>
          </g>
        </g>
        
        <!-- Right Side: Yema de Flor -->
        <g transform="translate(420, 20)">
          <text x="20" y="30" font-family="Outfit" font-size="16" font-weight="bold" fill="#047857">B. YEMA DE FLOR (Yema Frutal/Floral)</text>
          
          <!-- Outer robust rounded bud drawing -->
          <g transform="translate(40, 60)">
            <!-- Branch segment -->
            <path d="M 0 300 Q 120 280 120 320" fill="none" stroke="#78350f" stroke-width="12" stroke-linecap="round"/>
            <path d="M 80 295 L 100 200" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
            
            <!-- Robust rounded bud scales -->
            <path d="M 70 200 C 45 150 55 60 100 30 C 145 60 155 150 130 200 Z" fill="#b45309" stroke="#78350f" stroke-width="3"/>
            <path d="M 80 200 C 65 160 70 90 100 55 C 130 90 135 160 120 200" fill="#a16207" stroke="#78350f" stroke-width="2"/>
            
            <!-- Interior cross section overlay (pinkish floral primordia) -->
            <path d="M 85 180 C 75 140 80 90 100 70 C 120 90 125 140 115 180 Z" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
            <!-- Preformed miniature flower elements (pistil, stamens) -->
            <ellipse cx="100" cy="150" rx="8" ry="15" fill="#f472b6" stroke="#db2777" stroke-width="1.5"/>
            <!-- Stamens preformed -->
            <circle cx="88" cy="130" r="3" fill="#fbbf24"/>
            <circle cx="112" cy="130" r="3" fill="#fbbf24"/>
            <!-- Sepals -->
            <path d="M 78 175 Q 85 130 90 160" fill="none" stroke="#be185d" stroke-width="1.5"/>
            <path d="M 122 175 Q 115 130 110 160" fill="none" stroke="#be185d" stroke-width="1.5"/>
            
            <!-- Bullet descriptors -->
            <text x="160" y="60" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">1. FORMA: Redondeada / Turgente</text>
            <text x="160" y="100" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">2. CONTENIDO: Primordios florales</text>
            <text x="160" y="140" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">3. DESTINO: Flores y frutos</text>
            <text x="160" y="180" font-family="Inter" font-size="10" font-weight="bold" fill="#713f12">4. TAMAÑO: Grande y voluminosa</text>
          </g>
        </g>
      </svg>
    `,
    hotspots: [
      { id: "yemv_forma", top: "25%", left: "11%", category: "Yema Vegetativa", name: "Forma Puntiaguda (Penetración Cónica)", scientific: "Slender-pointed shape", definition: "Estructura exterior notablemente esbelta, delgada, cónica y con un ápice aguzado o puntiagudo que le facilita romper la latencia invernal.", function: "Su diseño minimiza la resistencia al crecimiento lineal hacia el exterior, permitiendo un brote aerodinámico rápido del vástago principal una vez que llega la primavera." },
      { id: "yemv_contenido", top: "45%", left: "16%", category: "Yema Vegetativa", name: "Primordios Foliares e Internodos", scientific: "Primordia foliorum", definition: "Hojas embrionarias diminutas preformadas en miniatura densamente imbricadas que rodean y abrigan al meristemo apical caulinar.", function: "Estas pre-hojas se expandirán velozmente por hidratación celular una vez rota la latencia, iniciando de inmediato la fotosíntesis en la nueva temporada." },
      { id: "yemv_destino", top: "35%", left: "33%", category: "Yema Vegetativa", name: "Destino: Ramificación y Crecimiento", scientific: "Destinus vegetativus", definition: "Orientación de desarrollo meristemático determinado a generar tejidos somáticos u órganos vegetativos ordinarios de soporte físico.", function: "Produce el crecimiento en altura del árbol (tallo principal), nuevos brotes laterales (ramas secundarias) y la totalidad del follaje fotosintético." },
      { id: "yemf_forma", top: "25%", left: "61%", category: "Yema de Flor", name: "Forma Redondeada (Turgencia Ovoide)", scientific: "Robust-rounded shape", definition: "Estructura exterior abultada, ovoide, ancha y marcadamente turgente con escamas de color oscuro firmemente apretadas.", function: "Esta turgencia y amplitud se debe a la presencia de múltiples primordios florales de gran volumen en su interior, que requieren mayor espacio físico." },
      { id: "yemf_contenido", top: "42%", left: "64%", category: "Yema de Flor", name: "Primordios Florales Completos", scientific: "Primordia florum", definition: "Estructuras complejas que prefiguran las piezas de la flor en miniatura: sépalos, pétalos, filamentos de estambres y pistilo rudimentario.", function: "Permite que la flor emerja completamente formada en una ventana temporal muy estrecha al inicio de la primavera, asegurando la polinización temprana." },
      { id: "yemf_destino", top: "35%", left: "81%", category: "Yema de Flor", name: "Destino: Reproducción y Semillas", scientific: "Destinus reproductivus", definition: "Destino genéticamente preprogramado para guiar la transición de la fase vegetativa a la fase reproductiva de la planta.", function: "Da origen exclusivo a flores fértiles y posteriormente a frutos carnosos o secos que albergarán, alimentarán y dispersarán a las semillas resultantes." }
    ]
  }
};

// --- TRIVIA BOTÁNICA: BANCO DE PREGUNTAS (EXACTAMENTE 30 PREGUNTAS ACADÉMICAS) ---
const TRIVIA_QUESTIONS = [
  {
    question: "¿Qué tejido vegetal se encarga principalmente del transporte de agua y sales minerales desde la raíz hasta las hojas?",
    options: [
      "El Floema",
      "El Xilema",
      "El Parénquima",
      "La Epidermis"
    ],
    correctIndex: 1,
    explanation: "El xilema conduce la savia bruta (agua y minerales disueltos) de forma unidireccional ascendente gracias a la tensión generada por la transpiración foliar."
  },
  {
    question: "¿Cuál de las siguientes divisiones vegetales carece por completo de vasos conductores verdaderos (plantas no vasculares)?",
    options: [
      "Gimnospermas",
      "Pteridófitas",
      "Briófitas",
      "Angiospermas"
    ],
    correctIndex: 2,
    explanation: "Las briófitas (como los musgos) no tienen xilema ni floema verdaderos. El transporte hídrico se realiza célula a célula por ósmosis y capilaridad externa."
  },
  {
    question: "¿Cuál es la ecuación química balanceada correcta que resume la fotosíntesis oxigénica?",
    options: [
      "6 CO2 + 6 H2O + Luz ➔ C6H12O6 + 6 O2",
      "CO2 + H2O + Luz ➔ CH2O + O2",
      "C6H12O6 + 6 O2 ➔ 6 CO2 + 6 H2O + Energía",
      "6 CO2 + 12 H2O ➔ C6H12O6 + 6 O2 + 6 H2O"
    ],
    correctIndex: 0,
    explanation: "Se requieren seis moléculas de dióxido de carbono y seis moléculas de agua junto a energía lumínica para sintetizar una molécula de glucosa y liberar seis moléculas de oxígeno."
  },
  {
    question: "¿Cuál de las siguientes características morfológicas diferencia a las Gimnospermas de las Angiospermas?",
    options: [
      "Las Gimnospermas se reproducen por esporas y no por semillas.",
      "Las Gimnospermas presentan semillas desnudas, es decir, sin estar protegidas dentro de un fruto u ovario.",
      "Las Gimnospermas no realizan fotosíntesis durante el invierno boreal.",
      "Las Gimnospermas carecen de raíces verdaderas."
    ],
    correctIndex: 1,
    explanation: "Gimnosperma significa literalmente 'semilla desnuda'. Sus óvulos y semillas se desarrollan expuestos sobre escamas de conos (piñas) sin el abrigo de un ovario transformado en fruto."
  },
  {
    question: "¿Qué son los estomas y cuál es su principal función en las plantas terrestres?",
    options: [
      "Órganos de anclaje para trepar en paredes leñosas.",
      "Canales de savia elaborada ricos en carbohidratos.",
      "Poros ajustables en la epidermis foliar que regulan el intercambio gaseoso (CO2/O2) y la transpiración de vapor de agua.",
      "Células fotosintéticas exclusivas de las raíces aéreas de orquídeas."
    ],
    correctIndex: 2,
    explanation: "Los estomas constan de dos células oclusivas que se abren o cierran para permitir la entrada de dióxido de carbono para la fotosíntesis a cambio de la salida inevitable de agua."
  },
  {
    question: "El Ginkgo biloba es clasificado a menudo como un 'fósil viviente'. ¿A qué gran grupo de plantas pertenece?",
    options: [
      "Gimnospermas",
      "Angiospermas Monocotiledóneas",
      "Pteridófitas con esporas",
      "Líquenes simbióticos"
    ],
    correctIndex: 0,
    explanation: "Aunque posee hojas anchas en forma de abanico parecidas a las de las angiospermas, el Ginkgo es filogenéticamente una Gimnosperma con semillas expuestas y fecundación mediante espermatozoides móviles."
  },
  {
    question: "¿En qué orgánulo celular de las células de parénquima foliar ocurre la fase luminosa de la fotosíntesis?",
    options: [
      "En el Citoplasma celular",
      "En las Mitocondrias",
      "En la membrana del Tilacoide dentro de los Cloroplastos",
      "En los Vacuolos de látex"
    ],
    correctIndex: 2,
    explanation: "La fase luminosa (absorción de luz por clorofila y fotólisis del agua) ocurre en los tilacoides de los cloroplastos, mientras que el ciclo de Calvin (fase oscura) ocurre en el estroma."
  },
  {
    question: "¿Qué adaptación permite al Loto Sagrado (Nelumbo nucifera) mantener limpias sus hojas y flotar eficientemente?",
    options: [
      "Presencia de espinas urticantes en el envés de la hoja.",
      "La superhidrofobicidad (Efecto Loto) debida a una rugosidad microscópica y ceras que repelen el agua por completo.",
      "Secreción activa de jabón natural derivado de lípidos.",
      "Raíces flotantes que succionan el agua antes de que toque las hojas."
    ],
    correctIndex: 1,
    explanation: "El efecto loto es un fenómeno físico-químico donde la rugosidad nanométrica foliar impide que las gotas mojen la hoja, arrastrando las partículas de polvo al rodar libremente."
  },
  {
    question: "¿Qué característica de desarrollo embrionario define a las plantas Monocotiledóneas frente a las Dicotiledóneas?",
    options: [
      "Poseen flores de colores más brillantes.",
      "Carecen por completo de sistema vascular.",
      "Presentan un único cotiledón (hoja embrionaria) en la semilla, nervaduras paralelas en hojas y haces vasculares dispersos en el tallo.",
      "Producen esporas masculinas aladas llamadas granos de polen estériles."
    ],
    correctIndex: 2,
    explanation: "Las monocotiledóneas (como gramíneas, palmeras y orquídeas) emergen con un solo cotiledón, tienen hojas de nerviación paralela y carecen de cambium vascular típico."
  },
  {
    question: "¿Cómo se denomina la hormona vegetal que promueve la caída de las hojas en otoño y ayuda a responder al estrés hídrico cerrando estomas?",
    options: [
      "Auxina",
      "Ácido Abscísico (ABA)",
      "Giberelina",
      "Etileno"
    ],
    correctIndex: 1,
    explanation: "El ácido abscísico (ABA) es la hormona clave de respuesta a sequías, induciendo el cierre rápido de los estomas para retener humedad en tejidos críticos."
  },
  {
    question: "¿Qué estructura de la célula vegetal proporciona soporte mecánico contra la presión de turgencia y está compuesta principalmente por celulosa y lignina?",
    options: [
      "La membrana plasmática",
      "La pared celular",
      "El tonoplasto vacuolar",
      "El citoesqueleto"
    ],
    correctIndex: 1,
    explanation: "La pared celular vegetal es una matriz rígida de celulosa, hemicelulosa y en ocasiones lignina que brinda soporte estructural y evita la lisis de la célula ante presiones osmóticas de turgencia."
  },
  {
    question: "En la estructura del tronco leñoso, ¿qué capa meristemática lateral es la responsable de la formación de xilema secundario hacia el interior y floema secundario hacia el exterior?",
    options: [
      "El felógeno",
      "El córtex leñoso",
      "El cambium vascular",
      "La epidermis suberosa"
    ],
    correctIndex: 2,
    explanation: "El cambium vascular es el meristemo lateral del tronco responsable de producir madera (xilema secundario) hacia el interior de la planta y líber (floema secundario) hacia el exterior."
  },
  {
    question: "¿Qué estructura protege el meristemo apical de la raíz de la abrasión física mientras penetra a través del suelo?",
    options: [
      "Los pelos absorbentes",
      "La cofia o caliptra",
      "El córtex radicular",
      "El periciclo vascular"
    ],
    correctIndex: 1,
    explanation: "La cofia (o caliptra) es una cubierta celular en forma de dedal que protege el delicado meristemo apical radicular y secreta mucílagos lubricantes para avanzar en el suelo."
  },
  {
    question: "Con respecto a la anatomía de la hoja, ¿cómo se denomina la capa protectora externa impermeable no celular que reduce la pérdida de agua por evaporación?",
    options: [
      "La epidermis",
      "La cutícula",
      "El mesófilo",
      "El estoma"
    ],
    correctIndex: 1,
    explanation: "La cutícula es una película cerosa lipídica segregada por las células epidérmicas que impermeabiliza la superficie foliar protegiéndola contra la desecación."
  },
  {
    question: "¿Cuál es el destino de desarrollo de una yema vegetativa (yema de madera) en comparación con una yema floral?",
    options: [
      "Produce flores hermafroditas",
      "Produce raíces adventicias profundas",
      "Produce tallos, ramas y hojas nuevas",
      "Se desintegra al finalizar el invierno"
    ],
    correctIndex: 2,
    explanation: "Las yemas vegetativas o de madera contienen meristemos apicales caulinares y primordios foliares destinados al crecimiento y ramificación vegetativa de la planta."
  },
  {
    question: "¿Qué forma y aspecto exterior caracteriza a una yema floral o yema frutal frente a una yema vegetativa?",
    options: [
      "Esbelta, fina y sumamente puntiaguda",
      "Robusta, redondeada y turgente",
      "Alargada, delgada y aplanada",
      "Fibrosa, irregular y de color blanco"
    ],
    correctIndex: 1,
    explanation: "Las yemas de flor son más voluminosas, gruesas y de apariencia redondeada u ovoide (turgente) porque albergan en su interior primordios florales que ocupan más espacio."
  },
  {
    question: "¿Cuál es la función principal de la raíz principal (pivotante) en los árboles?",
    options: [
      "Fijar nitrógeno atmosférico mediante bacterias foliares",
      "Penetración profunda para proveer anclaje físico y acceso a acuíferos",
      "Fotosíntesis aérea de emergencia",
      "Dispersión de esporas de hongos simbióticos"
    ],
    correctIndex: 1,
    explanation: "La raíz principal o pivotante penetra verticalmente y con gran profundidad para asegurar la estabilidad mecánica del árbol y alcanzar fuentes de agua subterráneas estables."
  },
  {
    question: "¿Qué beneficio directo obtiene un árbol de su asociación simbiótica con hongos micorrícicos?",
    options: [
      "El hongo realiza fotosíntesis en la oscuridad",
      "Aumento drástico en la absorción de Fósforo (P) y Nitrógeno (N) gracias al micelio fúngico explorador",
      "Síntesis directa de glucosa a partir de agua gaseosa",
      "Protección de las hojas contra insectos herbívoros"
    ],
    correctIndex: 1,
    explanation: "El micelio del hongo se extiende mucho más allá de las raíces, explorando microporos para absorber fósforo, nitrógeno y agua, cediéndolos a la raíz a cambio de azúcares."
  },
  {
    question: "¿Qué tipo de microorganismo asociado al rizoplano o la rizosfera es capaz de fijar el nitrógeno atmosférico gaseoso (N₂)?",
    options: [
      "Hongos saprófitos de la madera",
      "Bacterias fijadoras de nitrógeno (ej. Rhizobium)",
      "Virus fitopatógenos foliares",
      "Algas unicelulares clorófitas"
    ],
    correctIndex: 1,
    explanation: "Ciertas bacterias benéficas como Rhizobium colonizan las raíces y poseen la enzima nitrogenasa para romper el N₂ atmosférico, convirtiéndolo en amonio asimilable por la planta."
  },
  {
    question: "¿Qué capa del fruto (ovario maduro transformado) constituye la piel exterior de una manzana o de un tomate?",
    options: [
      "El mesocarpio",
      "El endocarpio",
      "El exocarpio",
      "La placenta"
    ],
    correctIndex: 2,
    explanation: "El pericarpio se divide en tres capas: Exocarpio (piel o cubierta exterior), Mesocarpio (la pulpa carnosa intermedia) y Endocarpio (capa interna protectora de semillas)."
  },
  {
    question: "¿Qué término describe el tejido esponjoso del rizoma sumergido del loto que le permite canalizar oxígeno hacia sus raíces en lodo anaeróbico?",
    options: [
      "Parénquima clorofílico",
      "Colénquima angular",
      "Aerénquima",
      "Esclerénquima de sostén"
    ],
    correctIndex: 2,
    explanation: "El aerénquima es un tejido parenquimático especializado con amplios canales intercelulares que permite la aireación y conducción de gases en plantas acuáticas."
  },
  {
    question: "¿De qué color y textura se tornan típicamente las raíces de orquídeas al mojarse con agua de lluvia debido a la hidratación del velamen?",
    options: [
      "De marrón leñoso a negro rugoso",
      "De plateadas o blanquecinas a verde brillante",
      "De amarillas cerosas a azul cristalino",
      "Permanecen de color marrón opaco inalterable"
    ],
    correctIndex: 1,
    explanation: "El velamen es seco y blanco-plateado en reposo. Al absorber agua, se vuelve translúcido y revela los cloroplastos de la corteza radicular, tornándose verde fotosintético."
  },
  {
    question: "El papel biológico del mesófilo de empalizada (palisade mesophyll) en las hojas es:",
    options: [
      "Regular la transpiración epidérmica",
      "Optimizar la fotosíntesis al contener células alargadas densamente empaquetadas con cloroplastos",
      "Almacenar cristales de resina protectora",
      "Conducir la savia elaborada a alta presión"
    ],
    correctIndex: 1,
    explanation: "El mesófilo de empalizada consta de células cilíndricas ricas en clorofila alineadas verticalmente en el haz de la hoja para interceptar e incorporar la máxima cantidad de luz solar."
  },
  {
    question: "¿Qué define biológicamente a las yemas florales o reproductivas?",
    options: [
      "Estructuras subterráneas de almacenamiento hídrico",
      "Brotes latentes con primordios de flores listos para desarrollarse y florecer",
      "Células haploides que germinan en forma de musgo",
      "Secciones fibrosas muertas de la corteza del tronco"
    ],
    correctIndex: 1,
    explanation: "Las yemas florales contienen meristemos determinados y primordios florales (pétalos, pistilos, estambres) protegidos por escamas latentes durante la estación adversa."
  },
  {
    question: "¿Qué significa el acrónimo PGPR en la microbiología agrícola y forestal asociada a raíces?",
    options: [
      "Bacterias patógenas que pudren la raíz (Pathogenic Ground Plant Rot)",
      "Bacterias promotoras del crecimiento vegetal (Plant Growth-Promoting Rhizobacteria)",
      "Bacterias fijadoras de potasio y resina (Potassium-Glucane Promoting Rhizobacteria)",
      "Bacterias fotosintéticas rojas (Photosynthetic Green Pigment Rhizobium)"
    ],
    correctIndex: 1,
    explanation: "Las PGPR son rizobacterias que colonizan la rizosfera de forma beneficiosa, produciendo fitohormonas, solubilizando fósforo y facilitando la asimilación mineral de la planta."
  },
  {
    question: "¿De dónde deriva filogenéticamente el fruto de las plantas Angiospermas?",
    options: [
      "De la pared celular compuesta de lignina",
      "Del ovario de la flor que se hipertrofia y madura tras la fecundación",
      "De la cofia o caliptra de la raíz embrionaria",
      "De los estróbilos leñosos y piñas de coníferas"
    ],
    correctIndex: 1,
    explanation: "En angiospermas, tras la fecundación, los óvulos se transforman en semillas y el ovario que los rodea se hipertrofia y madura, transformándose en el fruto protector."
  },
  {
    question: "¿Qué células del xilema actúan como conductos huecos pero carecen de citoplasma y membranas activas al madurar?",
    options: [
      "Elementos de tubo criboso",
      "Traqueidas y elementos de vaso",
      "Células oclusivas de estomas",
      "Células hialinas del musgo"
    ],
    correctIndex: 1,
    explanation: "Las traqueidas y elementos de vaso del xilema sufren muerte celular programada al madurar, dejando paredes celulares lignificadas rígidas que actúan como microtuberías pasivas."
  },
  {
    question: "¿Cuál es el destino final de desarrollo de una yema floral en comparación con una de madera?",
    options: [
      "El alargamiento indefinido del tallo principal",
      "La formación de flores y eventualmente la reproducción a través de frutos y semillas",
      "El crecimiento de raíces adventicias aéreas",
      "La fotosíntesis fotosintética intensiva en invierno"
    ],
    correctIndex: 1,
    explanation: "El destino de una yema floral es diferenciarse en órganos reproductores (flores), posibilitando la polinización, fecundación y la posterior formación de frutos y semillas."
  },
  {
    question: "¿Qué se entiende por 'rizosfera' en la ciencia botánica?",
    options: [
      "La capa cerosa impermeable que recubre las hojas",
      "La delgada zona de suelo directamente influenciada por las secreciones de las raíces y su microbiota asociada",
      "El conjunto de células fotosintéticas del estroma",
      "El proceso de caída estacional de las hojas del árbol"
    ],
    correctIndex: 1,
    explanation: "La rizosfera es la franja de suelo que rodea la raíz activa. Está repleta de exudados radiculares que nutren y estimulan a una inmensa y beneficiosa comunidad de bacterias y hongos."
  },
  {
    question: "¿Qué capa del parénquima foliar contiene células con amplios espacios de aire para permitir la difusión de gases?",
    options: [
      "El mesófilo de empalizada",
      "El mesófilo esponjoso o lagunar",
      "La cutícula impermeable superior",
      "El xilema conductor de savia bruta"
    ],
    correctIndex: 1,
    explanation: "El mesófilo esponjoso tiene una disposición celular laxa con abundantes espacios intercelulares (lagunas) que facilitan la difusión interna de O₂, CO₂ y vapor de agua."
  },
  {
    question: "¿Qué hormona vegetal induce el cierre rápido de los estomas como respuesta celular al estrés hídrico por sequía?",
    options: [
      "Auxina",
      "Ácido Abscísico (ABA)",
      "Giberelina",
      "Etileno"
    ],
    correctIndex: 1,
    explanation: "El ácido abscísico (ABA) es la hormona clave de respuesta a sequías, induciendo el cierre rápido de los estomas para retener humedad en tejidos críticos."
  }
];

// --- SISTEMA DE CHAT: RESPUESTAS LOCALES ---
const LOCAL_BOTANY_RESPONSES = [
  {
    keywords: ["hola", "buenos dias", "buenas tardes", "saludos", "que tal", "quien eres"],
    response: "¡Hola! Soy tu Asistente Botánico Digital de Herbario. Estoy aquí para resolver tus dudas sobre la clasificación botánica (briófitas, helechos, gimnospermas, angiospermas), la fisiología vegetal (fotosíntesis, transporte de xilema y floema), o guiarte en el uso del Herbario e interactuar con el Simulador de Fotosíntesis en tiempo real. ¿Qué te gustaría explorar hoy?"
  },
  {
    keywords: ["fotosintesis", "fotosíntesis", "luz", "ecuacion", "formula", "glucosa", "oxigeno", "oxígeno"],
    response: "La fotosíntesis es el proceso químico central de la vida terrestre. Su ecuación balanceada es:\n\n**6 CO₂ + 6 H₂O + Energía Lumínica ➔ C₆H₁₂O₆ (Glucosa) + 6 O₂**\n\nEste proceso se divide en:\n1. **Fase Luminosa (en los tilacoides del cloroplasto):** La clorofila capta luz solar, se rompe la molécula de agua (fotólisis del H₂O) liberando oxígeno y generando energía química (ATP y NADPH).\n2. **Fase Oscura / Ciclo de Calvin (en el estroma del cloroplasto):** Se usa esa energía química para fijar el dióxido de carbono (CO₂) y sintetizar glucosa, el bloque de construcción de la biomasa de la planta."
  },
  {
    keywords: ["estoma", "estomas", "transpiracion", "transpiración", "poro", "poros"],
    response: "Los **estomas** son diminutos poros microscópicos ubicados principalmente en la epidermis de las hojas. Están flanqueados por dos células oclusivas (células de guarda) que cambian de turgencia:\n\n- **Apertura:** Permite la entrada de CO₂ indispensable para realizar la fotosíntesis, pero genera pérdida de agua por transpiración (vapor hídrico).\n- **Cierre:** Protege a la planta de la deshidratación en condiciones de sequía o calor extremo, regulado por la hormona Ácido Abscísico (ABA), deteniendo temporalmente la fotosíntesis activa."
  },
  {
    keywords: ["xilema", "floema", "savia", "conductor", "vasculos", "vascular", "vasculares", "vasos"],
    response: "Las plantas vasculares (traqueófitas) poseen un sistema de transporte altamente sofisticado compuesto por dos tejidos conductores principales:\n\n1. **XILEMA:** Conduce agua y minerales absorbidos por las raíces (savia bruta) de forma unidireccional y ascendente hacia las hojas. Sus células principales (traqueidas y elementos de vaso) están muertas al madurar y reforzadas con lignina rígida.\n2. **FLOEMA:** Distribuye azúcares sintetizados en la fotosíntesis (savia elaborada) de forma bidireccional desde las hojas fotosintéticas hacia todos los sumideros de consumo (raíces, frutos, ápices en crecimiento). Compuesto por células vivas llamadas elementos de tubo criboso acompañadas de células anexas."
  },
  {
    keywords: ["briofita", "briofitas", "briófita", "briófitas", "musgo", "musgos", "no vascular"],
    response: "Las **Briófitas** (como los musgos, hepáticas y antoceros) son plantas terrestres primitivas no vasculares. Sus características clave son:\n- Carecen de xilema y floema verdaderos.\n- No poseen raíces verdaderas (tienen rizoides de anclaje superficial).\n- Absorben agua y minerales directamente del aire por todo su cuerpo por ósmosis simple.\n- Dependen estrechamente de entornos con alta humedad o agua libre para que sus gametos masculinos flagelados puedan nadar hacia el óvulo para la fertilización."
  },
  {
    keywords: ["helecho", "helechos", "pteridofita", "pteridofitas", "pteridófita", "pteridófitas", "espora"],
    response: "Las **Pteridófitas** (helechos, colas de caballo) representan el primer gran salto evolutivo hacia la colonización del medio terrestre seco:\n- Poseen tejido vascular verdadero (xilema y floema) para elevar agua y crecer más altas.\n- Tienen raíces, tallos (rizomas subterráneos) y hojas verdaderas llamadas frondas.\n- Siguen dependiendo de esporas (reproducción sin semillas) y de entornos con cierta humedad para la fertilización a nivel de gametófito."
  },
  {
    keywords: ["gimnosperma", "gimnospermas", "pino", "conifera", "coníferas", "semilla desnuda"],
    response: "Las **Gimnospermas** (coníferas como pinos, cipreses y el Ginkgo biloba) son plantas vasculares con semillas:\n- Su nombre significa 'semilla desnuda' porque sus óvulos y semillas no están protegidos dentro de un ovario (carecen de frutos).\n- Sus hojas suelen estar adaptadas al frío y la sequía invernal (forma de aguja o escama).\n- No producen flores verdaderas, sino conos masculinos y femeninos (estróbilos) para la polinización anemófila (por viento)."
  },
  {
    keywords: ["angiosperma", "angiospermas", "flor", "flores", "fruto", "frutos", "monocotiledonea", "dicotiledonea", "dicotiledóneas", "monocotiledóneas"],
    response: "Las **Angiospermas** son el grupo de plantas más diverso y dominante del planeta:\n- Producen **flores verdaderas** con estructuras reproductoras optimizadas para la polinización animal y el viento.\n- Presentan **frutos reales**, formados tras la transformación del ovario fecundado que protege la semilla y favorece su dispersión por animales o el viento.\n- Se dividen en dos linajes evolutivos:\n  - **Monocotiledóneas:** Semillas con 1 cotiledón, hojas con nervaduras paralelas, raíces fasciculadas (fibras) y flores con piezas múltiples de 3 (ej. orquídeas, maíz).\n  - **Dicotiledóneas:** Semillas con 2 cotiledones, hojas con nervaduras en red, raíz pivotante central y piezas florales en múltiplos de 4 o 5 (ej. girasol, robles)."
  },
  {
    keywords: ["raiz", "raíz", "tallo", "hoja", "hojas"],
    response: "Los tres órganos vegetativos fundamentales de una planta vascular son:\n- **Raíz:** Ancla la planta al sustrato y absorbe activamente agua y solutos minerales mediante pelos absorbentes del suelo.\n- **Tallo:** Soporta estructuralmente las hojas orientándolas hacia la luz y aloja los canales de transporte interno (xilema y floema) conectando raíces con el dosel.\n- **Hoja:** El órgano fotosintético por excelencia, optimizado para capturar la máxima energía solar y regular el intercambio de gases vitales para la planta."
  }
];

const BOTANY_DEFAULT_FALLBACK = "¡Es una excelente pregunta botánica! Para darte una respuesta detallada con fundamentos científicos, me encantaría consultar mi modelo de Inteligencia Artificial en la nube. Puedes introducir tu clave API de Gemini en la barra superior (icono ⚙️) para activar respuestas de nivel universitario personalizadas en tiempo real. Mientras tanto, si gustas, pregúntame sobre fotosíntesis, estomas, xilema, briófitas, helechos o angiospermas.";

// --- ESTADOS DE LA APLICACIÓN (STATE) ---
let currentTab = "herbarium";
let currentSpecimenId = "sphagnum";
let triviaScore = 0;
let triviaCurrentIndex = 0;
let selectedAnswers = []; // Para trackear respuestas del quiz actual

// Variables del Simulador de Fotosíntesis
let simLight = 50; // Porcentaje
let simWater = 50; // Porcentaje
let simCo2 = "medio"; // bajo, medio, alto

// Variables del Atlas Anatómico
let currentAtlasIllId = "ill1";
let currentAtlasHotspotId = null;

// --- GEMINI WEB SDK CLIENT-SIDE INTEGRATION ---
// Permite usar la API real si el usuario lo configura en su navegador
function getGeminiApiKey() {
  return localStorage.getItem("botany_gemini_api_key") || "";
}

function setGeminiApiKey(key) {
  if (key) {
    localStorage.setItem("botany_gemini_api_key", key.trim());
  } else {
    localStorage.removeItem("botany_gemini_api_key");
  }
}

async function askGemini(prompt) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return null;

  try {
    // Usamos el endpoint directo de la API v1beta de Gemini para máxima ligereza y compatibilidad directa en el navegador
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Actúa como un profesor universitario catedrático de botánica y fisiología vegetal extremadamente apasionado, científico e instructivo. Responde de forma clara y rigurosa en español a la siguiente consulta de un estudiante de secundaria/universidad. Usa formato Markdown, hazlo didáctico pero con precisión científica rigurosa:\n\nPregunta: ${prompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 800
        }
      })
    });

    if (!response.ok) {
      const errData = await response.json();
      console.error("Gemini Error:", errData);
      throw new Error(errData?.error?.message || "Error al conectar con el servidor de IA de Gemini.");
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "La IA no devolvió contenido útil.";
  } catch (err) {
    console.error("Fetch Gemini error:", err);
    throw err;
  }
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar íconos de Lucide
  lucide.createIcons();

  // Configuración de Navegación de Pestañas
  initTabs();

  // Inicializar herbario digital
  initHerbarium();

  // Inicializar atlas anatómico interactivo
  initAtlas();

  // Inicializar simulador de fotosíntesis
  initPhotosynthesisSimulator();

  // Inicializar trivia botánica
  initTrivia();

  // Inicializar chatbot
  initChatbot();

  // Manejo de Clave API de Gemini
  initApiKeyPanel();
});

// --- FUNCIONALIDAD: PESTAÑAS ---
function initTabs() {
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-tab-target");
      switchTab(targetId);
    });
  });
}

function switchTab(tabId) {
  currentTab = tabId;

  // Actualizar estado activo en botones
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  tabButtons.forEach(btn => {
    if (btn.getAttribute("data-tab-target") === tabId) {
      btn.classList.add("bg-emerald-100", "text-emerald-800", "border-b-2", "border-emerald-600");
      btn.classList.remove("text-slate-600");
    } else {
      btn.classList.remove("bg-emerald-100", "text-emerald-800", "border-b-2", "border-emerald-600");
      btn.classList.add("text-slate-600");
    }
  });

  // Mostrar el panel correspondiente
  const tabPanels = document.querySelectorAll(".tab-content");
  tabPanels.forEach(panel => {
    if (panel.id === `tab-${tabId}`) {
      panel.classList.remove("hidden");
    } else {
      panel.classList.add("hidden");
    }
  });

  // Re-ejecutar renderización o actualizaciones específicas según la pestaña
  if (tabId === "simulador") {
    calculatePhotosynthesis();
  }
}

// --- FUNCIONALIDAD: ATLAS ANATÓMICO INTERACTIVO ---
function initAtlas() {
  const btn1 = document.getElementById("btn-atlas-ill1");
  const btn2 = document.getElementById("btn-atlas-ill2");
  const btn3 = document.getElementById("btn-atlas-ill3");

  if (!btn1 || !btn2 || !btn3) return;

  const buttons = [btn1, btn2, btn3];
  const illIds = ["ill1", "ill2", "ill3"];

  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      // Remover clases activas de todos los botones de la subpestaña
      buttons.forEach(b => {
        b.className = "px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 text-slate-600 hover:text-emerald-700 hover:bg-white/50";
      });
      // Añadir clase activa al seleccionado
      btn.className = "px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 bg-white text-emerald-800 shadow-sm border border-slate-200/60";
      
      // Renderizar la nueva ilustración
      renderAtlasIllustration(illIds[idx]);
    });
  });

  // Configurar botón de preguntar a la IA
  const askAiBtn = document.getElementById("btn-atlas-ask-ai");
  if (askAiBtn) {
    askAiBtn.addEventListener("click", () => {
      const activeIll = ATLAS_DB[currentAtlasIllId];
      if (!activeIll) return;
      const activeHotspot = activeIll.hotspots.find(h => h.id === currentAtlasHotspotId);
      if (!activeHotspot) return;

      const query = `Explícame en detalle la estructura '${activeHotspot.name}' (${activeHotspot.scientific}) de la categoría '${activeHotspot.category}'. Háblame de su definición microscópica, su función fisiológica precisa y su importancia para la vida del árbol de forma universitaria.`;
      
      // Cambiar de pestaña al Chatbot
      switchTab("chatbot");

      // Inyectar en el input del chat y enviar automáticamente
      const chatInput = document.getElementById("chat-input");
      if (chatInput) {
        chatInput.value = query;
        handleUserMessage();
      }
    });
  }

  // Renderizar ilustración inicial
  renderAtlasIllustration("ill1");
}

function renderAtlasIllustration(illId) {
  currentAtlasIllId = illId;
  currentAtlasHotspotId = null;

  const ill = ATLAS_DB[illId];
  if (!ill) return;

  // Actualizar título
  const titleElem = document.getElementById("atlas-diagram-title");
  if (titleElem) {
    titleElem.textContent = ill.title;
  }

  // Actualizar escenario visual con el SVG e inyectar hotspots
  const stage = document.getElementById("atlas-visual-stage");
  if (!stage) return;

  stage.innerHTML = `
    <div class="relative w-full h-full flex items-center justify-center">
      ${ill.svg}
      <!-- Hotspots posicionados dinámicamente -->
      ${ill.hotspots.map((hot, idx) => `
        <div 
          class="atlas-marker" 
          style="top: ${hot.top}; left: ${hot.left};"
          data-hotspot-id="${hot.id}"
          title="${hot.name}"
        >
          <span class="text-[9px] font-bold text-white">${idx + 1}</span>
        </div>
      `).join("")}
    </div>
  `;

  // Resetear la ficha de detalles a su estado vacío
  resetAtlasDetailCard();

  // Asignar interactividad a los nuevos marcadores
  const markers = stage.querySelectorAll(".atlas-marker");
  markers.forEach(marker => {
    marker.addEventListener("click", (e) => {
      const hotspotId = marker.getAttribute("data-hotspot-id");
      selectAtlasHotspot(hotspotId, marker, markers);
      e.stopPropagation();
    });
  });

  // Si hacen clic en el escenario (pero no en un marcador), se cierra la selección activa
  stage.addEventListener("click", () => {
    resetAtlasDetailCard();
    markers.forEach(m => m.classList.remove("active"));
  });
}

function selectAtlasHotspot(hotspotId, clickedMarker, allMarkers) {
  currentAtlasHotspotId = hotspotId;

  const ill = ATLAS_DB[currentAtlasIllId];
  if (!ill) return;

  const hotspot = ill.hotspots.find(h => h.id === hotspotId);
  if (!hotspot) return;

  // Resaltar marcador activo
  allMarkers.forEach(m => m.classList.remove("active"));
  clickedMarker.classList.add("active");

  // Mostrar panel de contenido, ocultar el vacío
  const emptyPanel = document.getElementById("atlas-detail-empty");
  const contentPanel = document.getElementById("atlas-detail-content");
  const footerPanel = document.getElementById("atlas-detail-footer");

  if (emptyPanel) emptyPanel.classList.add("hidden");
  if (contentPanel) contentPanel.classList.remove("hidden");
  if (footerPanel) footerPanel.classList.remove("hidden");

  // Rellenar datos
  const catElem = document.getElementById("atlas-structure-category");
  const idElem = document.getElementById("atlas-structure-id-label");
  const nameElem = document.getElementById("atlas-structure-name");
  const sciElem = document.getElementById("atlas-structure-scientific");
  const defElem = document.getElementById("atlas-structure-definition");
  const funcElem = document.getElementById("atlas-structure-function");

  if (catElem) catElem.textContent = hotspot.category;
  if (idElem) idElem.textContent = `ID: ${hotspot.id.toUpperCase()}`;
  if (nameElem) nameElem.textContent = hotspot.name;
  if (sciElem) sciElem.textContent = hotspot.scientific;
  if (defElem) defElem.textContent = hotspot.definition;
  if (funcElem) funcElem.textContent = hotspot.function;
}

function resetAtlasDetailCard() {
  currentAtlasHotspotId = null;

  const emptyPanel = document.getElementById("atlas-detail-empty");
  const contentPanel = document.getElementById("atlas-detail-content");
  const footerPanel = document.getElementById("atlas-detail-footer");

  if (emptyPanel) emptyPanel.classList.remove("hidden");
  if (contentPanel) contentPanel.classList.add("hidden");
  if (footerPanel) footerPanel.classList.add("hidden");
}

// --- FUNCIONALIDAD: HERBARIO DIGITAL ---
function initHerbarium() {
  const herbContainer = document.getElementById("herbarium-specimen-grid");
  if (!herbContainer) return;

  // Generar grid de especímenes dinámicamente
  herbContainer.innerHTML = "";
  Object.keys(SPECIMENS_DB).forEach(key => {
    const spec = SPECIMENS_DB[key];
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl p-4 botanic-shadow botanic-shadow-hover cursor-pointer border border-slate-100";
    card.id = `card-specimen-${spec.id}`;
    card.setAttribute("data-specimen-id", spec.id);

    card.innerHTML = `
      <div class="bg-emerald-50 rounded-lg p-2 mb-3 relative overflow-hidden flex items-center justify-center">
        ${spec.diagramSvg}
        <span class="absolute top-2 right-2 text-[10px] font-mono bg-emerald-600 text-white px-2 py-0.5 rounded-full uppercase">
          ${spec.division.split(" ")[0]}
        </span>
      </div>
      <h3 class="font-display font-semibold text-lg text-slate-800">${spec.name}</h3>
      <p class="text-sm italic text-slate-500 font-mono mb-1">${spec.scientificName}</p>
      <p class="text-xs text-emerald-700 font-medium">${spec.division}</p>
    `;

    card.addEventListener("click", () => {
      selectSpecimen(spec.id);
    });

    herbContainer.appendChild(card);
  });

  // Seleccionar primer espécimen por defecto
  selectSpecimen("sphagnum");
}

function selectSpecimen(specimenId) {
  currentSpecimenId = specimenId;
  const spec = SPECIMENS_DB[specimenId];
  if (!spec) return;

  // Resaltar tarjeta seleccionada en el grid
  const cards = document.querySelectorAll("[data-specimen-id]");
  cards.forEach(card => {
    if (card.getAttribute("data-specimen-id") === specimenId) {
      card.classList.add("border-2", "border-emerald-500", "bg-emerald-50/20");
    } else {
      card.classList.remove("border-2", "border-emerald-500", "bg-emerald-50/20");
    }
  });

  // Actualizar Detalles
  const detailTitle = document.getElementById("specimen-detail-name");
  const detailSci = document.getElementById("specimen-detail-scientific");
  const detailDiv = document.getElementById("specimen-detail-division");
  const detailFam = document.getElementById("specimen-detail-family");
  const detailHab = document.getElementById("specimen-detail-habitat");
  const detailDesc = document.getElementById("specimen-detail-description");
  const detailImp = document.getElementById("specimen-detail-importance");
  const activeDiagram = document.getElementById("specimen-active-diagram");

  if (detailTitle) detailTitle.textContent = spec.name;
  if (detailSci) detailSci.textContent = spec.scientificName;
  if (detailDiv) detailDiv.textContent = spec.division;
  if (detailFam) detailFam.textContent = spec.family;
  if (detailHab) detailHab.textContent = spec.habitat;
  if (detailDesc) detailDesc.textContent = spec.description;
  if (detailImp) detailImp.textContent = spec.importance;

  // Insertar diagrama de anatomía interactiva
  if (activeDiagram) {
    activeDiagram.innerHTML = `
      <div class="relative w-full h-80 flex items-center justify-center bg-emerald-50/40 rounded-xl overflow-hidden">
        ${spec.diagramSvg}
        <!-- Puntos interactivos (Hotspots) -->
        ${spec.hotspots.map((hot, idx) => `
          <div 
            class="anatomy-marker" 
            style="top: ${hot.top}; left: ${hot.left};"
            data-hotspot-idx="${idx}"
            title="${hot.title}"
          ></div>
        `).join("")}
        
        <!-- Tarjeta flotante de explicación anatómica -->
        <div id="anatomy-popover" class="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg border border-emerald-100 shadow-lg text-xs hidden transition-all duration-300">
          <h4 id="anatomy-popover-title" class="font-display font-semibold text-emerald-800 text-sm mb-1"></h4>
          <p id="anatomy-popover-text" class="text-slate-600 leading-relaxed"></p>
        </div>
      </div>
    `;

    // Asociar interactividad a los puntos de anatomía
    const markers = activeDiagram.querySelectorAll(".anatomy-marker");
    const popover = activeDiagram.querySelector("#anatomy-popover");
    const popoverTitle = activeDiagram.querySelector("#anatomy-popover-title");
    const popoverText = activeDiagram.querySelector("#anatomy-popover-text");

    markers.forEach(marker => {
      marker.addEventListener("click", (e) => {
        const idx = parseInt(marker.getAttribute("data-hotspot-idx"));
        const hotspot = spec.hotspots[idx];
        if (hotspot && popover && popoverTitle && popoverText) {
          popoverTitle.textContent = hotspot.title;
          popoverText.textContent = hotspot.text;
          popover.classList.remove("hidden");
          
          // Desmarcar todos los marcadores y resaltar el activo
          markers.forEach(m => m.classList.remove("scale-125", "bg-emerald-800"));
          marker.classList.add("scale-125", "bg-emerald-800");
          
          // Evitar propagación para no cerrar instantáneamente
          e.stopPropagation();
        }
      });
    });

    // Cerrar ventana flotante al hacer clic en cualquier lugar del diagrama
    activeDiagram.addEventListener("click", () => {
      if (popover) {
        popover.classList.add("hidden");
        markers.forEach(m => m.classList.remove("scale-125", "bg-emerald-800"));
      }
    });
  }
}

// --- FUNCIONALIDAD: SIMULADOR DE FOTOSÍNTESIS ---
function initPhotosynthesisSimulator() {
  const lightSlider = document.getElementById("slider-light");
  const waterSlider = document.getElementById("slider-water");
  const co2Selects = document.querySelectorAll("[name='co2-option']");

  const valLight = document.getElementById("val-light");
  const valWater = document.getElementById("val-water");

  if (lightSlider) {
    lightSlider.addEventListener("input", (e) => {
      simLight = parseInt(e.target.value);
      if (valLight) valLight.textContent = `${simLight}%`;
      calculatePhotosynthesis();
    });
  }

  if (waterSlider) {
    waterSlider.addEventListener("input", (e) => {
      simWater = parseInt(e.target.value);
      if (valWater) valWater.textContent = `${simWater}%`;
      calculatePhotosynthesis();
    });
  }

  co2Selects.forEach(radio => {
    radio.addEventListener("change", (e) => {
      if (e.target.checked) {
        simCo2 = e.target.value;
        calculatePhotosynthesis();
      }
    });
  });

  // Primer cálculo
  calculatePhotosynthesis();
}

function calculatePhotosynthesis() {
  // Factores multiplicativos (Ley de los factores limitantes de Blackman)
  const factorLuz = simLight / 100;
  const factorAgua = simWater / 100;
  let factorCo2 = 0.5; // Medio por defecto
  if (simCo2 === "bajo") factorCo2 = 0.15;
  if (simCo2 === "alto") factorCo2 = 1.0;

  // Tasa calculada combinando factores limitantes con peso principal
  // La fotosíntesis cae críticamente si cualquiera de los tres factores es cero
  let rawRate = Math.min(factorLuz, factorAgua, factorCo2);
  
  // Ajuste fino para hacerlo visualmente representativo (porcentaje 0 a 100)
  let photoRate = Math.round(rawRate * 100);

  // Actualizar UI del Velocímetro / Progreso
  const speedoBar = document.getElementById("sim-speedometer-bar");
  const speedoNum = document.getElementById("sim-rate-number");
  const simLabel = document.getElementById("sim-status-label");
  const explanationBox = document.getElementById("sim-chemical-explanation");

  if (speedoBar) {
    speedoBar.style.width = `${photoRate}%`;
    // Colores de alerta según velocidad
    if (photoRate < 20) {
      speedoBar.className = "h-4 bg-red-500 rounded-full transition-all duration-500";
    } else if (photoRate < 60) {
      speedoBar.className = "h-4 bg-amber-500 rounded-full transition-all duration-500";
    } else {
      speedoBar.className = "h-4 bg-emerald-500 rounded-full transition-all duration-500";
    }
  }

  if (speedoNum) {
    speedoNum.textContent = `${photoRate}%`;
  }

  // Actualizar estado de salud visual de la planta ilustrada en el simulador
  const simPlantIllustration = document.getElementById("sim-plant-illustration");
  if (simPlantIllustration) {
    if (simWater < 15) {
      // Marchitamiento por sequía
      simPlantIllustration.style.transform = "rotate(15deg) translateY(10px) scaleY(0.85)";
      simPlantIllustration.style.filter = "grayscale(40%) sepia(30%)";
      if (simLabel) simLabel.textContent = "Planta Marchita por Estrés Hídrico (Estomas Cerrados)";
    } else if (simLight < 15) {
      // Etiolación o falta de energía
      simPlantIllustration.style.transform = "rotate(0deg) scaleY(0.95)";
      simPlantIllustration.style.filter = "brightness(75%) grayscale(20%)";
      if (simLabel) simLabel.textContent = "Baja Actividad por Falta de Fotones (Sin fase luminosa)";
    } else if (photoRate > 75) {
      // Óptima actividad
      simPlantIllustration.style.transform = "rotate(0deg) scale(1.05)";
      simPlantIllustration.style.filter = "drop-shadow(0 0 10px rgba(74, 222, 128, 0.5))";
      if (simLabel) simLabel.textContent = "Fotosíntesis Máxima: Producción Activa de Carbohidratos";
    } else {
      // Normal
      simPlantIllustration.style.transform = "rotate(0deg) scale(1)";
      simPlantIllustration.style.filter = "none";
      if (simLabel) simLabel.textContent = "Producción Química Moderada / Estable";
    }
  }

  // Generación de partículas dinámicas según la tasa
  updateParticleGenerators(photoRate);

  // Explicación didáctica dinámica
  let explanationText = "";
  if (simWater < 15) {
    explanationText = "🚨 **Falta Crítica de Agua (H₂O):** La planta está cerrando sus estomas foliares para prevenir la deshidratación severa. Esto bloquea la absorción de Dióxido de Carbono (CO₂). Sin agua libre, la fotólisis en la fase luminosa se detiene, anulando la fotosíntesis y reduciendo a cero la producción de glucosa vegetal.";
  } else if (simLight < 15) {
    explanationText = "☀️ **Insuficiencia Lumínica:** La clorofila en las membranas de los tilacoides no recibe suficientes fotones para activar el Fotosistema II. Al no poder romper la molécula de H₂O ni recargar ATP y NADPH, el Ciclo de Calvin se colapsa instantáneamente. La planta está sobreviviendo de sus reservas de carbohidratos.";
  } else if (simCo2 === "bajo") {
    explanationText = "💨 **Dióxido de Carbono Limitado (CO₂):** Aunque hay abundante luz y agua para la fase luminosa, el Ciclo de Calvin (fase oscura) se queda sin materia prima. La enzima RuBisCO no puede realizar la fijación del carbono de forma óptima, lo que satura la planta y limita severamente la producción final de glucosa.";
  } else if (photoRate > 75) {
    explanationText = "🍀 **¡Ecosistema en Sintonía Perfecta!** La planta cuenta con abundante agua para donar electrones, fotones solares en plenitud para excitar la clorofila, y CO₂ continuo en el aire. Los estomas están completamente abiertos, liberando abundante Oxígeno (O₂) purificado y sintetizando toneladas de Glucosa (C₆H₁₂O₆) para su crecimiento estructural.";
  } else {
    explanationText = "📈 **Balance Químico Moderado:** Todos los reactivos están presentes en cantidades adecuadas pero no máximas. La tasa de síntesis química está balanceada y el intercambio de gases en la epidermis foliar fluye sin saturación.";
  }

  if (explanationBox) {
    explanationBox.innerHTML = explanationText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }
}

function updateParticleGenerators(rate) {
  const particlesCo2Container = document.getElementById("particles-co2-container");
  const particlesO2Container = document.getElementById("particles-o2-container");

  if (!particlesCo2Container || !particlesO2Container) return;

  particlesCo2Container.innerHTML = "";
  particlesO2Container.innerHTML = "";

  // Generar burbujas químicas virtuales basadas en la actividad
  // CO2 / H2O entrantes
  const incomingCount = rate > 10 ? Math.ceil(rate / 15) : 1;
  for (let i = 0; i < incomingCount; i++) {
    const p = document.createElement("div");
    p.className = "absolute particle-co2 w-5 h-5 bg-blue-500/20 text-blue-700 text-[8px] font-bold flex items-center justify-center rounded-full border border-blue-500/40";
    p.style.left = `${10 + Math.random() * 80}%`;
    p.style.bottom = `${-10 - Math.random() * 15}px`;
    p.style.animationDelay = `${Math.random() * 2}s`;
    p.textContent = "CO2";
    particlesCo2Container.appendChild(p);
  }

  // O2 / Glucosa salientes
  const outgoingCount = rate > 20 ? Math.ceil(rate / 12) : 0;
  for (let i = 0; i < outgoingCount; i++) {
    const p = document.createElement("div");
    p.className = "absolute particle-o2 w-5 h-5 bg-green-400/30 text-green-800 text-[8px] font-bold flex items-center justify-center rounded-full border border-green-500/50 animate-bounce";
    p.style.left = `${10 + Math.random() * 80}%`;
    p.style.top = `${-10 - Math.random() * 15}px`;
    p.style.animationDelay = `${Math.random() * 2}s`;
    p.textContent = "O2";
    particlesO2Container.appendChild(p);
  }
}

// --- FUNCIONALIDAD: TRIVIA BOTÁNICA ---
function initTrivia() {
  const startBtn = document.getElementById("btn-start-trivia");
  if (startBtn) {
    startBtn.addEventListener("click", startTriviaGame);
  }
}

function startTriviaGame() {
  triviaScore = 0;
  triviaCurrentIndex = 0;
  selectedAnswers = [];

  const startScreen = document.getElementById("trivia-start-screen");
  const activeScreen = document.getElementById("trivia-active-screen");
  const resultsScreen = document.getElementById("trivia-results-screen");

  if (startScreen) startScreen.classList.add("hidden");
  if (resultsScreen) resultsScreen.classList.add("hidden");
  if (activeScreen) activeScreen.classList.remove("hidden");

  renderTriviaQuestion();
}

function renderTriviaQuestion() {
  const q = TRIVIA_QUESTIONS[triviaCurrentIndex];
  if (!q) {
    finishTriviaGame();
    return;
  }

  const qNum = document.getElementById("trivia-q-number");
  const qProg = document.getElementById("trivia-progress-bar");
  const qText = document.getElementById("trivia-question-text");
  const optionsGrid = document.getElementById("trivia-options-grid");
  const explanationBox = document.getElementById("trivia-explanation-container");
  const nextBtn = document.getElementById("btn-trivia-next");

  if (qNum) qNum.textContent = `Pregunta ${triviaCurrentIndex + 1} de ${TRIVIA_QUESTIONS.length}`;
  if (qProg) qProg.style.width = `${((triviaCurrentIndex + 1) / TRIVIA_QUESTIONS.length) * 100}%`;
  if (qText) qText.textContent = q.question;
  
  if (explanationBox) {
    explanationBox.classList.add("hidden");
    explanationBox.innerHTML = "";
  }

  if (nextBtn) {
    nextBtn.classList.add("hidden");
    nextBtn.onclick = () => {
      triviaCurrentIndex++;
      renderTriviaQuestion();
    };
  }

  // Dibujar opciones
  if (optionsGrid) {
    optionsGrid.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "w-full text-left p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all duration-200 flex items-start gap-3 font-medium text-slate-700";
      
      const badge = document.createElement("span");
      badge.className = "flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 border border-slate-200 uppercase";
      badge.textContent = String.fromCharCode(97 + idx); // a, b, c, d
      
      const text = document.createElement("span");
      text.textContent = opt;

      btn.appendChild(badge);
      btn.appendChild(text);

      btn.addEventListener("click", () => {
        handleTriviaAnswerSelection(btn, idx);
      });

      optionsGrid.appendChild(btn);
    });
  }
}

function handleTriviaAnswerSelection(selectedButton, chosenIdx) {
  const q = TRIVIA_QUESTIONS[triviaCurrentIndex];
  if (!q) return;

  const optionsGrid = document.getElementById("trivia-options-grid");
  const nextBtn = document.getElementById("btn-trivia-next");
  const explanationBox = document.getElementById("trivia-explanation-container");

  // Bloquear todos los botones para evitar doble respuesta
  const optionButtons = optionsGrid.querySelectorAll("button");
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    
    // Revelar la respuesta correcta de color verde
    if (idx === q.correctIndex) {
      btn.className = "w-full text-left p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50/70 text-emerald-900 flex items-start gap-3 font-medium transition-all duration-200";
      const b = btn.querySelector("span");
      if (b) b.className = "flex-shrink-0 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold";
    } else if (idx === chosenIdx) {
      // Si el alumno falló, pintar su respuesta en rojo
      btn.className = "w-full text-left p-4 rounded-xl border-2 border-red-500 bg-red-50 text-red-900 flex items-start gap-3 font-medium transition-all duration-200";
      const b = btn.querySelector("span");
      if (b) b.className = "flex-shrink-0 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold";
    } else {
      btn.className = "w-full text-left p-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-400 flex items-start gap-3 font-normal cursor-not-allowed";
    }
  });

  const isCorrect = chosenIdx === q.correctIndex;
  if (isCorrect) {
    triviaScore++;
  }

  // Mostrar retroalimentación explicativa científica
  if (explanationBox) {
    explanationBox.classList.remove("hidden");
    explanationBox.innerHTML = `
      <div class="p-4 rounded-xl ${isCorrect ? 'bg-emerald-50 border border-emerald-200' : 'bg-amber-50 border border-amber-200'}">
        <h5 class="font-semibold ${isCorrect ? 'text-emerald-800' : 'text-amber-800'} flex items-center gap-2 mb-1 text-sm">
          ${isCorrect ? '✨ ¡Correcto!' : '📝 Repaso Educativo:'}
        </h5>
        <p class="text-xs text-slate-600 leading-relaxed">${q.explanation}</p>
      </div>
    `;
  }

  if (nextBtn) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = triviaCurrentIndex === TRIVIA_QUESTIONS.length - 1 ? "Ver Resultados 🎓" : "Siguiente Pregunta ➔";
  }
}

function finishTriviaGame() {
  const activeScreen = document.getElementById("trivia-active-screen");
  const resultsScreen = document.getElementById("trivia-results-screen");

  if (activeScreen) activeScreen.classList.add("hidden");
  if (resultsScreen) resultsScreen.classList.remove("hidden");

  // Actualizar textos de puntuación
  const scoreNum = document.getElementById("trivia-final-score");
  const scoreMsg = document.getElementById("trivia-final-message");
  const badgeCard = document.getElementById("trivia-badge-card");

  if (scoreNum) {
    scoreNum.textContent = `${triviaScore} / ${TRIVIA_QUESTIONS.length}`;
  }

  let title = "";
  let message = "";
  let badgeHtml = "";

  const percent = (triviaScore / TRIVIA_QUESTIONS.length) * 100;

  if (percent === 100) {
    title = "🏅 Maestro del Cloroplasto";
    message = "¡Impresionante! Has respondido a todo de forma perfecta. Demuestras un conocimiento profundo de fisiología, reproducción y taxonomía vegetal digno de un botánico avanzado.";
    badgeHtml = `
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 text-emerald-800 border-4 border-emerald-500 mb-3 shadow-md animate-bounce">
        <i data-lucide="award" class="w-10 h-10"></i>
      </div>
    `;
  } else if (percent >= 70) {
    title = "🌿 Explorador del Bosque";
    message = "¡Buen trabajo! Tienes bases botánicas muy sólidas. Conoces las diferencias taxonómicas y entiendes los ciclos de la fotosíntesis con soltura.";
    badgeHtml = `
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-700 border-4 border-green-400 mb-3 shadow-md">
        <i data-lucide="sprout" class="w-10 h-10"></i>
      </div>
    `;
  } else if (percent >= 40) {
    title = "🌱 Germinado Botánico";
    message = "Vas por buen camino. Entiendes algunos conceptos fundamentales como el xilema o las briófitas, pero te sugerimos explorar más el Herbario Digital y hacer pruebas en el simulador.";
    badgeHtml = `
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 text-amber-700 border-4 border-amber-300 mb-3">
        <i data-lucide="leaf" class="w-10 h-10"></i>
      </div>
    `;
  } else {
    title = "🌾 Semilla en Latencia";
    message = "La botánica es un mundo fascinante lleno de adaptaciones. Dedícale unos minutos a leer los especímenes del Herbario o pon en marcha la fotosíntesis para nutrir tus conocimientos e inténtalo de nuevo.";
    badgeHtml = `
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 text-slate-600 border-4 border-slate-300 mb-3">
        <i data-lucide="help-circle" class="w-10 h-10"></i>
      </div>
    `;
  }

  if (scoreMsg) {
    scoreMsg.innerHTML = `
      <h4 class="text-xl font-display font-bold text-slate-800 mb-1">${title}</h4>
      <p class="text-sm text-slate-600 leading-relaxed">${message}</p>
    `;
  }

  if (badgeCard) {
    badgeCard.innerHTML = badgeHtml;
    // Recrear íconos para el badge dinámico
    lucide.createIcons();
  }

  // Configurar botón para reiniciar
  const retryBtn = document.getElementById("btn-trivia-retry");
  if (retryBtn) {
    retryBtn.onclick = startTriviaGame;
  }
}

// --- FUNCIONALIDAD: CHATBOT BOTÁNICO ---
function initChatbot() {
  const sendBtn = document.getElementById("btn-chat-send");
  const chatInput = document.getElementById("chat-input");
  const quickQuestions = document.querySelectorAll("[data-chat-query]");

  if (sendBtn) {
    sendBtn.addEventListener("click", handleUserMessage);
  }

  if (chatInput) {
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handleUserMessage();
      }
    });
  }

  quickQuestions.forEach(btn => {
    btn.addEventListener("click", () => {
      const query = btn.getAttribute("data-chat-query");
      if (chatInput && query) {
        chatInput.value = query;
        handleUserMessage();
      }
    });
  });

  // Saludo inicial automático si el contenedor está vacío
  const messagesContainer = document.getElementById("chat-messages-container");
  if (messagesContainer && messagesContainer.children.length === 0) {
    appendChatMessage("bot", "¡Hola! Soy tu Asistente Botánico Digital de Herbario. Estoy aquí para ayudarte a comprender el reino vegetal. Puedes preguntarme sobre fotosíntesis, estomas, xilema, briófitas, helechos o cómo usar los simuladores. ¿Qué te gustaría aprender hoy?");
  }
}

async function handleUserMessage() {
  const chatInput = document.getElementById("chat-input");
  if (!chatInput) return;

  const rawText = chatInput.value.trim();
  if (!rawText) return;

  // Limpiar input de inmediato
  chatInput.value = "";

  // Insertar mensaje del usuario
  appendChatMessage("user", rawText);

  // Mostrar burbuja de carga/pensando del bot
  const typingIndicator = appendChatMessage("bot", "Analizando muestras botánicas...", true);

  try {
    const isApiKeyConfigured = getGeminiApiKey() !== "";
    let finalResponseText = "";

    if (isApiKeyConfigured) {
      // Modo AI Real: Llamada directa a Gemini API client-side
      const aiResponse = await askGemini(rawText);
      finalResponseText = aiResponse || "No pude generar una respuesta. Por favor inténtalo de nuevo.";
    } else {
      // Modo Simulado Educativo local (por concordancia de palabras clave)
      finalResponseText = matchLocalResponse(rawText);
    }

    // Quitar indicador de escritura e insertar respuesta final
    if (typingIndicator) typingIndicator.remove();
    appendChatMessage("bot", finalResponseText);

  } catch (error) {
    if (typingIndicator) typingIndicator.remove();
    appendChatMessage("bot", `⚠️ **Error de conexión:** Ocurrió un inconveniente al intentar contactar al servidor botánico: ${error.message}. Por favor verifica tu clave API en la configuración superior o prueba nuevamente.`);
  }
}

function matchLocalResponse(userText) {
  const normalizedText = userText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  // Buscar coincidencia en la BD local de respuestas por palabra clave
  for (const item of LOCAL_BOTANY_RESPONSES) {
    for (const key of item.keywords) {
      if (normalizedText.includes(key)) {
        return item.response;
      }
    }
  }

  return BOTANY_DEFAULT_FALLBACK;
}

function appendChatMessage(sender, text, isTyping = false) {
  const container = document.getElementById("chat-messages-container");
  if (!container) return null;

  const bubbleWrapper = document.createElement("div");
  bubbleWrapper.className = `flex ${sender === "user" ? "justify-end" : "justify-start"} mb-3 transition-all duration-300 animate-fade-in`;

  const innerBubble = document.createElement("div");
  innerBubble.className = `max-w-[80%] rounded-2xl p-3 shadow-sm text-sm leading-relaxed ${
    sender === "user" 
      ? "bg-emerald-600 text-white rounded-br-none" 
      : "bg-white border border-slate-100 text-slate-700 rounded-bl-none"
  } ${isTyping ? "animate-pulse" : ""}`;

  // Renderizar saltos de línea y formateo de Markdown rudimentario para offline
  if (sender === "bot") {
    innerBubble.innerHTML = formatMarkdownText(text);
  } else {
    innerBubble.textContent = text;
  }

  bubbleWrapper.appendChild(innerBubble);
  container.appendChild(bubbleWrapper);

  // Scroll automático hacia abajo
  container.scrollTop = container.scrollHeight;

  return bubbleWrapper;
}

function formatMarkdownText(text) {
  // Conversiones sencillas de negritas y saltos de línea para el bot local o Gemini
  let formatted = text
    .replace(/\r\n/g, "<br>")
    .replace(/\n/g, "<br>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/➔/g, "➜")
    .replace(/### (.*?)(?:<br>|$)/g, '<h5 class="font-bold text-slate-800 text-sm mt-2 mb-1">$1</h5>')
    .replace(/## (.*?)(?:<br>|$)/g, '<h4 class="font-bold text-slate-900 text-base mt-3 mb-1">$1</h4>')
    .replace(/^- (.*?)(?:<br>|$)/gm, '<li class="ml-4 list-disc">$1</li>');
  
  return formatted;
}

// --- CONFIGURACIÓN: CLAVE API GEMINI (SETTINGS) ---
function initApiKeyPanel() {
  const toggleSettingsBtn = document.getElementById("btn-toggle-settings");
  const settingsPanel = document.getElementById("gemini-settings-panel");
  const saveKeyBtn = document.getElementById("btn-save-api-key");
  const apiKeyInput = document.getElementById("input-gemini-key");
  const keyStatus = document.getElementById("api-key-status-indicator");

  if (!toggleSettingsBtn || !settingsPanel) return;

  // Cargar estado inicial de la clave
  const savedKey = getGeminiApiKey();
  if (apiKeyInput && savedKey) {
    apiKeyInput.value = savedKey;
    updateStatusIndicator(true);
  }

  // Abrir / Cerrar Panel
  toggleSettingsBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("hidden");
  });

  // Guardar clave
  if (saveKeyBtn && apiKeyInput) {
    saveKeyBtn.addEventListener("click", () => {
      const newKey = apiKeyInput.value.trim();
      setGeminiApiKey(newKey);
      
      const success = newKey !== "";
      updateStatusIndicator(success);

      // Feedback visual del botón
      const origText = saveKeyBtn.textContent;
      saveKeyBtn.textContent = "¡Guardado con Éxito!";
      saveKeyBtn.className = "bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded-lg transition-all duration-200 font-medium";
      
      setTimeout(() => {
        saveKeyBtn.textContent = origText;
        saveKeyBtn.className = "bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 py-1.5 rounded-lg transition-all duration-200 font-medium";
        settingsPanel.classList.add("hidden"); // Auto-cerrar al guardar
      }, 1500);

      // Si se guardó la clave, notificar en el chat de forma amigable
      const chatContainer = document.getElementById("chat-messages-container");
      if (chatContainer) {
        if (success) {
          appendChatMessage("bot", "✨ **¡Sistema de Inteligencia Artificial Activado!** He conectado exitosamente con la API de Gemini 2.5. A partir de ahora, responderé con toda mi base científica universitaria en tiempo real. ¡Pregúntame lo que gustes!");
        } else {
          appendChatMessage("bot", "ℹ️ **Modo Educativo Local Activo:** Se ha removido la clave API. Volveré a utilizar mi sistema local interactivo preprogramado para responder.");
        }
      }
    });
  }

  function updateStatusIndicator(active) {
    if (!keyStatus) return;
    if (active) {
      keyStatus.className = "flex items-center gap-1.5 text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100";
      keyStatus.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        IA Gemini Activa
      `;
    } else {
      keyStatus.className = "flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-50 px-2 py-1 rounded-full border border-slate-100";
      keyStatus.innerHTML = `
        <span class="w-2 h-2 rounded-full bg-slate-400"></span>
        IA Local (Offline)
      `;
    }
  }
}
