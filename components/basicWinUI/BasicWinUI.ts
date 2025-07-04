import { _decorator, Component, Label, tween, Vec3 } from 'cc';
import { BaseFont } from '../../script/constant/BaseConst';
import { FontManager } from '../../script/utils/FontManager';
import { XEvent, XEvent1 } from '../../script/utils/XEvent';
import { XUtils } from '../../script/utils/XUtils';
const { ccclass, property } = _decorator;

/**
 * 公版贏分UI
 */
@ccclass('BasicWinUI')
export class BasicWinUI extends Component {

    /**顯示(顯示時會被除100) */
    public static show: XEvent1<number> = new XEvent1();
    /**隱藏 */
    public static hide: XEvent = new XEvent();

    private label: Label;

    private static bigger: Vec3 = new Vec3(1.2, 1.2, 1);

    onLoad() {
        this.label = this.node.getChildByName("win_number").getComponent(Label);

        //顯示
        BasicWinUI.show.on((value) => {
            this.node.active = true;
            this.label.string = FontManager.getInstance().convertToAsciiString(BaseFont.number, XUtils.NumberToCentString(value));
            tween(this.label.node)
                .to(0.1, { scale: BasicWinUI.bigger })
                .to(0.1, { scale: Vec3.ONE })
                .start();
            XUtils.playAnimation(this.label.node, "scaleTxt")
        }, this);

        //隱藏
        BasicWinUI.hide.on(() => {
            this.node.active = false;
        }, this);

        this.node.active = false;
    }

    start() {

    }

    update(deltaTime: number) {

    }
}

