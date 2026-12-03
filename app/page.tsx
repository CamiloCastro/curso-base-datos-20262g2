import { BookOpen, CalendarDays, Clock, Download, ExternalLink, FileText, FolderOpen, GraduationCap, Layers, Mail, PenLine, PencilRuler, Presentation, Tag, Target, Users } from "lucide-react";
import { SiteNav } from "@/components/site-nav";

const links = {
  groupForm: "https://forms.gle/HdtA6kuNdZEffHRZ6",
  gradesView: "https://docs.google.com/spreadsheets/d/1gWF1N3QMYfWWe2AX1XuMpM5XOu1kh_mAm4qLmYVr1kk/edit?usp=sharing",
  gradesDownload: "https://docs.google.com/spreadsheets/d/1gWF1N3QMYfWWe2AX1XuMpM5XOu1kh_mAm4qLmYVr1kk/export?format=xlsx",
  gradesPreview: "https://docs.google.com/spreadsheets/d/1gWF1N3QMYfWWe2AX1XuMpM5XOu1kh_mAm4qLmYVr1kk/preview",
  delivery1Instructions: "https://drive.google.com/file/d/1Zxpkd0ZTqIiGJbOCcgtz5ctLJOsOeo_m/view?usp=sharing",
  delivery1Upload: "https://forms.gle/5Nd9orMot3e4QWqz7",
  delivery1Grades: "https://drive.google.com/drive/folders/1jaJOJrivNl8WU5U7nAD3ZI1p0JO3i-pA?usp=drive_link",
  delivery2Instructions: "https://drive.google.com/file/d/1Gzsir7gL-SGKabXU8bj4U4Zp2J9pB6Ph/view?usp=sharing",
  delivery2Upload: "https://forms.gle/u3RVKZtSsHh8P7Lv7",
  delivery2Grades: "https://drive.google.com/drive/folders/17mRmPACeRdPdJ3zw3G41wdJ83OOygENp?usp=drive_link",
  delivery3Instructions: "https://drive.google.com/file/d/1L1a52FJ9cv7XKPKuMF-Q_2e4vAh47U9T/view?usp=sharing",
  delivery3Upload: "https://forms.gle/nhVHnwVpK2S9GBsF7",
};

// Dirección del sitio publicado en GitHub Pages.
// El QR se regenera automáticamente al volver a compilar.
const courseUrl = "https://camilocastro.github.io/curso-base-datos-20262g2/";

const evaluation = [
  { name: "Parcial 1", note: "13 de octubre.", weight: 20 },
  { name: "Parcial 2", note: "24 de noviembre.", weight: 20 },
  { name: "Proyecto — Entrega 1", note: "Modelo ER, esquema relacional y normalización.", weight: 15 },
  { name: "Proyecto — Entrega 2", note: "Implementación SQL: creación, datos, modificaciones y consultas.", weight: 15 },
  { name: "Proyecto — Entrega 3 y sustentación", note: "Aplicación en Colab, procedimientos, roles, triggers y sustentación.", weight: 20 },
  { name: "Quices y talleres de clase", note: "Actividades desarrolladas durante las sesiones.", weight: 10 },
];

