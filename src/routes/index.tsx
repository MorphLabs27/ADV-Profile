import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Facebook, Instagram, MapPin, MessageCircle, Phone, Scale } from "lucide-react";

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
  { label: "Local", href: "#local" },
];

const practiceAreas = [
  {
    number: "01",
    title: "Direito Trabalhista",
    description: "Orientação e defesa em questões relacionadas às relações de trabalho, direitos e deveres de empregados e empregadores.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=85",
    alt: "Profissionais reunidos em ambiente corporativo",
  },
  {
    number: "02",
    title: "Direito Bancário",
    description: "Análise de contratos, cobranças, juros e outras questões envolvendo instituições e serviços financeiros.",
    image: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=1000&q=85",
    alt: "Ambiente de trabalho ligado ao setor financeiro",
  },
  {
    number: "03",
    title: "Direito do Consumidor",
    description: "Proteção dos direitos do consumidor em relações de compra, contratação de serviços e conflitos de consumo.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
    alt: "Atendimento e relação de consumo",
  },
  {
    number: "04",
    title: "Direito Previdenciário",
    description: "Orientação em benefícios previdenciários, aposentadorias, revisões e questões relacionadas ao INSS.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85",
    alt: "Documentos organizados sobre uma mesa de trabalho",
  },
  {
    number: "05",
    title: "Direito da Saúde",
    description: "Atuação em demandas relacionadas ao acesso à saúde, planos de saúde, tratamentos e direitos dos pacientes.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
    alt: "Profissional de saúde em ambiente clínico",
  },
  {
    number: "06",
    title: "Direito Imobiliário",
    description: "Orientação em compra e venda de imóveis, contratos, locações, regularização imobiliária e conflitos relacionados a propriedades.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=85",
    alt: "Residência moderna representando questões imobiliárias",
  },
];

