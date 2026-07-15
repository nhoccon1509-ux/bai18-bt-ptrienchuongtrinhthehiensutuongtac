class ElectricLamp {
    constructor (status) {
        this.status = false;
    }
    turnOn(){
        this.status = true;
    }
    turnOff(){
        this.status = false;
    }
    getStatus(){
        return this.status ? "Bật" : "Tắt";
    }
}

class SwitchButton {
    constructor (status, lamp) {
        this.status = false;
        this.lamp = null;
    }
    connectToLamp(lamp) {
        this.lamp = lamp;
    }
    switchOn() {
        this.status = true;
        if (this.lamp) {
            this.lamp.turnOn();
        }
    }

    switchOff() {
        this.status = false;
        if (this.lamp) {
            this.lamp.turnOff();
        }
    }
}

//khởi tạo
const lamp = new ElectricLamp ();
const button = new SwitchButton();
// Kết nối công tắc với bóng đèn
button.connectToLamp(lamp);
//Bật/tắt công tắc 10 lần
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        button.switchOn();
    } else {
        button.switchOff();
    }
    console.log(`Lần ${i}: Bóng đèn${lamp.getStatus()}`);
}