const chapters: { n: number; sessions: number; topic: string; detail: string; slides?: string; downloads?: { label: string; url: string }[]; diagrams?: { label: string; url: string }[] }[] = [
  { n: 1, sessions: 1, topic: "Introducción a las bases de datos", detail: "Conceptos básicos, importancia y evolución de las bases de datos · arquitectura cliente-servidor · integridad · roles: usuario final, DBA, programador y seguridad.", slides: "https://drive.google.com/file/d/1FRnLed6PEZHAEm-V_1KJbgNuo2FwPwvY/view?usp=sharing" },
  { n: 2, sessions: 2, topic: "Modelo Relacional I", detail: "De la realidad al modelo · requerimientos y comprensión del problema · entidades, atributos e identificadores · relaciones, cardinalidad 1:1, 1:N y N:M · opcionalidad (mínimo y máximo) · caso guiado y método de modelado.", slides: "https://drive.google.com/file/d/1E_EE6XokceAdvX2UAzobWwpa0CjANMFR/view?usp=sharing", diagrams: [
    { label: "Diagrama 1", url: "https://drive.google.com/file/d/1Z99L5Ivoxe_UbWYtHmLt7RdN39ji0B2d/view?usp=sharing" },
    { label: "Diagrama 2", url: "https://drive.google.com/file/d/1GljrzGtxIAEUib92w3s74oq8jKkr9Ca8/view?usp=drive_link" },
  ] },
  { n: 3, sessions: 3, topic: "Modelo Relacional II", detail: "Entidades débiles · atributos compuestos, multivaluados y derivados · relaciones con atributos · relaciones recursivas y ternarias.", slides: "https://drive.google.com/file/d/1xEyKDx5bXR3rTykY17h25KKSRw9K-mXm/view?usp=drivesdk", diagrams: [
    { label: "Diagrama 3", url: "https://drive.google.com/file/d/1cD3abBuRz_7KfXVRqfHlN2I1ouBlbSrF/view?usp=drive_link" },
    { label: "Diagrama 4", url: "https://drive.google.com/file/d/1uzsElmBI6cJooD1AVUmtYyUEg2CV96lZ/view?usp=drive_link" },
    { label: "Diagrama 5", url: "https://drive.google.com/file/d/1karavP8ieVcalV03NE5fb5u-KZKFek2q/view?usp=sharing" },
  ] },
  { n: 4, sessions: 2, topic: "Modelo Relacional III", detail: "Generalización y especialización · jerarquías es-un · validación y refinamiento del diagrama ER · modelado de casos completos.", slides: "https://drive.google.com/file/d/1Z0myW9ZTvR_2pO-c6X1BhkrHPzoz6p-4/view?usp=sharing", diagrams: [
    { label: "Diagrama 6", url: "https://drive.google.com/file/d/1aE4J9T_lucc8G5uIJUy3xf5oECUD41dH/view?usp=sharing" },
  ] },
  { n: 5, sessions: 2, topic: "Del modelo ER al relacional", detail: "Transformación de entidades y relaciones a tablas · claves primarias y foráneas · integridad referencial.", slides: "https://drive.google.com/file/d/1q5kQFte-TJGDO087YlRvW2CZAtopXI6v/view?usp=sharing" },
  { n: 6, sessions: 2, topic: "Normalización", detail: "Dependencias funcionales · primera, segunda y tercera forma normal · ejercicios integradores.", slides: "https://drive.google.com/file/d/1RfpqLpExCLn9A_ampAEgCMduSBEc-ekz/view?usp=sharing" },
  { n: 7, sessions: 3, topic: "Álgebra relacional", detail: "Selección · proyección · unión · diferencia · intersección · renombre · producto cartesiano · joins · división.", slides: "https://drive.google.com/file/d/1Jb_mKjR05V4SwfImDJQerz_R3mg186wT/view?usp=sharing" },
  { n: 8, sessions: 2, topic: "SQL I: DDL y DML", detail: "CREATE, ALTER, DROP · tipos de datos · restricciones · INSERT, UPDATE, DELETE · transacciones básicas.", slides: "https://drive.google.com/file/d/1xUGifJHAtfGKGHt4B42c1ylzhXHYo4vj/view?usp=sharing", downloads: [
    { label: "Tutorial de instalación de MySQL", url: "https://drive.google.com/file/d/1Re1Cx9c2z4NKR9URYxUQ9JzldEj0wtQi/view?usp=sharing" },
    { label: "Script 01: creación de tablas (SQL)", url: "https://drive.google.com/file/d/1mySTEiOzU4NjbxZnIih9A4WJNaLo-7Ve/view?usp=sharing" },
    { label: "Script 02: inserción de datos (SQL)", url: "https://drive.google.com/file/d/17Bdz5oXttNlJ3iKHN1B7nDh4Le_P7EqX/view?usp=sharing" },
  ] },
  { n: 9, sessions: 2, topic: "SQL II: Consultas sobre una tabla", detail: "SELECT · alias · DISTINCT · filtros con WHERE · ordenamiento · funciones escalares · funciones de agregación · GROUP BY · HAVING.", slides: "https://drive.google.com/file/d/14MmIgNgQ11ZsJjCnhNjleck6Y1E3uAnd/view?usp=sharing", downloads: [
    { label: "Script 03: ALTER y UPDATE (SQL)", url: "https://drive.google.com/file/d/1RWcm_a8foUV456qsy1PeRd-5GftWzAYB/view?usp=sharing" },
    { label: "Solución Práctica 1 (SQL)", url: "https://drive.google.com/file/d/1-YmTT2Eo82Iq1HSJHfRzLCCa-tLeX1J6/view?usp=sharing" },
    { label: "Solución Práctica 2 (SQL)", url: "https://drive.google.com/file/d/1kTXsFo7xkxq3ipY2QTcUqdT0GmIg0GBo/view?usp=sharing" },
  ] },
  { n: 10, sessions: 2, topic: "SQL III: Múltiples tablas", detail: "Producto cartesiano · INNER JOIN, LEFT JOIN y RIGHT JOIN · joins en cadena y self join · joins con agrupación · subconsultas.", slides: "https://drive.google.com/file/d/1zF28Yfpf57V4otPMiAj3oHkQIUNexM5o/view?usp=sharing", downloads: [
    { label: "Solución Práctica 1 (SQL)", url: "https://drive.google.com/file/d/1E5bPy87o1vOLAbmlrefUjGEgPsy6TsxK/view?usp=sharing" },
    { label: "Solución Práctica 2 (SQL)", url: "https://drive.google.com/file/d/1Jbws-t_1IlpaCAruvlRJsA6rqlWjlQhp/view?usp=sharing" },
    { label: "Ejercicio propuesto: tablas, datos y solución (ZIP)", url: "https://drive.google.com/file/d/1O18PlyY8kAI8TX6W6xJkg_cnl7pPmi6Y/view?usp=sharing" },
  ] },
  { n: 11, sessions: 2, topic: "SQL IV: DCL y vistas", detail: "GRANT y REVOKE · control de acceso · creación y uso de vistas · seguridad a través de vistas.", slides: "https://drive.google.com/file/d/12UhLlWz6hqMHeEbkc2n56M-tmMgDe1gD/view?usp=sharing" },
  { n: 12, sessions: 2, topic: "Programación en bases de datos", detail: "Variables y estructuras de control · funciones y procedimientos almacenados · triggers · índices.", slides: "https://drive.google.com/file/d/1ymQKRZodK_Di7JWDR3yBrTE0LwwIjY-3/view?usp=sharing" },
  { n: 13, sessions: 1, topic: "Integración de aplicaciones", detail: "Conexión a bases de datos desde aplicaciones web · ODBC · JDBC · conector de Python.", slides: "https://colab.research.google.com/drive/15fVLZgoV4AdM612vy53Zhd-XFJrflvWf", downloads: [
    { label: "Colab: formularios con MySQL", url: "https://colab.research.google.com/drive/1wNp7GSMb2GJIylXPNTyirzirn5Lnz_I5" },
    { label: "Scripts de la base universidad (ZIP)", url: "https://drive.google.com/file/d/1jD07h81KYRz2RhmUyXG5NVMahh7TrIib/view?usp=sharing" },
  ] },
  { n: 14, sessions: 1, topic: "NoSQL y MongoDB", detail: "Modelos NoSQL · documentos y colecciones · operaciones básicas en MongoDB · comparación con el modelo relacional." },
];

