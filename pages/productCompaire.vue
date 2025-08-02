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
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center   ">
                <img src="/logo.png" class="w-20" />
                <h2 class="font-poppins font-medium text-[48px] leading-[100%] tracking-[0]">Product Comparison</h2>
                <div
                    class="flex justify-center items-center space-x-2 text-[16px] font-medium font-poppins text-gray-800">
                    <a href="/" class="hover:underline">Home</a>
                    <span class="text-gray-500 text-[25px]">›</span>
                    <span class="text-gray-500">Compaison</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Section-2 -->
    <section class="lg:px-15 px-4 sm:px-5 xl:px-22 md:px-10  mt-10">
        <div class="flex flex-wrap justify-center gap-4 sm:gap-4 md:gap-5 space-y-7 lg:gap-12">
            <!-- 1st -->
            <div class="md:w-[29%] w-[20%] sm:w-[25%] lg:w-[19%] space-y-5">
                <p class="font-medium md:text-[20px] lg:text-[28px] leading-[126%] align-middle font-poppins">Go to Product page for more
                    Products</p>
                <button class="font-medium md:text[15px] lg:text-[20px] underline cursor-pointer leading-[100%] tracking-normal font-poppins text-[#727272]">View
                    More</button>
            </div>
            <!-- 2nd -->
            <div class=" space-y-3">
                <img src="/cart-2.png" class="rounded-lg  md:w-[200px] w-[130px] sm:w-[180px] lg:w-[300px]" />
                <h2 class="font-medium sm:text-[24px] text-[20px] leading-[126%] tracking-normal align-middle font-poppins">Asgaard
                    Sofa</h2>
                <p class="font-medium text-[15px] sm:text-[18px] leading-[100%] tracking-normal font-poppins">Rs. 250,000.00</p>

                <div class="flex flex-col sm:flex-row mt-5 sm:gap-3 gap-2 md:gap-5  lg:gap-10 items-center">
                    <div class="flex space-x-1 text-yellow-400">
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                    </div>

                    <p class="text-[#9F9F9F] font-poppins font-normal text-[13px] leading-[100%] tracking-[0]"> 204
                        Review</p>

                </div>

            </div>

            <!-- 3rd -->
            <div class=" space-y-3">
                <img src="/cart-2.png" class="rounded-lg w-[130px] md:w-[200px] sm:w-[180px]  lg:w-[300px]" />
                <h2 class="font-medium text-[20px] sm:text-[24px] leading-[126%] tracking-normal align-middle font-poppins">Asgaard
                    Sofa</h2>
                <p class="font-medium text-[15px] sm:text-[18px] leading-[100%] tracking-normal font-poppins">Rs. 250,000.00</p>

                <div class="flex flex-col sm:flex-row mt-5 sm:gap-3 gap-2 md:gap-5 lg:gap-10 items-center">
                    <div class="flex space-x-1 text-yellow-400">
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                        <Icon icon="mdi:star" class="text-xl" />
                    </div>

                    <p class="text-[#9F9F9F] font-poppins font-normal text-[13px] leading-[100%] tracking-[0]"> 204
                        Review</p>

                </div>
            </div>

            <!-- 4th -->
            <div class=" space-y-4 mt-0 lg:mt-8">
                <h2 class="font-medium sm:text-[22px] md:text-[28px] leading-[126%] align-middle font-poppins ">Add a Product</h2>
                <button class="bg-[#B88E2F] text-white cursor-pointer px-10 sm:px-20 rounded-lg py-3 md:text-base font-medium">
                    Add To Cart
                </button>
            </div>

        </div>

        <!-- Colums -->
         
        <div class="lg:p-6 md:p-4  bg-white mt-15">
            <div class="overflow-x-auto">
                <div class="w-full h-px bg-[#D9D9D9]"></div>
                <div class="grid grid-cols-4 min-w-[90px] ">
                    <!-- Loop all rows -->
                    <template v-for="(row, index) in rows" :key="index">
                        <!-- First Column -->
                        <div class="border-r border-gray-300 md:px-1 lg:px-4 py-3"
                            :class="row.isHeading ? 'font-semibold text-black sm:text-[20px] text-[16px] md:text-[28px] ' : 'text-gray-700 sm:text-[10px] text-[8px] md:text-[15px] lg:text-[20px]'">
                            {{ row.label }}
                        </div>

                        <!-- Second Column -->
                        <div class="border-r border-gray-300 md:px-1 lg:px-4 py-3 md:text-[15px] text-[8px] sm:text-[10px] lg:text-[20px] text-center text-gray-700">
                            {{ row.value1 || '' }}
                        </div>

                        <!-- Third Column -->
                        <div class="border-r border-gray-300 md:px-1 lg:px-4 py-3 md:text-[15px] text-[8px] sm:text-[10px] lg:text-[20px] text-center text-gray-700">
                            {{ row.value2 || '' }}
                        </div>

                        <!-- Fourth Column (empty spacing column) -->
                        <div class="px-4 py-3 "></div>
                    </template>

                    <!-- Add to Cart Buttons -->
                    <div class="px-4 py-6"></div>
                    <div class="border-r border-gray-300 md:px-1 lg:px-4 py-6 flex justify-center">
                        <button class="bg-[#B88E2F] cursor-pointer text-white sm:px-6 px-8 md:px-10 lg:px-15 py-2 sm:py-4 text-[8px] sm:text-[12px] md:text-base font-medium ">
                            Add To Cart
                        </button>
                    </div>
                    <div class="border-r border-gray-300 md:px-1 px-0 lg:px-4 py-6   flex justify-center">
                        <button class="bg-[#B88E2F] text-white cursor-pointer sm:px-6 px-8 md:px-10 lg:px-15 py-2 sm:py-4 text-[8px] sm:text-[12px] md:text-base font-medium">
                            Add To Cart
                        </button>
                    </div>
                    <div class="px-4 py-6"></div>
                </div>
            </div>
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
                <p class="text-[#9F9F9F] font-poppins font-normal text-[16px] leading-normal tracking-[0%]">400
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

