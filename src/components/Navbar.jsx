export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Verificación del Software</h1>

        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#overview" className="hover:text-blue-600">Resumen</a>
          <a href="#lessons" className="hover:text-blue-600">Lecciones</a>
          <a href="#practices" className="hover:text-blue-600">Buenas Prácticas</a>
          <a href="#conclusion" className="hover:text-blue-600">Conclusiones</a>
        </div>
      </div>
    </nav>
  );
}
