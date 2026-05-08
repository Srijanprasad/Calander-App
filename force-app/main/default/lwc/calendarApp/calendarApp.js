import { LightningElement, wire, track } from 'lwc';
import getEvents from '@salesforce/apex/CalendarController.getEvents';
import deleteEvent from '@salesforce/apex/CalendarController.deleteEvent';
import { refreshApex } from '@salesforce/apex';

export default class CalendarApp extends LightningElement {

    @track events;
    wiredResult;
    showModal = false;

    @wire(getEvents)
    wiredEvents(result) {
        this.wiredResult = result;
        if(result.data) {
            this.events = result.data;
        }
    }

    // 🔹 Open Modal
    handleNew() {
        this.showModal = true;
    }

    // 🔹 Close Modal
    closeModal() {
        this.showModal = false;
    }

    // 🔹 After Save
    handleSuccess() {
        this.showModal = false;
        refreshApex(this.wiredResult);
    }

    // 🔹 Delete Event
    handleDelete(event) {
        const id = event.target.dataset.id;

        deleteEvent({ eventId: id })
            .then(() => refreshApex(this.wiredResult))
            .catch(error => console.error(error));
    }
}