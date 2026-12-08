import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/ajax_service", () => ({
  obtener: vi.fn(),
  crear_form_data: vi.fn(),
}));

import { obtener } from "@/services/ajax_service";
import { obtener_usuarios } from "@/services/usuarios_service";

describe("usuarios_service address mapping", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("preserves the principal address and coordinates returned for a user", async () => {
    const direccion = {
      calle: "San Martín",
      numero: "123",
      ciudad: "San Luis",
      provincia: "San Luis",
      codigoPostal: "5700",
      referencia: null,
      latitud: -33.3017,
      longitud: -66.3378,
    };
    vi.mocked(obtener).mockResolvedValue({
      exito: true,
      mensaje: "Usuarios obtenidos correctamente.",
      datos: {
        datos: [{
          id: 8,
          nombre: "Usuario de prueba",
          correo: "usuario@example.test",
          telefono: null,
          dni: "12345678",
          rol: "usuario",
          estado: "verificado",
          direccion,
        }],
        page: 1,
        limit: 10,
        offset: 0,
        total: 1,
        totalPaginas: 1,
      },
    });

    const resultado = await obtener_usuarios();

    expect(resultado.datos[0].direccion).toEqual(direccion);
  });
});
