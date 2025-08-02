<template>
    <section>
        <header class="bg-white flex justify-between md:px-8 lg:px-17 items-center">
            <!-- logo -->
            <div class="flex items-center">
                <img src="/logo.png" class="w-20" />
                <p class="font-bold text-[34px] leading-[100%] tracking-[0px] font-montserrat">Furniro</p>
            </div>

            <!-- links -->
            <nav>
                <ul
                    class="font-medium hidden md:block text-[16px] cursor-pointer leading-[100%] tracking-[0%] font-poppins space-x-10">
                    <NuxtLink to="#">Home</NuxtLink>
                    <NuxtLink to="/shope">Shop</NuxtLink>
                    <NuxtLink to="#">About</NuxtLink>
                    <NuxtLink to="#">Contact</NuxtLink>
                </ul>
            </nav>

            <!-- Icons -->
            <div class="flex gap-4 sm:gap-6 text-2xl">
                <Icon icon="mdi:account-outline" class="w-7 h-7" />
                <Icon icon="mdi:magnify" class="w-7 h-7" />
                <Icon icon="mdi:heart-outline" class="w-7 h-7" />
                <Icon icon="mdi:cart-outline" class="w-7 h-7" />
            </div>

        </header>

        <!-- Banner-Image -->
        <div class="relative w-full">
            <img src="/shop.jpg" class="h-[500px] w-full object-cover" />

            <!-- Centered Text -->
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <h2 class="font-poppins font-medium text-[48px] leading-[100%] tracking-[0]">Shop</h2>
                <div
                    class="flex justify-center items-center space-x-2 text-[16px] font-medium font-poppins text-gray-800">
                    <a href="/" class="hover:underline">Home</a>
                    <span class="text-gray-500 text-[25px]">›</span>
                    <span class="text-gray-500">Shop</span>
                </div>
            </div>
        </div>
        

        <!-- Filter -->
        <div
            class="flex flex-wrap justify-center md:justify-between space-y-6 gap-3 md:space-y-0 items-center px-4 sm:px-7 md:px-10 lg:px-22 py-5 bg-[#F9F1E7] text-[16px] font-poppins font-medium text-black">
            <!-- Left Section -->
            <div class="flex items-center space-x-4">
                <!-- Filter -->
                <button class="flex items-center space-x-2">
                    <span class="text-xl">
                        <Icon icon="mdi:filter-variant" />
                    </span>
                    <span>Filter</span>
                </button>

                <!-- View Icons -->
                <div class="flex space-x-2">
                    <button>
                        <Icon icon="ph:grid-four-fill" class="text-2xl" />
                    </button>
                    <button>
                        <Icon icon="ph:list-bold" class="text-2xl" />
                    </button>
                </div>

                <!-- Divider -->
                <div class="h-5 w-px bg-gray-400"></div>

                <!-- Result Count -->
                <span class="text-sm text-gray-700">Showing 1–16 of 32 results</span>
            </div>

            <!-- Right Section -->
            <div class="flex items-center space-x-4">
                <span>Show</span>
                <input type="text" value="16" class="w-15 px-2 py-2 bg-white text-center border border-gray-300" />
                <span>Short by</span>
                <select class="px-6 py-2 bg-white border border-gray-300 text-gray-500">
                    <option>Default</option>
                    <!-- More options if needed -->
                </select>
            </div>
        </div>



    </section>

    <!-- Section-2 -->
    <section class="mt-15">
        <Cart3 />

        <div class="flex items-center justify-center mt-10 space-x-3 font-poppins text-[16px] font-medium">
            <!-- Page 1 (Active) -->
            <button class="w-10 h-10 rounded-md bg-[#B88E2F] text-white">1</button>

            <!-- Page 2 -->
            <button class="w-10 h-10 rounded-md bg-[#F9F1E7] text-black">2</button>

            <!-- Page 3 -->
            <button class="w-10 h-10 rounded-md bg-[#F9F1E7] text-black">3</button>

            <!-- Next -->
            <button class="px-4 h-10 rounded-md bg-[#F9F1E7] text-black">Next</button>
        </div>

    </section>

   <!-- Section-3 -->
     <section class="bg-[#FAF3EA] py-15 mt-15 px-10">

           <div class="flex justify-center gap-20 flex-wrap">

              <div class="flex justify-between items-center">
                <Icon icon="mdi:trophy-award" class="w-12 h-12"/>
                <div class="">
                     <p class=" text-[#242424] font-poppins font-semibold text-[25px] leading-[150%] tracking-[0]">High Quality</p>
                     <p class="text-[#898989] font-poppins font-medium text-[20px] leading-[150%] tracking-[0]">crafted from top materials</p>
                </div>
              </div>

              <div class="flex justify-center items-center">
                <Icon icon="ph:shield-check" class="w-12 h-12"/>
                <div class="">
                     <p class=" text-[#242424] font-poppins font-semibold text-[25px] leading-[150%] tracking-[0]">Warranty Protection</p>
                     <p class="text-[#898989] font-poppins font-medium text-[20px] leading-[150%] tracking-[0]">Over 2 years</p>
                </div>
              </div>

              <div class="flex justify-center items-center">
                <Icon icon="mdi:truck-fast" class="w-12 h-12"/>
                <div class="">
                     <p class=" text-[#242424] font-poppins font-semibold text-[25px] leading-[150%] tracking-[0]">Free Shipping</p>
                     <p class="text-[#898989] font-poppins font-medium text-[20px] leading-[150%] tracking-[0]">Order over 150 $</p>
                </div>
              </div>

              <div class="flex justify-center items-center">
                <Icon icon="fluent:person-support-20-regular" class="w-12 h-12"/>
                <div class="">
                     <p class=" text-[#242424] font-poppins font-semibold text-[25px] leading-[150%] tracking-[0]">24 / 7 Support</p>
                     <p class="text-[#898989] font-poppins font-medium text-[20px] leading-[150%] tracking-[0]">Dedicated support</p>
                </div>
              </div>

           </div>

     </section>

    <!-- Fotter -->
    <footer class="mt-10">
        <div class="w-full h-px bg-[#D9D9D9]"></div>

        <!-- Lists -->
        <div class="flex flex-wrap gap-4 space-y-8 justify-between px-5 sm:px-8 md:px-11 lg:px-22 mt-10 ">

            <!-- Heading -->
            <div class="space-y-10">
                <h2 class="font-poppins font-bold text-[24px] leading-[100%] tracking-[0%] text-black">Funiro.</h2>
                <p class="text-[#9F9F9F] font-poppins font-normal text-[16px] leading-[100%] tracking-[0%]">400
                    University Drive Suite 200 Coral <br /> Gables, <br />
                    FL 33134 USA</p>
            </div>

            <!-- Links -->
            <div class="space-y-10 ">
                <p class="text-[#9F9F9F] font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Links
                </p>
                <ul class="space-y-10 ">
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Home
                    </li>
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Shope
                    </li>
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">About
                    </li>
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Contact
                    </li>
                </ul>
            </div>

            <!-- Help -->
            <div class="space-y-10">
                <p class="text-[#9F9F9F] font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Help</p>
                <ul class="space-y-10 ">
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Payment
                        Options</li>
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Returns
                    </li>
                    <li class="text-black font-poppins font-medium text-[16px] leading-[100%] tracking-[0%]">Privacy
                        Policies</li>
                </ul>
            </div>

            <!-- Email -->
            <div class="space-y-10">
                <h2 class="text-[#9F9F9F] font-poppins font-medium text-[16px]  leading-[100%] tracking-[0%]">Newsletter
                </h2>
                <input placeholder="Enter Your Email Address" class="" />
                <p class="font-poppins font-medium text-[14px] underline leading-[100%] tracking-[0%]">SUBSCRIBE</p>
            </div>

        </div>

        <div class="px-22 mb-10">
            <div class="w-full mt-8 h-px bg-[#D9D9D9]"></div>

            <div class="font-poppins mt-8 font-normal text-[16px] leading-[100%] tracking-[0%]">2023 furino. All rights
                reverved</div>
        </div>



    </footer>

</template>



<script setup>
import { Icon } from '@iconify/vue'
</script>