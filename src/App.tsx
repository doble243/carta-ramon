import { useEffect, useMemo, useState } from "react";

const LOGO_URL = "https://pub-f24c794dd2b44b4e8351b5f54de70b4a.r2.dev/logo_ramon.webp";
const WHATSAPP_NUMBER = "59892441353";
const WIFI_PASSWORD = "ramonramon";
const THEME_STORAGE_KEY = "ramon-theme";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

type Dish = {
  name: string;
  price: string;
  detail?: string;
  note?: string;
};

type MenuSection = {
  id: string;
  eyebrow: string;
  title: string;
  type: "comer" | "tomar";
  items: Dish[];
};

const foodSections: MenuSection[] = [
  {
    id: "picadas",
    eyebrow: "Para compartir",
    title: "Papas & picadas",
    type: "comer",
    items: [
      {
        name: "Picada Ramón",
        price: "$980",
        detail:
          "Bastones de muzzarella, milanesitas de pollo, arrolladitos primavera, aros de cebolla, papas fritas y tres salsas.",
      },
      {
        name: "Picada Milas",
        price: "$940",
        detail: "Milanesa de carne, pollo, papas fritas y huevo.",
      },
      {
        name: "Picada Mundialista",
        price: "$1150",
        detail:
          "Chorizos, panchos, milanesitas de pollo, papas fritas, huevo frito, provolone, cheddar, mayonesa y barbacoa.",
      },
      { name: "Papas Solas", price: "$280" },
      { name: "Papas Cheddar y Panceta", price: "$400" },
      { name: "Bastones de Muzzarella", price: "$390", detail: "Salsa alioli y barbacoa." },
      {
        name: "Gramajo XXL",
        price: "$690",
        detail: "Papas fritas, huevo, jamon, cebolla, morron, panceta y muzzarella.",
        note: "x persona $400",
      },
      { name: "Provoleta Capresse", price: "$400" },
      { name: "Croquetas de bondiola", price: "$370", detail: "6 unidades." },
    ],
  },
  {
    id: "milanesas",
    eyebrow: "Con guarnicion",
    title: "Milanesas",
    type: "comer",
    items: [
      { name: "Clásica", price: "$500" },
      { name: "Napolitana", price: "$580" },
      { name: "La Ramón", price: "$600", detail: "Cheddar, panceta y huevo frito." },
      { name: "Roquefort y Cebolla", price: "$580" },
    ],
  },
  {
    id: "hamburguesas",
    eyebrow: "Con guarnicion",
    title: "Hamburguesas",
    type: "comer",
    items: [
      {
        name: "Clásica",
        price: "$500",
        detail: "Burger de carne, muzzarella, huevo frito, tomate, lechuga, mayonesa y ketchup.",
      },
      {
        name: "Ramon Power",
        price: "$600",
        detail: "Burger de carne, doble cheddar, doble bacon, cebolla caramelizada, huevo frito y barbacoa.",
      },
      {
        name: "Mini hamburguesas",
        price: "$550",
        detail: "4 unidades: 2 de cebolla y barbacoa, 2 clasicas.",
      },
    ],
  },
  {
    id: "pizzas",
    eyebrow: "Al horno",
    title: "Pizzas",
    type: "comer",
    items: [
      { name: "Solo salsa", price: "$350" },
      { name: "Muzza", price: "$500" },
      { name: "Panceta y huevo frito", price: "$600" },
      { name: "Cherry y albahaca", price: "$570" },
      { name: "Roquefort y cebolla caramelizada", price: "$600" },
      { name: "Pepperoni", price: "$570" },
      { name: "Muzza, rúcula y bondiola", price: "$600" },
    ],
  },
  {
    id: "postres",
    eyebrow: "Final dulce",
    title: "Postres",
    type: "comer",
    items: [
      { name: "Flan casero con dulce de leche", price: "$290" },
      { name: "Brownie con dulce de leche y helado", price: "$290" },
      { name: "Cheesecake frutos rojos", price: "$290" },
    ],
  },
];

