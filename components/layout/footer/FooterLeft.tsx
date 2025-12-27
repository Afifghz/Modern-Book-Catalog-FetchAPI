import Image from "next/image";

export default function FooterLeft() {
  return (
    <div className="mb-6 md:mb-0 max-w-sm">
      <a href="#" className="flex items-center mb-4">
        <Image
          src="/logo.svg"
          className="h-16 w-auto"
          alt="ZayidBooks Logo"
          width={400}
          height={400}
        />
      </a>

      {/* Contact Info */}
      <div className="text-body text-sm space-y-2">
        <p className="font-semibold text-heading">Got Question? Call Us 24/7</p>
        <p className="font-bold text-lg text-heading">0271-727027</p>
        <p>Jl. Banyuanyar Selatan No. 4 Rt 002 Rw 012, Banyuanyar, Banjarsari, Surakarta, Jawa Tengah</p>
        <p>
          <span className="font-semibold text-heading">Informasi & Layanan:</span>{" "}
          <a href="mailto:official@ziyadbooks.com" className="hover:underline">
            official@ziyadbooks.com
          </a>
        </p>
      </div>

      {/* Social Media */}
      <div className="flex items-center gap-4 mt-4">
        {/* Masukkan semua ikon sosial media di sini */}
        <a href="#" className="text-body hover:text-heading">Instagram</a>
        <a href="#" className="text-body hover:text-heading">WhatsApp</a>
        <a href="#" className="text-body hover:text-heading">Telegram</a>
        <a href="#" className="text-body hover:text-heading">TikTok</a>
        <a href="#" className="text-body hover:text-heading font-bold text-sm">Shopee</a>
      </div>
    </div>
  );
}
