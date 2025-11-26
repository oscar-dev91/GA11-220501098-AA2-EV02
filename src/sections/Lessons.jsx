export default function Lessons() {
  return (
    <section id="lessons" className="bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-blue-700">Lecciones Aprendidas</h2>

        <ul className="mt-6 space-y-4 text-gray-700">
          <li className="p-4 bg-white rounded-lg shadow">
            ✔ La importancia de definir criterios de prueba antes de desarrollar funcionalidades.
          </li>
          <li className="p-4 bg-white rounded-lg shadow">
            ✔ La documentación continua permite detectar errores de diseño tempranamente.
          </li>
          <li className="p-4 bg-white rounded-lg shadow">
            ✔ Las métricas de errores y tiempos permiten tomar decisiones más precisas.
          </li>
          <li className="p-4 bg-white rounded-lg shadow">
            ✔ La verificación durante cada sprint evita acumulación de fallos críticos.
          </li>
          <li className="p-4 bg-white rounded-lg shadow">
            ✔ Las pruebas no funcionales detectaron problemas de rendimiento que no eran visibles en pruebas funcionales.
          </li>
        </ul>
      </div>
    </section>
  );
}