const drinkSections: MenuSection[] = [
  {
    id: "clasicos",
    eyebrow: "Barra",
    title: "Clasicos",
    type: "tomar",
    items: [
      { name: "Aperol Spritz", price: "$300" },
      { name: "Americano", price: "$320" },
      { name: "Caipirinha", price: "$310", note: "con maracuyá $340" },
      { name: "Caipiroska", price: "$310", note: "con maracuyá $340" },
      { name: "Caipi Jager", price: "$310" },
      { name: "Cuba Libre", price: "$310" },
      { name: "Campari / Naranja / Tónica", price: "$280" },
      { name: "Fernet Branca", price: "$290" },
      { name: "Gin Tonic", price: "$300" },
      { name: "Jager + Corte", price: "$320", note: "medida $220" },
      { name: "Jager + Energizante", price: "$400" },
      { name: "Mojito Clásico", price: "$290", note: "con maracuyá $320" },
      { name: "Mojito Jager", price: "$300" },
      { name: "Negroni", price: "$320" },
      { name: "Tinto de Verano", price: "$280" },
      { name: "Whiscola Black", price: "$320", note: "medida $250" },
      { name: "Vodka / Naranja / Pomelo", price: "$300" },
      { name: "Vermut Rojo", price: "$220" },
    ],
  },
  {
    id: "casa",
    eyebrow: "Recetas Ramon",
    title: "De la casa",
    type: "tomar",
    items: [
      { name: "Ramón Tonic", price: "$320", detail: "Gin, Aperol, tónica y decoración." },
      {
        name: "Tonico del Bosque",
        price: "$320",
        detail: "Gin macerado en mix de bayas del bosque, almíbar de frutos rojos, jugo de lima, tónica y decoración.",
      },
      {
        name: "Tonico Afrodisiaco",
        price: "$320",
        detail: "Gin, almíbar simple, jugo de limón, maracuyá y decoración.",
      },
      {
        name: "Tonico del ciervo",
        price: "$320",
        detail: "Jagermeister, jugo de lima, almíbar de romero, tónica y decoración.",
      },
      {
        name: "Diablo Verde",
        price: "$320",
        detail: "Gin, jugo de limón, almíbar de jengibre, tónica y decoración.",
      },
      {
        name: "Berry Fizz",
        price: "$320",
        detail: "Vodka, Campari, almíbar de frutos rojos, limón, soda y decoración.",
      },
    ],
  },
  {
    id: "sin-alcohol",
    eyebrow: "Refrescantes",
    title: "Sin alcohol",
    type: "tomar",
    items: [
      { name: "Limonada Clasica", price: "$180" },
      { name: "Limonada Menta y Jengibre", price: "$190" },
      { name: "Limonada Frutos Rojos", price: "$220" },
      { name: "Jugo de Naranja Natural", price: "$220" },
      { name: "Refrescos linea Pepsi", price: "$170" },
      { name: "Energizante", price: "$220" },
    ],
  },
  {
    id: "cerveza",
    eyebrow: "Bien fria",
    title: "Cerveza",
    type: "tomar",
    items: [
      { name: "Tiradas Ramón", price: "$240", detail: "Lager, IPA, Dubbel y Honey." },
      { name: "Tiradas Volcanica", price: "$250", detail: "Blonde, Doble IPA, IPA mango, APA y Porter." },
      { name: "Stella Artois - 1L", price: "$380" },
      { name: "Sin alcohol", price: "$220" },
    ],
  },
];

const allSections = [...foodSections, ...drinkSections];

type Vibe = "variado" | "picoteo" | "burgers" | "pizzas";

type PackLine = {
  label: string;
  qty: number;
  unitPrice: number;
};

type Pack = {
  title: string;
  tagline: string;
  lines: PackLine[];
};

function formatMoney(value: number) {
  return `$${Math.round(value).toLocaleString("es-UY")}`;
}
function getItemPrice(name: string): number {
  for (const section of allSections) {
    const found = section.items.find((i) => i.name.toLowerCase() === name.toLowerCase());
    if (found) {
      return parseInt(found.price.replace(/[^0-9]/g, ""), 10) || 0;
    }
  }
  return 0;
}

