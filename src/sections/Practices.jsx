export default function Practices() {
  return (
    <section id="practices" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold text-blue-700">Buenas Prácticas Aplicadas</h2>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg shadow bg-white">
          <h3 className="text-xl font-semibold">Control de Versiones</h3>
          <p className="mt-2 text-gray-700">
            Uso estructurado de Git–flow, commits limpios y documentación por sprint.
          </p>
        </div>

        <div className="p-6 rounded-lg shadow bg-white">
          <h3 className="text-xl font-semibold">Pruebas Automatizadas</h3>
          <p className="mt-2 text-gray-700">
            Aplicación de pruebas unitarias y validaciones automáticas en módulos críticos.
          </p>
        </div>

        <div className="p-6 rounded-lg shadow bg-white">
          <h3 className="text-xl font-semibold">Revisión de Código</h3>
          <p className="mt-2 text-gray-700">
            Implementación de evaluaciones entre pares para mejorar la mantenibilidad.
          </p>
        </div>

        <div className="p-6 rounded-lg shadow bg-white">
          <h3 className="text-xl font-semibold">Documentación Continua</h3>
          <p className="mt-2 text-gray-700">
            Bitácoras por sprint, registro de defectos y evidencia técnica detallada.
          </p>
        </div>
      </div>
    </section>
  );
}
