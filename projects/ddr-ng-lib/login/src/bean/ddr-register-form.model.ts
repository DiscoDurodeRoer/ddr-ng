import { DdrRegister } from './ddr-register.model';

/** Modelo interno del formulario de crear cuenta: añade la confirmación de contraseña */
export interface DdrRegisterForm extends DdrRegister {
  confirmPassword: string;
}
