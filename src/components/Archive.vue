<template>
  <section id="atolyeler" class="bg-bannerColor rounded-xl max-w-2xl mx-auto lg:max-w-[60rem] my-36 p-5">
    <h2 class="text-3xl text-center py-10 font-bold text-white">ARŞİV</h2>
    
    <div v-for="workshop in uniqueWorkshops" :key="workshop" class="mb-10">
      <h3 class="text-2xl text-center font-semibold text-white mb-4">{{ getWorkshopTitle(workshop) }}</h3>
      <div class="flex flex-wrap justify-center gap-5 p-5">
        <div v-for="photo in photos.filter(p => p.workshop === workshop)" :key="photo.id" class="cursor-pointer hover:scale-110 transition-transform duration-300">
          <img :src="photo.url" :alt="photo.description" class="w-[200px] h-[150px] object-cover rounded-lg shadow-md" @click="toggleModal(photo)" />
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="modalPhoto" class="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-5" @click="toggleModal(null)">
      <div class="bg-white p-5 rounded-lg max-w-full max-h-full overflow-auto flex flex-col items-center relative" @click.stop>
        <span class="absolute top-2 right-4 text-2xl font-bold cursor-pointer text-gray-700" @click="toggleModal(null)">&times;</span>
        <img :src="modalPhoto.url" :alt="modalPhoto.description" class="max-w-full max-h-[70vh] object-contain rounded-lg" />
        <div class="mt-4 text-center text-gray-800">
          <p>{{ modalPhoto.description }}</p>
          <p>{{ modalPhoto.date }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const photos = ref([
  { id: 1, url: '/img/workshops/1/afis.jpg', date: '2024-02-24', description: 'Açılış Afişi', workshop: 1, workshopTitle: '1. Felsefe Çalıştayı' },
  { id: 2, url: '/img/workshops/1/1.jpg', date: '2024-02-25', description: 'Konuşmalardan bir kare', workshop: 1, workshopTitle: '1. Felsefe Çalıştayı' },
  { id: 3, url: '/img/workshops/1/2.jpg', date: '2024-03-01', description: 'Etkinlik Alanı', workshop: 1, workshopTitle: '1. Felsefe Çalıştayı' },
  { id: 4, url: '/img/workshops/1/4.jpg', date: '2024-03-01', description: 'Kapanış anı', workshop: 1, workshopTitle: '1. Felsefe Çalıştayı' },
  { id: 5, url: '/img/workshops/2/5.jpg', date: '', description: '', workshop: 2, workshopTitle: '2. Felsefe Çalıştayı' },
  { id: 6, url: '/img/workshops/2/6.jpg', date: '', description: '', workshop: 2, workshopTitle: '2. Felsefe Çalıştayı' },
  { id: 7, url: '/img/workshops/2/7.jpg', date: '', description: '', workshop: 2, workshopTitle: '2. Felsefe Çalıştayı' },
  { id: 8, url: '/img/workshops/2/8.jpg', date: '', description: '', workshop: 2, workshopTitle: '2. Felsefe Çalıştayı' },
  { id: 9, url: '/img/workshops/2/9.jpg', date: '', description: '', workshop: 2, workshopTitle: '2. Felsefe Çalıştayı' },
  { id: 10, url: '/img/workshops/2/afis2.png', date: '', description: '', workshop: 2, workshopTitle: '2. Felsefe Çalıştayı' },
  { id: 11, url: '/img/workshops/3/img1.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 12, url: '/img/workshops/3/img2.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 13, url: '/img/workshops/3/img3.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 14, url: '/img/workshops/3/img4.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 15, url: '/img/workshops/3/img5.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 16, url: '/img/workshops/3/img6.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 17, url: '/img/workshops/3/img7.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 18, url: '/img/workshops/3/img8.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 19, url: '/img/workshops/3/img9.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 20, url: '/img/workshops/3/img10.jpeg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 21, url: '/img/workshops/3/img11.jpg', date: '', description: '', workshop: 3, workshopTitle: '3. Felsefe Çalıştayı' },
  { id: 22, url: '/img/workshops/4/calistay4afis.png', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 23, url: '/img/workshops/4/img1.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 24, url: '/img/workshops/4/img2.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 25, url: '/img/workshops/4/img3.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 26, url: '/img/workshops/4/img4.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 27, url: '/img/workshops/4/img5.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 28, url: '/img/workshops/4/img6.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 29, url: '/img/workshops/4/img7.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 30, url: '/img/workshops/4/img8.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 31, url: '/img/workshops/4/img9.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 32, url: '/img/workshops/4/img10.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 33, url: '/img/workshops/4/img11.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' },
  { id: 34, url: '/img/workshops/4/img12.jpeg', date: '', description: '', workshop: 4, workshopTitle: '4. Felsefe Çalıştayı' }
])

const uniqueWorkshops = computed(() => [...new Set(photos.value.map(p => p.workshop))])
const modalPhoto = ref(null)

const toggleModal = (photo) => {
  modalPhoto.value = photo
}

const getWorkshopTitle = (id) => {
  const photo = photos.value.find(p => p.workshop === id)
  return photo ? photo.workshopTitle : `Çalıştay ${id}`
}
</script>
