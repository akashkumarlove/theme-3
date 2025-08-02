<template>
    <div  class="flex flex-wrap gap-6 justify-center mt-10">
        <div v-for="range in ranges" class="">
           <img :src="range.image"/>
          <p class="text-[#333333] mt-6 font-[Poppins] font-semibold text-[24px] leading-[100%] tracking-[0px] text-center">{{ range.heading }}</p>
        </div>
          
    </div>
</template>


<script setup>

const ranges = [
    {
        id: 1,
        image: '/range-1.png',
        heading: 'Dining',

    },
    {
        id: 2,
        image: '/range-2.png',
        heading: 'Living',

    },
    {
        id: 3,
        image: '/range-3.png',
        heading: 'Bedroom',

    },
]

</script>