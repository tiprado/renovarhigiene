import { BedDouble, CarFront, Layers } from "lucide-react";

// Add the three photos to src/assets/servicos using the filenames below.
// Vite includes only existing files, so the visual fallback stays available.
const photos = import.meta.glob("../assets/servicos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const services = [
  {
    id: "colchoes",
    image: "colchao.webp",
    Icon: BedDouble,
    title: "Higienização de colchões",
    description: "O colchão acumula suor, poeira e resíduos no dia a dia. A higienização profissional ajuda a remover a sujidade acumulada e a tratar manchas e odores, respeitando as características do tecido.",
    alt: "Higienização profissional de um colchão num quarto",
    message: "Olá! Gostaria de pedir um orçamento para higienização de colchão.",
  },
  {
    id: "tapetes",
    image: "tapete.webp",
    Icon: Layers,
    title: "Higienização de tapetes",
    description: "Os tapetes acumulam poeira, pelos e marcas de uso. Avaliamos a fibra e o estado de conservação para escolher a limpeza adequada e tratar as manchas.",
    alt: "Limpeza profissional de um tapete numa sala",
    message: "Olá! Gostaria de pedir um orçamento para higienização de tapete.",
  },
  {
    id: "carro",
    image: "carro.webp",
    Icon: CarFront,
    title: "Higienização de bancos de carro",
    description: "Os bancos do carro acumulam pó, manchas e odores com o uso. A limpeza dos estofados ajuda a renovar o interior, com atenção ao tipo de revestimento.",
    alt: "Higienização profissional dos bancos de um automóvel",
    message: "Olá! Gostaria de pedir um orçamento para higienização dos bancos do carro.",
  },
];

const ServicesSection = () => (
  <section id="servicos" aria-labelledby="servicos-title" className="bg-[#F4F7FB] px-5 py-16 md:px-10 md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
        <p className="mb-3 text-sm font-semibold tracking-wide text-[#1B72B8]">Nossos serviços</p>
        <h2 id="servicos-title" className="text-3xl font-bold leading-tight text-[#0A2240] md:text-4xl">
          Higienização de colchões, tapetes e bancos de carro
        </h2>
        <p className="mt-4 leading-relaxed text-[#374151]">
          Cada superfície precisa de cuidados específicos. Conheça nossos serviços e solicite um orçamento.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map(({ id, image, Icon, title, description, alt, message }) => {
          const photo = photos["../assets/servicos/" + image];
          return (
            <article key={id} id={id} className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE7F1] bg-white shadow-sm">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-[#DCECF8] to-[#B7D6EC]">
                {photo ? (
                  <img src={photo} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                ) : (
                  <Icon aria-hidden="true" size={76} strokeWidth={1.2} className="text-[#1B72B8]" />
                )}
              </div>
              <div className="flex flex-1 flex-col items-start p-6">
                <h3 className="text-xl font-bold text-[#0A2240]">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#374151]">{description}</p>
                <a
                  href={"https://wa.me/5547996615473?text=" + encodeURIComponent(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex rounded-full bg-[#1B72B8] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B72B8]"
                >
                  Pedir orçamento
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesSection;
