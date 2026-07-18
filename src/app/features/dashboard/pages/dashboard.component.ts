import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { ChartItem, Dashboard, TableItem } from '../models/dashboard.model';
import { finalize } from 'rxjs';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
    isLoading = false;
    dashboardData!: Dashboard;

    constructor(private dashboardService: DashboardService) {}

    ngOnInit(): void {
        this.getDashboard();
    }

    private getDashboard(): void {
        this.isLoading = true;

        this.dashboardService
            .getDashboard()
            .pipe(finalize(() => (this.isLoading = false)))
            .subscribe({
                next: (res) => {
                    this.dashboardData = res;
                },
            });
    }
}
