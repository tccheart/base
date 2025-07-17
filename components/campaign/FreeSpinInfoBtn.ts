import { _decorator, Button, Component } from 'cc';
import { XEvent, XEvent1 } from '../../script/utils/XEvent';
const { ccclass, property } = _decorator;

/**
 * 活動資訊按鈕
 */
@ccclass('FreeSpinInfoBtn')
export class FreeSpinInfoBtn extends Component {

    public static show: XEvent = new XEvent();
    public static hide: XEvent = new XEvent();
    public static clickInfo: XEvent = new XEvent();
    public static setEnabled: XEvent1<boolean> = new XEvent1();

    onLoad() {

        FreeSpinInfoBtn.show.on(() => {
            this.node.active = true;
        }, this);
        FreeSpinInfoBtn.hide.on(() => {
            this.node.active = false;
        }, this);

        let btn = this.node.getChildByName("Button").getComponent(Button);
        btn.node.on(Button.EventType.CLICK, () => {
            FreeSpinInfoBtn.clickInfo.emit();
        }, this);

        FreeSpinInfoBtn.setEnabled.on((enabled) => {
            btn.interactable = enabled;
        }, this);

        this.node.active = false;
    }

    update(deltaTime: number) {

    }
}

