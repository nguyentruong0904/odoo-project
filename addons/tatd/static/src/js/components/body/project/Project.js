/** @odoo-module **/

import { Component, xml } from '@odoo/owl';
import { ProjectProgressChart } from './ProjectProgressChart';

/**
 * Dashboard Body Component
 */
export class Project extends Component {
    static components = { ProjectProgressChart };
    static template = xml/*html */ `
        <div class="">
            <ProjectProgressChart />
        </div>
    `;
}
