import { Routes } from '@angular/router';
import { DashboardComponent } from 'src/app/features/dashboard/pages/dashboard.component';

export const ADMIN_LAYOUT_ROUTES: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    {
        path: 'dashboard',
        children: [
            {
                path: '',
                component: DashboardComponent,
            },
        ],
    },
];
