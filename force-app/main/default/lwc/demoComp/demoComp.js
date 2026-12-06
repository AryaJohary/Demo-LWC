import { LightningElement } from "lwc";

// Lightning Element itself extends HTMLElement
export default class DemoComp extends LightningElement {
  // it doesn't have to be an api decorated value to be able to read it in html
  value = "Let's try this";
  showChildVal = false;
  shouldThrowError = false;

  constructor() {
    super();
    // till now, the variable value is defined because it is a class variable.
    // since js object has been instatiated (via super()),
    // the value variable exists in memory. hence, can be accessed here.
    console.log("current value = " + (this.value ?? "undefined right now"));

    // but, since the DOM tree has not been initialized yet,
    // (it will be initialized after this method finishes execution)
    // we can't access the template parts right now.
    console.log(this.template.querySelector('p')?.textContent ?? 'value not defined in shadow dom yet');
    if(this.template.querySelector('p') != null || this.template.querySelector('p') != undefined){
      console.log('atleast p has been connected during constructor');
    }else{
      console.log('not during constructor');
    }
  }
  
  connectedCallback() {
    // no super required here
    console.log('value in card is '+ this.template.querySelector('p')?.textContent);
    if(this.template.querySelector('p') != null || this.template.querySelector('p') != undefined){
      console.log('atleast p has been connected during connectedCallback');
    }else {
      console.log('not during conectedCallback');
    }
  }

  renderedCallback() {
    // no super required here
    // now, the <p> element has been rendered.
    // therefore, we can access its value.
    console.log('value in card is '+ this.template.querySelector('p')?.textContent);
  }

  // the hooks we write work like this - 
  // there is a parent element and a child element.
  // when i write connectedCallback inside child element, it runs when that element gets attached to the parent.
  // it doesn't mean that the inner html of child has been connected too. it is just that the child has been connected to parent.
  // in our current demoComp, demoComp is parent and lightning-card is a child component. but we can't access/modify its 
  // inner code. there, it would also have its own implmentation and maybe its own connectedCallabck.
  // so, we can't access this element during the connected callback method in current file.
  // in current file, the connected callback will make sense when this lwc connects to its parent app or another component.
  
  disconnectedCallback() {
    // this executes when current component is unmounted from its current parent. this parent can either be
    // the salesforce app page or any other lwc.
    console.log('unmounting now!! cheers!');
  }

  showChild() {
    this.showChildVal = true;
  }

  hideChild() {
    this.showChildVal = false;
  }

  throwError() {
    this.shouldThrowError = !this.shouldThrowError;
  }


  errorCallback(error, stack) {
    // it is fired on a parent lwc when a child lwc throws an error during 
    // lwc hooks or template rendering
    // it is not supposed to catch errors in our own js file. it is only for the children
    // create throwError method and a button to toggle it
    // on current lwc and see if our own errorCallback catches it
    console.log('error -> '+error);
    console.log('stack -> '+stack);
  }
}
