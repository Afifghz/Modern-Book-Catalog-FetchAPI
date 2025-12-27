export default function FooterRight() {
  const linkGroups = [
    {
      title: "Resources",
      links: [
        { label: "Flowbite", href: "https://flowbite.com/" },
        { label: "Tailwind CSS", href: "https://tailwindcss.com/" },
      ],
    },
    {
      title: "Follow us",
      links: [
        { label: "Github", href: "https://github.com/themesberg/flowbite" },
        { label: "Discord", href: "https://discord.gg/4eeurUVvTy" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms & Conditions", href: "#" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
      {linkGroups.map((group) => (
        <div key={group.title}>
          <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
            {group.title}
          </h2>
          <ul className="text-body font-medium">
            {group.links.map((link) => (
              <li key={link.label} className="mb-4">
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
