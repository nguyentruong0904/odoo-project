/** @odoo-module **/

import { Component, xml } from '@odoo/owl';
import { ProposalStatusChart } from './ProposalStatusChart';
import { ExpiryDateChart } from './ExpiryDateChart';
import { ProposalCard } from './ProposalCard';
/**
 * Dashboard Body Component
 */
export class Proposal extends Component {
    static components = { ProposalStatusChart, ExpiryDateChart, ProposalCard };
    static template = xml/*html */ `
        <div class="tw-flex-row gap-4 tw-flex tw-w-full tw-py-8 tw-px-4 tw-bg-white/90 tw-backdrop-filter-[4px]">
           <ProposalCard proposalType="'approved'" quantity="25" percent="15"/>
            <ProposalCard proposalType="'pending'" quantity="10" percent="5"/>
            <ProposalCard proposalType="'rejected'" quantity="3" percent="-2"/>
           <!-- <ProposalStatusChart />
           <ExpiryDateChart /> -->
        </div>
    `;
}