function Index() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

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

      <section id="areas-de-atuacao" className="relative scroll-mt-32 bg-[#151617] px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
            <div data-reveal className="reveal-item max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-10 bg-[#b99a62]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c7aa75]">
                  Como podemos ajudar
                </span>
              </div>
              <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.035em] text-[#f5f2ec]">
                Áreas de <span className="text-[#c7aa75]">atuação.</span>
              </h2>
              <p className="mt-3 max-w-xl text-[13px] leading-[1.7] text-white/55 sm:text-[14px]">
                Conheça as principais áreas de atuação e saiba como uma orientação jurídica pode ajudar em cada situação.
              </p>
            </div>
            <p className="max-w-[250px] border-l border-[#b99a62]/60 pl-4 text-[10px] uppercase leading-[1.8] tracking-[0.16em] text-white/40">
              Atendimento atento às particularidades de cada caso.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {practiceAreas.map((area, index) => (
              <article
                key={area.number}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
                className="reveal-item group relative flex min-h-[270px] flex-col justify-end overflow-hidden border border-white/10 bg-[#202122] sm:min-h-[285px]"
              >
                <img
                  src={area.image}
                  alt={area.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-[#101112]/55 to-[#101112]/10" />
                <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#c7aa75] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="relative z-10 p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-serif text-[21px] text-[#c7aa75]">{area.number}</span>
                    <span className="h-px w-12 bg-[#c7aa75]/70 transition-all duration-500 group-hover:w-20" />
                  </div>
                  <h3 className="font-serif text-[22px] leading-tight text-white sm:text-[24px]">{area.title}</h3>
                  <p className="mt-2 max-w-[390px] text-[12px] leading-[1.65] text-white/65">{area.description}</p>
                  <a
                    href="https://wa.me/?text=Olá,%20gostaria%20de%20informações%20sobre%20atendimento%20jurídico."
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.14em] text-[#d2b77f] transition-colors hover:text-white"
                  >
                    SAIBA MAIS <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[9px] uppercase tracking-[0.16em] text-white/35 sm:text-[10px]">
            <span>Atuação jurídica especializada</span>
            <span>Deslize para explorar</span>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#b99a62]/50 to-transparent" />

      <section
        id="perfil-profissional"
        className="relative isolate scroll-mt-32 overflow-hidden bg-[#101112] px-5 py-14 sm:px-8 lg:px-14 lg:py-20"
      >
        <img
          src="/Capa%20ADV%20Profile.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-[#101112]/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101112]/55 via-[#101112]/30 to-[#101112]/45" />

        <div className="mx-auto max-w-[1320px]">
          <div className="mb-8 flex items-center gap-3" data-reveal>
            <span className="h-px w-10 bg-[#b99a62]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c7aa75]">
              Conheça o profissional
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:items-start lg:gap-14">
            <div data-reveal className="reveal-item">
              <h2 className="max-w-md font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.02] tracking-[-0.035em] text-[#f5f2ec]">
                Perfil <span className="text-[#c7aa75]">profissional.</span>
              </h2>
              <div className="mt-6 h-px w-20 bg-[#b99a62]/80" />
              <p className="mt-5 text-[11px] uppercase leading-[1.8] tracking-[0.18em] text-white/55">
                Edigar Mendes
                <span className="mt-1 block text-[#c7aa75]">Advogado · OAB/BA 99.999</span>
              </p>
            </div>

            <div data-reveal className="reveal-item space-y-5 text-[13px] leading-[1.9] text-white/80 sm:text-[14px]">
              <p>
                Com uma atuação pautada pela análise técnica, estratégia jurídica e compromisso com resultados, o advogado construiu sua trajetória profissional com foco na compreensão dos direitos e na busca por soluções jurídicas consistentes.
              </p>
              <p>
                Sua experiência envolve a análise criteriosa de contratos, documentos e relações jurídicas, identificando possíveis irregularidades, violações de direitos e oportunidades de defesa.
              </p>
              <p>
                Inscrito na OAB/BA sob o nº 99.999, atua em XXXXXXX e região do XXXXX, com atendimento nas áreas de Direito Trabalhista, Direito Bancário, Direito do Consumidor, Direito Previdenciário, Direito da Saúde e Direito Imobiliário.
              </p>
              <p>
                Cada demanda é conduzida de maneira individualizada, considerando as particularidades dos fatos, a documentação apresentada e os fundamentos legais aplicáveis.
              </p>
              <p className="border-l-2 border-[#b99a62] pl-5 font-serif text-[17px] leading-[1.65] text-[#e5d3ae] sm:text-[19px]">
                Sua filosofia de atuação é simples: conhecimento jurídico, análise estratégica e defesa responsável dos direitos de cada cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#b99a62]/50 to-transparent" />

      <section id="local" className="scroll-mt-32 bg-[#151617] px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-9" data-reveal>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b99a62]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#c7aa75]">
                Atendimento e contato
              </span>
            </div>
            <h2 className="font-serif text-[clamp(2.3rem,4.5vw,4rem)] font-normal leading-[1.05] tracking-[-0.035em] text-[#f5f2ec]">
              Onde o atendimento <span className="text-[#c7aa75]">acontece.</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <div
              data-reveal
              className="reveal-item group relative flex min-h-[250px] items-center justify-center overflow-hidden border border-white/10 bg-[#202122] sm:min-h-[300px]"
            >
              <div className="absolute inset-0 opacity-20" aria-hidden="true">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(199,170,117,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(199,170,117,0.18)_1px,transparent_1px)] bg-[size:34px_34px]" />
              </div>
              <div className="relative z-10 flex max-w-xs flex-col items-center px-6 text-center">
                <span className="mb-4 flex h-12 w-12 items-center justify-center border border-[#b99a62]/60 text-[#c7aa75]">
                  <MapPin size={22} strokeWidth={1.4} />
                </span>
                <h3 className="font-serif text-xl text-white">Localização do escritório</h3>
                <p className="mt-2 text-[12px] leading-[1.7] text-white/50">
                  O mapa do Google será exibido aqui após a confirmação do endereço.
                </p>
                <span className="mt-5 border border-white/15 px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-white/40">
                  MAPA EM BREVE
                </span>
              </div>
            </div>

            <div data-reveal className="reveal-item flex flex-col justify-center border border-white/10 bg-[#101112]/70 p-6 sm:p-8 lg:p-10">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#c7aa75]">Atendimento jurídico</span>
              <h3 className="mt-3 font-serif text-[26px] leading-tight text-white sm:text-[30px]">
                Vamos conversar?
              </h3>
              <p className="mt-3 max-w-xl text-[13px] leading-[1.8] text-white/60">
                Entre em contato para obter informações sobre o atendimento e esclarecer suas dúvidas iniciais.
              </p>

              <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3 text-[12px] text-white/75">
                  <Phone size={16} className="shrink-0 text-[#c7aa75]" />
                  <span>Contato direto com o advogado</span>
                </div>
                <a
                  href="https://wa.me/?text=Olá,%20gostaria%20de%20informações%20sobre%20o%20atendimento%20jurídico."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 w-fit items-center gap-2 border border-[#b99a62] px-5 text-[10px] font-semibold tracking-[0.13em] text-[#d2b77f] transition-colors hover:bg-[#b99a62] hover:text-[#101112]"
                >
                  <MessageCircle size={15} />
                  FALAR PELO WHATSAPP
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">Redes sociais</span>
                <div className="mt-3 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-[10px] tracking-[0.1em] text-white/50">
                    <Instagram size={15} /> INSTAGRAM
                  </span>
                  <span className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-[10px] tracking-[0.1em] text-white/50">
                    <Facebook size={15} /> FACEBOOK
                  </span>
                </div>
                <p className="mt-2 text-[10px] text-white/35">Os links das redes sociais serão adicionados posteriormente.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0c0d0e] px-5 py-6 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] tracking-[0.08em] text-white/40">
            © 2026 Edigar Mendes Advocacia. Todos os direitos reservados.
          </p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-[#c7aa75]"
          >
            Voltar ao início
            <ArrowUp size={13} />
          </a>
        </div>
      </footer>
    </main>
  );
}
