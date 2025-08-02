import { defineStore } from "pinia";

export const useCartStore = defineStore('counter', () => {
    const count = ref(0)

    const increment = () => {
        count.value++
    }

    const decrement = () => {
        if (count.value > 0) {
            count.value--
        }
    }

    return {
        count,
        increment,
        decrement
    }
})