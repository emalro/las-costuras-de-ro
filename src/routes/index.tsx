import { createFileRoute } from "@tanstack/react-router";
import {
  Scissors,
  Heart,
  Wrench,
  Shirt,
  Ruler,
  Clock,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import heroImg from "../assets/hero-sewing.jpg";
import { LocationMap } from "../components/location-map";
import {
  ADDRESS,
  CITY,
  FACEBOOK_URL,
  HOURS,
  INSTAGRAM_URL,
  MAP_COORDS,
  SITE_URL,
  WHATSAPP,
  WHATSAPP_URL,
} from "../lib/site";

const [lat, lon] = MAP_COORDS.split(",").map((n) => n.trim());

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Las Costuras de Ro — Arreglos de Ropa en Rosario" },
      {
        name: "description",
        content:
          "Ruedos, cambios de cierre, parches y agrandado o achique de prendas en Rosario, Santa Fe.",
      },
      {
        property: "og:title",
        content: "Las Costuras de Ro — Arreglos de Ropa en Rosario",
      },
      {
        property: "og:description",
        content:
          "Ruedos, cambios de cierre, parches y agrandado o achique de prendas en Rosario, Santa Fe.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_AR" },
      ...(SITE_URL
        ? [
            { property: "og:url", content: `${SITE_URL}/` },
            { property: "og:image", content: `${SITE_URL}/og.jpg` },
            { name: "twitter:image", content: `${SITE_URL}/og.jpg` },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: SITE_URL ? [{ rel: "canonical", href: `${SITE_URL}/` }] : [],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          image: SITE_URL ? `${SITE_URL}/og.jpg` : undefined,
          openingHours: HOURS.map((h) => h.schema).filter(Boolean),
          geo:
            lat && lon ? { "@type": "GeoCoordinates", latitude: lat, longitude: lon } : undefined,
          name: "Las Costuras de Ro",
          description:
            "Ruedos, cambios de cierre, parches y agrandado o achique de prendas en Rosario, Santa Fe.",
          telephone: WHATSAPP || undefined,
          url: SITE_URL || undefined,
          address: {
            "@type": "PostalAddress",
            streetAddress: ADDRESS || undefined,
            addressLocality: "Rosario",
            addressRegion: "Santa Fe",
            addressCountry: "AR",
          },
          areaServed: "Rosario, Santa Fe, Argentina",
          sameAs: [INSTAGRAM_URL, FACEBOOK_URL].filter(Boolean),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2.5">
            <img
              src="/favicon.png"
              alt="Logo Las Costuras de Ro"
              className="h-10 w-10 rounded-md object-contain"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-foreground">
              Las Costuras de Ro
            </span>
          </a>

          <div className="flex items-center gap-4">
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribinos por WhatsApp"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Escribinos</span>
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Materiales de costura sobre una mesa de madera"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/55" />
        </div>
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-background/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            <Heart className="h-4 w-4 fill-current" />
            Hecho a mano con amor
          </div>
          <h1 className="max-w-2xl font-serif text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl md:text-6xl">
            Arreglamos prendas para todo Rosario
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/90">
            Ruedos, cambios de cierre, parches y ajustes de talle, con dedicación y cariño.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5" />
                Contactar por WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Servicios
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl">
            ¿Qué hacemos?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Cada prenda merece una segunda oportunidad. Estos son algunos de los trabajos que
            realizamos.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ServiceCard
            icon={<Scissors className="h-7 w-7" />}
            title="Ruedos"
            description="Acortamos o alargamos pantalones, jeans, polleras y vestidos."
          />
          <ServiceCard
            icon={<Wrench className="h-7 w-7" />}
            title="Cambio de cierres"
            description="Reemplazamos cierres rotos o dañados en pantalones, camperas, vestidos y más."
          />
          <ServiceCard
            icon={<Shirt className="h-7 w-7" />}
            title="Parches"
            description="Cubrimos roturas y zonas gastadas para que sigas usando tu prenda."
          />
          <ServiceCard
            icon={<Ruler className="h-7 w-7" />}
            title="Agrandado y achique"
            description="Ajustamos el talle para que la ropa te quede cómoda."
          />
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-5xl px-6">
        <div className="h-px bg-border" />
      </div>

      {/* Location */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              Ubicación
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              ¿Dónde encontrarnos?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Estamos en la zona norte de Rosario. Podés acercarte o coordinar para retirar y
              entregar prendas.
            </p>
            <div className="mt-8 space-y-4">
              {ADDRESS && (
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{ADDRESS}</p>
                    <p className="text-sm text-muted-foreground">{CITY}</p>
                  </div>
                </div>
              )}
              {WHATSAPP && (
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">WhatsApp: {WHATSAPP}</p>
                    <p className="text-sm text-muted-foreground">Escribinos para coordinar</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <dl className="grid grid-cols-[auto_auto] gap-x-4">
                  {HOURS.map((h) => (
                    <div key={h.label} className="contents">
                      <dt className="font-medium text-foreground">{h.label}</dt>
                      <dd className="text-muted-foreground">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          {ADDRESS && <LocationMap />}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground sm:text-4xl">
            ¿Tenés una prenda que necesita arreglo?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90">
            Escribinos por WhatsApp y te damos un presupuesto sin compromiso.
          </p>
          {WHATSAPP_URL && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-8 py-3.5 text-base font-semibold text-foreground shadow-lg transition-all hover:bg-background/90 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir presupuesto
            </a>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <span className="font-serif text-xl font-bold text-foreground">
                Las Costuras de Ro
              </span>
              <p className="mt-1 text-sm text-muted-foreground">
                Arreglos de ropa con amor — Rosario, Argentina
              </p>
            </div>
            <div className="flex items-center gap-3">
              {INSTAGRAM_URL && (
                <SocialLink
                  href={INSTAGRAM_URL}
                  label="Instagram"
                  icon={<Instagram className="h-5 w-5" />}
                />
              )}
              {FACEBOOK_URL ? (
                <SocialLink
                  href={FACEBOOK_URL}
                  label="Facebook"
                  icon={<Facebook className="h-5 w-5" />}
                />
              ) : null}
              {WHATSAPP_URL && (
                <SocialLink
                  href={WHATSAPP_URL}
                  label="WhatsApp"
                  icon={<MessageCircle className="h-5 w-5" />}
                />
              )}
            </div>
          </div>
          <div className="mt-8 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Las Costuras de Ro. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:shadow-md">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <h3 className="mt-5 font-serif text-xl font-semibold text-card-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {icon}
    </a>
  );
}
