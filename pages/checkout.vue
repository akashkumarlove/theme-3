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
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center flex flex-col justify-center items-center">
                <img src="/logo.png" class="w-20" />
                <h2 class="font-poppins font-medium text-[48px] leading-[100%] tracking-[0]">Checkout</h2>
                <div
                    class="flex justify-center items-center space-x-2 text-[16px] font-medium font-poppins text-gray-800">
                    <a href="/" class="hover:underline">Home</a>
                    <span class="text-gray-500 text-[25px]">›</span>
                    <span class="text-gray-500">Checkout</span>
                </div>
            </div>
        </div>
    </section>

    <!-- section-2 -->
    <section class="md:px-10 sm:px-6 px-0  lg:px-22">
        <div class="flex flex-col lg:flex-row space-x-15 gap-12 px-6 py-10 max-w-7xl mx-auto">
            <!-- Billing Form -->
            <div class="w-full lg:w-[40%] space-y-6">
                <h2 class="text-[36px] font-bold font-poppins">Billing details</h2>

                <div class="flex gap-4">
                    <div class="w-1/2">
                        <label class="block text-[16px] font-medium font-poppins mb-1">First Name</label>
                        <input type="text" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                    </div>
                    <div class="w-1/2">
                        <label class="block text-[16px] font-medium font-poppins mb-1">Last Name</label>
                        <input type="text" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                    </div>
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Company Name (Optional)</label>
                    <input type="text" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Country / Region</label>
                    <select class="w-full border mt-4 h-20 rounded-lg p-3 focus:outline-none text-gray-500">
                        <option>India</option>
                    </select>
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Street address</label>
                    <input type="text" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Town / City</label>
                    <input type="text" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

                 <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Province</label>
                    <select class="w-full border mt-4 h-20 rounded-lg p-3 focus:outline-none text-gray-500">
                        <option>Western Province</option>
                    </select>
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Zip code</label>
                    <input type="number" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Phone</label>
                    <input type="number" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-[16px] font-medium font-poppins mb-1">Email address</label>
                    <input type="email" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

                <div>
                    <input type="text" placeholder="Additional information" class="w-full mt-4 h-20 border rounded-lg p-3 focus:outline-none" />
                </div>

            </div>

            <!-- Summary Section -->
            <div class="w-full lg:w-[60%] rounded-xl p-1 sm:p-8 space-y-6">
                <div class="flex justify-between">
                    <h2 class="text-2xl font-bold font-poppins">Product</h2>
                    <h2 class="text-2xl font-bold font-poppins">Subtotal</h2>
                </div>

                <div class="flex justify-between font-poppins">
                    <div>Asgaard sofa <span class="text-sm text-gray-500">x 1</span></div>
                    <div>Rs. 250,000.00</div>
                </div>

                <div class="flex justify-between font-poppins">
                    <div>Subtotal</div>
                    <div>Rs. 250,000.00</div>
                </div>

                <div class="flex justify-between font-poppins font-semibold text-[#B88E2F] text-lg">
                    <div>Total</div>
                    <div class="text-[22px]">Rs. 250,000.00</div>
                </div>

                <div class="w-full h-px bg-[#D9D9D9]"></div>

                <!-- Payment Method -->
                <div class="space-y-4 font-poppins">
                    <div class="flex items-start gap-3">
                        <input type="radio" checked name="payment" />
                        <div>
                            <div class="font-medium">Direct Bank Transfer</div>
                            <p class=" text-gray-500">
                                Make your payment directly into our bank account. Use your Order ID as the reference.
                                Your order ships once we receive the payment.
                            </p>
                        </div>
                    </div>

                    <div class="flex items-center gap-3 text-gray-400">
                        <input type="radio" name="payment" />
                        <span class="font-medium">Direct Bank Transfer</span>
                    </div>

                    <div class="flex items-center gap-3 text-gray-400">
                        <input type="radio" name="payment" />
                        <span class="font-medium">Cash On Delivery</span>
                    </div>

                    <p class=" text-gray-600">
                        Your personal data will be used to support your experience throughout this website and for other
                        purposes described in our <span class="font-semibold">privacy policy</span>.
                    </p>
                </div>

                <div class="w-full mt-9">
                    <button
                        class="w-1/2 mx-auto block border-2 border-black rounded-2xl py-4 font-poppins text-lg font-medium hover:bg-black hover:text-white transition">
                        Center Button
                    </button>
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