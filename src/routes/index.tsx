import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, MessageCircle, Scale } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Edigar Mendes | Advocacia" },
      {
        name: "description",
        content:
          "Atuação jurídica estratégica, compromisso e atendimento personalizado. Conheça o trabalho do advogado Edigar Mendes.",
      },
      { property: "og:title", content: "Edigar Mendes | Advocacia" },
      {
        property: "og:description",
        content: "Atuação jurídica estratégica e atendimento personalizado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Áreas de Atuação", href: "#areas-de-atuacao" },
  { label: "Perfil Profissional", href: "#perfil-profissional" },
];

function Index() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101112] text-[#f5f2ec] selection:bg-[#b99a62] selection:text-[#101112]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101112]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-14">
          <a href="#inicio" className="group flex shrink-0 items-center gap-3" aria-label="Edigar Mendes - início">
            <span className="flex h-10 w-10 items-center justify-center border border-[#b99a62]/60 text-[#c7aa75]">
              <Scale size={20} strokeWidth={1.5} />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[17px] tracking-[0.08em] text-white">EDIGAR MENDES</span>
              <span className="mt-1 block text-[9px] tracking-[0.28em] text-[#b99a62]">ADVOCACIA</span>
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] tracking-[0.08em] text-white/65 transition-colors hover:text-[#c7aa75]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="https://wa.me/?text=Olá,%20gostaria%20de%20informações%20sobre%20o%20atendimento%20jurídico."
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#b99a62] px-3 py-3 text-[10px] font-semibold tracking-[0.12em] text-[#d2b77f] transition-all hover:bg-[#b99a62] hover:text-[#101112] sm:px-5 sm:text-[11px]"
            aria-label="Entrar em contato pelo WhatsApp"
          >
            <MessageCircle size={15} />
            <span className="hidden sm:inline">FALE COM O ADVOGADO</span>
            <span className="sm:hidden">WHATSAPP</span>
            <ArrowUpRight size={14} className="hidden sm:block" />
          </a>
        </div>
        <nav aria-label="Navegação móvel" className="flex items-center justify-center gap-6 border-t border-white/[0.06] px-3 py-3 md:hidden">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[10px] tracking-[0.04em] text-white/65 transition-colors hover:text-[#c7aa75]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section id="inicio" className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1600px] grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative order-2 flex min-h-[510px] flex-col justify-center px-7 py-16 sm:px-12 lg:order-1 lg:min-h-[calc(100svh-76px)] lg:px-16 xl:px-24">
          <div className="absolute left-0 top-16 hidden h-20 w-px bg-[#b99a62]/70 lg:block" />
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b99a62]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c7aa75] sm:text-[11px]">
              Advocacia & Consultoria Jurídica
            </span>
          </div>

          <h1 className="max-w-[650px] font-serif text-[clamp(3.25rem,6.4vw,6.3rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#f5f2ec]">
            Edigar
            <br />
            <span className="text-[#c7aa75]">Mendes.</span>
          </h1>

          <div className="mt-8 h-px w-20 bg-[#b99a62]/80" />

          <p className="mt-7 max-w-[440px] text-[14px] leading-[1.9] text-white/65 sm:text-[15px]">
            Atuação jurídica pautada pela seriedade, estratégia e compromisso com cada história. Defesa de direitos com responsabilidade e atenção aos detalhes.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="https://wa.me/?text=Olá,%20gostaria%20de%20agendar%20uma%20conversa."
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#b99a62] px-7 text-[11px] font-semibold tracking-[0.13em] text-[#151515] transition-colors hover:bg-[#d0b47d]"
            >
              <MessageCircle size={17} />
              SOLICITAR ATENDIMENTO
              <ArrowUpRight size={15} />
            </a>
            <a
              href="#perfil-profissional"
              className="inline-flex min-h-14 items-center justify-center gap-2 border border-white/20 px-6 text-[10px] tracking-[0.13em] text-white/75 transition-colors hover:border-[#b99a62] hover:text-[#d2b77f]"
            >
              CONHEÇA O ADVOGADO
              <ArrowDown size={14} />
            </a>
          </div>

          <div className="mt-16 flex items-center gap-4 border-t border-white/10 pt-6">
            <span className="font-serif text-[26px] text-[#b99a62]">01</span>
            <span className="max-w-[210px] text-[9px] uppercase leading-[1.7] tracking-[0.2em] text-white/40">
              Presença, confiança e compromisso em cada etapa.
            </span>
          </div>
        </div>

        <div className="relative order-1 min-h-[48svh] overflow-hidden bg-[#1a1b1c] sm:min-h-[58svh] lg:order-2 lg:min-h-[calc(100svh-76px)]">
          <img
            src="/Capa%20ADV%20Profile.png"
            alt="Retrato profissional do advogado Edigar Mendes"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101112]/65 via-transparent to-[#101112]/10 lg:bg-gradient-to-r lg:from-[#101112]/20 lg:via-transparent lg:to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-3 border-l border-[#c7aa75] pl-4 lg:bottom-10 lg:left-10">
            <span className="text-[9px] uppercase tracking-[0.24em] text-white/80">Atuação com propósito</span>
          </div>
          <div className="absolute right-6 top-6 hidden border border-white/25 px-4 py-3 text-[9px] tracking-[0.22em] text-white/80 sm:block lg:right-10 lg:top-10">
            ADVOCACIA
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#b99a62]/50 to-transparent" />
      <div className="sr-only" id="areas-de-atuacao" aria-label="Seção de áreas de atuação, a ser desenvolvida" />
      <div className="sr-only" id="perfil-profissional" aria-label="Seção de perfil profissional, a ser desenvolvida" />
    </main>
  );
}
