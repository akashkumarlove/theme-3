<template>
    <div class="wrapper">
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

            <!-- Banner Image -->
            <div class="relative w-[100%]">
                <img src="/banner.jpg" class="h-[700px] w-full object-cover" />

                <!-- Card -->
                <div class="absolute bottom-20 lg:scale-100 scale-50 -right-20 sm:scale-70 md:scale-80 sm:right-1 md:right-5  lg:right-25 w-[488px] bg-[#FFF3E3] p-10">
                    <p class=" text-[#333333] font-[Poppins] font-semibold text-[16px] leading-[100%] tracking-[3px]">
                        New Arrival</p>
                    <p class=" text-[#B88E2F] font-[Poppins] font-bold text-[52px] leading-[65px] tracking-[0px]">
                        Discover Our New Collection</p>
                    <p class=" text-[#333333] font-[Poppins] font-medium text-[18px] leading-[24px] tracking-[0px]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper
                        mattis.</p>
                    <Button label="SHOP NOW" class="mt-10" />
                </div>
            </div>

        </section>

        <!-- Section-2 -->
        <section class="mt-10">
            <!-- Heading -->
            <h2 class="text-[#333333] font-[Poppins] font-bold text-[32px] leading-[100%] text-center tracking-[0px]">
                Browse The Range</h2>
            <p class="text-[#666666] font-[Poppins] font-normal text-[20px] leading-[100%] tracking-[0px] text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <BrowserRange />
        </section>

        <!-- Section-3 -->
        <section class="mt-12  md:px-8 lg:px-22">
            <h2 class="text-[#333333] font-[Poppins] font-bold text-[32px] leading-[100%] text-center tracking-[0px]">
                Our Products</h2>
            <Cart3 class="mt-5"/>
            <div class="flex justify-center mt-8">
                <button
                    class=" text-[#B88E2F]  text-center border border-[#B88E2F] cursor-pointer text-nowrap px-17 py-3 font-poppins font-medium text-[14px] bg-white ">
                    Add to Cart
                </button>
            </div>
        </section>

        <!-- Section-4 -->
        <section class="mt-15 ">
            <Carausal />
        </section>

        <!-- Section-5 -->
        <section class="mt-15">
            <p class="text-[#616161] font-poppins font-semibold text-[20px] leading-[150%] tracking-[0%] text-center">
                Share your setup with</p>
            <h2 class="text-[#3A3A3A] font-poppins font-bold text-[40px] leading-[120%] tracking-[0%] text-center">
                #FuniroFurniture</h2>

            <!-- Images -->
            <div class="flex flex-wrap gap-6 justify-center mt-5 relative">
                <!-- Left Column -->
                <div class=" space-y-4">
                    <img src="/setup-2.png" alt="" class="w-[300px]  rounded" />
                    <img src="/setup-1.png" alt="" class="w-[300px]  rounded" />
                    <img src="/setup-3.png" alt="" class="w-[300px]  rounded" />
                </div>

                <!-- Middle Column -->
                <div class=" space-y-4">
                    <img src="/setup-4.png" alt="" class="w-[600px] rounded" />
                    <img src="/setup-5.png" alt="" class="w-[440px] rounded" />
                    <img src="/setup-9.png" alt="" class="w-[400px] hidden rounded" />
                </div>

                <!-- Right Column -->
                <div class=" space-y-4">
                    <img src="/setup-6.png" alt="" class="w-[300px]  rounded" />
                    <img src="/setup-7.png" alt="" class="w-[440px] hidden xl:block rounded absolute right-13" />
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
                        University Drive Suite 200 Coral <br/> Gables, <br/>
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
                    <h2 class="text-[#9F9F9F] font-poppins font-medium text-[16px]  leading-[100%] tracking-[0%]">Newsletter</h2>
                    <input placeholder="Enter Your Email Address" class="" />
                    <p class="font-poppins font-medium text-[14px] underline leading-[100%] tracking-[0%]">SUBSCRIBE</p>
                </div>

            </div>

            <div class="px-22 mb-10">
                <div class="w-full mt-8 h-px bg-[#D9D9D9]"></div>

            <div class="font-poppins mt-8 font-normal text-[16px] leading-[100%] tracking-[0%]">2023 furino. All rights reverved</div>
            </div>



        </footer>


    </div>
</template>


<script setup>
import { Icon } from '@iconify/vue'
</script>