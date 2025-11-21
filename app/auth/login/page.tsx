import { Navbar } from "@/components/Navbar";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main>
      <Navbar />
      <section className="max-w-3xl mx-auto px-6 py-16 space-y-8">
        <h1 className="text-3xl font-bold text-slate-900 text-center">Secure login</h1>
        <p className="text-center text-slate-600">
          Use your organisation credentials to access the reader library or the admin console.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}

