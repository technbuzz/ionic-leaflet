import { Routes } from '@angular/router';

export const tabRoutes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('../tabs/tabs.page').then(c => c.TabsPage),
    children: [
      {
        path: 'tab1',
        loadComponent: () => import('../tab1/tab1.page').then(c => c.Tab1Page)
      },
      {
        path: 'tab2',
        loadComponent: () => import('../tab2/tab2.page').then(c => c.Tab2Page)
      },
      {
        path: 'tab3',
        loadChildren: () => import('../tab3/tab3.page').then(c => c.Tab3Page)
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];
