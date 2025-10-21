// CORRECCIÓN PARA EL PROBLEMA DE LA DIRECCIÓN EN EL FORMULARIO
// El problema está en el método onSubmit() - la dirección no se incluye en formData

// MÉTODO onSubmit() CORREGIDO:
async onSubmit() {
    console.log("formStatusValue", this.formStatusValue.value);
    console.log("docInput", this.docInput.previousFiles);

    if (this.formStatusValue.valid) {
        let crossValidation = this.crossValidation();
        if (crossValidation.valid) {
            console.log("formulario valido");

            // CORRECCIÓN: Incluir la dirección del formValue en el formData
            let formData = { ...this.formStatusValue.value };
            
            // AGREGAR LA DIRECCIÓN EXPLÍCITAMENTE
            formData.address = this.formValue.address;
            
            if (formData.state === "" || formData.state === null || formData.state === undefined) {
                formData.state = false;
            } else {
                formData.state = Boolean(formData.state);
            }

            // Verificar que la subcategoría esté presente
            console.log("Subcategoría seleccionada:", formData.subcategory);
            console.log("Dirección seleccionada:", formData.address); // LOG ADICIONAL

            // Agregar imágenes desde la variable local
            formData.images = this.uploadedFiles || [];

            // Si está en modo edición, agregar el ID
            if (this.modeModalAds === 'edit' && this.bindformValue.id) {
                formData.id = this.bindformValue.id;
            }

            console.log("formData convertido:", formData);
            let form = { ...formData, imagesGallery: this.uploadedFiles }
            console.log("this.modeModalAds -> ", this.modeModalAds);
            
            if (this.modeModalAds === 'edit') {
                this.store.dispatch(new editAds({ formValue: form }));
            } else {
                this.store.dispatch(new createAds({ formValue: form }));
            }
            this.closeModal();
        } else {
            let errorMessage = "Por favor revisa los errores del formulario.";

            if (crossValidation.image) {
                errorMessage = crossValidation.image;
            } else if (crossValidation.address) {
                errorMessage = crossValidation.address;
            }

            this.store.dispatch(
                new showSweetAlert({
                    title: "Error de validación",
                    text: errorMessage,
                    type: "error",
                    buttonText: "Aceptar",
                })
            );
        }
    } else {
        console.log("formulario invalido");
        this.formValue = this.formStatusValue.value;
        this.touched = true;

        this.store.dispatch(
            new showSweetAlert({
                title: "Error en el formulario",
                text: "Por favor revisa los errores del form",
                type: "error",
                buttonText: "Aceptar",
            })
        );
    }
}

// MÉTODO ADICIONAL PARA SINCRONIZAR VALORES (OPCIONAL):
// Puedes agregar este método para sincronizar automáticamente los valores
syncFormValues() {
    if (this.formStatusValue && this.formStatusValue.value) {
        // Sincronizar dirección desde formValue a formStatusValue
        this.formStatusValue.value.address = this.formValue.address;
    }
}

// LLAMAR syncFormValues() antes de onSubmit() si quieres una solución más robusta
// O simplemente usar la corrección directa en onSubmit() como se muestra arriba

// MÉTODO formStatus() MEJORADO (OPCIONAL):
formStatus(status: any) {
    this.formStatusValue = status;
    console.log("formStatus modal my-ads", status);

    // Sincronizar la dirección cada vez que el formulario cambia
    if (this.formValue.address) {
        this.formStatusValue.value.address = this.formValue.address;
    }

    // Manejar cambio de categoría
    if (this.formStatusValue.value.category != "") {
        this.onCategoryChange(this.formStatusValue.value.category)
    }

    // Manejar cambio de subcategoría
    if (this.formStatusValue.value.subcategory != "") {
        this.onSubcategoryChange(this.formStatusValue.value.subcategory)
    }
}