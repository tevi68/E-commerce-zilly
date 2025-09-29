import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import App from './App.vue'
import router from './router'; // Import the router
import './style.css'

import 'primeicons/primeicons.css'
import Editor from 'primevue/editor'
import Button from 'primevue/button'
import Image from 'primevue/image';
import Tooltip from 'primevue/tooltip';

import ConfirmDialog from 'primevue/confirmdialog';
import ConfirmationService from 'primevue/confirmationservice';

import Toast from 'primevue/toast';
import ToastService from 'primevue/toastservice';
import Textarea from 'primevue/textarea';

import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import RadioButton from 'primevue/radiobutton'
import Tag from 'primevue/tag';

import Dialog from 'primevue/dialog';

const app = createApp(App)

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: false
        }
    }
})

app.use(ConfirmationService);
app.use(ToastService);

app.component('Editor', Editor)
app.component('Button', Button)
app.component('Image', Image);
app.component('ConfirmDialog', ConfirmDialog)
app.component('Toast', Toast)
app.directive('tooltip', Tooltip);
app.component('Textarea', Textarea);
app.component('Tag', Tag);

app.component('Dialog', Dialog)
app.component('InputText', InputText);
app.component('Dropdown', Dropdown);
app.component('RadioButton', RadioButton);

app.use(router);

app.mount('#app')
