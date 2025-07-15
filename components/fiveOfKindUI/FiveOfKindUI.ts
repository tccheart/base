import { _decorator, Component, sp, UIOpacity } from 'cc';
import { BaseAnimationName } from 'db://assets/base/script/types/BaseType';
import { XEvent1 } from 'db://assets/base/script/utils/XEvent';
import { XUtils } from 'db://assets/base/script/utils/XUtils';
import { GameAudioKey } from 'db://assets/game/script/constant/GameConst';
import { AudioManager } from '../../script/audio/AudioManager';
import { AudioKey } from '../../script/audio/AudioKey';
const { ccclass, property } = _decorator;

/**
 * 公版五連線UI
 */
@ccclass('FiveOfKindUI')
export class FiveOfKindUI extends Component {

    /**顯示 */
    public static show: XEvent1<() => void> = new XEvent1();

    private spine: sp.Skeleton;

    onLoad() {
        this.spine = this.node.getChildByName("5kind").getComponent(sp.Skeleton);

        FiveOfKindUI.show.on((onComplete) => {

            AudioManager.getInstance().play(AudioKey.FiveLine);
            this.node.active = true;
            this.node.getComponent(UIOpacity).opacity = 255;
            XUtils.ClearSpine(this.spine);
            this.spine.setAnimation(0, "begin", false);
            this.scheduleOnce(() => {
                XUtils.playAnimation(this.node, BaseAnimationName.fadeOutOpacity, 0.1);
            }, 1.4);
            this.scheduleOnce(() => {
                this.node.active = false;
                onComplete();
            }, 1.5);
        }, this);

        this.node.active = false;
    }

    update(deltaTime: number) {

    }
}

