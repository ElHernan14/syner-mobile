<template>
  <comp-page titulo="Ubicación del usuario" :mostrar_volver="true" ruta_volver="/app/usuarios">
    <div class="syner-ubicacion-usuario">
      <header class="syner-ubicacion-usuario__header">
        <div class="syner-ubicacion-usuario__icon"><ion-icon :icon="locationOutline" /></div>
        <div>
          <p>Ubicación del usuario</p>
          <h1>{{ nombre_usuario }}</h1>
          <span>{{ direccion_usuario }}</span>
        </div>
      </header>

      <comp-mapa-osm
        v-if="coordenadas_validas"
        :latitud="latitud"
        :longitud="longitud"
        :marcador-fijo="true"
      />
      <comp-estado-listado
        v-else
        tipo="error"
        titulo="Ubicación no disponible"
        mensaje="No se recibieron coordenadas válidas para mostrar este usuario en el mapa."
      />
      <p class="syner-ubicacion-usuario__atribucion">El mapa usa OpenStreetMap. La ubicación se muestra en modo de solo lectura.</p>
    </div>
  </comp-page>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { IonIcon } from "@ionic/vue";
import { locationOutline } from "ionicons/icons";
import CompPage from "@/components/shared/comp_page.vue";
import CompEstadoListado from "@/components/shared/comp_estado_listado.vue";
import CompMapaOsm from "@/components/ubicacion/comp_mapa_osm.vue";

const route = useRoute();
const nombre_usuario = computed(() => String(route.query.nombre ?? "Usuario"));
const direccion_usuario = computed(() => String(route.query.direccion ?? "Dirección registrada"));
const latitud = computed(() => Number(route.query.lat));
const longitud = computed(() => Number(route.query.lon));
const coordenadas_validas = computed(() =>
  route.query.lat !== undefined &&
  route.query.lon !== undefined &&
  String(route.query.lat).trim() !== "" &&
  String(route.query.lon).trim() !== "" &&
  Number.isFinite(latitud.value) &&
  Number.isFinite(longitud.value) &&
  Math.abs(latitud.value) <= 90 &&
  Math.abs(longitud.value) <= 180,
);
</script>

<style scoped>
.syner-ubicacion-usuario { width: min(100% - 32px, 1040px); margin: 0 auto; padding: 24px 0 40px; color: var(--syner-text); }
.syner-ubicacion-usuario__header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
.syner-ubicacion-usuario__icon { display: grid; flex: 0 0 58px; width: 58px; height: 58px; place-items: center; border-radius: 18px; background: color-mix(in srgb, var(--syner-primary) 14%, transparent); color: var(--syner-primary); font-size: 30px; }
.syner-ubicacion-usuario__header p { margin: 0 0 4px; color: var(--syner-primary); font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.syner-ubicacion-usuario__header h1 { margin: 0; color: var(--syner-text); font-size: clamp(24px, 5vw, 34px); }
.syner-ubicacion-usuario__header span { display: block; margin-top: 6px; color: var(--syner-text-secondary); overflow-wrap: anywhere; }
.syner-ubicacion-usuario__atribucion { margin: 12px 2px 0; color: var(--syner-text-secondary); font-size: 12px; }
</style>
