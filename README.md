Este proyecto fue generado con [Angular CLI](https://github.com/angular/angular-cli) versión 21.1.4.

## 📌 Arquitectura

La aplicación sigue un enfoque **hexagonal (puertos y adaptadores)**:

- **`domain/`** → Aquí se definen las **entidades** (`Contact`) y los **puertos** (interfaces). Es la capa más pura, sin dependencias externas.
- **`application/`** → Contiene los **casos de uso** (`contact.usecase.ts`). Aquí está la lógica de negocio: agregar, editar, eliminar y listar contactos. Esta capa orquesta el flujo de datos entre el dominio y la infraestructura.
- **`infrastructure/services/`** → Implementa los puertos definidos en el dominio. En este caso, `contact.service.ts` maneja el almacenamiento en `localStorage` y la carga inicial desde un archivo JSON que simula la API.
- **`ui/`** → Contiene los componentes de Angular que interactúan con el usuario (`contact-list`, formularios, etc.). Aquí se usan **Reactive Forms** para validación y Bootstrap para estilos.

👉 El flujo de datos es:  
**UI → Application (UseCase) → Infrastructure (Service) → LocalStorage/JSON → Application → UI**

---

## 📌 Componentes reutilizables

- **Tabla (`shared/table`)** → Componente genérico para mostrar datos con filtros, ordenamiento y paginación.
- **Modal (`shared/modals/wizard-modal`)** → Componente reutilizable para formularios paso a paso.
- **Validación de formularios** → Implementada con **Reactive Forms**, mostrando mensajes de error si los campos están vacíos o inválidos.
- **Teléfonos múltiples** → Se usa un `FormArray` para permitir agregar/eliminar varios números de teléfono por contacto.

---

## 📌 Requisitos cumplidos

- ✅ Cargar y mostrar una lista de contactos.  
- ✅ Agregar y editar contactos, guardando en `localStorage`.  
- ✅ Cancelar modificaciones (reinicio del formulario).  
- ✅ Cargar lista inicial desde un archivo JSON que simula la API.  
- ✅ Dividir la aplicación en componentes reutilizables (tabla, modal).  
- ✅ Usar servicios para implementar la lógica.  
- ✅ **Bonus 1**: Validación con Reactive Forms.  
- ✅ **Bonus 2**: Permitir múltiples teléfonos por contacto.  
- ✅ Bootstrap para estilos y diseño responsivo.  

---

## 🚀 Instalación y ejecución

### Requisitos
- Node.js versión **18+**
- Angular CLI versión **21.1.4**

### Instalar dependencias
```bash
npm install

ng serve

ng build
