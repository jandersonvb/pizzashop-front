export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <main className="w-full max-w-md rounded bg-white p-8 shadow-md">
        {children}
      </main>
    </div>
  );
}