const totalSessions = chapters.reduce((sum, c) => sum + c.sessions, 0);

// Parciales que se intercalan en la tabla del temario, después del capítulo indicado.
const examsAfterChapter: Record<number, string> = {
  6: "Parcial 1 · 20 % — 13 de octubre — fundamentos, modelo ER, esquema relacional y normalización",
  11: "Parcial 2 · 20 % — 24 de noviembre — álgebra relacional y SQL completo",
};

// Soluciones de los parciales (se muestran junto al parcial en la tabla).
const examSolutions: Record<number, { label: string; url: string }[]> = {
  6: [
    { label: "Solución Tema A", url: "https://drive.google.com/file/d/113g3GKrXKvdbs8YUin7-8N_U5_d_me26/view?usp=sharing" },
    { label: "Solución Tema B", url: "https://drive.google.com/file/d/1c_3hPzgPGhZKWTFG4wn3j3cGDlpZ4g5D/view?usp=sharing" },
  ],
  11: [
    { label: "Solución práctica Tema A (SQL)", url: "https://drive.google.com/file/d/1kvnt-_2PXvZrLlYGlugIE6Ubj-pw9CfQ/view?usp=sharing" },
    { label: "Solución práctica Tema B (SQL)", url: "https://drive.google.com/file/d/1avmxMVCQciDpIZE258I9fdWn5JjYHd_H/view?usp=sharing" },
  ],
};