function buildPack(people: number, variantIndex: number = 0): Pack {
  let title: string;
  let tagline: string;
  const rawLines: { label: string; qty: number }[] = [];
  const variant = variantIndex % 4;

  if (people === 1) {
    switch (variant) {
      case 0:
        title = "Menú Burger & Trago";
        tagline = "Una hamburguesa contundente con tu trago preferido.";
        rawLines.push({ label: "Ramon Power", qty: 1 });
        rawLines.push({ label: "Ramón Tonic", qty: 1 });
        break;
      case 1:
        title = "Menú Milanesa & Postre";
        tagline = "Milanesa Napolitana con guarnición y un cierre dulce casero.";
        rawLines.push({ label: "Napolitana", qty: 1 });
        rawLines.push({ label: "Flan casero con dulce de leche", qty: 1 });
        rawLines.push({ label: "Limonada Clasica", qty: 1 });
        break;
      case 2:
        title = "Solo Picoteo & Birra";
        tagline = "Gramajo generoso con panceta, bien acompañado por una artesanal.";
        rawLines.push({ label: "Gramajo XXL", qty: 1 });
        rawLines.push({ label: "Tiradas Volcanica", qty: 1 });
        break;
      default:
        title = "Pizza & Aperitivo";
        tagline = "Pizza recién horneada con un aperitivo refrescante.";
        rawLines.push({ label: "Muzza, rúcula y bondiola", qty: 1 });
        rawLines.push({ label: "Aperol Spritz", qty: 1 });
        break;
    }
  } else if (people === 2) {
    switch (variant) {
      case 0:
        title = "Pack Dúo: Picada al Centro";
        tagline = "Una buena picada para compartir al centro y 2 tragos de la casa.";
        rawLines.push({ label: "Picada Ramón", qty: 1 });
        rawLines.push({ label: "Ramón Tonic", qty: 2 });
        break;
      case 1:
        title = "Pack Dúo: 2 Platos Individuales";
        tagline = "Dos platos individuales completos (burger & milanesa) con tragos.";
        rawLines.push({ label: "Ramon Power", qty: 1 });
        rawLines.push({ label: "La Ramón", qty: 1 });
        rawLines.push({ label: "Gin Tonic", qty: 2 });
        break;
      case 2:
        title = "Pack Dúo: Pizza & Entradita";
        tagline = "Pizza artesanal, bastones crocantes de muzza y cerveza tirada.";
        rawLines.push({ label: "Muzza, rúcula y bondiola", qty: 1 });
        rawLines.push({ label: "Bastones de Muzzarella", qty: 1 });
        rawLines.push({ label: "Tiradas Ramón", qty: 2 });
        break;
      default:
        title = "Pack Dúo: Picada Milas & Fernet";
        tagline = "Milanesas trozadas con papas y una buena ronda de Fernet.";
        rawLines.push({ label: "Picada Milas", qty: 1 });
        rawLines.push({ label: "Fernet Branca", qty: 2 });
        break;
    }
  } else if (people <= 4) {
    switch (variant) {
      case 0:
        title = "Pack Junte: Picada & Pizza";
        tagline = "Picada abundante al centro, pizza crujiente y tragos de la casa.";
        rawLines.push({ label: "Picada Ramón", qty: 1 });
        rawLines.push({ label: "Pepperoni", qty: 1 });
        rawLines.push({ label: "Ramón Tonic", qty: people });
        break;
      case 1:
        title = "Pack Junte: Platos Individuales";
        tagline = "Una hamburguesa o milanesa completa para cada uno con papas extra.";
        rawLines.push({ label: "Ramon Power", qty: Math.ceil(people / 2) });
        rawLines.push({ label: "Napolitana", qty: Math.floor(people / 2) });
        rawLines.push({ label: "Papas Cheddar y Panceta", qty: 1 });
        rawLines.push({ label: "Gin Tonic", qty: people });
        break;
      case 2:
        title = "Pack Junte: Variedad de Pizzas";
        tagline = "Dos pizzas artesanales distintas, croquetas de bondiola y cervezas.";
        rawLines.push({ label: "Muzza, rúcula y bondiola", qty: 1 });
        rawLines.push({ label: "Roquefort y cebolla caramelizada", qty: 1 });
        rawLines.push({ label: "Croquetas de bondiola", qty: 1 });
        rawLines.push({ label: "Tiradas Volcanica", qty: people });
        break;
      default:
        title = "Pack Junte: Gran Picoteo";
        tagline = "Picada Mundialista completa con provolone y choricitos + gramajo.";
        rawLines.push({ label: "Picada Mundialista", qty: 1 });
        rawLines.push({ label: "Gramajo XXL", qty: 1 });
        rawLines.push({ label: "Tiradas Ramón", qty: people });
        break;
    }
  } else if (people <= 6) {
    switch (variant) {
      case 0:
        title = "Pack Banda: Picadas & Pizzas";
        tagline = "Picada Mundialista, dos pizzas recién horneadas y ronda de tragos.";
        rawLines.push({ label: "Picada Mundialista", qty: 1 });
        rawLines.push({ label: "Muzza, rúcula y bondiola", qty: 1 });
        rawLines.push({ label: "Pepperoni", qty: 1 });
        rawLines.push({ label: "Ramón Tonic", qty: people });
        break;
      case 1:
        title = "Pack Banda: Hamburguesas para Todos";
        tagline = "Burgers potentes para la mesa, mini hamburguesas y tiradas.";
        rawLines.push({ label: "Ramon Power", qty: Math.ceil(people * 0.7) });
        rawLines.push({ label: "Mini hamburguesas", qty: 1 });
        rawLines.push({ label: "Gramajo XXL", qty: 1 });
        rawLines.push({ label: "Tiradas Ramón", qty: people });
        break;
      case 2:
        title = "Pack Banda: Pizzas & Frituras";
        tagline = "Tres pizzas variadas, bastones de muzza y provoleta capresse.";
        rawLines.push({ label: "Muzza, rúcula y bondiola", qty: 1 });
        rawLines.push({ label: "Panceta y huevo frito", qty: 1 });
        rawLines.push({ label: "Pepperoni", qty: 1 });
        rawLines.push({ label: "Bastones de Muzzarella", qty: 1 });
        rawLines.push({ label: "Tiradas Volcanica", qty: people });
        break;
      default:
        title = "Pack Banda: Doble Picada & Postres";
        tagline = "Dos picadas abundantes al centro para picar sin parar y postres.";
        rawLines.push({ label: "Picada Mundialista", qty: 1 });
        rawLines.push({ label: "Picada Milas", qty: 1 });
        rawLines.push({ label: "Postre a elección", qty: Math.ceil(people / 3) });
        rawLines.push({ label: "Gin Tonic", qty: people });
        break;
    }
  } else {
    // 7+ personas
    switch (variant) {
      case 0:
        title = "Pack Fiesta: Menú Completo";
        tagline = "Mesa gigante con picadas, pizzas al centro y ronda de tragos.";
        rawLines.push({ label: "Picada Mundialista", qty: Math.ceil(people / 4) });
        rawLines.push({ label: "Pizza Muzza, rúcula y bondiola", qty: Math.ceil(people / 4) });
        rawLines.push({ label: "Postre a elección", qty: Math.ceil(people / 3) });
        rawLines.push({ label: "Ramón Tonic", qty: people });
        break;
      case 1:
        title = "Pack Fiesta: Burgers & Picoteo";
        tagline = "Hamburguesas Ramon Power, picadas de milas y cervezas.";
        rawLines.push({ label: "Ramon Power", qty: Math.ceil(people * 0.6) });
        rawLines.push({ label: "Picada Milas", qty: Math.ceil(people / 4) });
        rawLines.push({ label: "Papas Cheddar y Panceta", qty: Math.ceil(people / 4) });
        rawLines.push({ label: "Tiradas Ramón", qty: people });
        break;
      case 2:
        title = "Pack Fiesta: Pizzada & Entradas";
        tagline = "Variedad de pizzas recién salidas, entradas crujientes y tragos.";
        rawLines.push({ label: "Pizza Muzza, rúcula y bondiola", qty: Math.ceil(people / 3) });
        rawLines.push({ label: "Pepperoni", qty: Math.floor(people / 4) });
        rawLines.push({ label: "Bastones de Muzzarella", qty: Math.ceil(people / 4) });
        rawLines.push({ label: "Gin Tonic", qty: people });
        break;
      default:
        title = "Pack Fiesta: Súper Picada";
        tagline = "Varias picadas mundialistas, gramajos XXL y cerveza artesanal.";
        rawLines.push({ label: "Picada Mundialista", qty: Math.ceil(people / 3) });
        rawLines.push({ label: "Gramajo XXL", qty: Math.ceil(people / 4) });
        rawLines.push({ label: "Tiradas Volcanica", qty: people });
        break;
    }
  }

  const lines: PackLine[] = rawLines.map((item) => {
    let unitPrice = getItemPrice(item.label);
    if (unitPrice === 0) {
      if (item.label.includes("Postre")) unitPrice = 290;
      else if (item.label.includes("Tirada")) unitPrice = 240;
      else unitPrice = 400;
    }
    return {
      label: item.label,
      qty: item.qty,
      unitPrice,
    };
  });

  return { title, tagline, lines };
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"
        fill="currentColor"
      />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 8.5c4.7-4.3 11.3-4.3 16 0M6.7 12c3.1-2.7 7.5-2.7 10.6 0M9.5 15.5c1.5-1.3 3.5-1.3 5 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="18.3" r="1.15" fill="currentColor" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 8.5c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.6 1.4c.1.3 0 .5-.2.7l-.4.5c.5 1 1.3 1.8 2.4 2.3l.6-.6c.2-.2.4-.3.7-.2l1.4.6c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.7-1 .4-3.4-.4-5.2-2.2C8.8 10.3 8.6 9.4 9 8.5Z" fill="currentColor" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5v3M12 18.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" fill="currentColor" />
    </svg>
  );
}

