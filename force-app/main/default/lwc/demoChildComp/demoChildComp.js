import { LightningElement, api } from 'lwc';

export default class DemoChildComp extends LightningElement {

    @api
    throwError;

    // When a parent updates a value passed into an @api property, 
    // LWC updates the child and triggers a re-render if used in the template or a getter.
    // therefore, trying with getter 

    get statusText(){
        if(this.throwError){
            throw new Error('Hi, i am an error from child');
        }else {
            return 'No errors for now';
        }
    }

    disconnectedCallback() {
        // this will be executed when our component is unmounted from its parent component
        console.log('Unmounting Child');
    }

}