// Material del Parcial 2: formulario para subir la solución y carpetas de cada tema.
const exam2Links = {
  upload: "https://forms.gle/yPDWfcdMNf3nGGDRA",
  themeA: "https://drive.google.com/drive/folders/1blz5woVmBnOir0OpQIkicv0EK_DhCcTF",
  themeB: "https://drive.google.com/drive/folders/1v7gJ4h6vFjWfBNeKuEOwH5e16OBeZLJd",
};

const milestones = [
  { chapter: 6, label: "Parcial 1 · 20 %", desc: "Se aplica el 13 de octubre. Evalúa fundamentos, modelo ER, esquema relacional y normalización." },
  { chapter: 11, label: "Parcial 2 · 20 %", desc: "Se aplica el 24 de noviembre. Evalúa álgebra relacional y SQL completo: consultas, DDL, DML y DCL." },
];

const deliverables = [
  {
    n: 1,
    content: "Modelo entidad-relación, esquema relacional, normalización y diccionario de datos.",
    deadline: "16 de octubre, 23:59",
    weight: "15 %",
    details: [
      "Diagrama entidad–relación completo, legible y consistente con el enunciado, en un archivo editable de draw.io.",
      "Justificación de que cada tabla del esquema está en tercera forma normal, incluida en el PDF del diccionario de datos.",
      "Diccionario de datos del esquema propuesto, en formato PDF.",
      "Esquema relacional con tablas, claves primarias, claves foráneas y restricciones de integridad, en un archivo editable de draw.io.",
    ],
  },
  {
    n: 2,
    content: "Implementación de la base de datos en MySQL: creación, datos, modificaciones y consultas SQL.",
    deadline: "20 de noviembre, 23:59",
    weight: "15 %",
    details: [
      "Esquema relacional definitivo, con las correcciones de la primera entrega, en un archivo editable de draw.io.",
      "Diccionario de datos definitivo, en formato PDF.",
      "01_creacion.sql: creación de la base de datos y de todas las tablas con sus claves primarias y foráneas.",
      "02_inserciones.sql: datos coherentes con el problema, mínimo 5 filas por tabla.",
      "03_modificaciones.sql: 6 sentencias ALTER TABLE, UPDATE o DELETE.",
      "04_consultas.sql: 15 consultas SELECT (5 de una tabla, 5 de dos tablas y 5 de tres o más tablas).",
      "Todo en un único archivo SegundaEntregaG#.zip, donde G# es el número del grupo.",
    ],
  },
  {
    n: 3,
    content: "Aplicación en Google Colab conectada a la base de datos, procedimientos, roles, triggers y sustentación.",
    deadline: "15 de diciembre, antes de la clase",
    weight: "20 %",
    details: [
      "Cuaderno de Colab con formularios de ipywidgets que consultan la base de datos del proyecto.",
      "03_procedimientos.sql: 3 procedimientos almacenados o funciones, llamados desde el Colab.",
      "04_triggers.sql: 3 triggers con reglas del problema.",
      "05_roles.sql: 3 roles con privilegios distintos y un usuario por rol.",
      "Presentación de 10 minutos en PDF, con demostración en vivo del Colab.",
      "Todo en un único archivo TerceraEntregaG#.zip, donde G# es el número del grupo.",
    ],
  },
];

