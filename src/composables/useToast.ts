import { ref } from 'vue';

export function useToast() {
  const toastMessage = ref('');
  const toastColor = ref('');
  const isOpen = ref(false);

  const presentToast = (message: string, color: string = 'primary') => {
    toastMessage.value = message;
    toastColor.value = color;
    isOpen.value = true;
    setTimeout(() => {
      isOpen.value = false;
    }, 3000);
  };

  return {
    toastMessage,
    toastColor,
    isOpen,
    presentToast
  };
}