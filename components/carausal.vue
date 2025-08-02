<template>
   <div class="flex overflow-hidden">
  <!-- Outer Flex Row -->
  <div class="flex flex-col sm:flex-row gap-7 bg-[#FCF8F3] pt-10 pb-10 w-full relative">
    
    <!-- Left: Text Section (center aligned vertically) -->
    <div class="sm:w-[25%] w-[100%] sm:ml-5 ml-2 md:ml-10 lg:ml-22 flex items-center">
      <div>
        <h2 class="text-[#3A3A3A] font-[Poppins] font-bold text-[40px] sm:text-[30px] lg:text-[40px] leading-[120%] tracking-[0%]">
          50+ Beautiful rooms inspiration
        </h2>
        <p class="text-[#616161] font-[Poppins] font-medium text-[16px] leading-[150%] tracking-[0%]">
          Our designer already made a lot of beautiful prototipe of rooms that inspire you
        </p>
        <Button label="Explore More" class="mt-5" />
      </div>
    </div>

    <!-- Right: Image Cards (no vertical center) -->
    <div class="flex gap-7 sm:mt-0 mt-8">
      <div v-for="(card, i) in visibleCard" class="relative">
        <img :src="card.images" class="w-[250px]" :class="[i === 0 ? 'w-[320px]' : '']" />

        <!-- Overlay info only on main image -->
        <div v-if="i === 0 && card.heading"
          class="absolute left-5 lg:bottom-10 hidden sm:block md:bottom-20 sm:bottom-25 lg:scale-100 sm:scale-50 md:scale-80 bg-[#FFFFFFB8] p-4 backdrop-blur-sm">
          <p class="text-[#616161] font-[Poppins] font-medium text-[16px] leading-[150%] tracking-[0%]">
            {{ card.subHeading }}
          </p>
          <p class="font-[Poppins] font-semibold text-[28px] leading-[120%] tracking-[0%]">
            {{ card.heading }}
          </p>
          <button class="bg-[#B6851D] mt-5 w-[43px] h-[40px] flex items-center justify-center rounded-sm">
            <Icon icon="material-symbols:arrow-forward-rounded" class="text-white text-2xl" />
          </button>
        </div>
      </div>
    </div>

    <!-- Navigation Buttons -->
    <div class="absolute right-30 top-9/10 sm:top-1/2 -translate-y-1/2 flex justify-center gap-9">
      <button @click="prev" class="cursor-pointer">
        <Icon icon="material-symbols:chevron-left-rounded" width="26" height="26" />
      </button>
      <button @click="next" class="cursor-pointer">
        <Icon icon="material-symbols:chevron-right-rounded" width="26" height="26" />
      </button>
    </div>

  </div>
</div>

</template>




<script setup>
import { Icon } from '@iconify/vue'
import Button from '~/components/Button.vue'
const cards = ref(
    [
        {
            id: 1,
            images: '/wall-1.png',
            
        },
        {
            id: 2,
            images: '/wall-2.png',
            heading: 'Inner Peace',
            subHeading: '01 ---- Bed Room'
        },
        {
            id: 3,
            images: '/wall-3.png',
        },
    ]
)

const currentIndex = ref(0)

const visibleCard = computed(() => {
    const post = cards.value
    const total = post.length

    const prev = (currentIndex.value + 1) % total
    const next = (currentIndex.value - 1 + total) % total

    return [post[prev], post[currentIndex.value], post[next]]
})

function next() {
    const post = cards.value
    const total = post.length

    currentIndex.value = (currentIndex.value + 1) % total
}

function prev() {
    const post = cards.value
    const total = post.length

    currentIndex.value = (currentIndex.value - 1 + total) % total
}




</script>