function ThemeToggle({
  theme,
  onToggle,
  className,
}: {
  theme: Theme;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`theme-toggle${className ? ` ${className}` : ""}`}
      onClick={onToggle}
      aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function MenuItem({ item }: { item: Dish }) {
  return (
    <article className="menu-item">
      <div className="menu-line">
        <h3>{item.name}</h3>
        <span className="menu-dots" />
        <strong>{item.price}</strong>
      </div>
      {(item.detail || item.note) && (
        <div className="menu-meta">
          {item.detail && <p>{item.detail}</p>}
          {item.note && <span>{item.note}</span>}
        </div>
      )}
    </article>
  );
}

function MenuBlock({ section, index }: { section: MenuSection; index: number }) {
  return (
    <section className="menu-section" id={section.id}>
      <div className="section-marker" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="section-heading">
        <p>{section.eyebrow}</p>
        <h2>{section.title}</h2>
      </div>
      <div className="section-rule" />
      <div className="menu-list">
        {section.items.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
    </svg>
  );
}

function SuggestionWidget({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [people, setPeople] = useState(2);
  const [variantIndex, setVariantIndex] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmed(false);
      setPeople(2);
      setVariantIndex(0);
    }
  }, [open]);

  const pack = useMemo(() => buildPack(people, variantIndex), [people, variantIndex]);
  const total = pack.lines.reduce((sum, line) => sum + line.qty * line.unitPrice, 0);
  const perPerson = total / people;

  const clampPeople = (value: number) => Math.min(20, Math.max(1, value));

  return (
    <div className={`suggest-overlay${open ? " suggest-overlay-open" : ""}`} aria-hidden={!open}>
      <button className="suggest-backdrop" aria-label="Cerrar" onClick={onClose} tabIndex={open ? 0 : -1} />
      <div className="suggest-sheet" role="dialog" aria-modal="true" aria-label="Armar pedido sugerido">
        <button className="suggest-close" onClick={onClose} aria-label="Cerrar">
          <CloseIcon />
        </button>

        <h3>¿Cuántos son en la mesa?</h3>

        <div className="suggest-stepper">
          <button
            type="button"
            aria-label="Restar persona"
            onClick={() => setPeople((n) => clampPeople(n - 1))}
          >
            −
          </button>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            value={people}
            onChange={(e) => setPeople(clampPeople(Number(e.target.value) || 1))}
          />
          <button
            type="button"
            aria-label="Sumar persona"
            onClick={() => setPeople((n) => clampPeople(n + 1))}
          >
            +
          </button>
          <span>{people === 1 ? "persona" : "personas"}</span>
        </div>

        <div className="suggest-result">
          <p className="suggest-kicker suggest-kicker-alt">{pack.title}</p>
          <p className="suggest-tagline">{pack.tagline}</p>

          <table className="suggest-ticket">
            <tbody>
              {pack.lines.map((line, i) => (
                <tr key={`${line.label}-${i}`}>
                  <td className="suggest-ticket-qty">{line.qty}×</td>
                  <td className="suggest-ticket-label">{line.label}</td>
                  <td className="suggest-ticket-amount">{formatMoney(line.qty * line.unitPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="suggest-price">
            <span>{formatMoney(total)}</span>
            <small>{formatMoney(perPerson)} por persona</small>
          </div>

          <div className="suggest-actions suggest-actions-grid">
            <button
              type="button"
              className="button-secondary-suggest"
              onClick={() => setVariantIndex((v) => v + 1)}
              title="Cambiar propuesta"
            >
              <RefreshIcon /> Probar otro combo
            </button>
            <button
              type="button"
              className={`button-primary suggest-confirm${confirmed ? " suggest-confirm-done" : ""}`}
              onClick={() => setConfirmed(true)}
            >
              {confirmed ? "Pedido anotado ✓" : "Anotar este pedido"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<"todo" | "comer" | "tomar">("todo");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());
  const sections = useMemo(
    () => allSections.filter((section) => view === "todo" || section.type === view),
    [view],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  useEffect(() => {
    document.body.style.overflow = menuOpen || suggestOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, suggestOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <nav className={`topbar${scrolled ? " topbar-solid" : ""}${menuOpen ? " topbar-open" : ""}`} aria-label="Navegacion principal">
        <a className="nav-mark" href="#inicio" aria-label="Ramón, inicio" onClick={closeMenu}>
          <img src={LOGO_URL} alt="Ramón" />
        </a>
        <a className="nav-link nav-link-desktop" href="#carta">La carta</a>
        <a className="nav-link nav-link-desktop" href="#contacto">Contacto</a>
        <div className="topbar-actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            className={`nav-burger${menuOpen ? " nav-burger-open" : ""}`}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`nav-drawer${menuOpen ? " nav-drawer-open" : ""}`} role="dialog" aria-hidden={!menuOpen}>
        <a href="#carta" onClick={closeMenu}>La carta</a>
        <a href="#contacto" onClick={closeMenu}>Contacto</a>
      </div>

      <header className="hero" id="inicio">

        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-kicker">Cordón, Montevideo</p>
          <h1>
            <span>RAMON</span>
            <i>comer, brindar, volver.</i>
          </h1>
          <p className="hero-copy">
            Una carta para las noches que empiezan con una picada y no tienen apuro por terminar.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#carta">
              Ver la carta <ArrowDown />
            </a>
            <button className="button-suggest-hero" onClick={() => setSuggestOpen(true)}>
              <SparkleIcon /> ¿Qué pedimos? Armar pack
            </button>
          </div>
        </div>
        <p className="hero-side-note">Hecho para quedarse</p>
        <a className="hero-scroll" href="#carta" aria-label="Ir a la carta">
          <span>desliza para entrar</span>
          <ArrowDown />
        </a>
      </header>

      <main>
        <section className="menu" id="carta" aria-label="Carta digital">
          <div className="menu-top">
            <div>
              <p className="eyebrow">La carta</p>
              <h2>Elegí el mood.<br />Nosotros ponemos el sabor.</h2>
            </div>
            <p className="menu-note">Precios en pesos uruguayos.</p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filtrar carta">
            {[
              { key: "todo", label: "Todo" },
              { key: "comer", label: "Para comer" },
              { key: "tomar", label: "Para tomar" },
            ].map((filter) => (
              <button
                className={view === filter.key ? "filter-active" : ""}
                key={filter.key}
                onClick={() => setView(filter.key as "todo" | "comer" | "tomar")}
                role="tab"
                aria-selected={view === filter.key}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="menu-sections">
            {sections.map((section) => (
              <MenuBlock key={section.id} section={section} index={allSections.indexOf(section)} />
            ))}
          </div>
        </section>

        <section className="insta-strip" aria-label="Seguinos en Instagram">
          <a className="insta-strip-link" href="https://www.instagram.com/ramon_cordon/" target="_blank" rel="noreferrer">
            <InstagramIcon />
            <span className="insta-strip-text">
              Seguinos en <strong>@ramon_cordon</strong>
            </span>
          </a>
        </section>

        <section className="closing" id="contacto">
          <div className="closing-image" role="img" aria-label="Hamburguesa con papas y cerveza" />
          <div className="closing-content">
            <p className="eyebrow">Que se repita</p>
            <h2>La noche<br /><em>es de Ramon.</em></h2>
            <a className="button-light" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
              Hablar por WhatsApp <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-logo" href="#inicio">
          <img src={LOGO_URL} alt="Ramón" />
          <span>RAMON</span>
        </a>
        <div className="footer-links">
          <a href="https://www.instagram.com/ramon_cordon/" target="_blank" rel="noreferrer">
            <InstagramIcon /> @ramon_cordon
          </a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            <WhatsappIcon /> 092 441 353
          </a>
          <span className="footer-wifi">
            <WifiIcon /> Wifi: {WIFI_PASSWORD}
          </span>
        </div>
        <p>Montevideo, Uruguay</p>
      </footer>

      <SuggestionWidget open={suggestOpen} onClose={() => setSuggestOpen(false)} />

      <div className={`fab-stack${menuOpen ? " fab-stack-hidden" : ""}`}>
        <button className="fab-suggest" onClick={() => setSuggestOpen(true)} aria-label="Armá tu pack">
          <SparkleIcon />
          <span>¿Qué pedimos?</span>
        </button>
        <a
          className="fab-whatsapp"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Escribir por WhatsApp"
        >
          <WhatsappIcon />
        </a>
      </div>
    </div>
  );
}