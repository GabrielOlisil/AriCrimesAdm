<script setup>
import { ref } from 'vue';
import api from '../api/axios';

const jsonInput = ref(`[
  {
    "obj_roubado": "Celular iPhone",
    "descricao": "Dois homens em uma moto",
    "local": "Centro",
    "latitude": -9.912,
    "longitude": -63.033,
    "data_furto": "2025-12-01T10:00:00",
    "data_registro": "2025-12-01T12:00:00",
    "categoria_id": 1
  }
]`);

const statusMsg = ref('');

const sendBatch = async () => {
  statusMsg.value = "Enviando...";
  try {
    const parsedData = JSON.parse(jsonInput.value);
    const res = await api.post('/relato/batch', parsedData);
    statusMsg.value = `Sucesso! ${res.data.message}`;
  } catch (error) {
    statusMsg.value = "Erro: Verifique o JSON ou permissões de Admin.";
    console.error(error);
  }
};
</script>

<template>
  <div class="card bg-base-100 shadow-xl max-w-2xl mx-auto">
    <div class="card-body">
      <h2 class="card-title">Batch Upload de Relatos</h2>
      <p class="text-sm text-gray-500">Cole o JSON abaixo. Requer permissão de Admin.</p>
      
      <textarea 
        v-model="jsonInput" 
        class="textarea textarea-bordered h-64 font-mono text-xs"
        placeholder="Cole seu JSON aqui..."
      ></textarea>

      <div class="card-actions justify-end mt-4">
        <span v-if="statusMsg" class="self-center mr-4 font-bold">{{ statusMsg }}</span>
        <button class="btn btn-primary" @click="sendBatch">Enviar Lote</button>
      </div>
    </div>
  </div>
</template>