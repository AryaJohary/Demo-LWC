import { LightningElement, wire } from 'lwc';
import getSampleItems from '@salesforce/apex/WireDemoController.getSampleItems';

export default class WireDemoComp extends LightningElement {
    searchKey = '';
    items = [];
    errorMsg;

    allData;
    imperitiveMethodCalledCount = 0;

    // `$searchKey` makes this wire reactive: whenever `searchKey` changes,
    // LWC calls `getSampleItems` again with the updated `filterText`.
    @wire(getSampleItems, { filterText: '$searchKey' })
    wiredSampleItems({ data, error }) {
        if (data) {
            // Copy into a new array instead of mutating read-only wired `data`
            this.items = [...data];
            this.errorMsg = undefined;
        } else if (error) {
            this.errorMsg = error?.body?.message || 'Wire failed';
            this.items = [];
        }
    }

    handleSearchChange(event) {
        this.searchKey = event.target.value;
    }

    async triggerImperitiveMethod(){
        try{
            this.allData = await getSampleItems({filterText: ''});
        }catch(e){
            this.allData = e?.body?.message || 'Failed imperitive call';
        }
        this.allData += 'Called '+this.imperitiveMethodCalledCount+ 'times';
        this.imperitiveMethodCalledCount += 1;
    }
}