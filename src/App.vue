<template>
  <v-app id="inspire">
    <v-navigation-drawer
      v-model="drawer"
      app
    >
    <v-list-item>
        <v-list-item-content>
          <v-list-item-title class="text-h6">
            Application
          </v-list-item-title>
          <v-list-item-subtitle>
            subtext
          </v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>

      <v-divider></v-divider>

      <v-list
        dense
        nav
      >
        <v-list-item
          v-for="item in items"
          :key="item.title"
          v-if="item.path"
          :to="item.path"
          router
          link
        >
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <!-- Si hay items sin path, puedes mostrarlos aquí si lo deseas -->
      </v-list>
    </v-navigation-drawer>


    <v-app-bar app>
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

      <v-toolbar-title>Angel Ernesto Yañez Villalba</v-toolbar-title>
    </v-app-bar>

    <v-main>
      <!-- Aquí se muestra el contenido de la ruta seleccionada -->
      <router-view/>
    </v-main>
  </v-app>
</template>

<script>
  export default {
    data () {
      return {
        items: [
          { title: 'Dashboard', icon: 'mdi-view-dashboard', path: '/' },
          { title: 'Photos', icon: 'mdi-image' },
          { title: 'About', icon: 'mdi-help-box', path: '/about' },
          { title: 'Pagina1', icon: 'mdi-star', path: '/pagina1' }, // Enlace a la nueva ruta funcional Pagina1
        ],
        right: null,
      }
    },
  }
</script>