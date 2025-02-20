import { _decorator, Button, Component, Sprite } from 'cc';
import { AudioManager } from 'db://assets/base/script/audio/AudioManager';
import { BaseConst } from 'db://assets/base/script/constant/BaseConst';
import { XEvent, XEvent1 } from 'db://assets/base/script/utils/XEvent';
import { BaseDataManager } from '../../script/main/BaseDataManager';
import { BundleLoader } from '../../script/main/BundleLoader';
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

    public static setConfig: XEvent1<AutoPageConfig> = new XEvent1();

    private config: AutoPageConfig;

    /**
     * 
     */
    onLoad() {
        BundleLoader.onLoaded(BaseConst.BUNDLE_BASE_LANGUAGE, BaseDataManager.getInstance().urlParam.lang + '/ui3.0', (LngRes: any) => {
            this.node.getChildByPath("Title").getComponent(Sprite).spriteFrame = LngRes['auto_title'];

            let button;
            button = this.node.getChildByPath("Btn_Always").getComponent(Button);
            button.normalSprite = LngRes['btn_auto_00'];
            button.pressedSprite = LngRes['btn_auto_00_h'];
            button.hoverSprite = LngRes['btn_auto_00'];
            button.disabledSprite = LngRes['btn_auto_00_h'];

            button = this.node.getChildByPath("Btn_Tilebonus").getComponent(Button);
            button.normalSprite = LngRes['btn_auto_01'];
            button.pressedSprite = LngRes['btn_auto_01_h'];
            button.hoverSprite = LngRes['btn_auto_01'];
            button.disabledSprite = LngRes['btn_auto_01_h'];
        });

        //自動(關閉)
        this.node.getChildByPath("Btn_Close").on(Button.EventType.CLICK, () => {
            AudioManager.getInstance().play(this.config.audioBtnClick);
            this.onClose();
        }, this);
        //自動(底板上)
        this.node.getChildByPath("Block").on(Button.EventType.CLICK, () => {
            this.onClose();
        }, this);
        //自動(底板下)
        this.node.getChildByPath("Block2").on(Button.EventType.CLICK, () => {
            this.onClose();
        }, this);

        BaseConst.AUTO_OPTIONS.forEach((v, i) => {
            this.node.getChildByPath("Btn_" + v).on(Button.EventType.CLICK, () => {
                AutoPage.choose.emit(v);
                this.onClose();
            }, this);
        })
        this.node.getChildByPath("Btn_Tilebonus").on(Button.EventType.CLICK, () => {
            AutoPage.choose.emit(2);
            this.onClose();

        }, this);
        this.node.getChildByPath("Btn_Always").on(Button.EventType.CLICK, () => {
            AutoPage.choose.emit(1);
            this.onClose();
        }, this);

        AutoPage.open.on(this.onOpen, this);
        AutoPage.setConfig.on((config) => {
            this.config = config;
        }, this);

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

export class AutoPageConfig {
    public audioBtnClick: string;

    constructor(audioBtnClick: string) {
        this.audioBtnClick = audioBtnClick;
    }
}