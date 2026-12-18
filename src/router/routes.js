const pages = import.meta.glob('@/pages/*.vue', { eager: false })
const specialPages = ['ExceptionPage', 'LoginPage', 'WaitInputPage']

const generateMainLayoutChildren = () => {
  const children = []

  for (const [path, component] of Object.entries(pages)) {
    const match = path.match(/pages\/(.*)\.vue$/)
    const pageName = match ? match[1] : ''

    if (specialPages.includes(pageName)) continue
    if (!pageName) continue

    const routePath = pageName === 'HomePage' ? '' : pageName.replace(/Page$/, '')

    children.push({
      path: routePath,
      name: pageName,
      component
    })
  }

  return children
}

const routes = [
  {
    path: '/',
    name: 'MainLayout',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      ...generateMainLayoutChildren(),
      {
        path: 'Exception/:ErrorCode',
        name: 'Exception',
        component: () => import('@/pages/ExceptionPage.vue'),
        props: route => {
          if (
            route.params.ErrorCode !== '403' &&
            route.params.ErrorCode !== '404' &&
            route.params.ErrorCode !== '500'
          ) {
            return { ErrorCode: '500' }
          } else {
            return { ErrorCode: route.params.ErrorCode }
          }
        }
      }
    ]
  },
  {
    path: '/',
    name: 'DefaultLayout',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      {
        path: 'Login',
        name: 'LoginPage',
        component: () => import('@/pages/LoginPage.vue')
      },
      {
        path: 'WaitInput',
        name: 'WaitInputPage',
        component: () => import('@/pages/WaitInputPage.vue')
      }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    redirect: '/Exception/404'
  }
]

export default routes
