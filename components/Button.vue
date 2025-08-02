<template>
    <button class="bg-[#B88E2F] text-white font-[Poppins] font-bold text-[14px] px-13 leading-[100%] tracking-[0px] py-5">{{ label }}</button>
</template>

<script setup>
defineProps({
    label: String,
    require: true,
    bg: String
  })
</script>