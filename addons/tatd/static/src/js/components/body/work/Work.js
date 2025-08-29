/** @odoo-module **/

import { Component, xml } from '@odoo/owl';
import { WorkStatisticChart } from './WorkStatisticChart';
/**
 * Dashboard Body Component
 */
export class Work extends Component {
    static components = { WorkStatisticChart };
    static template = xml/*html */ `
        <div class="">
            <WorkStatisticChart />
        </div>
    `;
}
