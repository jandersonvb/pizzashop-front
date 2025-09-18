export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-gray-800 p-4 text-white">
        <h1 className="text-xl font-bold">My App</h1>
      </header>
      <main className="flex-grow p-4">{children}</main>
      <footer className="bg-gray-800 p-4 text-center text-white">
        &copy; 2024 My App
      </footer>
    </div>
  );
}
