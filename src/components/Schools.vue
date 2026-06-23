<template>
  <section class="my-20">
    <h2 class="text-3xl text-center py-10 font-bold text-titleColor">KATKIDA BULUNAN OKULLAR</h2>
    <div class="flex flex-wrap justify-center gap-8">
      <div v-for="school in schools" :key="school.title" class="flex flex-col items-center w-40 text-center">
        <a :href="school.link" target="_blank" class="hover:scale-110 transition-transform flex flex-col items-center h-full justify-between">
          <img :src="school.imgSrc" :alt="school.title" :title="school.title" class="w-32 h-auto mb-4" />
          <span class="text-sm font-semibold text-txtColor">{{ school.title }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const schools = ref([
  { title: "Pertevniyal Lisesi", imgSrc: "/img/schools/pertevniyal.png", link: "https://pertevniyallisesi.meb.k12.tr/" },
  { title: "Çapa Fen Lisesi", imgSrc: "/img/schools/capa.png", link: "https://capafenlisesi.meb.k12.tr/" },
  { title: "İstanbul Felsefe", imgSrc: "/img/schools/istanbul_felsefe_v2_highres.png", link: "#" },
  { title: "Çemberlitaş Anadolu Lisesi", imgSrc: "/img/schools/cemberlitas.png", link: "https://cemberlitasanadolulisesi.meb.k12.tr/" },
  { title: "Davutpaşa Anadolu Lisesi", imgSrc: "/img/schools/davutpasa.png", link: "https://davutpasa.meb.k12.tr/" },
  { title: "Cağaloğlu Anadolu Lisesi", imgSrc: "/img/schools/cagaloglu.png", link: "https://cagalogluanadolulisesi.meb.k12.tr/" },
  { title: "İstanbul Erkek Lisesi", imgSrc: "/img/schools/iellogo.png", link: "https://istanbullisesi.meb.k12.tr/" },
  { title: "Özel Sahakyan Nunyan Ermeni Anadolu Lisesi", imgSrc: "/img/schools/sahakyan.png", link: "https://lise.sahakyan-nunyan.k12.tr/" },
  { title: "Vefa Lisesi", imgSrc: "/img/schools/vefa.png", link: "https://vefalisesi.meb.k12.tr/" },
  { title: "Şehremini Anadolu Lisesi", imgSrc: "/img/schools/sehremini.png", link: "https://sehreminianadolulisesi.meb.k12.tr/" },
  { title: "İstanbul Üniversitesi Felsefe Topluluğu'nun Katkılarıyla", imgSrc: "/img/schools/iu-felsefe.png", link: "https://kulupler-edebiyat.istanbul.edu.tr/tr/content/felsefe-toplulugu/kulubumuz" }
])
</script>
