import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/ajax_service", () => ({
  obtener: vi.fn(),
  obtener_blob: vi.fn(),
  crear_form_data: vi.fn(),
}));

import { obtener } from "@/services/ajax_service";
import { obtener_pedidos } from "@/services/pedidos_service";

describe("pedidos_service signature metadata", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("maps whether a pedido has a registered signature", async () => {
    vi.mocked(obtener).mockResolvedValue({
      exito: true,
      mensaje: "Pedidos obtenidos correctamente.",
      datos: {
        datos: [{
          id: 21,
          estado: "fondeando",
          tiene_firma: true,
          usuario: { id: 4, nombre: "Usuario de prueba", correo: "usuario@example.test" },
          lote: {
            id: 3,
            nombre: "Lote de prueba",
            categoria: "hogar",
            precio_cupo: 100,
            precio_mercado: 200,
            porcentaje_ahorro: 50,
            proveedor: "Proveedor de prueba",
            proveedor_verificado: true,
          },
        }],
        page: 1,
        limit: 10,
        offset: 0,
        total: 1,
        totalPaginas: 1,
      },
    });

    const resultado = await obtener_pedidos();

    expect(resultado.datos[0].tieneFirma).toBe(true);
  });
});