const rows = [
    { label: 'General', isHeading: true },
    { label: 'Sales Package', value1: '1 sectional sofa', value2: '1 Three Seater, 2 Single Seater' },
    { label: 'Model Number', value1: 'TFCBLGRBL6SRHS', value2: 'DTUBLGRBL568' },
    { label: 'Secondary Material', value1: 'Solid Wood', value2: 'Solid Wood' },
    { label: 'Configuration', value1: 'L-shaped', value2: 'L-shaped' },
    { label: 'Upholstery Material', value1: 'Fabric + Cotton', value2: 'Fabric + Cotton' },
    { label: 'Upholstery Color', value1: 'Bright Grey & Lion', value2: 'Bright Grey & Lion' },

    { label: 'Product', isHeading: true },
    { label: 'Filling Material', value1: 'Foam', value2: 'Matte' },
    { label: 'Finish Type', value1: 'Bright Grey & Lion', value2: 'Bright Grey & Lion' },
    { label: 'Adjustable Headrest', value1: 'No', value2: 'Yes' },
    { label: 'Maximum Load Capacity', value1: '280 KG', value2: 'No' },
    { label: 'Origin of Manufacture', value1: 'India', value2: 'India' },

    { label: 'Dimensions', isHeading: true },
    { label: 'Width', value1: '259.08 cm', value2: '198.12 cm' },
    { label: 'Height', value1: '78.74 cm', value2: '81.28 cm' },
    { label: 'Depth', value1: '162.56 cm', value2: '73.66 cm' },
    { label: 'Weight', value1: '45 KG', value2: '40 KG' },
    { label: 'Seat Height', value1: '40.64 cm', value2: '43.18 cm' },

    { label: 'Warranty', isHeading: true },
    { label: 'Warranty Summary', value1: '1 Year Manufacturing Warranty', value2: '1 Year Manufacturing Warranty' },
    { label: 'Warranty Service Type', value1: 'For Warranty Claims or Any Product Related Issues', value2: 'For Warranty Claims or Any Product Related Issues' },
    { label: 'Covered in Warranty', value1: 'Warranty Against Manufacturing Defect', value2: 'Warranty Against Manufacturing Defect' },
    { label: 'Not Covered in Warranty', value1: 'The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.', value2: 'The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.' },
    { label: 'Domestic Warranty', value1: '1 Year', value2: '3 Months' },
]

</script>