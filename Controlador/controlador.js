// ===================== CONTROLADOR =====================
// Escucha lo que hace el usuario (clics, lo que escribe),
// le pregunta al Modelo y le dice a la Vista qué mostrar.

const Controlador = {
    intentosFallidos: 0,
    temporizador: null,

    iniciar() {
        if (Vista.$("btnLogin")) {
            this.iniciarLogin();
        }
        if (Vista.$("tabQuienes")) {
            this.iniciarPrincipal();
        }
    },

    // ================= LOGIN =================
    iniciarLogin() {
        Vista.$("btnLogin").addEventListener("click", () => this.login());
        // Si quedó un bloqueo activo (por ejemplo al recargar), se respeta
        this.revisarBloqueo();
    },

    login() {
        const usuario = Vista.$("usuario").value.trim();
        const contrasena = Vista.$("contrasena").value;

        if (usuario === "" || contrasena === "") {
            Vista.mensajeLogin("Debe llenar el usuario y la contraseña");
            return;
        }

        if (Modelo.credencialesCorrectas(usuario, contrasena)) {
            this.intentosFallidos = 0;
            window.location.href = "/Vista/HTML/principal.html";
            return;
        }

        this.intentosFallidos++;
        const quedan = Modelo.INTENTOS_MAXIMOS - this.intentosFallidos;

        if (quedan > 0) {
            Vista.mensajeLogin(
                `Usuario o contraseña incorrectos. Le quedan ${quedan} intento(s)`
            );
        } else {
            this.intentosFallidos = 0;
            this.guardarBloqueo(Date.now() + Modelo.TIEMPO_BLOQUEO);
            this.revisarBloqueo();
        }
    },

    guardarBloqueo(hasta) {
        try {
            localStorage.setItem("bloqueoHasta", hasta);
        } catch (e) {
            // Si el navegador no deja guardar, el bloqueo sigue en memoria
        }
        this.bloqueoHasta = hasta;
    },

    leerBloqueo() {
        try {
            return Number(localStorage.getItem("bloqueoHasta")) || this.bloqueoHasta || 0;
        } catch (e) {
            return this.bloqueoHasta || 0;
        }
    },

    revisarBloqueo() {
        clearInterval(this.temporizador);
        const actualizar = () => {
            const restante = Math.ceil((this.leerBloqueo() - Date.now()) / 1000);
            if (restante > 0) {
                Vista.bloquearLogin(true);
                Vista.mensajeLogin(
                    `Demasiados intentos fallidos. Espere ${restante} segundos`
                );
            } else {
                clearInterval(this.temporizador);
                Vista.bloquearLogin(false);
                if (this.leerBloqueo() > 0) {
                    Vista.mensajeLogin("");
                    this.guardarBloqueo(0);
                }
            }
        };
        actualizar();
        this.temporizador = setInterval(actualizar, 1000);
    },

    // ================= VENTANA PRINCIPAL =================
    iniciarPrincipal() {
        Vista.$("tabQuienes").addEventListener("click", () => Vista.mostrarPestana("Quienes"));
        Vista.$("tabRegistro").addEventListener("click", () => Vista.mostrarPestana("Registro"));
        Vista.$("tabCerrar").addEventListener("click", () => this.cerrarSesion());

        // El video corporativo se muestra dentro de la página
        Vista.cargarVideo(Modelo.URL_VIDEO);
        // Evento del botón corporativo: reproduce el video ahí mismo
        Vista.$("btnVideo").addEventListener("click", () => {
            Vista.reproducirVideo(Modelo.URL_VIDEO);
        });

        this.iniciarCalendario();

        // Validación en vivo mientras el usuario escribe
        Vista.$("nombre").addEventListener("input", () => this.validarNombre());
        Vista.$("profesion").addEventListener("input", () => this.validarProfesion());
        [1, 2, 3].forEach((n) => {
            Vista.$("salario" + n).addEventListener("input", () => this.validarSalario(n));
        });

        Vista.$("btnGuardar").addEventListener("click", () => this.guardar());
    },

    iniciarCalendario() {
        const fecha = Vista.$("fechaNacimiento");
        // No se puede elegir una fecha de alguien menor de 18 años
        fecha.max = Modelo.fechaMaxima();
        // La fecha solo se elige con el calendario, no se escribe
        fecha.addEventListener("keydown", (e) => {
            if (e.key !== "Tab") {
                e.preventDefault();
            }
        });
        fecha.addEventListener("click", () => {
            if (fecha.showPicker) {
                fecha.showPicker();
            }
        });
        fecha.addEventListener("change", () => this.validarFecha());
    },

    // ---------- Validaciones ----------
    validarNombre() {
        const valido = Modelo.nombreValido(Vista.$("nombre").value.trim());
        Vista.marcarCampo("nombre", "errorNombre", valido,
            "El nombre solo puede tener letras, sin números ni símbolos");
        return valido;
    },

    validarFecha() {
        const valido = Modelo.fechaValida(Vista.$("fechaNacimiento").value);
        Vista.marcarCampo("fechaNacimiento", "errorFecha", valido,
            "Elija la fecha en el calendario. El cliente debe tener mínimo 18 años");
        return valido;
    },

    validarProfesion() {
        const valido = Modelo.profesionValida(Vista.$("profesion").value);
        Vista.marcarCampo("profesion", "errorProfesion", valido,
            "Escriba la profesión");
        return valido;
    },

    validarSalario(n) {
        const valido = Modelo.salarioValido(Vista.$("salario" + n).value);
        Vista.marcarSalario(n, valido);
        return valido;
    },

    // ---------- Guardar ----------
    guardar() {
        const nombreOk = this.validarNombre();
        const fechaOk = this.validarFecha();
        const profesionOk = this.validarProfesion();
        const salariosOk = [1, 2, 3].map((n) => this.validarSalario(n)).every(Boolean);

        Vista.$("errorSalarios").textContent = salariosOk
            ? ""
            : `Cada salario debe ser un número de mínimo $ ${Modelo.SALARIO_MINIMO}`;

        if (!(nombreOk && fechaOk && profesionOk && salariosOk)) {
            Vista.ocultarResultado();
            return;
        }

        const s1 = Number(Vista.$("salario1").value);
        const s2 = Number(Vista.$("salario2").value);
        const s3 = Number(Vista.$("salario3").value);

        const promedio = Modelo.calcularPromedio(s1, s2, s3);
        const estado = Modelo.evaluarPrestamo(promedio);

        Modelo.guardarCliente(
            Vista.$("nombre").value.trim(),
            Vista.$("fechaNacimiento").value,
            Vista.$("profesion").value.trim(),
            promedio,
            estado
        );

        Vista.mostrarResultado(promedio, estado);
        Vista.pintarHistorico(Modelo);
        Vista.limpiarFormulario();
    },

    cerrarSesion() {
        window.location.href = "/";
    }
};

document.addEventListener("DOMContentLoaded", () => Controlador.iniciar());
