import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { AudioManager } from 'db://assets/base/script/audio/AudioManager';
import { BaseConst } from 'db://assets/base/script/constant/BaseConst';
import { XEvent, XEvent1 } from 'db://assets/base/script/utils/XEvent';
import { AudioKey } from '../../script/audio/AudioKey';
import { BaseDataManager } from '../../script/main/BaseDataManager';
import { BundleLoader } from '../../script/main/BundleLoader';
import { BaseLangBundleDir } from '../../script/types/BaseType';
const { ccclass, property } = _decorator;

/**
 * 自動轉面板
 */
@ccclass('AutoPage')
export class AutoPage extends Component {

    /**開啟自動面板 */
    public static open: XEvent = new XEvent();
    /**關閉自動面板 */
    public static close: XEvent = new XEvent();
    /**次數選擇 */
    public static choose: XEvent1<number> = new XEvent1();

    private container: Node;
    /**
     * 
     */
    onLoad() {
        BundleLoader.onLoaded(BaseConst.BUNDLE_BASE_LANGUAGE, `${BaseDataManager.getInstance().urlParam.lang}/${BaseLangBundleDir.ui3_0}`, (LngRes: any) => {
            this.container.getChildByPath("Title").getComponent(Sprite).spriteFrame = LngRes['auto_title'];

            let button;
            button = this.container.getChildByPath("Layout1/Btn_Always").getComponent(Button);
            button.normalSprite = LngRes['btn_auto_00'];
            button.pressedSprite = LngRes['btn_auto_00_h'];
            button.hoverSprite = LngRes['btn_auto_00'];
            button.disabledSprite = LngRes['btn_auto_00_h'];

            button = this.container.getChildByPath("Layout1/Btn_Tilebonus").getComponent(Button);
            button.normalSprite = LngRes['btn_auto_01'];
            button.pressedSprite = LngRes['btn_auto_01_h'];
            button.hoverSprite = LngRes['btn_auto_01'];
            button.disabledSprite = LngRes['btn_auto_01_h'];
        });

        this.container = this.node.getChildByPath("Container");

        //自動(關閉)
        this.container.getChildByPath("Btn_Close").on(Button.EventType.CLICK, () => {
            AudioManager.getInstance().play(AudioKey.BtnClick);
            this.onClose();
        }, this);
        //自動(底板上)
        this.container.getChildByPath("Block").on(Button.EventType.CLICK, () => {
            this.onClose();
        }, this);
        //自動(底板下)
        this.container.getChildByPath("Block2").on(Button.EventType.CLICK, () => {
            this.onClose();
        }, this);

        BaseConst.AUTO_OPTIONS.forEach((v, i) => {
            this.container.getChildByPath("Layout0/Btn_" + v).on(Button.EventType.CLICK, () => {
                AutoPage.choose.emit(v);
                this.onClose();
            }, this);
        })
        this.container.getChildByPath("Layout1/Btn_Tilebonus").on(Button.EventType.CLICK, () => {
            AutoPage.choose.emit(2);
            this.onClose();

        }, this);
        this.container.getChildByPath("Layout1/Btn_Always").on(Button.EventType.CLICK, () => {
            AutoPage.choose.emit(1);
            this.onClose();
        }, this);

        AutoPage.open.on(this.onOpen, this);

        this.node.active = false;

    }

    private onOpen(): void {
        this.node.active = true;
    }

    private onClose(): void {
        this.node.active = false;
        AutoPage.close.emit();
    }
}