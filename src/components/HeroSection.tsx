const benefits = [
"Sofá visivelmente limpo, sem manchas nem odores",
"Ambiente mais saudável, com menos ácaros e alérgenos",
"Serviço de confiança, feito por profissionais no conforto da sua casa"];


const CheckIcon = () =>
<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  aria-hidden="true"
  className="shrink-0">
  
    <path
    d="M16.667 5L7.5 14.167 3.333 10"
    stroke="hsl(var(--accent))"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
  </svg>;


const ShieldIcon = () =>
<svg
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
  className="shrink-0">
  
    <path
    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
    <path
    d="M9 12l2 2 4-4"
    stroke="hsl(var(--primary))"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
  </svg>;


const HeroSection = () => {
  return (
    <section className="relative min-h-screen md:min-h-screen pt-14 md:pt-16" style={{ minHeight: "100svh" }}>
      {/* Desktop/Tablet image */}
      <img
        src="/images/desktophero.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover object-center hidden md:block" />
      
      {/* Mobile image */}
      <img
        src="/images/mobilehero-2.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        width={390}
        height={844}
        className="absolute inset-0 w-full h-full object-cover object-top block md:hidden" />
      

      {/* Overlay */}
      <div
        className="absolute inset-0 z-10"
        aria-hidden="true"
        style={{ backgroundColor: "rgba(249, 243, 236, 0.55)" }} />
      

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-center min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100vh-4rem)] px-6 py-16 md:px-10 lg:px-16 md:py-20 lg:py-24 text-center md:text-center lg:text-left mx-auto md:max-w-lg lg:max-w-none lg:mx-0" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.15)" }}>
        <div className="lg:max-w-[55%]">
          {/* Trust Badge */}
          <span className="inline-flex items-center gap-2 bg-background/80 text-primary text-sm rounded-full px-4 mb-5 mt-0 pt-[11px] py-[4px] my-[63px]">
            <ShieldIcon />
            Serviço profissional em Jaraguá do Sul
          </span>

          {/* Headline */}
          <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-headline leading-tight max-w-xl py-0 pb-[50px]">
            Seu sofá pode estar limpo… e a sua família mais protegida
          </h1>

          {/* Subheadline */}
          <p className="text-base lg:text-lg text-body mt-4 max-w-lg pb-[50px]">
            A Renovar Higiene cuida da higienização do seu sofá, tapetes e estofados, para que a sua casa fique mais saudável, cheirosa e aconchegante — sem pesar na sua rotina.
          </p>

          {/* Benefits */}
          <ul className="mt-6 space-y-2 inline-block text-left">
            {benefits.map((b) =>
            <li key={b} className="flex items-start gap-2 text-base text-headline">
                <CheckIcon />
                <span className="pb-[5px]">{b}</span>
              </li>
            )}
          </ul>

          {/* CTA */}
          <a
            href="https://wa.me/5547996615473"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com o Everton no WhatsApp"
            className="inline-flex items-center justify-center gap-2 bg-cta text-accent-foreground font-semibold rounded-full shadow-lg hover:opacity-90 transition-opacity duration-200 w-full md:w-auto pb-0 px-0 py-0 my-0 mt-0 ml-0 pl-[8px] pr-[97px] text-3xl text-center">
            
            💬 Falar com o Everton no WhatsApp
          </a>

          {/* Microcopy */}
          <p className="text-sm text-microcopy mt-2 italic">
            Sem compromisso. Pode só tirar dúvidas. Atendimento rápido e atencioso.
          </p>
        </div>
      </div>
    </section>);

};

export default HeroSection;