// ============================================================
// GESTOR DE ESTUDIANTES — AHD2
// Participante  : Alexander Gomez
// Fecha         : 11/06/2026
// Instructor    : Ing. Guilmar Urizar — Intecap CQH
// ============================================================

const NOTA_MINIMA = 60;
const NOTA_EXCELENTE = 90;
const NOMBRE_SISTEMA = 'Gestor de Estudiantes';

let estudiantes = [];
let filtroActual = 'todos';

const formEstudiante = document.getElementById('formEstudiante');
const inputNombre = document.getElementById('inputNombre');
const selectSeccion = document.getElementById('selectSeccion');
const inputNota = document.getElementById('inputNota');
const btnLimpiar = document.getElementById('btnLimpiar');

const errorNombre = document.getElementById('errorNombre');
const errorSeccion = document.getElementById('errorSeccion');
const errorNota = document.getElementById('errorNota');

const statTotal = document.getElementById('statTotal');
const statPromedio = document.getElementById('statPromedio');
const statAprobados = document.getElementById('statAprobados');
const statReprobados = document.getElementById('statReprobados');

const contadorTotal = document.getElementById('contadorTotal');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const mensajeVacio = document.getElementById('mensajeVacio');
const barraProgreso = document.getElementById('barraProgreso');
const textoProgreso = document.getElementById('textoProgreso');

// ============================================================
// FUNCIONES
// ============================================================

function calcularEstado(nota) {

  if (nota >= NOTA_EXCELENTE) {
    return {
      texto: 'Mencion de Honor',
      clase: 'badge-aprobado'
    };
  }

  if (nota >= NOTA_MINIMA) {
    return {
      texto: 'Aprobado',
      clase: 'badge-aprobado'
    };
  }

  return {
    texto: 'Reprobado',
    clase: 'badge-reprobado'
  };
}

function crearFilaHTML(estudiante, numero) {

  const estado = calcularEstado(estudiante.nota);

  return `
    <tr>
      <td>${numero}</td>
      <td>${estudiante.nombre}</td>
      <td>${estudiante.seccion}</td>
      <td><strong>${estudiante.nota}</strong></td>
      <td>
        <span class="${estado.clase}">${estado.texto}</span>
      </td>
    </tr>
  `;
}

function renderizarTabla() {

  let estudiantesFiltrados;

  if (filtroActual === 'aprobados') {

    estudiantesFiltrados = estudiantes.filter(
      est => est.nota >= NOTA_MINIMA
    );

  } else if (filtroActual === 'reprobados') {

    estudiantesFiltrados = estudiantes.filter(
      est => est.nota < NOTA_MINIMA
    );

  } else {

    estudiantesFiltrados = estudiantes;
  }

  if (estudiantesFiltrados.length === 0) {
    cuerpoTabla.innerHTML = '';
    mensajeVacio.style.display = 'block';
    return;
  }

  mensajeVacio.style.display = 'none';

  cuerpoTabla.innerHTML = estudiantesFiltrados
    .map((est, i) => crearFilaHTML(est, i + 1))
    .join('');
}

function actualizarEstadisticas() {

  const total = estudiantes.length;

  const totalAprobados = estudiantes.filter(
    est => est.nota >= NOTA_MINIMA
  ).length;

  const totalReprobados = total - totalAprobados;

  let promedio = 0;

  if (total > 0) {

    const sumaNotas = estudiantes.reduce(
      (acumulador, est) => acumulador + est.nota,
      0
    );

    promedio = sumaNotas / total;
  }

  const porcentaje = total > 0
    ? Math.round((totalAprobados / total) * 100)
    : 0;

  statTotal.textContent = total;
  statPromedio.textContent = promedio.toFixed(2);
  statAprobados.textContent = totalAprobados;
  statReprobados.textContent = totalReprobados;

  contadorTotal.textContent = total;

  barraProgreso.style.width = porcentaje + '%';

  textoProgreso.textContent = porcentaje + '% aprobados';
}

function limpiarErrores() {

  errorNombre.textContent = '';
  errorSeccion.textContent = '';
  errorNota.textContent = '';

  inputNombre.classList.remove('campo-error', 'campo-ok');
  inputNota.classList.remove('campo-error', 'campo-ok');
}

function validarFormulario() {

  limpiarErrores();

  let esValido = true;

  const nombre = inputNombre.value.trim();

  if (nombre === '') {

    errorNombre.textContent = 'El nombre es obligatorio.';
    inputNombre.classList.add('campo-error');
    esValido = false;

  } else if (nombre.length < 3) {

    errorNombre.textContent =
      'El nombre debe tener al menos 3 caracteres.';

    inputNombre.classList.add('campo-error');
    esValido = false;

  } else {

    inputNombre.classList.add('campo-ok');
  }

  if (selectSeccion.value === '') {

    errorSeccion.textContent =
      'Debes seleccionar una seccion.';

    esValido = false;
  }

  const nota = parseFloat(inputNota.value);

  if (
    isNaN(nota) ||
    nota < 0 ||
    nota > 100
  ) {

    errorNota.textContent =
      'La nota debe ser un numero entre 0 y 100.';

    inputNota.classList.add('campo-error');

    esValido = false;

  } else {

    inputNota.classList.add('campo-ok');
  }

  return esValido;
}

function agregarEstudiante() {

  if (!validarFormulario()) {
    return;
  }

  const nombre = inputNombre.value.trim();
  const seccion = selectSeccion.value;
  const nota = parseFloat(inputNota.value);

  const nuevoEstudiante = {
    nombre,
    seccion,
    nota
  };

  estudiantes.push(nuevoEstudiante);

  renderizarTabla();
  actualizarEstadisticas();

  formEstudiante.reset();

  inputNombre.focus();

  console.log(
    'Estudiante registrado:',
    nuevoEstudiante
  );
}

formEstudiante.addEventListener(
  'submit',
  function (e) {

    e.preventDefault();

    agregarEstudiante();
  }
);

btnLimpiar.addEventListener(
  'click',
  function () {

    formEstudiante.reset();
    limpiarErrores();
    inputNombre.focus();

    console.log(
      'Formulario limpiado.'
    );
  }
);

document
  .querySelectorAll('.btn-filtro')
  .forEach(function (boton) {

    boton.addEventListener(
      'click',
      function () {

        document
          .querySelectorAll('.btn-filtro')
          .forEach(function (btn) {
            btn.classList.remove('activo');
          });

        this.classList.add('activo');

        filtroActual = this.dataset.filtro;

        renderizarTabla();
      }
    );
  });

(function inicializar() {

  console.log(
    NOMBRE_SISTEMA + ': iniciando...'
  );

  const datosEjemplo = [
    {
      nombre: 'Ana Garcia Lopez',
      seccion: 'A',
      nota: 92
    },
    {
      nombre: 'Carlos Mendez Ruiz',
      seccion: 'B',
      nota: 55
    },
    {
      nombre: 'Maria Perez Castro',
      seccion: 'A',
      nota: 78
    },
    {
      nombre: 'Pedro Gomez Reyes',
      seccion: 'C',
      nota: 43
    },
    {
      nombre: 'Lucia Torres Blanco',
      seccion: 'B',
      nota: 88
    }
  ];

  datosEjemplo.forEach(function (datos) {
    estudiantes.push(datos);
  });

  renderizarTabla();
  actualizarEstadisticas();

  inputNombre.focus();

  console.log(
    NOMBRE_SISTEMA +
    ': listo. Estudiantes cargados:',
    estudiantes.length
  );

})();