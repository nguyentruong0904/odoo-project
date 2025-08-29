/** @odoo-module **/

import { Component, xml } from '@odoo/owl';

/**
 * Dashboard Body Component
 */
export class Greeting extends Component {
    static template = xml/*html */ `
        <div class="">
            <h1>Greeting</h1>
        </div>
    `;
}