const books = [
  ["Principal", "Silberschatz, A., Korth, H. F. y Sudarshan, S.", "Fundamentos de bases de datos, 5.ª edición, McGraw-Hill."],
  ["Complementaria", "Elmasri, R. y Navathe, S. B.", "Fundamentals of Database Systems, 7.ª edición, Pearson."],
  ["Complementaria", "Date, C. J.", "An Introduction to Database Systems, 8.ª edición, Addison-Wesley."],
  ["Complementaria", "Connolly, T. y Begg, C.", "Database Systems, 6.ª edición, Pearson."],
];

export default function Home() {
  return (
    <main>
      <header className="hero" id="inicio">
        <div className="hero-inner">
          <div className="institution"><GraduationCap /> Universidad Nacional de Colombia</div>
          <h1>Bases de Datos</h1>
          <p>Programa del curso · Contenido, evaluación y recursos académicos</p>
          <div className="hero-meta">
            <span><Tag /> Código 2016353</span>
            <span><Users /> Grupo 2</span>
            <span><Clock /> Martes y jueves · 4:00 – 6:00 p. m.</span>
          </div>
        </div>
      </header>

      <SiteNav />

      <section id="informacion">
        <div className="section-title"><GraduationCap /><h2>Información del curso</h2></div>
        <div className="course-info-wrapper">
          <div className="course-info">
            <div className="info-row"><span><Tag /> Código</span><strong>2016353</strong></div>
            <div className="info-row"><span><Users /> Grupo</span><strong>Grupo 2</strong></div>
            <div className="info-row"><span><Clock /> Horario</span><strong>Martes y jueves de 4:00 p. m. a 6:00 p. m.</strong></div>
            <div className="info-row"><span><GraduationCap /> Profesor</span><strong>Juan Camilo Castro Pinto</strong></div>
            <div className="info-row"><span><Mail /> Correo</span><a href="mailto:jccastrop@unal.edu.co">jccastrop@unal.edu.co</a></div>
          </div>
          <aside className="qr-card">
            <strong>Acceso al curso</strong>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(courseUrl)}`}
              alt="Código QR del sitio del curso"
              width={180}
              height={180}
            />
            <p>Escanea el código para ingresar a la página del curso.</p>
            <a href={courseUrl} target="_blank" rel="noreferrer">{courseUrl}</a>
          </aside>
        </div>
      </section>

      <section id="evaluacion">
        <div className="section-title"><FileText /><h2>Evaluación</h2></div>
        <p>La calificación final se distribuye entre dos parciales, un proyecto aplicado y las actividades desarrolladas durante las clases. Los parciales se programan inmediatamente después de terminar los capítulos que los sustentan.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Componente</th><th className="weight">Peso</th></tr></thead>
            <tbody>
              {evaluation.map((item) => (
                <tr key={item.name}>
                  <td>
                    <strong>{item.name}</strong>
                    <p className="comp-note">{item.note}</p>
                  </td>
                  <td className="weight">
                    <div className="weight-cell">
                      <strong>{item.weight} %</strong>
                      <div className="bar" aria-hidden="true"><i style={{ width: `${(item.weight / 20) * 100}%` }} /></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr><td><strong>Total</strong></td><td className="weight"><strong>100 %</strong></td></tr></tfoot>
          </table>
        </div>
      </section>

      <section id="proyecto">
        <div className="section-title"><Users /><h2>Proyecto del curso</h2></div>
        <p>El proyecto se desarrolla en <strong>grupos de tres personas</strong> y permite aplicar progresivamente los temas estudiados. Cada entrega debe cumplir con los elementos listados a continuación.</p>
        <a className="button" href={links.groupForm} target="_blank" rel="noreferrer">Registrar mi grupo <ExternalLink /></a>
        <h3>Entregas</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Entrega</th><th>Contenido</th><th>Fecha límite</th><th className="weight">Peso</th></tr></thead>
            <tbody>
              {deliverables.map((d) => (
                <tr key={d.n}>
                  <td><span className="delivery-n">{d.n}</span></td>
                  <td>
                    <strong>{d.content}</strong>
                    <ul className="deliverable-list">
                      {d.details.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </td>
                  <td>
                    <span className={d.deadline === "Por definir" ? "unavailable" : undefined}>{d.deadline}</span>
                    {d.n === 1 && (
                      <div className="diagram-links stacked">
                        <a className="slides-link diagram-link" href={links.delivery1Instructions} target="_blank" rel="noreferrer"><FileText /> Instrucciones — Entrega 1 <Download /></a>
                        <a className="slides-link diagram-link" href={links.delivery1Upload} target="_blank" rel="noreferrer"><ExternalLink /> Subir entrega 1</a>
                        <a className="slides-link diagram-link" href={links.delivery1Grades} target="_blank" rel="noreferrer"><GraduationCap /> Notas — Entrega 1</a>
                      </div>
                    )}
                    {d.n === 2 && (
                      <div className="diagram-links stacked">
                        <a className="slides-link diagram-link" href={links.delivery2Instructions} target="_blank" rel="noreferrer"><FileText /> Instrucciones — Entrega 2 <Download /></a>
                        <a className="slides-link diagram-link" href={links.delivery2Upload} target="_blank" rel="noreferrer"><ExternalLink /> Subir entrega 2</a>
                        <a className="slides-link diagram-link" href={links.delivery2Grades} target="_blank" rel="noreferrer"><GraduationCap /> Notas — Entrega 2</a>
                      </div>
                    )}
                    {d.n === 3 && (
                      <div className="diagram-links stacked">
                        <a className="slides-link diagram-link" href={links.delivery3Instructions} target="_blank" rel="noreferrer"><FileText /> Instrucciones — Entrega 3 <Download /></a>
                        <a className="slides-link diagram-link" href={links.delivery3Upload} target="_blank" rel="noreferrer"><ExternalLink /> Subir entrega 3</a>
                      </div>
                    )}
                  </td>
                  <td className="weight"><strong>{d.weight}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="temario">
        <div className="section-title"><BookOpen /><h2>Temario por capítulos</h2></div>
        <p>El curso se organiza en 14 capítulos y {totalSessions} sesiones. Al finalizar el capítulo 6 se aplica el Parcial 1, y al finalizar el capítulo 11, el 24 de noviembre, se aplica el Parcial 2. La última sesión del curso está destinada a la sustentación del proyecto.</p>
        <div className="table-wrap syllabus">
          <table>
            <thead><tr><th>Capítulo</th><th>Sesiones</th><th>Tema y contenido</th><th>Presentación</th></tr></thead>
            <tbody>
              {chapters.flatMap((c) => {
                const rows = [
                  <tr key={c.n}>
                    <td className="session"><span>{c.n}</span></td>
                    <td className="sessions-count">{c.sessions}</td>
                    <td><strong>{c.topic}</strong><p>{c.detail}</p></td>
                    <td>
                      {c.slides
                        ? <a className="slides-link" href={c.slides} target="_blank" rel="noreferrer"><Presentation /> Ver presentación</a>
                        : <span className="unavailable">Por publicar</span>}
                      {c.downloads && (
                        <div className="diagram-links">
                          {c.downloads.map((d) => (
                            <a key={d.url} className="slides-link diagram-link" href={d.url} target="_blank" rel="noreferrer"><FileText /> {d.label} <Download /></a>
                          ))}
                        </div>
                      )}
                      {c.diagrams && (
                        <div className="diagram-links">
                          {c.diagrams.map((d) => (
                            <a key={d.url} className="slides-link diagram-link" href={d.url} target="_blank" rel="noreferrer"><PencilRuler /> {d.label} <ExternalLink /></a>
                          ))}
                        </div>
                      )}
                    </td>
                  </tr>,
                ];
                const exam = examsAfterChapter[c.n];
                if (exam) {
                  rows.push(
                    <tr key={`exam-${c.n}`} className="exam-row">
                      <td colSpan={4}>
                        <span><PenLine /> {exam}</span>
                        {examSolutions[c.n] && (
                          <div className="diagram-links">
                            {examSolutions[c.n].map((sol) => (
                              <a key={sol.url} className="slides-link diagram-link" href={sol.url} target="_blank" rel="noreferrer"><Presentation /> {sol.label} <ExternalLink /></a>
                            ))}
                          </div>
                        )}
                        {c.n === 11 && (
                          <div className="diagram-links">
                            <a className="slides-link diagram-link" href={exam2Links.upload} target="_blank" rel="noreferrer"><ExternalLink /> Subir solución</a>
                            <a className="slides-link diagram-link" href={exam2Links.themeA} target="_blank" rel="noreferrer"><FolderOpen /> Tema A <ExternalLink /></a>
                            <a className="slides-link diagram-link" href={exam2Links.themeB} target="_blank" rel="noreferrer"><FolderOpen /> Tema B <ExternalLink /></a>
                          </div>
                        )}
                      </td>
                    </tr>,
                  );
                }
                return rows;
              })}
            </tbody>
          </table>
        </div>

        <h3>Momentos de evaluación</h3>
        <div className="milestones">
          {milestones.map((m) => (
            <article key={m.chapter} className="milestone-card">
              <span className="milestone-chapter">Después del capítulo {m.chapter}</span>
              <strong>{m.label}</strong>
              <p>{m.desc}</p>
            </article>
          ))}
          <article className="milestone-card final">
            <span className="milestone-chapter">Última sesión</span>
            <strong>Sustentación del proyecto final · 20 %</strong>
            <p>Demostración y sustentación de la entrega 3 del proyecto.</p>
          </article>
        </div>

        <div className="notice simple"><Layers /><div><strong>Material de clase</strong><p>Las presentaciones se habilitarán en la tabla de capítulos después de cada sesión.</p></div></div>
      </section>

      <section id="bibliografia">
        <div className="section-title"><BookOpen /><h2>Bibliografía</h2></div>
        <div className="references">
          {books.map(([type, author, title]) => <article key={title}><span>{type}</span><div><strong>{author}</strong><p><em>{title}</em></p></div></article>)}
        </div>
        <h3>Recursos oficiales</h3>
        <ul className="resource-list">
          <li><a href="https://dev.mysql.com/doc/" target="_blank" rel="noreferrer">Documentación oficial de MySQL <ExternalLink /></a></li>
          <li><a href="https://www.mongodb.com/docs/" target="_blank" rel="noreferrer">Documentación oficial de MongoDB <ExternalLink /></a></li>
        </ul>
        <h3>Para estudiar SQL</h3>
        <ul className="resource-list">
          <li><a href="https://www.w3schools.com/sql/" target="_blank" rel="noreferrer">W3Schools — Tutorial de SQL <ExternalLink /></a></li>
        </ul>
      </section>

      <section id="notas">
        <div className="section-title"><Target /><h2>Notas del curso</h2></div>
        <p>Consulta aquí las calificaciones actualizadas. También puedes abrir la hoja completa o descargar una copia.</p>
        <div className="actions">
          <a className="button" href={links.gradesView} target="_blank" rel="noreferrer">Abrir hoja de notas <ExternalLink /></a>
          <a className="button secondary" href={links.gradesDownload}><Download /> Descargar Excel</a>
        </div>
        <iframe title="Notas del curso" src={links.gradesPreview} />
        <div className="notice"><CalendarDays /><div><strong>Actualización de calificaciones</strong><p>La hoja se actualiza después de cada evaluación. Reporta cualquier inconsistencia al correo del curso.</p></div></div>
      </section>

      <footer>
        <div className="footer-inner">
          <p><strong>Bases de Datos</strong> · Universidad Nacional de Colombia</p>
          <div className="footer-links">
            <a href="mailto:jccastrop@unal.edu.co">jccastrop@unal.edu.co</a>
            <a href="#inicio">Volver al inicio ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
