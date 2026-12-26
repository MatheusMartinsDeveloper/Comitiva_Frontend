"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SafeImage from "@/components/SafeImage";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormInput, type LoginFormOutput } from "@/lib/validations/loginSchema";
import { useAuthStore } from "@/lib/store/useAuthStore";
import {
  Flame,
  Sparkles,
  Bike,
  Dices,
  ShieldCheck,
  QrCode,
  Lock,
  MessageSquare,
  AlertCircle,
  Phone,
  Hash,
  Key,
  Eye,
  EyeOff,
  ArrowRight,
  Gift,
  ChevronRight,
  Clock,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authMode, setAuthMode] = useState<"code" | "password">("password");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting }} = useForm<LoginFormInput, unknown, LoginFormOutput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      telephone: "",
      password: "",
    }
  });

  const onSubmit = async (data: LoginFormOutput) => {
    setServerError(null);

    try {
      const response = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        setServerError(errorBody?.error || "Erro ao realizar login.");
        return;
      }

      const result = await response.json();
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      useAuthStore.getState().setUser(result.user);

      if (result.user.role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/");
      }
      console.log(result);
    } catch {
      setServerError("Erro de conexão com o servidor. Tente novamente.");
    }
  };

  // Máscara dinâmica de telefone brasileiro: (XX) XXXXX-XXXX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, "");
    if (v.length > 11) v = v.substring(0, 11);

    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
    } else if (v.length > 0) {
      v = v.replace(/^(\d*)$/, "($1");
    }
    setWhatsapp(v);
  };

  return (
    <main className="w-full min-h-screen flex items-center justify-center p-margin-lg bg-background font-body-md text-on-surface">
      <div className="flex flex-col w-full items-center justify-center py-gutter-lg px-margin">
        <div className="w-full max-w-5xl flex flex-col items-center">
          {/* Top Decorative Banner / Trust Bar */}
          <div className="w-full flex items-center justify-between mb-space-lg px-space-md opacity-90 hidden md:flex">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md">
              <Flame className="w-5 h-5 text-primary" />
              <span>Fogão a Lenha Tradicional</span>
            </div>
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md">
              <Sparkles className="w-5 h-5 text-tertiary" />
              <span>Programa de Fidelidade Comitiva</span>
            </div>
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md">
              <Bike className="w-5 h-5 text-primary" />
              <span>Entregas Rápidas em Jaborandi e Região</span>
            </div>
          </div>

          {/* Main Central Presentation Bento Layout */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Side Visual Storytelling & Perks (Left - 5 Cols on desktop) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-space-xl bg-surface-container rounded-xl shadow-sm relative overflow-hidden border border-outline-variant/30">
              <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-primary/5 blur-2xl pointer-events-none"></div>
              <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-tertiary/10 blur-2xl pointer-events-none"></div>

              <div className="relative z-10 flex flex-col gap-space-md">
                <div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container-highest rounded-full w-fit">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
                    Comida Caipira Autêntica
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  O cheirinho de almoço quentinho espera por você.
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Feito no tacho de ferro, com tempero fresco da roça e entrega rápida para matar
                  sua fome com fartura.
                </p>
              </div>

              {/* Wheel of Fortune Teaser Mini Card */}
              <div className="relative z-10 my-space-md p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex items-center gap-space-md border border-outline-variant/30">
                <div className="w-14 h-14 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0 text-on-tertiary-fixed shadow-xs">
                  <Dices
                    className="w-7 h-7 animate-spin text-tertiary"
                    style={{ animationDuration: "8s" }}
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm uppercase text-tertiary tracking-wide font-bold">
                    Bônus de Boas-Vindas
                  </span>
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    Giro Grátis na Roleta
                  </p>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Descontos de até 15%, frete grátis ou marmita P.
                  </span>
                </div>
              </div>

              {/* Trust Badges Grid */}
              <div className="relative z-10 grid grid-cols-1 gap-space-sm pt-space-xs">
                <div className="flex items-center gap-space-sm text-on-surface">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md">Sem Burocracia</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Acesse em segundos com seu WhatsApp
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-space-sm text-on-surface">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md">Entrega Rápida em Jaborandi</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Marmita selada e fumegando no seu portão
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-space-sm text-on-surface">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md">Pagamento Facilitado</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      PIX automático, cartão ou dinheiro
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Auth Card Box (Right - 7 Cols on desktop) */}
            <div className="col-span-1 lg:col-span-7 bg-surface-container-lowest p-space-md sm:p-space-xl rounded-xl shadow-md flex flex-col justify-between border border-outline-variant/30">
              <div>
                {/* Header Branding */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-44 h-24 relative mb-space-sm flex items-center justify-center">
                    <SafeImage
                      alt="Logotipo Comitiva Fogo de Chão"
                      className="w-full h-full object-contain"
                      src="/images/logo_comitiva.svg"
                    />
                  </div>
                  <span className="font-headline-sm text-headline-sm text-primary uppercase tracking-wide">
                    Comitiva Fogo de Chão
                  </span>
                  <h1 className="font-headline-md text-headline-md text-on-surface mt-1">
                    Bem-vindo à Comitiva!
                  </h1>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs max-w-md">
                    Acesse para pedir seu almoço caseiro quentinho e acumular pontos na roleta.
                  </p>
                </div>

                {/* Auth Mode Segmented Tabs */}
                <div className="mt-space-md w-full bg-surface-container-low p-1 rounded-lg flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setAuthMode("password")}
                    className={`flex-1 py-2 rounded-md font-label-md text-label-md transition-all duration-200 text-center flex items-center justify-center gap-1 ${
                      authMode === "password"
                        ? "text-on-primary bg-primary shadow-sm font-bold"
                        : "text-on-surface-variant hover:text-on-surface bg-transparent"
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    Senha Cadastrada
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode("code")}
                    className={`flex-1 py-2 rounded-md font-label-md text-label-md transition-all duration-200 text-center flex items-center justify-center gap-1 ${
                      authMode === "code"
                        ? "text-on-primary bg-primary shadow-sm font-bold"
                        : "text-on-surface-variant hover:text-on-surface bg-transparent"
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    Código WhatsApp
                  </button>
                </div>

                {/* Mensagem de Erro */}
                {errorMessage && (
                  <div className="mt-space-sm p-space-sm bg-error-container text-on-error-container rounded-lg text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-error" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Form Area */}
                <form onSubmit={handleSubmit(onSubmit)} className="mt-space-md flex flex-col gap-space-md">
                  {/* WhatsApp Input */}
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="phone-input"
                      className="font-label-md text-label-md text-on-surface flex justify-between font-semibold"
                    >
                      <span>Número de Celular / WhatsApp</span>
                      <span className="font-body-sm text-primary">Obrigatório</span>
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3 flex items-center pointer-events-none text-tertiary">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        id="phone-input"
                        type="tel"
                        placeholder="(17) 99999-9999"
                        {...register("telephone", { required: true })}
                        className="w-full h-12 pl-10 pr-10 bg-surface rounded-lg font-body-lg text-body-lg text-on-surface border border-outline-variant/40 focus:border-primary focus:bg-surface-container-lowest outline-none transition-all"
                      />
                      {errors.telephone && (
                        <span>{errors.telephone.message}</span>
                      )}
                      <div className="absolute right-3 flex items-center text-outline">
                        <Hash className="w-4 h-4 text-tertiary" />
                      </div>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {authMode === "code"
                        ? "Simulação de código direto no WhatsApp (use o botão de entrar)."
                        : "Digite o WhatsApp cadastrado com seu DDD."}
                    </span>
                  </div>

                  {/* Senha Input */}
                  {authMode === "password" && (
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <label
                          htmlFor="password-input"
                          className="font-label-md text-label-md text-on-surface font-semibold"
                        >
                          Sua Senha de Acesso
                        </label>
                      </div>
                      <div className="relative flex items-center">
                        <div className="absolute left-3 flex items-center pointer-events-none text-outline">
                          <Key className="w-4 h-4" />
                        </div>
                        <input
                          id="password-input"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          {...register("password", { required: authMode === "password" })}
                          className="w-full h-12 pl-10 pr-10 bg-surface rounded-lg font-body-lg text-body-lg text-on-surface border border-outline-variant/40 focus:border-primary focus:bg-surface-container-lowest outline-none transition-all"
                        />
                        {errors.password && (
                          <span>{errors.password.message}</span>
                        )}
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 flex items-center text-on-surface-variant hover:text-on-surface"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Main Primary Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg rounded-lg shadow-md transition-all flex items-center justify-center gap-space-xs mt-space-xs active:scale-[0.99] font-bold disabled:opacity-50 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Entrando..." : "Entrar e Fazer Pedido"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Footer Callout Registration & Roleta Promo */}
              <div className="mt-space-lg pt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-sm border border-outline-variant/20">
                <div className="flex items-center gap-space-sm text-left">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-on-secondary-container">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-bold">
                      Ainda não é da Comitiva?
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Cadastre-se em 30 segundos e ganhe{" "}
                      <strong>1 giro grátis na Roleta da Sorte</strong> hoje!
                    </span>
                  </div>
                </div>
                <Link
                  href="/cadastro"
                  className="whitespace-nowrap font-label-md text-label-md text-primary hover:text-primary-container uppercase tracking-wide underline underline-offset-4 flex items-center gap-1 shrink-0 font-bold"
                >
                  Cadastrar
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Security Pills (Visible only on mobile/tablet) */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-space-sm mt-space-md lg:hidden">
            <div className="flex items-center justify-center gap-space-xs p-space-sm bg-surface-container rounded-lg text-on-surface-variant font-label-sm">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>Sem Burocracia</span>
            </div>
            <div className="flex items-center justify-center gap-space-xs p-space-sm bg-surface-container rounded-lg text-on-surface-variant font-label-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span>Entrega Rápida em Jaborandi</span>
            </div>
            <div className="flex items-center justify-center gap-space-xs p-space-sm bg-surface-container rounded-lg text-on-surface-variant font-label-sm">
              <QrCode className="w-4 h-4 text-primary" />
              <span>PIX, Dinheiro ou Cartão</span>
            </div>
          </div>

          {/* Subtle Footer Notice */}
          <div className="mt-space-lg text-center font-body-sm text-body-sm text-on-surface-variant">
            Ao entrar, você concorda com os{" "}
            <Link href="/sobre" className="underline hover:text-primary">
              Termos da Comitiva
            </Link>{" "}
            e nossa{" "}
            <Link href="/sobre" className="underline hover:text-primary">
              Política de Privacidade
            </Link>
            .
          </div>
        </div>
      </div>
    </main>
  );
}