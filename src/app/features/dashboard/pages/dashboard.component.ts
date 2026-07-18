import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { ChartItem, TableItem } from '../models/dashboard.model';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
    chartDonut: ChartItem[] = [];
    chartBar: ChartItem[] = [];
    tableUsers: TableItem[] = [];

    constructor(private dashboardService: DashboardService) {}

    ngOnInit(): void {
        this.dashboardService.getDashboard().subscribe({
            next: (res) => {
                this.chartDonut = res.chartDonut;
                this.chartBar = res.chartBar;
                this.tableUsers = res.tableUsers;
            },
        });
    }
}
