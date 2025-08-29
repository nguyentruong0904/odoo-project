/** @odoo-module **/

import { Component, xml, onMounted, useRef } from '@odoo/owl';

/**
 * Proposal Status Chart Component using Chart.js
 */
export class ProposalStatusChart extends Component {
    setup() {
        this.chartRef = useRef('chart');
        this.chartInstance = null;

        // Sample data - you can replace this with real data from props or API
        this.chartData = {
            labels: ['Đang chờ duyệt', 'Đã từ chối', 'Quá hạn', 'Đã chuyển tiếp', 'Đã phản hồi'],
            values: [30, 20, 15, 25, 30],
            colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57'],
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

        // Data for the chart based on the image
        const data = {
            labels: this.chartData.labels,
            datasets: [
                {
                    data: this.chartData.values,
                    backgroundColor: this.chartData.colors,
                    borderWidth: 0,
                    cutout: '70%', // Creates the donut effect
                },
            ],
        };

        const config = {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false, // We'll create custom legend
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                return `${label}: ${value}`;
                            },
                        },
                    },
                },
            },
            plugins: [
                {
                    id: 'centerText',
                    beforeDraw: function (chart) {
                        const ctx = chart.ctx;
                        const width = chart.width;
                        const height = chart.height;

                        ctx.restore();
                        const fontSize = Math.max(12, Math.min(24, height / 8));
                        ctx.font = `bold ${fontSize}px sans-serif`;
                        ctx.textBaseline = 'middle';
                        ctx.fillStyle = '#3B82F6';

                        const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
                        const text = total.toString();
                        const textX = Math.round((width - ctx.measureText(text).width) / 2);
                        const textY = height / 2 - 8;

                        ctx.fillText(text, textX, textY);

                        // Add subtitle
                        const subtitleFontSize = Math.max(10, Math.min(16, height / 12));
                        ctx.font = `${subtitleFontSize}px sans-serif`;
                        ctx.fillStyle = '#6B7280';
                        const subtitle = 'Tất cả tờ trình';
                        const subtitleX = Math.round((width - ctx.measureText(subtitle).width) / 2);
                        const subtitleY = height / 2 + 12;

                        ctx.fillText(subtitle, subtitleX, subtitleY);
                        ctx.save();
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
            this.chartInstance.update();
        }
    }

    willUnmount() {
        if (this.chartInstance) {
            this.chartInstance.destroy();
        }
    }

    static template = xml/*html */ `
        <div class=" tw-bg-white tw-rounded-lg tw-shadow-md tw-p-6 tw-w-[560px]">
            <div class="chart-wrapper tw-relative" style="height: 200px; width: 200px;">
                <canvas t-ref="chart" class="tw-w-full tw-h-full"></canvas>
            </div>
            
            <!-- Custom Legend -->
            <div class="legend-container tw-mt-6">
                <div class="tw-grid tw-grid-cols-2 tw-gap-4 tw-text-sm">
                    <div class="tw-flex tw-items-center tw-space-x-2">
                        <div class="tw-w-3 tw-h-3 tw-rounded-full tw-bg-[#FF6B6B]"></div>
                        <span class="tw-text-gray-700">Đang chờ duyệt</span>
                    </div>
                    <div class="tw-flex tw-items-center tw-space-x-2">
                        <div class="tw-w-3 tw-h-3 tw-rounded-full tw-bg-[#4ECDC4]"></div>
                        <span class="tw-text-gray-700">Đã từ chối</span>
                    </div>
                    <div class="tw-flex tw-items-center tw-space-x-2">
                        <div class="tw-w-3 tw-h-3 tw-rounded-full tw-bg-[#45B7D1]"></div>
                        <span class="tw-text-gray-700">Quá hạn</span>
                    </div>
                    <div class="tw-flex tw-items-center tw-space-x-2">
                        <div class="tw-w-3 tw-h-3 tw-rounded-full tw-bg-[#96CEB4]"></div>
                        <span class="tw-text-gray-700">Đã chuyển tiếp</span>
                    </div>
                    <div class="tw-flex tw-items-center tw-space-x-2">
                        <div class="tw-w-3 tw-h-3 tw-rounded-full tw-bg-[#FECA57]"></div>
                        <span class="tw-text-gray-700">Đã phản hồi</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}
