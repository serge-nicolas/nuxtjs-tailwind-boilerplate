import type { RouterConfig } from "@nuxt/schema";

import { HomePage } from "/src/pages/home";

export default <RouterConfig>{
  routes: (_routes) => [
    {
      name: "home",
      path: "/",
      component: () => HomePage,
    },
  ],
};
