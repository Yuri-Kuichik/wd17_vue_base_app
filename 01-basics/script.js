const App = Vue.createApp({
    data() {
        return {
            titleCounter: 'Counter',
            titleCalculator: 'Calculator',
            count: 0,
            classObject: {
                active: true,
                'text-danger': false,
            },
            value1: 0,
            value2: 0,
            result: 0,
            currentOperator: '',
        }
    },

    methods: {
        increaseCount() {
            this.count++;
        },
        decreaseCount() {
            this.count--;
        }
    },

    computed: {
        resultCalculator() {
            switch (this.currentOperator) {
                case '+': return this.value1 + this.value2

                    break;

                case '-': return this.value1 - this.value2

                    break;

                case '*': return this.value1 * this.value2

                    break;

                case '/': return this.value1 / this.value2

                    break;
            }
        }
    },
})


App.mount('#app1')