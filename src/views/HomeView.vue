<template>
  <div class="Home pa-4">
    <!-- Campo para nueva tarea o edición -->
    <v-text-field
      v-model="nuevoTituloTarea"
      @click:append="agregarOActualizarTarea"
      @keyup.enter="agregarOActualizarTarea"
      outlined
      class="mb-4"
      :label="tareaAEditar ? 'Editar tarea' : 'Nueva tarea'"
      :append-icon="tareaAEditar ? 'mdi-check' : 'mdi-plus'"
      hide-details
      clearable
    ></v-text-field>

    <!-- Lista de tareas -->
    <v-list two-line flat>
      <div 
        v-for="tarea in tareas"
        :key="tarea.id"
      >
        <v-list-item
          @click="TareaHecho(tarea.id)"
          :class="{'green lighten-5': tarea.hecho}"
        >
          <v-list-item-action>
            <v-checkbox
              :input-value="tarea.hecho"
              color="primary"
              @click.stop="TareaHecho(tarea.id)"
            ></v-checkbox>
          </v-list-item-action>

          <v-list-item-content>
            <v-list-item-title
              :class="{'text-decoration-line-through': tarea.hecho}"
            >
              {{ tarea.titulo }}
            </v-list-item-title>
          </v-list-item-content>

          <v-list-item-action>
            <v-btn
              icon
              @click.stop="iniciarEdicion(tarea.id, tarea.titulo)"
            >
              <v-icon color="blue lighten-1">mdi-pencil</v-icon>
            </v-btn>
          </v-list-item-action>

          <v-list-item-action>
            <v-btn
              icon
              @click.stop="BorrarTarea(tarea.id)"
            >
              <v-icon color="red lighten-1">mdi-delete</v-icon>
            </v-btn>
          </v-list-item-action>
        </v-list-item>

        <v-divider></v-divider>
      </div>
    </v-list>
  </div>
</template>

<script>
import { db } from '@/plugins/firebase';
import { 
  collection, query, orderBy, onSnapshot,
  addDoc, updateDoc, deleteDoc, doc, serverTimestamp
} from "firebase/firestore";

export default {
  name: 'Home',
  data() {
    return {
      tareas: [],                // Lista proveniente de Firestore
      nuevoTituloTarea: '',      // Texto del campo input
      tareaAEditar: null,        // Objeto tarea a editar
    };
  },

  mounted() {
    this.obtenerTareas(); // Carga las tareas automáticamente
  },

  methods: {
    // 🟢 LEER (en tiempo real)
    obtenerTareas() {
      const q = query(collection(db, 'tareas'), orderBy('creadoEn', 'desc'));
      onSnapshot(q, (snapshot) => {
        this.tareas = snapshot.docs.map(docSnap => ({
          id: docSnap.id,
          ...docSnap.data()
        }));
      });
    },

    // 🟢 CREAR
    async agregarTarea() {
      if (!this.nuevoTituloTarea.trim()) return;
      await addDoc(collection(db, 'tareas'), {
        titulo: this.nuevoTituloTarea.trim(),
        hecho: false,
        creadoEn: serverTimestamp()
      });
      this.nuevoTituloTarea = '';
    },

    // 🟢 ACTUALIZAR estado (hecho)
    async TareaHecho(id) {
      const tarea = this.tareas.find(t => t.id === id);
      if (!tarea) return;
      const ref = doc(db, 'tareas', id);
      await updateDoc(ref, { hecho: !tarea.hecho });
    },

    // 🟢 BORRAR
    async BorrarTarea(id) {
      if (confirm("¿Deseas eliminar el registro?")) {
        await deleteDoc(doc(db, 'tareas', id));
      }
    },

    // 🟢 INICIAR EDICIÓN
    iniciarEdicion(id, titulo) {
      this.tareaAEditar = { id, titulo };
      this.nuevoTituloTarea = titulo;
    },

    // 🟢 ACTUALIZAR TÍTULO
    async actualizarTarea() {
      if (!this.tareaAEditar) return;
      const ref = doc(db, 'tareas', this.tareaAEditar.id);
      await updateDoc(ref, { titulo: this.nuevoTituloTarea.trim() });
      this.tareaAEditar = null;
      this.nuevoTituloTarea = '';
    },

    // 🟢 DETERMINA SI AGREGA O EDITA
    agregarOActualizarTarea() {
      if (this.tareaAEditar) {
        this.actualizarTarea();
      } else {
        this.agregarTarea();
      }
    }
  }
};
</script>

<style scoped>
.Home {
  max-width: 600px;
  margin: auto;
}
.text-decoration-line-through {
  text-decoration: line-through;
}
</style>
