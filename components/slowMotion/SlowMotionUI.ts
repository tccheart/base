import { _decorator, Component, sp } from 'cc';
import { BaseDataManager } from '../../script/main/BaseDataManager';
import { SlotMachine } from '../slotMachine/SlotMachine';
const { ccclass, property } = _decorator;

@ccclass('SlowMotionUI')
export class SlowMotionUI extends Component {

    private miList: sp.Skeleton[] = [];

    onLoad() {
        for (let i: number = 0; i < BaseDataManager.getInstance().getData().REEL_COL; ++i) {
            this.miList.push(this.node.getChildByName(`${i}`).getComponent(sp.Skeleton));
        }

        SlotMachine.startMi.on((column) => {
            this.setCurrentIndex(column);
        }, this);
        SlotMachine.stopComplete.on(() => {
            this.setCurrentIndex(-1);
        }, this);

        this.setCurrentIndex(-1);
    }

    private setCurrentIndex(target: number) {
        this.miList.forEach((v, idx) => {
            v.node.active = idx === target;
            // XUtils.ClearSpine(v);
            if (idx == target) {
                // v.addAnimation(0, SlowMotionAnimation.begin, false);
                v.setAnimation(0, SlowMotionAnimation.loop, true);
            }
        }, this);
    }
}

enum SlowMotionAnimation {
    begin = "begin",
    end = "end",
    loop = "loop",
}
