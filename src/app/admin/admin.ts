import { Component, OnInit } from '@angular/core';
import { GAME_ROUTES } from '../shared/games-routes';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NgxApexchartsModule } from 'ngx-apexcharts';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexTitleSubtitle,
  ApexDataLabels,
  ApexLegend,
  ApexNonAxisChartSeries
} from 'ngx-apexcharts';

type GameStats = Record<string, number>;
type UserStats = Record<string, GameStats>;

export type AxisChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
  dataLabels: ApexDataLabels;
};

export type PieChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  title: ApexTitleSubtitle;
  legend: ApexLegend;
};

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, NgxApexchartsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.scss']
})
export class Admin implements OnInit {

  stats: UserStats = {};
  games = GAME_ROUTES;
  view: 'overview' | 'games' | 'leaderboard' = 'overview';

  topGames: { name: string; time: number }[] = [];
  leaderboard: { email: string; totalTime: number }[] = [];

  topGamesChartOptions: AxisChartOptions = {
    series: [],
    chart: { type: 'bar', height: 350, foreColor: '#f5f5f5', toolbar: { show: true } },
    xaxis: { categories: [] },
    title: { text: '', align: 'center', style: { color: '#f5f5f5' } },
    dataLabels: { enabled: true }
  };

  leaderboardChartOptions: PieChartOptions = {
    series: [],
    chart: { type: 'pie', height: 350, foreColor: '#f5f5f5' },
    labels: [],
    title: { text: '', align: 'center', style: { color: '#f5f5f5' } },
    legend: { position: 'bottom', labels: { colors: '#f5f5f5' } }
  };

  private backendUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<UserStats>(`${this.backendUrl}/stats`).subscribe({
      next: (data) => {
        this.stats = data;
        this.computeTopGames();
        this.computeLeaderboard();
        this.initCharts();
      },
      error: (err) => console.error('Failed to fetch stats', err)
    });
  }

  formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  }

  private computeTopGames() {
    const totals: Record<string, number> = {};
    for (const user of Object.values(this.stats)) {
      for (const [game, time] of Object.entries(user)) {
        totals[game] = (totals[game] || 0) + time;
      }
    }
    this.topGames = Object.entries(totals)
      .map(([name, time]) => ({ name, time }))
      .sort((a, b) => b.time - a.time);
  }

  private computeLeaderboard() {
    this.leaderboard = Object.entries(this.stats)
      .map(([email, games]) => ({
        email,
        totalTime: Object.values(games).reduce((a, b) => a + b, 0)
      }))
      .sort((a, b) => b.totalTime - a.totalTime);
  }

  private initCharts() {
    // ✅ Top Games Bar Chart
    this.topGamesChartOptions.series = [
      { name: 'Total Time (s)', data: this.topGames.map(g => g.time) }
    ];
    this.topGamesChartOptions.xaxis.categories = this.topGames.map(
      g => this.games[g.name] || g.name
    );
    this.topGamesChartOptions.title.text = '🔥 Top Played Games';

    // ✅ Leaderboard Pie Chart
    this.leaderboardChartOptions.series = this.leaderboard.map(u => u.totalTime);
    this.leaderboardChartOptions.labels = this.leaderboard.map(u => u.email);
    this.leaderboardChartOptions.title.text = '🏆 Total Playtime per User';
  }
}
