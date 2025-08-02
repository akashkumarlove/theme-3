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
        <div class="relative w-[100%]">
            <img src="/shop.jpg" class="h-[500px] w-full object-cover" />
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center">
                <img src="/logo.png" class="w-20" />
                <h2 class="font-poppins font-medium text-[48px] leading-[100%] tracking-[0]">Contact</h2>
                <div
                    class="flex justify-center items-center space-x-2 text-[16px] font-medium font-poppins text-gray-800">
                    <a href="/" class="hover:underline">Home</a>
                    <span class="text-gray-500 text-[25px]">›</span>
                    <span class="text-gray-500">Contact</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Section-2 -->

    <section class="md:px-20 sm:px10 lg:px-35 mt-20 items-center flex flex-col">
        <h2 class="font-poppins  font-semibold text-[36px] leading-[100%] tracking-[0%]">Get In Touch With Us</h2>
        <p class="text-[#9F9F9F] mt-3 font-poppins font-normal text-[16px] leading-[100%] tracking-[0%] text-center">For
            More
            Information About Our Product & Services. Please Feel Free To Drop Us <br /> An Email. Our Staff Always Be
            There To Help You Out. Do Not Hesitate!</p>

        <div class="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
            <!-- Left Contact Info -->
            <div class="space-y-10">
                <!-- Address -->
                <div class="flex items-start gap-4">
                    <span class="text-2xl">📍</span>
                    <div>
                        <h3 class="font-semibold text-lg font-poppins">Address</h3>
                        <p class="text-[#9F9F9F] font-poppins">236 5th SE Avenue, New York NY10000, United States</p>
                    </div>
                </div>

                <!-- Phone -->
                <div class="flex items-start gap-4">
                    <span class="text-2xl">📞</span>
                    <div>
                        <h3 class="font-semibold text-lg font-poppins">Phone</h3>
                        <p class="text-[#9F9F9F] font-poppins">Mobile: +(84) 546-6789<br>Hotline: +(84) 456-6789</p>
                    </div>
                </div>

                <!-- Working Time -->
                <div class="flex items-start gap-4">
                    <span class="text-2xl">🕒</span>
                    <div>
                        <h3 class="font-semibold text-lg font-poppins">Working Time</h3>
                        <p class="text-[#9F9F9F] font-poppins">Monday–Friday: 9:00 – 22:00<br>Saturday–Sunday: 9:00 –
                            21:00</p>
                    </div>
                </div>
            </div>

            <!-- Right Contact Form -->
            <form class="space-y-6">
                <div>
                    <label class="block text-sm font-medium mb-2 font-poppins">Your name</label>
                    <input type="text" placeholder="Abc"
                        class="w-full border rounded-md p-3 focus:outline-none font-poppins text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-medium mb-2 font-poppins">Email address</label>
                    <input type="email" placeholder="Abc@def.com"
                        class="w-full border rounded-md p-3 focus:outline-none font-poppins text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-medium mb-2 font-poppins">Subject</label>
                    <input type="text" placeholder="This is an optional"
                        class="w-full border rounded-md p-3 focus:outline-none font-poppins text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-medium mb-2 font-poppins">Message</label>
                    <textarea rows="4" placeholder="Hi! I’d like to ask about"
                        class="w-full border rounded-md p-3 focus:outline-none font-poppins text-sm"></textarea>
                </div>
                <Button label="Submit" />
            </form>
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