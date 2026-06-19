import { createRouter, createWebHistory} from "vue-router";

import Home from "../views/Home.vue";
import About from "../views/About.vue";
import Project from "../views/Project.vue";
import ProjectDetail from "../views/ProjectDetail.vue";
import Notfound from "../views/Notfound.vue";

const routes =  [
    { path: "/", component: Home},
    { path: "/about", component: About},
    { path: "/project", component: Project},
    { path: "/project/:id", component: ProjectDetail},
    {path:"/:pathMatch(.*)*",component: Notfound},

];

const router = createRouter({
    history: createWebHistory(),
    routes,
});


export default router;