// components/footer/Footer.tsx
import FooterLeft from "./FooterLeft";
import FooterRight from "./FooterRight";

export default function Footer() {
  return (
    <footer className="bg-zinc-100">
      <div className="container mx-auto w-full px-6 sm:px-8 lg:px-12 max-w-7xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <FooterLeft />
          <FooterRight />
        </div>
      </div>
    </footer>
  );
}
