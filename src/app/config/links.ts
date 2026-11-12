export const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/dashboard", label: "Дашборд" },
  { href: "/dashboard/clients", label: "Клиенты" },
] as const;

export const footerLinks = [
  ...navLinks,
  { href: "/login", label: "Вход" },
  { href: "/registration", label: "Регистрация" },
] as const;
