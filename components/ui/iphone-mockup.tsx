import Image from "next/image";

interface IPhoneMockupProps {
  imageSrc: string;
  alt: string;
}

export function IPhoneMockup({ imageSrc, alt }: IPhoneMockupProps) {
  return (
    <div className="relative mx-auto w-full max-w-[280px] aspect-280/570">
      <div className="absolute inset-0 bg-black rounded-[3rem] shadow-2xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[45%] h-[5%] bg-black rounded-b-3xl z-10"></div>

        <div className="absolute inset-[5%] bg-white rounded-[2.5rem] overflow-hidden">
          <Image
            src={imageSrc}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 280px"
          />
        </div>

        <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 w-[45%] h-[0.5%] bg-white/20 rounded-full"></div>
      </div>
    </div>
  );
}
