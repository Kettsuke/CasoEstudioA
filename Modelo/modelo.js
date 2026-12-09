// ===================== MODELO =====================
// Aquí están los datos y las reglas del negocio.
// No toca la pantalla: solo guarda, valida y calcula.

const Modelo = {
    // Credenciales que pide el caso de estudio
    USUARIO: "Admin1",
    CONTRASENA: "Empresa1",

    // Video corporativo (dirección para mostrarlo dentro de la página)
    URL_VIDEO: "https://www.youtube.com/embed/SqEmV_2_e0Q",

    // Reglas del préstamo
    SALARIO_MINIMO: 50,          // moneda mínima en Colombia
    PROMEDIO_APROBACION: 3000000, // desde este promedio se aprueba
    EDAD_MINIMA: 18,

    // Reglas del login
    INTENTOS_MAXIMOS: 3,
    TIEMPO_BLOQUEO: 60000,       // 1 minuto en milisegundos

    // Vectores donde se guarda cada cliente.
    // La posición i de todos los vectores es el mismo cliente.
    nombres: [],
    fechasNacimiento: [],
    profesiones: [],
    promedios: [],
    estados: [],

    // ---------- Login ----------
    credencialesCorrectas(usuario, contrasena) {
        return usuario === this.USUARIO && contrasena === this.CONTRASENA;
    },

    // ---------- Validaciones ----------
    nombreValido(nombre) {
        // Solo letras (con tildes y ñ), sin números ni símbolos
        return /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+$/.test(nombre);
    },

    calcularEdad(fechaTexto) {
        // fechaTexto llega como aaaa-mm-dd desde el calendario
        const nacimiento = new Date(fechaTexto + "T00:00:00");
        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }
        return edad;
    },

    fechaValida(fechaTexto) {
        if (fechaTexto === "") {
            return false;
        }
        return this.calcularEdad(fechaTexto) >= this.EDAD_MINIMA;
    },

    profesionValida(profesion) {
        return profesion.trim() !== "";
    },

    salarioValido(valor) {
        if (valor === "") {
            return false;
        }
        const salario = Number(valor);
        return !isNaN(salario) && salario >= this.SALARIO_MINIMO;
    },

    // ---------- Cálculos ----------
    calcularPromedio(s1, s2, s3) {
        return (s1 + s2 + s3) / 3;
    },

    evaluarPrestamo(promedio) {
        if (promedio >= this.PROMEDIO_APROBACION) {
            return "APROBADO";
        }
        return "RECHAZADO";
    },

    // Fecha máxima del calendario: hoy menos 18 años (aaaa-mm-dd)
    fechaMaxima() {
        const hoy = new Date();
        const anio = hoy.getFullYear() - this.EDAD_MINIMA;
        const mes = String(hoy.getMonth() + 1).padStart(2, "0");
        const dia = String(hoy.getDate()).padStart(2, "0");
        return `${anio}-${mes}-${dia}`;
    },

    // Pasa aaaa-mm-dd a dd/mm/aaaa
    formatoDMA(fechaTexto) {
        const [anio, mes, dia] = fechaTexto.split("-");
        return `${dia}/${mes}/${anio}`;
    },

    // ---------- Guardar en los vectores ----------
    guardarCliente(nombre, fecha, profesion, promedio, estado) {
        this.nombres.push(nombre);
        this.fechasNacimiento.push(this.formatoDMA(fecha));
        this.profesiones.push(profesion);
        this.promedios.push(promedio);
        this.estados.push(estado);
    },

    totalClientes() {
        return this.nombres.length;
    }
};
