// MEJORAS PARA LA VALIDACIÓN DE DIRECCIÓN

// 1. MÉTODO validateAddress() MEJORADO:
validateAddress(): boolean {
    // Verificar que existe una dirección seleccionada
    if (!this.formValue.address || this.formValue.address === '' || this.formValue.address === null) {
        this.addressValidationError = "La dirección es requerida";
        return false;
    }
    
    // Verificar que la dirección existe en la lista de direcciones disponibles
    const addressExists = this.addresses.some(address => address.id === this.formValue.address);
    if (!addressExists) {
        this.addressValidationError = "La dirección seleccionada no es válida";
        return false;
    }
    
    this.addressValidationError = "";
    return true;
}

// 2. MÉTODO crossValidation() MEJORADO:
crossValidation() {
    let params: any = {
        formKey: "formStatusValue",
        varKey: "defaults",
    };
    //Leer el form value y state
    let formA = (this as any)[params.formKey];
    let formValue = formA.value;
    let currentState = (this as any)[params.varKey];
    //Inicializar resultado
    let result: any = {
        valid: true,
    };

    // Validar que al menos una imagen sea obligatoria
    if (!this.uploadedFiles || this.uploadedFiles.length === 0) {
        result.valid = false;
        result.image = "Debes subir al menos una imagen del producto";
    } else if (this.uploadedFiles.length > 5) {
        result.valid = false;
        result.image = "Máximo 5 imágenes permitidas";
    }

    // VALIDACIÓN DE DIRECCIÓN MEJORADA
    if (!this.validateAddress()) {
        result.valid = false;
        result.address = this.addressValidationError;
    }

    // VALIDACIÓN ADICIONAL: Verificar que la dirección esté en formData
    if (!this.formValue.address) {
        result.valid = false;
        result.address = "Debe seleccionar una dirección";
    }

    return result;
}

// 3. MÉTODO PARA MANEJAR CAMBIOS EN LA DIRECCIÓN:
onAddressChange(selectedAddressId: string) {
    console.log('Dirección seleccionada:', selectedAddressId);
    this.formValue.address = selectedAddressId;
    
    // Limpiar error de validación si existe
    if (selectedAddressId && selectedAddressId !== '') {
        this.addressValidationError = "";
    }
    
    // Sincronizar con formStatusValue si existe
    if (this.formStatusValue && this.formStatusValue.value) {
        this.formStatusValue.value.address = selectedAddressId;
    }
}

// 4. MÉTODO PARA INICIALIZAR DIRECCIÓN EN MODO EDICIÓN (MEJORADO):
initializeAddressForEdit() {
    if (this.modeModalAds === 'edit' && this.bindformValue && this.bindformValue.addressId) {
        this.formValue.address = this.bindformValue.addressId;
        
        // Verificar que la dirección existe en la lista
        const addressExists = this.addresses.some(address => address.id === this.bindformValue.addressId);
        if (!addressExists) {
            console.warn('La dirección del producto no existe en la lista de direcciones disponibles');
            this.addressValidationError = "La dirección del producto ya no está disponible";
        }
    }
}

// 5. LLAMAR ESTOS MÉTODOS EN LOS LUGARES APROPIADOS:

// En el HTML, agregar el evento de cambio:
/*
<select class="address-select" 
        [(ngModel)]="formValue.address" 
        name="address"
        (change)="onAddressChange($event.target.value)"
        [class.error]="addressValidationError">
    <option value="">Seleccione la dirección</option>
    <option *ngFor="let address of addresses" [value]="address.id">
        {{ address.address }}
    </option>
</select>
*/

// En addressesSubscription, llamar initializeAddressForEdit:
/*
this.addressesSubscription = this.addresses$.subscribe(
    async (addresses) => {
        console.log('addresses', addresses);
        this.addresses = _.cloneDeep(addresses);
        
        // Inicializar dirección si estamos en modo edición
        if (this.modeModalAds === 'edit') {
            this.initializeAddressForEdit();
        }
    }
)
*/