import { LightningElement,api } from 'lwc';

export default class DataTransferChild extends LightningElement {

    @api
    apiValue;

    nonTrackedArr = ['arr'];
    
    incrementNonTrackedArr(){
        this.nonTrackedArr.push('arr'+this.nonTrackedArr.length);
    }
}