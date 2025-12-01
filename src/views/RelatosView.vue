<script setup>
import { ref, onMounted } from 'vue';
import api from '../api/axios';

const relatos = ref([]);
const loading = ref(false);

// Paginação
const page = ref(1);
const limit = 10;
const hasMore = ref(true);

const fetchRelatos = async () => {
  loading.value = true;
  try {
    const offset = (page.value - 1) * limit;
    const res = await api.get(`/relato?offset=${offset}&limit=${limit}`);
    
    relatos.value = res.data;
    hasMore.value = res.data.length === limit;
    
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

const nextPage = () => {
  if (hasMore.value) {
    page.value++;
    fetchRelatos();
  }
}

const prevPage = () => {
  if (page.value > 1) {
    page.value--;
    fetchRelatos();
  }
}

const deleteRelato = async (id) => {
  if (!confirm('Deletar este relato?')) return;
  try {
    await api.delete(`/relato/${id}`);
    fetchRelatos(); // Recarrega para manter a consistência da página
  } catch (error) {
    alert('Erro: Apenas o dono ou admin pode deletar');
  }
};

onMounted(fetchRelatos);
</script>

<template>
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <h2 class="card-title mb-4">Gerenciar Relatos</h2>
      
      <div class="overflow-x-auto min-h-[400px]">
        <table class="table table-xs md:table-sm">
          <thead>
            <tr>
              <th>ID</th>
              <th>Objeto</th>
              <th>Descrição</th>
              <th>Local</th>
              <th>Data</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="6" class="text-center py-4"><span class="loading loading-spinner text-primary"></span></td>
            </tr>
            <tr v-else-if="relatos.length === 0">
              <td colspan="6" class="text-center text-gray-500">Nenhum relato encontrado.</td>
            </tr>
            <tr v-else v-for="relato in relatos" :key="relato.id" class="hover">
              <td>{{ relato.id }}</td>
              <td class="font-bold">{{ relato.obj_roubado }}</td>
              <td class="truncate max-w-xs" :title="relato.descricao">{{ relato.descricao }}</td>
              <td>{{ relato.local }}</td>
              <td>{{ new Date(relato.data_furto).toLocaleDateString() }}</td>
              <td>
                <button class="btn btn-xs btn-error" @click="deleteRelato(relato.id)">Excluir</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="flex justify-center items-center mt-4 gap-2">
        <button class="btn btn-sm btn-outline" :disabled="page <= 1 || loading" @click="prevPage">
          « Anterior
        </button>
        <span class="font-bold text-sm">Página {{ page }}</span>
        <button class="btn btn-sm btn-outline" :disabled="!hasMore || loading" @click="nextPage">
          Próximo »
        </button>
      </div>

    </div>
  </div>
</template>