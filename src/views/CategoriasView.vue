<script setup>
import { ref, onMounted } from 'vue';
import api from '../api/axios';

const categorias = ref([]);
const loading = ref(false);
const showModal = ref(false);
const form = ref({ nome: '', descricao: '' });
const isEditing = ref(false);
const editId = ref(null);

const fetchCategorias = async () => {
  loading.value = true;
  try {
    // Usando limit alto para pegar todas
    const res = await api.get('/categorias?limit=100');
    categorias.value = res.data;
  } catch (error) {
    alert('Erro ao buscar categorias');
  } finally {
    loading.value = false;
  }
};

const openCreate = () => {
  form.value = { nome: '', descricao: '' };
  isEditing.value = false;
  showModal.value = true;
};

const openEdit = (cat) => {
  form.value = { ...cat };
  editId.value = cat.id;
  isEditing.value = true;
  showModal.value = true;
};

const save = async () => {
  try {
    if (isEditing.value) {
      await api.put(`/categorias/${editId.value}`, form.value);
    } else {
      await api.post('/categorias', form.value);
    }
    showModal.value = false;
    fetchCategorias();
  } catch (error) {
    alert('Erro ao salvar: ' + (error.response?.data?.detail || error.message));
  }
};

const remove = async (id) => {
  if (!confirm('Tem certeza?')) return;
  try {
    await api.delete(`/categorias/${id}`);
    fetchCategorias();
  } catch (error) {
    alert('Erro ao deletar: Admin necessário');
  }
};

onMounted(fetchCategorias);
</script>

<template>
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <div class="flex justify-between items-center mb-4">
        <h2 class="card-title">Gerenciar Categorias</h2>
        <button class="btn btn-primary" @click="openCreate">Nova Categoria</button>
      </div>

      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Descrição</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cat in categorias" :key="cat.id" class="hover">
              <td>{{ cat.id }}</td>
              <td class="font-bold">{{ cat.nome }}</td>
              <td>{{ cat.descricao }}</td>
              <td class="flex gap-2">
                <button class="btn btn-sm btn-warning" @click="openEdit(cat)">Editar</button>
                <button class="btn btn-sm btn-error" @click="remove(cat.id)">Deletar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <dialog class="modal" :class="{ 'modal-open': showModal }">
      <div class="modal-box">
        <h3 class="font-bold text-lg mb-4">{{ isEditing ? 'Editar' : 'Criar' }} Categoria</h3>
        <input v-model="form.nome" type="text" placeholder="Nome" class="input input-bordered w-full mb-2" />
        <textarea v-model="form.descricao" class="textarea textarea-bordered w-full mb-4" placeholder="Descrição"></textarea>
        <div class="modal-action">
          <button class="btn" @click="showModal = false">Cancelar</button>
          <button class="btn btn-success" @click="save">Salvar</button>
        </div>
      </div>
    </dialog>
  </div>
</template>