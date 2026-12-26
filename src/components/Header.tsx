"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/lib/store/useCartStore";
import SafeImage from "@/components/SafeImage";
import { useAuthStore } from "@/lib/store/useAuthStore";
import {
  Flame,
  ShoppingBag,
  User,
  LayoutDashboard,
  LogIn,
  Menu,
  X,
  CookingPot,
} from "lucide-react";

interface HeaderProps {
  onOpenCart?: () => void;
}

export default function Header({ onOpenCart }: HeaderProps) {
  const pathname = usePathname();
  const totalItemsCount = useCartStore((state) => state.getTotalItemsCount());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isLoading, setUser, clearAuth, setLoading } = useAuthStore();

  useEffect(() => {
    let active = true;

    async function syncSession() {
      const rawToken = localStorage.getItem("token");
      const token = rawToken?.replace(/^"|"$/g, "").trim();

      if (!token) {
        if (active) {
          clearAuth();
          setLoading(false);
        }
        return;
      }

      if (active && !user) {
        setLoading(true);
      }

      try {
        const res = await fetch(`http://localhost:8080/api/users/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem("token");
          if (active) clearAuth();
          return;
        }

        if (!res.ok) {
          if (active) setLoading(false);
          return;
        }

        const me = await res.json();
        const normalizedUser = me?.user ?? me;

        if (active) {
          setUser(normalizedUser);
        }
      } catch {
        if (active) setLoading(false);
      } finally {
        if (active) setLoading(false);
      }
    }

    syncSession();

    return () => {
      active = false;
    };
  }, [pathname, clearAuth, setLoading, setUser]);

  const navLinks = [
    { href: "/", label: "Cardápio Diário" },
    { href: "/fidelidade", label: "Fidelidade" },
    { href: "/roleta", label: "Roleta da Sorte" },
    { href: "/sobre", label: "Sobre & Localização" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-md shadow-[0_2px_12px_-2px_rgba(74,46,43,0.12)] border-b border-outline-variant/20">
      <div className="bg-tertiary text-on-tertiary py-1.5 px-margin-lg text-center font-label-md text-label-md font-semibold">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <CookingPot className="w-4 h-4 text-tertiary-fixed-dim shrink-0" />
          <span>
            Almoço quentinho saindo do fogão a lenha! Horário de entrega: 10h30 às 13h00 em
            Jaborandi - SP • Faça seu pedido antecipado!
          </span>
        </div>
      </div>

      <div className="h-20 max-w-7xl mx-auto px-margin-lg flex items-center justify-between gap-space-lg">
        <Link href="/" className="flex items-center gap-space-md shrink-0 group">
          <div className="h-12 w-auto relative flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
            <SafeImage
              alt="Comitiva Fogo de Chão Logo"
              className="h-11 w-auto object-contain"
              src="/images/logo_comitiva.svg"
              fallbackSrc="/images/logo_comitiva.png"
            />
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-space-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-label-lg text-label-lg transition-colors ${
                  isActive
                    ? "bg-primary-container text-on-primary-container font-bold shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-md shrink-0">
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-secondary text-on-secondary font-label-md text-label-md font-bold shadow-sm hover:opacity-95 transition-opacity"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Painel KDS</span>
            </Link>
          )}

          <button
            type="button"
            onClick={onOpenCart || (() => useCartStore.getState().openCart())}
            aria-label="Abrir Sacola de Almoço"
            className="relative flex items-center gap-space-sm px-4 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-all shadow-md font-label-lg text-label-lg active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden md:inline font-bold">Sacola</span>
            <span className="flex items-center justify-center h-5 w-5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-bold text-[11px] leading-none shadow-sm">
              {totalItemsCount}
            </span>
          </button>

          {user ? (
            <Link
              href="/conta"
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-container transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xs">
                <User className="w-4 h-4" />
              </div>
              <span className="hidden xl:inline font-label-md text-on-surface truncate max-w-[120px] font-semibold">
                {user.fullName.split(" ")[0]}
              </span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden sm:flex items-center gap-space-xs px-4 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg font-semibold"
            >
              <LogIn className="w-4 h-4 text-primary" />
              <span>Entrar</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-on-surface hover:bg-surface-container"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-margin-lg py-space-md shadow-lg flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-lg font-label-md ${
                pathname === link.href
                  ? "bg-primary text-on-primary font-bold"
                  : "text-on-surface hover:bg-surface-container"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {!user ? (
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-lg bg-primary/10 text-primary font-bold flex items-center gap-2 mt-2"
            >
              <LogIn className="w-5 h-5" />
              Entrar ou Cadastrar
            </Link>
          ) : (
            <Link
              href="/conta"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface font-bold flex items-center gap-2 mt-2"
            >
              <User className="w-5 h-5" />
              Minha Conta &amp; Pedidos
            </Link>
          )}
        </div>
      )}
    </header>
  );
}