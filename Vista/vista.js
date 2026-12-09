// ===================== VISTA =====================
// Todo lo que se muestra en pantalla: mensajes, colores,
// el marco del promedio y la tabla del histórico.

const Vista = {
    $(id) {
        return document.getElementById(id);
    },

    // ---------- Login ----------
    mensajeLogin(texto) {
        this.$("mensajeLogin").textContent = texto;
    },

    bloquearLogin(bloquear) {
        this.$("btnLogin").disabled = bloquear;
        this.$("usuario").disabled = bloquear;
        this.$("contrasena").disabled = bloquear;
    },

    // ---------- Pestañas ----------
    mostrarPestana(nombre) {
        ["Quienes", "Registro"].forEach((p) => {
            this.$("seccion" + p).classList.toggle("oculta", p !== nombre);
            this.$("tab" + p).classList.toggle("activa", p === nombre);
        });
    },

    // ---------- Video corporativo ----------
    cargarVideo(url) {
        this.$("videoCorporativo").src = url;
    },

    reproducirVideo(url) {
        this.$("videoCorporativo").src = url + "?autoplay=1";
        this.$("contenedorVideo").scrollIntoView({ behavior: "smooth", block: "center" });
    },

    // ---------- Formulario ----------
    marcarCampo(idCampo, idError, valido, textoError) {
        const campo = this.$(idCampo);
        campo.classList.toggle("valido", valido);
        campo.classList.toggle("invalido", !valido);
        this.$(idError).textContent = valido ? "" : textoError;
    },

    marcarSalario(numero, valido) {
        const campo = this.$("salario" + numero);
        const check = this.$("check" + numero);
        campo.classList.toggle("valido", valido);
        campo.classList.toggle("invalido", !valido);
        check.textContent = valido ? "✔" : "✖";
        check.className = "check " + (valido ? "ok" : "mal");
    },

    limpiarFormulario() {
        ["nombre", "fechaNacimiento", "profesion", "salario1", "salario2", "salario3"]
            .forEach((id) => {
                this.$(id).value = "";
                this.$(id).classList.remove("valido", "invalido");
            });
        [1, 2, 3].forEach((n) => {
            this.$("check" + n).textContent = "";
        });
    },

    // ---------- Marco del promedio ----------
    pesos(valor) {
        return "$ " + Math.round(valor).toLocaleString("es-CO");
    },

    mostrarResultado(promedio, estado) {
        const marco = this.$("marcoPromedio");
        marco.className = "marco " + estado.toLowerCase();
        // Reinicia la animación para que se vea cada vez
        void marco.offsetWidth;

        this.$("promedio").textContent = "Promedio: " + this.pesos(promedio);
        this.$("resultado").textContent = estado === "APROBADO"
            ? "✔ Préstamo APROBADO"
            : "✖ Préstamo RECHAZADO";
    },

    ocultarResultado() {
        this.$("marcoPromedio").className = "marco oculta";
    },

    // ---------- Histórico ----------
    pintarHistorico(modelo) {
        const cuerpo = this.$("tablaHistorico").querySelector("tbody");
        cuerpo.innerHTML = "";
        for (let i = 0; i < modelo.totalClientes(); i++) {
            const fila = document.createElement("tr");
            const datos = [
                i + 1,
                modelo.nombres[i],
                modelo.fechasNacimiento[i],
                modelo.profesiones[i],
                this.pesos(modelo.promedios[i]),
                modelo.estados[i]
            ];
            datos.forEach((dato, j) => {
                const celda = document.createElement("td");
                celda.textContent = dato;
                if (j === 5) {
                    celda.className = dato.toLowerCase();
                }
                fila.appendChild(celda);
            });
            cuerpo.appendChild(fila);
        }
    }
};
