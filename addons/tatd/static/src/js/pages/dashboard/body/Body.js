/** @odoo-module **/

import { Component, xml } from '@odoo/owl';
import { Greeting } from '../../../components/body/greeting/Greeting';
import { Proposal } from '../../../components/body/proposal/Proposal';
import { Work } from '../../../components/body/work/Work';
import { Project } from '../../../components/body/project/Project';
import { ProposalCard } from '../../../components/body/proposal/ProposalCard';
/**
 * Dashboard Body Component
 */
export class DashboardBody extends Component {
    static components = { Greeting, Proposal, Work, Project, ProposalCard };
    static template = xml/*html */ `
        <div class="tw-shadow-sm tw-h-full tw-overflow-auto">
            <div class="tw-flex tw-flex-col tw-gap-2">
                <Greeting />
                <Proposal />
                <Work />
                <Project />
            </div>
            
        </div>
    `;
}
