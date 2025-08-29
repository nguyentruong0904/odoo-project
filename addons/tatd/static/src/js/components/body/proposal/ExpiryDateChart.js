/** @odoo-module **/

import { Component, xml, onMounted, useRef } from '@odoo/owl';

/**
 * Expiry Date Chart Component using Chart.js
 */
export class ExpiryDateChart extends Component {
    setup() {
        this.chartRef = useRef('chart');
        this.chartInstance = null;

        // Data based on the provided image
        this.chartData = {
            labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9'],
            values: [10, 5, 19, 16, 7, 12, 15, 9, 2],
            colors: [
                '#E5E7EB',
                '#E5E7EB',
                '#3B82F6',
                '#E5E7EB',
                '#E5E7EB',
                '#E5E7EB',
                '#E5E7EB',
                '#E5E7EB',
                '#E5E7EB',
            ], // Highlight T3 with blue, others gray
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

        const data = {
            labels: this.chartData.labels,
            datasets: [
                {
                    label: 'Số lượng',
                    data: this.chartData.values,
                    backgroundColor: this.chartData.colors,
                    borderWidth: 0,
                    borderRadiusTop: 6,
                    borderSkipped: false,
                },
            ],
        };

        const config = {
            type: 'bar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 20,
                        ticks: {
                            stepSize: 4,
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
                                return `Giá trị: ${context.parsed.y}`;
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
                        // Các cách điều chỉnh chiều rộng cột:

                        // 1. Chiều rộng cố định (pixel)
                        barThickness: 20, // Thay đổi giá trị này để tăng/giảm chiều rộng

                        // 2. Hoặc dùng maxBarThickness thay vì barThickness
                        // maxBarThickness: 30,  // Chiều rộng tối đa

                        // 3. Hoặc dùng phần trăm (comment barThickness nếu dùng)
                        // categoryPercentage: 0.8,  // 80% không gian cho mỗi category
                        // barPercentage: 0.9,       // 90% chiều rộng trong category
                    },
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                },
            },
            plugins: [
                {
                    id: 'dataLabels',
                    afterDatasetsDraw: function (chart) {
                        const ctx = chart.ctx;
                        chart.data.datasets.forEach((dataset, i) => {
                            const meta = chart.getDatasetMeta(i);
                            meta.data.forEach((bar, index) => {
                                const data = dataset.data[index];
                                if (data > 0) {
                                    ctx.fillStyle = '#374151';
                                    ctx.font = 'bold 12px sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'bottom';
                                    ctx.fillText(data, bar.x, bar.y - 4);
                                }
                            });
                        });
                    },
                },
            ],
        };

        this.chartInstance = new Chart(ctx, config);
    }

    updateChartData(newData) {
        if (this.chartInstance && newData) {
            this.chartInstance.data.datasets[0].data = newData.values || this.chartData.values;
            this.chartInstance.data.labels = newData.labels || this.chartData.labels;
            if (newData.colors) {
                this.chartInstance.data.datasets[0].backgroundColor = newData.colors;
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
        <div class="expiry-date-chart-container tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 tw-w-[560px]">
            <div class="tw-mb-4">
                <h3 class="tw-text-lg tw-font-semibold tw-text-gray-800">Biểu đồ hạn xử lý</h3>
            </div>
            
            <div class="chart-wrapper tw-relative" style="height: 300px;">
                <canvas t-ref="chart" class="tw-w-full tw-h-full"></canvas>
            </div>
        </div>
    `;
}
