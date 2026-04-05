import { createRouter, createWebHistory } from 'vue-router'
import NewsView from '../views/NewsView.vue'
import SnapView from '../views/SnapView.vue'
import PartnerView from '../views/PartnerView.vue'
import ImpressumView from '../views/ImpressumView.vue'
import DatenschutzView from '../views/DatenschutzView.vue'
import BarrierefreiheitView from '../views/BarrierefreiheitView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/news' },
    { path: '/news', component: NewsView },
    { path: '/snap', component: SnapView },
    { path: '/partner', component: PartnerView },
    { path: '/impressum', component: ImpressumView },
    { path: '/datenschutz', component: DatenschutzView },
    { path: '/barrierefreiheit', component: BarrierefreiheitView },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, left: 0, behavior: 'auto' }
  },
})

export default router
