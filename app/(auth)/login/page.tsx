"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* =============================================================
           Lado Esquerdo — Editorial (Verde Noturno Profundo)
           ============================================================= */}
      <aside
        aria-hidden="true"
        className="relative flex w-full flex-col justify-center overflow-hidden bg-forest-950 px-8 py-16 md:w-1/2 md:px-14 lg:px-20"
      >
        {/* Aurora mesh sutil no fundo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-aurora-forest opacity-50"
        />

        {/* Conteúdo editorial */}
        <div className="relative z-10 max-w-xl">
          <p className="editorial-eyebrow mb-6 text-aurora-mint/70">
            Plataforma
          </p>

          <h1 className="display-massive text-balance text-white">
            Bem-vindo
            <br />
            <span className="font-display-italic text-aurora-mint/40">
              de volta.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-white/60">
            Continue de onde parou. Sua jornada para levar saúde bucal de
            qualidade a crianças em escolas públicas está a um clique.
          </p>
        </div>

        <div className="absolute bottom-8 left-8 md:left-14 lg:left-20">
          <p className="editorial-caption text-white/20">Sorriso em Movimento</p>
        </div>
      </aside>

      {/* =============================================================
           Lado Direito — Formulário (Branco Puro)
           ============================================================= */}
      <main className="flex w-full items-center justify-center bg-white px-6 py-16 md:w-1/2 md:px-14 lg:px-20">
        <div className="w-full max-w-sm">
          <h2 className="display-medium text-ink-900">Entrar</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            Preencha seus dados para acessar a plataforma.
          </p>

          <form
            className="mt-10 space-y-8"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            <div>
              <label
                htmlFor="login-email"
                className="editorial-caption mb-3 block text-ink-600"
              >
                E-mail
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="seu@email.com.br"
                className="block w-full border-0 border-b-2 border-bone-300 bg-transparent pb-2 pt-1 text-base text-ink-900 placeholder:text-ink-300 focus:border-aurora-emerald focus:outline-none focus:ring-0 transition-colors duration-200"
                style={{ minHeight: "44px" }}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="editorial-caption mb-3 block text-ink-600"
              >
                Senha
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="block w-full border-0 border-b-2 border-bone-300 bg-transparent pb-2 pt-1 text-base text-ink-900 placeholder:text-ink-300 focus:border-aurora-emerald focus:outline-none focus:ring-0 transition-colors duration-200"
                style={{ minHeight: "44px" }}
              />
            </div>

            <div className="flex justify-end">
              <Link
                href="#"
                className="text-sm font-medium text-ink-500 underline-offset-2 hover:text-ink-900 hover:underline transition-colors duration-200"
              >
                Esqueceu sua senha?
              </Link>
            </div>

            <button
              type="submit"
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-aurora-emerald to-aurora-forest px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-aurora-emerald/25 active:scale-[0.97] cursor-pointer"
              style={{ minHeight: "48px" }}
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10">Entrar</span>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-ink-500">
            Ainda não faz parte do movimento?{" "}
            <Link
              href="/cadastro"
              className="font-semibold text-aurora-forest underline-offset-2 hover:text-aurora-emerald hover:underline transition-colors duration-200"
            >
              Cadastre-se
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
