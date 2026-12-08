export type EstadoUsuario = "pendiente" | "verificado" | "bloqueado";

export type RolUsuario = "usuario" | "admin";

export interface DireccionUsuario {
  calle: string;
  numero: string;
  ciudad: string;
  provincia: string;
  codigoPostal: string;
  referencia: string | null;
  latitud: number;
  longitud: number;
}

export interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  telefono?: string;
  dni: string;
  rol: RolUsuario | null;
  estado: EstadoUsuario;
  avatar?: string | null;
  direccion?: DireccionUsuario | null;
}
