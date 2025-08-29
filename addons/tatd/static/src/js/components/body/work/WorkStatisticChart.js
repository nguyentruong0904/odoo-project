/** @odoo-module **/

import { Component, xml, onMounted, useRef } from '@odoo/owl';

/**
 * Work Statistic Chart Component using Chart.js
 */
export class WorkStatisticChart extends Component {
    setup() {
        this.chartRef = useRef('chart');
        this.chartInstance = null;

        // Data based on the provided image
        this.chartData = {
            labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5', 'Tuần 6'],
            datasets: [
                {
                    label: 'Dataset 1',
                    data: [8, 1, 13, 4, 8, 11],
                    backgroundColor: '#EF4444', // Red
                    borderWidth: 0,
                    borderRadius: 4,
                    barThickness: 20,
                },
                {
                    label: 'Dataset 2',
                    data: [22, 15, 5, 15, 19, 15],
                    backgroundColor: '#3B82F6', // Blue
                    borderWidth: 0,
                    borderRadius: 4,
                    barThickness: 20,
                },
                {
                    label: 'Dataset 3',
                    data: [19, 13, 9, 13, 13, 1],
                    backgroundColor: '#10B981', // Green
                    borderWidth: 0,
                    borderRadius: 4,
                    barThickness: 20,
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

        const config = {
            type: 'bar',
            data: this.chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 25,
                        ticks: {
                            stepSize: 5,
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
                    x: {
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
                            display: true,
                        },
                    },
                },
                plugins: {
                    legend: {
                        display: false, // We'll create custom legend if needed
                    },
                    tooltip: {
                        backgroundColor: '#374151',
                        titleColor: '#F9FAFB',
                        bodyColor: '#F9FAFB',
                        borderColor: '#6B7280',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: true,
                        callbacks: {
                            label: function (context) {
                                return `${context.dataset.label}: ${context.parsed.y}`;
                            },
                        },
                    },
                },
                elements: {
                    bar: {
                        borderRadius: {
                            topLeft: 4,
                            topRight: 4,
                            bottomLeft: 0,
                            bottomRight: 0,
                        },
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
            if (newData.datasets) {
                this.chartInstance.data.datasets = newData.datasets;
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
        <div class="work-statistic-chart-container tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6">
            <div class="tw-mb-6">
                <h3 class="tw-text-lg tw-font-semibold tw-text-gray-800">Thống kê công việc trong tuần</h3>
            </div>
            
            <div class="chart-wrapper tw-relative" style="height: 400px;">
                <canvas t-ref="chart" class="tw-w-full tw-h-full"></canvas>
            </div>
            
            <!-- Optional Custom Legend -->
            <div class="legend-container tw-mt-6 tw-flex tw-justify-center tw-space-x-6">
                <div class="tw-flex tw-items-center tw-space-x-2">
                    <div class="tw-w-4 tw-h-4 tw-rounded" style="background-color: #EF4444;"></div>
                    <span class="tw-text-sm tw-text-gray-700">Loại 1</span>
                </div>
                <div class="tw-flex tw-items-center tw-space-x-2">
                    <div class="tw-w-4 tw-h-4 tw-rounded" style="background-color: #3B82F6;"></div>
                    <span class="tw-text-sm tw-text-gray-700">Loại 2</span>
                </div>
                <div class="tw-flex tw-items-center tw-space-x-2">
                    <div class="tw-w-4 tw-h-4 tw-rounded" style="background-color: #10B981;"></div>
                    <span class="tw-text-sm tw-text-gray-700">Loại 3</span>
                </div>
            </div>
        </div>
    `;
}
