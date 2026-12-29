import { Armchair, BedDouble, CarFront, Layers } from "lucide-react";

const sofaImage = "/Imagem%20do%20ChatGPT%2029%20de%20dez.%20de%202026%2C%2019_30_32.webp";
const tapeteImage = "/Imagem%20do%20ChatGPT%2029%20de%20dez.%20de%202026%2C%2019_30_37.webp";
const carroImage = "/Imagem%20do%20ChatGPT%2029%20de%20dez.%20de%202026%2C%2019_30_45.webp";

const services = [
  {
    id: "sofas",
    image: sofaImage,
    Icon: Armchair,
    title: "Higienização de sofás",
    description: "Os assentos e braços recebem mais contato com a pele e acumulam suor, oleosidade e poeira. A higienização profissional ajuda a remover essa sujeira das fibras, com cuidados adequados ao tecido.",
    alt: "Sofá com marcas de uso nos assentos e braços",
    message: "Olá! Gostaria de pedir um orçamento para higienização de sofá.",
  },
  {
    id: "tapetes",
    image: tapeteImage,
    Icon: Layers,
    title: "Higienização de tapetes",
    description: "O mau cheiro pode voltar quando resíduos permanecem entre as fibras ou na base do tapete. A limpeza e a secagem adequadas ao material ajudam a tratar os odores e a conservar o tapete.",
    alt: "Tapete estampado com orientações sobre mau cheiro",
    message: "Olá! Gostaria de pedir um orçamento para higienização de tapete.",
  },
  {
    id: "carro",
    image: carroImage,
    Icon: CarFront,
    title: "Higienização de bancos de carro",
    description: "Poeira, suor e resíduos de alimentos se acumulam nos bancos ao longo do uso. A higienização dos estofados ajuda a remover a sujeira e a melhorar a aparência do interior do carro.",
    alt: "Comparação do interior de um carro antes e depois da higienização",
    message: "Olá! Gostaria de pedir um orçamento para higienização dos bancos do carro.",
  },
];

const whatsappUrl = (message: string) =>
  "https://wa.me/5547996615473?text=" + encodeURIComponent(message);

const ServicesSection = () => (
  <section id="servicos" aria-labelledby="servicos-title" className="bg-[#F4F7FB] px-5 py-16 md:px-10 md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
        <p className="mb-3 text-sm font-semibold tracking-wide text-[#1B72B8]">Nossos serviços</p>
        <h2 id="servicos-title" className="text-3xl font-bold leading-tight text-[#0A2240] md:text-4xl">
          Cuidados para sofás, tapetes e bancos de carro
        </h2>
        <p className="mt-4 leading-relaxed text-[#374151]">
          Conheça os cuidados para cada tipo de tecido e peça seu orçamento em Jaraguá do Sul e região.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map(({ id, image, Icon, title, description, alt, message }) => (
          <article key={id} id={id} className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE7F1] bg-white shadow-sm">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#DCECF8]">
              <Icon aria-hidden="true" size={76} strokeWidth={1.2} className="text-[#1B72B8]" />
              <img src={image} alt={alt} loading="lazy" decoding="async" width={380} height={476}
                onError={(event) => { event.currentTarget.style.display = "none"; }}
                className="absolute inset-0 h-full w-full object-contain" />
            </div>
            <div className="flex flex-1 flex-col items-start p-6">
              <Icon aria-hidden="true" size={25} className="mb-3 text-[#1B72B8]" />
              <h3 className="text-xl font-bold text-[#0A2240]">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#374151]">{description}</p>
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-full bg-[#1B72B8] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B72B8]">
                Pedir orçamento
              </a>
            </div>
          </article>
        ))}
      </div>
      <div id="colchoes" className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE7F1] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[#0A2240]">
            <BedDouble aria-hidden="true" size={24} className="text-[#1B72B8]" />
            <h3 className="text-xl font-bold">Higienização de colchões</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#374151]">
            O colchão acumula suor, poeira e resíduos no dia a dia. A higienização profissional ajuda a remover a sujeira e a tratar manchas e odores, respeitando o tecido.
          </p>
        </div>
        <a href={whatsappUrl("Olá! Gostaria de pedir um orçamento para higienização de colchão.")} target="_blank" rel="noopener noreferrer"
          className="inline-flex shrink-0 rounded-full bg-[#1B72B8] px-5 py-3 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B72B8]">
          Pedir orçamento
        </a>
      </div>
    </div>
  </section>
);

export default ServicesSection;
