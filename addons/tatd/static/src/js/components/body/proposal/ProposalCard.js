/** @odoo-module **/

import { Component, xml } from '@odoo/owl';

// Define một object chứa các thông tin proposal
const PROPOSAL_CONFIG = {
    types: {
        all: {
            icon: '/tatd/static/src/img/icons/icon-document.svg',
            label: 'Tất cả tờ trình',
            color: '#6b7280',
        },
        expiring: {
            icon: '/tatd/static/src/img/icons/icon-expiration.svg',
            label: 'Sắp hết hạn',
            color: '#6b7280',
        },
        pending: {
            icon: '/tatd/static/src/img/icons/icon-pending.svg',
            label: 'Đang chờ duyệt',
            color: '#f97316',
        },
        approved: {
            icon: '/tatd/static/src/img/icons/icon-done.svg',
            label: 'Đã duyệt',
            color: '#22c55e',
        },
        rejected: {
            icon: '/tatd/static/src/img/icons/icon-rejected.svg',
            label: 'Từ chối',
            color: '#ef4444',
        },
        transferred: {
            icon: '/tatd/static/src/img/icons/icon-transfer.svg',
            label: 'Đã chuyển tiếp',
            color: '#3842d8',
        },
    },
    defaultQuantity: 0,
    defaultPercent: 0,
};

/**
 * Dashboard Body Component
 */
export class ProposalCard extends Component {
    static props = {
        proposalType: { type: String, optional: true },
        quantity: { type: Number, optional: true },
        percent: { type: Number, optional: true },
    };

    // Getter để lấy config dựa trên proposalType
    get config() {
        const proposalType = this.props.proposalType || 'all';
        console.log('ProposalType received:', proposalType); // Debug log
        return PROPOSAL_CONFIG.types[proposalType] || PROPOSAL_CONFIG.types.all;
    }

    get displayQuantity() {
        return this.props.quantity || PROPOSAL_CONFIG.defaultQuantity;
    }

    get displayPercent() {
        return this.props.percent || PROPOSAL_CONFIG.defaultPercent;
    }

    static template = xml/*html */ `
        <div t-attf-class="tw-w-[364px] tw-min-h-32 tw-shadow-lg tw-rounded-md tw-p-6 tw-bg-white tw-font-be-vietnam-pro" t-attf-style="border-bottom: 2px solid #{config.color};">
           <div class="tw-flex tw-flex-col tw-gap-2">
                    <div class="tw-flex tw-flex-row tw-gap-2 tw-items-center">
                        <img t-att-src="config.icon" t-att-alt="config.label" class="tw-w-10 tw-h-10"/>
                        <span class="tw-font-semibold tw-text-2xl tw-text-text-primary" t-esc="displayQuantity"/>
                    </div>
                 <span class="tw-text-gray-500 tw-text-sm tw-text-text-secondary" t-esc="config.label"/>
                    <div class="tw-flex tw-flex-row tw-items-center tw-gap-1">
                        <span class="tw-text-gray-500 tw-text-[15px] tw-text-leading-[22px] tw-text-text-secondary tw-font-medium" t-esc="'+' + displayPercent + '%'"/>
                        <span class="tw-text-gray-500 tw-text-[13px] tw-text-leading-[20px] tw-text-text-disabled tw-font-normal">kể từ tháng trước</span>
                    </div>
           </div>
        </div>
    `;
}
