import { LightningElement, track } from 'lwc';

export default class DataTransferParent extends LightningElement {

    apiValue = 10;

    // for practical LWC development today, the sole purpose of @track 
    // is deep reactivity on nested properties inside an object or elements 
    // inside an array when you mutate them in place. It has no other functional role.
    // if we were to replace full variable, instead of its nested parts,
    // it would make more sense to not use track then
    @track
    trackedArr = ['val'];

    incrementTrackedArr(){
        this.trackedArr.push('val'+this.trackedArr.length);
    }
}