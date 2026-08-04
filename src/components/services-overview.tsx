import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services, featuredService, singleServices } from "@/data/services";

export function ServicesOverview() {
  const karil = services.find((item) => item.id === "karil")!;
  const metopen = services.find((item) => item.id === "metopen")!;
  return (
    <section id="layanan" className="bg-white py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Layanan" title="Pilih pendampingan sesuai kebutuhan kuliahmu." description="Mulai dari satu sesi sampai paket satu semester. Semua harga dapat dikonsultasikan lebih dulu melalui WhatsApp." />
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
          <ServiceCard service={featuredService} featured />
          <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {singleServices.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </div>
        <div className="mt-6 grid auto-rows-fr gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
          <ServiceCard service={karil} />
          <ServiceCard service={metopen} />
        </div>
      </div>
    </section>
  );
}
