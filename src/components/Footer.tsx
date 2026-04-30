type FooterProps = {
  name: string;
};

export function Footer({ name }: FooterProps) {
  return (
    <footer className="bg-[#002147] py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-sm md:flex-row">
        <p>{name}</p>
        <p>Academic Portfolio - UAIC Iasi</p>
      </div>
    </footer>
  );
}
