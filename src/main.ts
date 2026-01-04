import { createApp } from "vue";
import App from "./App.vue";
import { setCustomComponents } from "markstream-vue";
import NewQuestion from "./NewQuestion.vue";
import SubQuestion from "./SubQuestion.vue";

setCustomComponents("docs", {
  "new-question": NewQuestion,
  "sub-question": SubQuestion,
});

createApp(App).mount("#app");
