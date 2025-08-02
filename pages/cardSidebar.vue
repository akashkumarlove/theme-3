<template>
   
   <!-- Wrapper Behind -->
  <div class="relative-  z-10">

<div class="blur-sm hidden sm:block">
         <section>
        <header class="bg-white flex justify-between px-17 items-center">
            <!-- logo -->
            <div class="flex items-center">
                <img src="/logo.png" class="w-20" />
                <p class="font-bold text-[34px] leading-[100%] tracking-[0px] font-montserrat">Furniro</p>
            </div>

            <!-- links -->
            <nav>
                <ul class="font-medium text-[16px] cursor-pointer leading-[100%] tracking-[0%] font-poppins space-x-10">
                    <NuxtLink to="#">Home</NuxtLink>
                    <NuxtLink to="#">Shop</NuxtLink>
                    <NuxtLink to="#">About</NuxtLink>
                    <NuxtLink to="#">Contact</NuxtLink>
                </ul>
            </nav>

            <!-- Icons -->
            <div class="flex gap-6 text-2xl">
                <Icon icon="mdi:account-outline" class="w-7 h-7" />
                <Icon icon="mdi:magnify" class="w-7 h-7" />
                <Icon icon="mdi:heart-outline" class="w-7 h-7" />
                <Icon icon="mdi:cart-outline" class="w-7 h-7" />
            </div>

        </header>

        <div class="bg-[#F9F1E7] px-22">
            <div class="flex  items-center px-10 py-5 space-x-4 text-[16px] font-medium font-poppins text-gray-800">
                <a href="/" class="hover:underline text-[#9F9F9F]">Home</a>
                <span class="text-black text-[30px]">›</span>
                <a href="/shope" class="hover:underline text-[#9F9F9F]">Shop</a>
                <span class="text-black text-[30px]">›</span>
                <span class="font-[poppins] font-normal text-[16px] leading-[100%] tracking-[0]">Asgaard sofa</span>
            </div>
        </div>

    </section>

    <!-- Section-2 -->
    <section class="px-22 flex gap-9 mt-10">

        <!-- Small Images -->
        <div class="space-y-10">
            <div class="w-[90px] h-[90px] bg-[#F9F1E7] rounded-lg flex justify-center items-center ">
                <img src="/single-product/image-1.png" class="w-full" />
            </div>
            <div class="w-[90px] h-[90px] bg-[#F9F1E7] rounded-lg flex justify-center items-center">
                <img src="/single-product/image-4.png" class="w-full" />
            </div>
            <div class="w-[90px] h-[90px] bg-[#F9F1E7] rounded-lg flex justify-center items-center">
                <img src="/single-product/image-2.png" class="w-full" />
            </div>
            <div class="w-[90px] h-[90px] bg-[#F9F1E7] rounded-lg flex justify-center items-center">
                <img src="/single-product/image-4.png" class="w-full" />
            </div>

        </div>

        <!-- Main Image -->
        <div class="w-[850px] bg-[#F9F1E7] h-[480px] rounded-lg flex justify-center items-center">
            <img src="/single-product/main.png" class="w-full h-full object-cover" />
        </div>

        <!-- Content -->
        <div class="pl-20 w-full">
            <h2 class="font-poppins font-normal text-[42px] leading-[100%] tracking-[0]">Asgaard sofa</h2>
            <p class="text-[#9F9F9F] mt-5 font-poppins font-medium text-[24px] leading-[100%] tracking-[0]">Rs.
                250,000.00
            </p>

            <div class="flex mt-5 gap-10 items-center">
                <div class="flex space-x-1 text-yellow-400">
                    <Icon icon="mdi:star" class="text-xl" />
                    <Icon icon="mdi:star" class="text-xl" />
                    <Icon icon="mdi:star" class="text-xl" />
                    <Icon icon="mdi:star" class="text-xl" />
                    <Icon icon="mdi:star" class="text-xl" />
                </div>

                <p class="text-[#9F9F9F] font-poppins font-normal text-[13px] leading-[100%] tracking-[0]">5 Customer
                    Review</p>

            </div>

            <p class="font-poppins mt-5 font-normal text-[13px] leading-[100%] tracking-[0]">Setting the bar as one of
                the
                loudest speakers in its class, the <br /> Kilburn is a compact, stout-hearted hero with a well-balanced
                <br /> audio
                which boasts a clear midrange and extended highs for a <br /> sound.

            </p>

            <!-- Size -->
            <div class="text-[#9F9F9F] mt-7 font-poppins font-normal text-[14px] leading-[100%] tracking-[0]">Size</div>
            <div class="flex gap-4 mt-4">
                <button
                    class="w-9 h-9 rounded-sm cursor-pointer flex items-center justify-center font-poppins font-medium text-sm bg-[#F9F1E7] hover:bg-[#B88E2F] hover:text-white transition">
                    XS
                </button>
                <button
                    class="w-9 h-9 rounded-sm cursor-pointer flex items-center justify-center font-poppins font-medium text-sm bg-[#F9F1E7] hover:bg-[#B88E2F] hover:text-white transition">
                    L
                </button>
                <button
                    class="w-9 h-9 rounded-sm cursor-pointer flex items-center justify-center font-poppins font-medium text-sm bg-[#F9F1E7] hover:bg-[#B88E2F] hover:text-white transition">
                    XL
                </button>
            </div>

            <!-- Color -->
            <div class="text-[#9F9F9F] mt-7 font-poppins font-normal text-[14px] leading-[100%] tracking-[0]">Color
            </div>
            <div class="flex gap-4 mt-4">
                <!-- Black -->
                <div class="w-8 h-8 rounded-full bg-black cursor-pointer"></div>

                <!-- Yellow -->
                <div class="w-8 h-8 rounded-full bg-yellow-400 cursor-pointer"></div>

                <!-- Purple -->
                <div class="w-8 h-8 rounded-full bg-purple-600 cursor-pointer"></div>
            </div>

            <!-- Buttons -->
            <div class="flex items-center gap-4 mt-7">

                <!-- Quantity Selector -->
                <div class="flex items-center border border-gray-300 px-5 py-3.5 rounded-lg">
                    <Icon icon="ic:baseline-remove" class="text-black cursor-pointer text-xl" />
                    <span class="mx-3 text-black">1</span>
                    <Icon icon="ic:baseline-add" class="text-black cursor-pointer text-xl" />
                </div>

                <!-- Add to Cart Button -->
                <button class=" text-black border border-black  px-10 py-3.5 rounded-lg hover:opacity-90 transition">
                    Add to Cart
                </button>

                <!-- Compare Button with Plus Icon -->
                <button
                    class="flex items-center border border-black px-10 py-3.5 rounded-lg text-black hover:bg-gray-100 transition">
                    <Icon icon="ic:baseline-add" class="text-black text-xl mr-2" />
                    Compare
                </button>

            </div>

            <div class="w-full h-px bg-[#D9D9D9] mt-18"></div>

            <!-- Tags & Share -->
            <div
                class="text-[#9F9F9F] space-y-6 font-poppins font-normal text-[16px] leading-[100%] tracking-[0%] mt-10">
                <div class="flex gap-15">
                    <p>SKU</p>
                    <p>: SS001</p>
                </div>
                <div class="flex gap-15">
                    <p>Tags</p>
                    <p>: Sofa, Chair, Home, Shop</p>
                </div>
                <div class="flex gap-7">
                    <p>Category</p>
                    <p>: Sofas</p>
                </div>
                <div class="flex gap-13">
                    <p>Share</p>
                    <div class="flex gap-4">:
                        <!-- Facebook -->
                        <Icon icon="mdi:facebook" class="w-6 h-6 text-black cursor-pointer" />

                        <!-- Instagram -->
                        <Icon icon="mdi:instagram" class="w-6 h-6 text-black cursor-pointer" />

                        <!-- Twitter -->
                        <Icon icon="mdi:twitter" class="w-6 h-6 text-black cursor-pointer" />
                    </div>

                </div>

            </div>


        </div>


    </section>

    <!-- Section-3 -->
    <section>
        <div class="w-full h-px bg-[#D9D9D9] mt-13"></div>

        <!-- Headings -->
        <div class="flex mt-10 justify-center gap-12">
            <h2 class="font-poppins font-medium text-[24px] leading-[100%] tracking-[0]">Description</h2>
            <h2 class="text-[#9F9F9F] font-poppins font-normal text-[24px] leading-[100%] tracking-[0]">Additional
                Information</h2>
            <h2 class="text-[#9F9F9F] font-poppins font-normal text-[24px] leading-[100%] tracking-[0]">Reviews [5]</h2>
        </div>

        <!-- Paragraph -->
        <div
            class="font-poppins font-normal text-[16px] leading-[100%] tracking-[0] text-justify text-[#9F9F9F] mt-10 px-65">
            <p>Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the
                unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.</p>

            <p class="mt-10">Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled
                engineering. Setting the bar
                as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a
                well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate
                and
                pronounced. The analogue knobs allow you to fine tune the controls to your personal preferences while
                the
                guitar-influenced leather strap enables easy and stylish travel.</p>
        </div>

        <!-- Images  -->
        <div class="flex justify-center items-center mt-10 px-22 gap-10 ">
            <div class="bg-[#F9F1E7] w-full rounded-lg h-[320px]">
                <img src="/single-product/sofa-1.png" class="h-full w-full object-cover" />
            </div>
            <div class="bg-[#F9F1E7] w-full rounded-lg h-[320px]">
                <img src="/single-product/sofa-2.png" class="h-full w-full object-cover" />
            </div>
        </div>

        <div class="w-full h-px bg-[#D9D9D9] mt-13"></div>


    </section>

    <!-- Section-4 -->
    <section>
        <h2 class="font-poppins text-center mt-15 font-medium text-[36px] leading-[100%] tracking-[0]">Related Products
        </h2>
        <Cart3 class="mt-10" />
        <button
            class=" text-[#B88E2F] mt-12 mx-auto block border border-[#B88E2F] cursor-pointer text-nowrap px-17 py-3 font-poppins font-medium text-[14px] bg-white ">
            Show More
        </button>
    </section>

     <!-- Fotter -->
        <footer class="mt-15">
            <div class="w-full h-px bg-[#D9D9D9]"></div>

            <!-- Lists -->
            <div class="flex flex-wrap justify-between px-22 mt-10 ">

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


        
<!-- Side-bar -->
  <section class=" top-0 right-0 bg-white px-4 py-6 absolute w-full sm:w-auto z-100">
    <!-- Heading with close icon -->
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-[28px] font-bold font-poppins">Shopping Cart</h2>
      <button class="text-xl">&#10006;</button>
    </div>
    <hr class="mb-6 border-gray-300" />

    <!-- Cart Items -->
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <!-- Image -->
        <div class="flex items-center gap-4">
          <img src="/cart-2.png" class="w-28 h-28 rounded-lg object-cover bg-[#F4F5F7]" />
          <div>
            <h3 class="font-semibold text-lg">Asgaard sofa</h3>
            <p class="text-sm">1 x <span class="text-[#B88E2F] font-semibold">Rs. 250,000.00</span></p>
          </div>
        </div>
        <button class="text-xl text-gray-600">&#10006;</button>
      </div>

      <div class="flex items-center justify-between">
        <!-- Image -->
        <div class="flex items-center gap-4">
          <img src="/cart-2.png" class="w-28 h-28 rounded-lg object-cover" />
          <div>
            <h3 class="font-semibold text-lg">Casaliving Wood</h3>
            <p class="text-sm">1 x <span class="text-[#B88E2F] font-semibold">Rs. 270,000.00</span></p>
          </div>
        </div>
        <button class="text-xl text-gray-600">&#10006;</button>
      </div>
    </div>

    <!-- Subtotal -->
    <div class="flex justify-between items-center mt-50 mb-8">
      <p class="text-lg font-poppins">Subtotal</p>
      <p class="text-[#B88E2F] font-semibold text-xl">Rs. 520,000.00</p>
    </div>
    
   <div class="w-full h-px bg-[#D9D9D9]"></div>
    <!-- Buttons -->
    <div class="flex justify-center mt-10 gap-3 sm:gap-6">
      <button class="border cursor-pointer border-black rounded-full px-6 py-2 font-medium">Cart</button>
      <button class="border cursor-pointer border-black rounded-full px-6 py-2 font-medium">Checkout</button>
      <button class="border cursor-pointer border-black rounded-full px-6 py-2 font-medium">Comparison</button>
    </div>
  </section>
  </div>



</template>
