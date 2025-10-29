export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600">
          © {currentYear} Traças Control. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

