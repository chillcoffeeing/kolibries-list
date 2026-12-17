// Estado de la interfaz compartido entre componentes (solo cambia en el navegador).

class Ui {
	/** Popup del formulario */
	modalAbierto = $state(false);
	/** Qué secciones se ven: el botón flotante se esconde en el inicio, el cierre y el pie */
	enPantalla = $state({ inicio: true, cierre: false, pie: false });

	get mostrarFab() {
		return !this.enPantalla.inicio && !this.enPantalla.cierre && !this.enPantalla.pie;
	}

	#foco: HTMLElement | null = null;
	abrirModal = () => {
		this.#foco = document.activeElement as HTMLElement | null;
		this.modalAbierto = true;
	};
	cerrarModal = () => {
		this.modalAbierto = false;
		this.#foco?.focus();
	};
}

export const ui = new Ui();
