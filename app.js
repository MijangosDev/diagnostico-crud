// Variable global para saber si estamos editando y qué ID
let editandoId = null;

// ============================================================
// CARGAR Y PINTAR la tabla al abrir la página
// ============================================================
function cargarAlbumes() {
  // Leemos el LocalStorage. Si no hay nada, usamos un arreglo vacío.
  const albumes = JSON.parse(localStorage.getItem("albumes")) || [];

  const cuerpo = document.getElementById("cuerpo-tabla");
  const mensajeVacio = document.getElementById("mensaje-vacio");

  // Limpiamos la tabla antes de volver a pintarla
  cuerpo.innerHTML = "";

  // Mostramos u ocultamos el mensaje de "no hay álbumes"
  if (albumes.length === 0) {
    mensajeVacio.classList.remove("hidden");
  } else {
    mensajeVacio.classList.add("hidden");

    // Recorremos cada álbum y creamos una fila en la tabla
    albumes.forEach(function(album, index) {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${index + 1}</td>
        <td>${album.titulo}</td>
        <td>${album.artista}</td>
        <td>${album.anio}</td>
        <td>${album.genero}</td>
        <td>
          <button class="btn-editar" onclick="editarAlbum('${album.id}')">✏️ Editar</button>
          <button class="btn-eliminar" onclick="eliminarAlbum('${album.id}')">🗑️ Eliminar</button>
        </td>
      `;
      cuerpo.appendChild(fila);
    });
  }
}

// ============================================================
// GUARDAR — crea un álbum nuevo O actualiza uno existente
// ============================================================
function guardarAlbum() {
  // Leemos los valores del formulario
  const titulo  = document.getElementById("titulo").value.trim();
  const artista = document.getElementById("artista").value.trim();
  const anio    = document.getElementById("anio").value.trim();
  const genero  = document.getElementById("genero").value;

  // Validación básica: todos los campos son obligatorios
  if (!titulo || !artista || !anio || !genero) {
    alert("Por favor completa todos los campos.");
    return;
  }

  // Leemos los álbumes actuales del LocalStorage
  const albumes = JSON.parse(localStorage.getItem("albumes")) || [];

  if (editandoId === null) {
    // ── MODO CREAR ──
    const nuevoAlbum = {
      id: Date.now().toString(), // ID único basado en la hora actual
      titulo,
      artista,
      anio,
      genero
    };
    albumes.push(nuevoAlbum);

  } else {
    // ── MODO EDITAR ──
    // Buscamos el álbum por su ID y actualizamos sus campos
    const indice = albumes.findIndex(function(a) { return a.id === editandoId; });
    albumes[indice].titulo  = titulo;
    albumes[indice].artista = artista;
    albumes[indice].anio    = anio;
    albumes[indice].genero  = genero;
  }

  // Guardamos el arreglo actualizado en LocalStorage
  localStorage.setItem("albumes", JSON.stringify(albumes));

  // Limpiamos el formulario y recargamos la tabla
  limpiarFormulario();
  cargarAlbumes();
}

// ============================================================
// EDITAR — llena el formulario con los datos del álbum elegido
// ============================================================
function editarAlbum(id) {
  const albumes = JSON.parse(localStorage.getItem("albumes")) || [];
  const album = albumes.find(function(a) { return a.id === id; });

  // Llenamos cada campo del formulario con los datos del álbum
  document.getElementById("titulo").value  = album.titulo;
  document.getElementById("artista").value = album.artista;
  document.getElementById("anio").value    = album.anio;
  document.getElementById("genero").value  = album.genero;

  // Guardamos el ID que estamos editando y cambiamos el título del form
  editandoId = id;
  document.getElementById("form-title").textContent = "✏️ Editar Álbum";
  document.getElementById("btn-cancelar").classList.remove("hidden");
}

// ============================================================
// ELIMINAR — borra el álbum con ese ID del LocalStorage
// ============================================================
function eliminarAlbum(id) {
  const confirmar = confirm("¿Estás seguro de que quieres eliminar este álbum?");
  if (!confirmar) return;

  let albumes = JSON.parse(localStorage.getItem("albumes")) || [];

  // Filtramos fuera el álbum con ese ID
  albumes = albumes.filter(function(a) { return a.id !== id; });

  localStorage.setItem("albumes", JSON.stringify(albumes));
  cargarAlbumes();
}

// ============================================================
// CANCELAR EDICIÓN — regresa el formulario a modo "Registrar"
// ============================================================
function cancelarEdicion() {
  limpiarFormulario();
}

// ============================================================
// LIMPIAR FORMULARIO — resetea campos y estado de edición
// ============================================================
function limpiarFormulario() {
  document.getElementById("titulo").value  = "";
  document.getElementById("artista").value = "";
  document.getElementById("anio").value    = "";
  document.getElementById("genero").value  = "";

  editandoId = null;
  document.getElementById("form-title").textContent = "Registrar Álbum";
  document.getElementById("btn-cancelar").classList.add("hidden");
}

// ============================================================
// INICIO — cargamos los álbumes al abrir la página
// ============================================================
cargarAlbumes();