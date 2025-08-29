/** @odoo-module **/

import { Component, xml, onMounted, useRef } from '@odoo/owl';

/**
 * Project Progress Chart Component using Chart.js
 */
export class ProjectProgressChart extends Component {
    setup() {
        this.chartRef = useRef('chart');
        this.chartInstance = null;

        // Data matching the provided image - horizontal progress chart
        this.chartData = {
            labels: ['Dự án A', 'Dự án B', 'Dự án C', 'Dự án D', 'Dự án E', 'Dự án F'],
            datasets: [
                {
                    label: 'Tiến độ',
                    data: [25, 45, 60, 75, 40, 30], // Progress values for each project
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: '#3B82F6',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3B82F6',
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                },
            ],
        };

        onMounted(() => {
            this.renderChart();
        });
    }

    async renderChart() {
        // Load Chart.js if not already loaded
        if (typeof Chart === 'undefined') {
            await new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = '/tatd/static/libs/chart.min.js';
                script.onload = resolve;
                script.onerror = () => {
                    // Fallback to CDN if local file fails
                    const fallbackScript = document.createElement('script');
                    fallbackScript.src =
                        'https://cdn.jsdelivr.net/npm/chart.js@4.5.0/dist/chart.umd.js';
                    fallbackScript.onload = resolve;
                    fallbackScript.onerror = reject;
                    document.head.appendChild(fallbackScript);
                };
                document.head.appendChild(script);
            });
        }

        const ctx = this.chartRef.el;

        // Create gradient fill
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.05)');

        this.chartData.datasets[0].backgroundColor = gradient;

        const config = {
            type: 'line',
            data: this.chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 10,
                            font: {
                                size: 12,
                                color: '#9CA3AF',
                            },
                            callback: function (value) {
                                return value;
                            },
                        },
                        grid: {
                            color: '#F3F4F6',
                            lineWidth: 1,
                        },
                        border: {
                            display: false,
                        },
                    },
                    y: {
                        ticks: {
                            font: {
                                size: 12,
                                color: '#6B7280',
                            },
                        },
                        grid: {
                            display: false,
                        },
                        border: {
                            display: false,
                        },
                    },
                },
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        backgroundColor: '#374151',
                        titleColor: '#F9FAFB',
                        bodyColor: '#F9FAFB',
                        borderColor: '#6B7280',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: false,
                        callbacks: {
                            label: function (context) {
                                return `Tiến độ: ${context.parsed.x}%`;
                            },
                        },
                    },
                },
                elements: {
                    line: {
                        tension: 0.4,
                    },
                    point: {
                        radius: 4,
                        hoverRadius: 6,
                        borderWidth: 2,
                        backgroundColor: '#3B82F6',
                        borderColor: '#FFFFFF',
                    },
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                },
            },
        };

        this.chartInstance = new Chart(ctx, config);
    }

    updateChartData(newData) {
        if (this.chartInstance && newData) {
            if (newData.data) {
                this.chartInstance.data.datasets[0].data = newData.data;
            }
            if (newData.labels) {
                this.chartInstance.data.labels = newData.labels;
            }
            this.chartInstance.update();
        }
    }

    willUnmount() {
        if (this.chartInstance) {
            this.chartInstance.destroy();
        }
    }

    static template = xml/*html */ `
        <div class="project-progress-chart-container tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6">
            <div class="tw-mb-6">
                <h3 class="tw-text-lg tw-font-semibold tw-text-gray-800">Tiến độ các dự án chính</h3>
            </div>
            
            <div class="chart-wrapper tw-relative" style="height: 400px;">
                <canvas t-ref="chart" class="tw-w-full tw-h-full"></canvas>
            </div>
        </div>
    `;
}
