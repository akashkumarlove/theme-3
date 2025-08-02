<template>
    <div class="flex flex-wrap gap-9 justify-center ">
        <div v-for="card in cards" class="bg-[#F4F5F7] group cursor-pointer">
            <div class="relative">
                <img :src="card.image" class="w-71 h-80 relative" />
                <p v-if="card.discount" :class="[
                    'absolute top-5 right-5 font-poppins font-medium text-[16px] leading-[150%] tracking-[0%] text-center flex justify-center items-center rounded-full w-12 h-12 text-white',
                    card.discount === 'New' ? 'bg-[#2EC1AC]' : 'bg-[#E97171]'
                ]">
                    {{ card.discount }}
                </p>

                <!-- Card Hover Effect -->
                <div
                    class="absolute bottom-15 left-1/2 transform -translate-x-1/2  opacity-0 group-hover:opacity-100 transition duration-300">
                    <button
                        class=" text-[#B88E2F] cursor-pointer text-nowrap px-17 py-3 font-poppins font-medium text-[14px] bg-white ">
                        Add to Cart
                    </button>

                    <div class="flex items-center justify-around mt-5 text-white text-[14px] font-medium">
                        <div class="flex items-center gap-2">
                            <Icon icon="mdi:share-variant" class="w-4 h-4" />
                            <span>Share</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <Icon icon="bi:arrow-left-right" />
                            <span>Compare</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <Icon icon="mdi:heart-outline" />
                            <span>Like</span>
                        </div>
                    </div>

                </div>
            </div>


            <div class="p-5">
                <p class="font-poppins font-semibold text-[24px] leading-[120%] tracking-[0%] text-[#3A3A3A]">{{
                    card.heading }}</p>
                <p class="font-poppins mt-2 font-medium text-[16px] leading-[150%] tracking-[0%] text-[#898989]">{{
                    card.subHeading }}</p>
                <div class="flex justify-between mt-2">
                    <p class="text-[#3A3A3A] font-poppins font-semibold text-[20px] leading-[150%] tracking-[0%]">Rp {{
                        card.price }}</p>
                    <p v-if="card.originalPrice"
                        class="text-[#B0B0B0] font-poppins font-normal text-[16px] leading-[150%] tracking-[0%] line-through">
                        Rp {{ card.originalPrice }}</p>
                </div>

            </div>



        </div>
    </div>
</template>


<script setup>

import { Icon } from '@iconify/vue'
const cards = [
    {
        id: 1,
        heading: 'Syltherine',
        subHeading: 'Stylish cafe chair',
        price: 2500.00,
        originalPrice: 3500.00,
        discount: '-30%',
        image: '/cart-1.jpg'
    },
    {
        id: 2,
        heading: 'Levisoia',
        subHeading: 'Stylish cafe chair',
        price: 2500.00,
        originalPrice: 3500.00,
        discount: '-30%',
        image: '/cart-2.png'
    },
    {
        id: 3,
        heading: 'Lolita',
        subHeading: 'Luxury big sofa',
        price: 7500.00,
        originalPrice: 14500.00,
        discount: '-50%',
        image: '/cart-3.png'
    },
    {
        id: 4,
        heading: 'Respia',
        subHeading: 'Outdoor bar table and stool',
        price: 500.00,
        discount: 'New',
        image: '/cart-4.jpg'
    },
    {
        id: 5,
        heading: 'Gifro',
        subHeading: 'Night lamp',
        price: 1500.00,
        image: '/cart-5.png'
    },
    {
        id: 6,
        heading: 'Muggo',
        subHeading: 'Small mug',
        price: 1500.00,
        discount: 'New',
        image: '/cart-6.png'
    },
    {
        id: 7,
        heading: 'Pingky',
        subHeading: 'Cute best set',
        price: 7500.00,
        originalPrice: 14500.00,
        discount: '-50%',
        image: '/cart-7.jpg'
    },
    {
        id: 8,
        heading: 'Potty',
        subHeading: 'Minimalist flower pot',
        price: 500.00,
        discount: 'New',
        image: '/cart-8.png'
    },

]
</script>