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
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                 <img src="/logo.png" class="w-20" />
                <h2 class="font-poppins font-medium text-[48px] leading-[100%] tracking-[0]">Blog</h2>
                <div
                    class="flex justify-center items-center space-x-2 text-[16px] font-medium font-poppins text-gray-800">
                    <a href="/" class="hover:underline">Home</a>
                    <span class="text-gray-500 text-[25px]">›</span>
                    <span class="text-gray-500">Blog</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Section-2 -->
    <section class="">
        
        <div class="flex flex-col sm:gap-10 md:gap-25 lg:gap-57 space-y-10 sm:flex-row px-6 sm:px-10 md:px-15 lg:px-22 py-15">
            <!-- Left: Blog Posts -->
        <div class="flex-1 space-y-12 w-full sm:w-[70%]">
            <!-- Blog Card 1-->
            <div class="space-y-4">
                <img src="/cart-4.jpg" alt="Blog Image" class="rounded-xl w-[650px]" />

                <div class="flex items-center space-x-6 text-gray-500 text-[16px] font-poppins">
                    <span>👤 Admin</span>
                    <span>📅 14 Oct 2022</span>
                    <span>🏷️ Wood</span>
                </div>

                <h2 class="text-[30px] font-semibold font-poppins">
                    Going all-in with millennial design
                </h2>
                <p class="text-[15px] text-gray-500 font-poppins">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere
                    sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet. Libero
                    enim sed faucibus turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras pulvinar mattis
                    nunc sed blandit libero. Pellentesque elit ullamcorper dignissim cras tincidunt. Pharetra et
                    ultrices neque ornare aenean euismod elementum.
                </p>
                <a href="#" class="text-[16px] font-poppins underline">Read more</a>
            </div>

            <!-- Blog Card 2-->
            <div class="space-y-4">
                <img src="/cart-1.jpg" alt="Blog Image" class="rounded-xl w-[650px]" />

                <div class="flex items-center space-x-6 text-gray-500 text-[16px] font-poppins">
                    <span>👤 Admin</span>
                    <span>📅 14 Oct 2022</span>
                    <span>🏷️ Wood</span>
                </div>

                <h2 class="text-[30px] font-semibold font-poppins">
                    Exploring new ways of decorating
                </h2>
                <p class="text-[15px] text-gray-500 font-poppins">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere
                    sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet. Libero
                    enim sed faucibus turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras pulvinar mattis
                    nunc sed blandit libero. Pellentesque elit ullamcorper dignissim cras tincidunt. Pharetra et
                    ultrices neque ornare aenean euismod elementum.
                </p>
                <a href="#" class="text-[16px] font-poppins underline">Read more</a>
            </div>

            <!-- Blog Card 3-->
            <div class="space-y-4">
                <img src="/cart-7.jpg" alt="Blog Image" class="rounded-xl w-[650px]" />

                <div class="flex items-center space-x-6 text-gray-500 text-[16px] font-poppins">
                    <span>👤 Admin</span>
                    <span>📅 14 Oct 2022</span>
                    <span>🏷️ Handmade</span>
                </div>

                <h2 class="text-[30px] font-semibold font-poppins">
                    Handmade pieces that took time to make
                </h2>
                <p class="text-[15px] text-gray-500 font-poppins">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere
                    sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet. Libero
                    enim sed faucibus turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras pulvinar mattis
                    nunc sed blandit libero. Pellentesque elit ullamcorper dignissim cras tincidunt. Pharetra et
                    ultrices neque ornare aenean euismod elementum.
                </p>
                <a href="#" class="text-[16px] font-poppins underline">Read more</a>
            </div>

        </div>

        <!-- Right: Sidebar -->
        <aside class=" space-y-10 w-full sm:w-[30%]">
            <!-- Search -->
            <div class="relative">
                <input type="text" placeholder="Search..." class="w-full border px-4 py-2 rounded-md" />
                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            </div>

            <!-- Categories -->
            <div>
                <h3 class="font-semibold font-poppins text-[24px] mb-3">Categories</h3>
                <ul class="space-y-10 text-[16px] font-poppins text-gray-600">
                    <li class="flex justify-between">Crafts <span>2</span></li>
                    <li class="flex justify-between">Design <span>8</span></li>
                    <li class="flex justify-between">Handmade <span>7</span></li>
                    <li class="flex justify-between">Interior <span>1</span></li>
                    <li class="flex justify-between">Wood <span>6</span></li>
                </ul>
            </div>

            <!-- Recent Posts -->
            <div>
                <h3 class="font-semibold mt-35 font-poppins text-[24px] mb-3">Recent Posts</h3>
                <ul class="space-y-6">
                    <!-- Single Post -->
                    <li class="flex items-center space-x-3">
                        <img src="/cart-1.jpg" class="w-15 h-15 rounded-md object-cover" />
                        <div class="text-[16px] font-poppins">
                            <p class="text-black leading-tight">Going all-in with millennial design</p>
                            <p class="text-xs text-gray-400">03 Aug 2022</p>
                        </div>
                    </li>
                    <!-- Single Post -->
                    <li class="flex items-center space-x-3">
                        <img src="/cart-2.png" class="w-15 h-15 rounded-md object-cover" />
                        <div class="text-[16px] font-poppins">
                            <p class="text-black leading-tight">Exploring new ways of decorating</p>
                            <p class="text-xs text-gray-400">03 Aug 2022</p>
                        </div>
                    </li>
                    <!-- Single Post -->
                    <li class="flex items-center space-x-3">
                        <img src="/cart-3.png" class="w-15 h-15 rounded-md object-cover" />
                        <div class="text-[16px] font-poppins">
                            <p class="text-black leading-tight">Handmade pieces that took time to make</p>
                            <p class="text-xs text-gray-400">03 Aug 2022</p>
                        </div>
                    </li>
                    <!-- Single Post -->
                    <li class="flex items-center space-x-3">
                        <img src="/cart-4.jpg" class="w-15 h-15 rounded-md object-cover" />
                        <div class="text-[16px] font-poppins">
                            <p class="text-black leading-tight">Modern home in Milan</p>
                            <p class="text-xs text-gray-400">03 Aug 2022</p>
                        </div>
                    </li>
                    <!-- Single Post -->
                    <li class="flex items-center space-x-3">
                        <img src="/cart-5.png" class="w-15 h-15 rounded-md object-cover" />
                        <div class="text-[16px] font-poppins">
                            <p class="text-black leading-tight">Colorful office redesign</p>
                            <p class="text-xs text-gray-400">03 Aug 2022</p>
                        </div>
                    </li>

                </ul>
            </div>
        </aside>
        </div>

        <!-- Buttons  -->
        <div class="flex justify-center gap-4 mt-5">
            <button class="bg-[#B88E2F] text-white px-4 py-2 rounded-md">1</button>
            <button class="bg-[#F9F1E7] text-black px-4 py-2 rounded-md">2</button>
            <button class="bg-[#F9F1E7] text-black px-4 py-2 rounded-md">3</button>
            <button class="bg-[#F9F1E7] text-black px-4 py-2 rounded-md">Next</button>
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