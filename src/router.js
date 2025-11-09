import { createRouter,createWebHistory } from "vue-router";
const routes=[
    {
        path:'/',
        alias:'/home',
        component:()=>import('./components/Home.vue')
    },
     {
        path:'/contact',
        alias:'/contact',
        name:'contact',
        component:()=>import('./components/Contact')
    },
    {
        path:'/about',
        alias:'/about',
        name:'about',
        component:()=>import('./components/About')
    },
    {
        path:'/blog',
        alias:'/blog',
        name:'blog',
        component:()=>import('./components/Blog')
    },
    {
        path:'/donation/:id',
        alias:'/donation',
        name:'donation',
        component:()=>import('./components/Donation')
    }
]

const router=createRouter({
    history:createWebHistory(),
    routes,
})
export default router;