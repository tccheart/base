import { _decorator, Button, Color, Input, instantiate, Label, Node, Prefab, sp, Sprite, SpriteFrame } from 'cc';
import { BaseDataManager } from 'db://assets/base/script/main/BaseDataManager';
import { AutoPlayMode, SpinButtonState, TurboMode } from 'db://assets/base/script/types/BaseType';
import { XEvent, XEvent1 } from 'db://assets/base/script/utils/XEvent';
import { AudioKey } from '../../script/audio/AudioKey';
import { AudioManager } from '../../script/audio/AudioManager';
import { BaseFont } from '../../script/constant/BaseConst';
import { BaseEvent } from '../../script/main/BaseEvent';
import { FontManager } from '../../script/utils/FontManager';
import { BaseSettingsPage } from './BaseSettingsPage';
const { ccclass, property } = _decorator;

/**
 * 按鈕介面2
 */
@ccclass('SettingsPage1')
export class SettingsPage1 extends BaseSettingsPage {

    /**開啟 */
    public static show: XEvent = new XEvent();
    /**關閉 */
    public static hide: XEvent = new XEvent();
    /**淡入 */
    public static fadeIn: XEvent = new XEvent();
    /**淡出 */
    public static fadeOut: XEvent = new XEvent();
    /**設定靜音 */
    public static setMute: XEvent1<boolean> = new XEvent1();
    /**設定快速模式 */
    public static setTurbo: XEvent1<TurboMode> = new XEvent1();
    /**設定是否可用 */
    public static setEnabled: XEvent1<boolean> = new XEvent1();
    /**設定Spin狀態 */
    public static setSpinState: XEvent1<SpinButtonState> = new XEvent1();
    /**設定自動次數 */
    public static setSpinNum: XEvent1<number> = new XEvent1();

    public static showAutoPage: XEvent1<boolean> = new XEvent1();
    public static stopAuto: XEvent = new XEvent();
    public static plusEnabled: XEvent1<boolean> = new XEvent1();
    public static lessEnabled: XEvent1<boolean> = new XEvent1();

    public static clickTurbo: XEvent = new XEvent();
    public static clickLess: XEvent = new XEvent();
    public static clickSpin: XEvent = new XEvent();
    public static clickPlus: XEvent = new XEvent();
    public static clickAuto: XEvent = new XEvent();
    public static clickMenu: XEvent = new XEvent();

    @property({ type: SpriteFrame })
    public Speed_act = null;
    @property({ type: SpriteFrame })
    public Tubro_act = null;
    @property({ type: SpriteFrame })
    public Tubro_off = null;
    @property({ type: SpriteFrame })
    public BetAdd_act = null;
    @property({ type: SpriteFrame })
    public BetAdd_off = null;
    @property({ type: SpriteFrame })
    public BetLess_act = null;
    @property({ type: SpriteFrame })
    public BetLess_off = null;

    private AutoBtn: Node = null;

    @property({ type: Prefab, tooltip: "Spin按鈕預製" })
    public spinBtnPrefab = null;
    private spinBtn: Node;

    //長壓參數
    private betDelay: number = 0.3;
    private isButtonPressed: boolean = false;
    private buttonDirection: number = 0;
    private pressTimer: number = 0;
    private pressThreshold: number = 0.2;
    private minPressThreshold: number = 0.1;

    private onTouchPlus(): void {
        this.buttonDirection = 1;
        AudioManager.getInstance().play(AudioKey.BetClick);
        SettingsPage1.clickPlus.emit();
        this.scheduleOnce(this.startPress, this.betDelay);
    }
    private onTouchLess(): void {
        this.buttonDirection = -1;
        AudioManager.getInstance().play(AudioKey.BetClick);
        SettingsPage1.clickLess.emit();
        this.scheduleOnce(this.startPress, this.betDelay);
    }

    private startPress(): void {
        this.isButtonPressed = true;
        this.pressTimer = 0;
        this.pressThreshold = 0.2;
        document.addEventListener('mouseup', this.stopPress.bind(this), false);
    }

    private stopPress(): void {
        this.isButtonPressed = false;
        document.removeEventListener('mouseup', this.stopPress, false);
        this.unschedule(this.startPress);

    }

    update(deltaTime: number) {
        if (!this.isButtonPressed) return;

        // 增加計時器（與時間同步，而非幀數）
        this.pressTimer += deltaTime;

        // 若未達到觸發門檻，則直接返回
        if (this.pressTimer < this.pressThreshold) return;

        // 重置計時器並降低門檻（最小不低於 0.1）
        this.pressTimer = 0;
        this.pressThreshold = Math.max(this.minPressThreshold, this.pressThreshold - 0.05);

        // 依據按鍵方向觸發事件
        if (this.buttonDirection === 1) {
            SettingsPage1.clickPlus.emit();
        } else {
            SettingsPage1.clickLess.emit();
        }
    }

    onLoad() {
        super.onLoad();
        this.spinBtn = instantiate(this.spinBtnPrefab);
        this.node.getChildByName("SpinBtnNode").addChild(this.spinBtn);
        this.spinBtn.setSiblingIndex(0);

        this.node.getChildByPath("TurboBtn").on(Button.EventType.CLICK, () => {
            AudioManager.getInstance().play(AudioKey.TurboClick);
            SettingsPage1.clickTurbo.emit();
        }, this);
        this.spinBtn.on(Button.EventType.CLICK, () => {
            SettingsPage1.clickSpin.emit();
        }, this);

        this.AutoBtn = this.node.getChildByPath("AutoButton");
        this.AutoBtn.getComponent(Button).node.on("touch-start", this.onTouchAuto, this);
        this.AutoBtn.getComponent(Button).node.on("touch-end", this.onTouchAuto, this);
        this.AutoBtn.getComponent(Button).node.on("touch-cancel", this.onTouchAuto, this);

        this.node.getChildByPath("MenuButton/Click").on(Button.EventType.CLICK, () => {
            AudioManager.getInstance().play(AudioKey.BtnClick);
            SettingsPage1.clickMenu.emit();
        }, this);


        this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).clearTracks();
        this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setToSetupPose();
        this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).addAnimation(0, 'idle', true);

        //靜音
        SettingsPage1.setMute.on((mute) => {
            this.node.getChildByName("MenuButton").getChildByName("VoiceOff").active = mute;
        }, this);

        //自動面板開關
        SettingsPage1.showAutoPage.on((autoPageVisible) => {
            if (autoPageVisible) {
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).clearTrack(1);
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).addAnimation(1, 'begin', false);
            }
            else {
                if (BaseDataManager.getInstance().auto.isAutoPlay() == false) {
                    this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).clearTracks();
                    this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).setToSetupPose();
                    this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).addAnimation(0, 'normal', true);
                }
            }
        }, this);

        //停止自動
        BaseEvent.onStopAuto.on(() => {
            this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).clearTrack(1);
            this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).addAnimation(1, 'end', false);
            this.spinBtn.getChildByName("SpinNum").active = false;
            this.spinBtn.getChildByName("SpinAnm").active = true;
            this.spinBtn.getChildByName("SpinAnmAuto").active = false;

            if (BaseDataManager.getInstance().curState != s5g.game.proto.ESTATEID.K_IDLE) {
                this.AutoBtn.getComponent(Button).interactable = false;
                this.scheduleOnce(() => {
                    if (BaseDataManager.getInstance().curState != s5g.game.proto.ESTATEID.K_IDLE) {
                        this.AutoBtn.getChildByName("AutoDis").getComponent(Sprite).color = new Color(255, 255, 255, 255);
                        this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).color = new Color(255, 255, 255, 0);
                    }
                }, 0.2);
            }
        }, this);

        //加號是否可用
        SettingsPage1.plusEnabled.on((enabled) => {
            let plusBtn = this.node.getChildByPath("BetPlusBtn");
            plusBtn.getComponent(Sprite).spriteFrame = enabled ? this.BetAdd_act : this.BetAdd_off;
            plusBtn.getComponent(Button).enabled = enabled;
            if (enabled) {
                plusBtn.on(Input.EventType.TOUCH_START, this.onTouchPlus, this);
                plusBtn.on(Input.EventType.TOUCH_END, this.stopPress, this);
                plusBtn.on(Input.EventType.TOUCH_CANCEL, this.stopPress, this);
            }
            else {
                plusBtn.off(Input.EventType.TOUCH_START, this.onTouchPlus, this);
                plusBtn.off(Input.EventType.TOUCH_END, this.stopPress, this);
                plusBtn.off(Input.EventType.TOUCH_CANCEL, this.stopPress, this);

                if (this.isButtonPressed && this.buttonDirection === 1) {
                    this.stopPress();
                }
            }


        }, this);

        //減號是否可用
        SettingsPage1.lessEnabled.on((enabled) => {
            let lessBtn = this.node.getChildByPath("BetLessBtn");
            lessBtn.getComponent(Sprite).spriteFrame = enabled ? this.BetLess_act : this.BetLess_off;
            lessBtn.getComponent(Button).enabled = enabled;

            if (enabled) {
                lessBtn.on(Input.EventType.TOUCH_START, this.onTouchLess, this);
                lessBtn.on(Input.EventType.TOUCH_END, this.stopPress, this);
                lessBtn.on(Input.EventType.TOUCH_CANCEL, this.stopPress, this);
            }
            else {
                lessBtn.off(Input.EventType.TOUCH_START, this.onTouchLess, this);
                lessBtn.off(Input.EventType.TOUCH_END, this.stopPress, this);
                lessBtn.off(Input.EventType.TOUCH_CANCEL, this.stopPress, this);

                if (this.isButtonPressed && this.buttonDirection === -1) {
                    this.stopPress();
                }
            }
        }, this);

        //快速模式
        SettingsPage1.setTurbo.on(this.setTurboMode, this);
        //設定是否可用
        SettingsPage1.setEnabled.on(this.setEnabled, this);

        SettingsPage1.setSpinState.on(this.setSpinState, this);

        SettingsPage1.setSpinNum.on((value) => {
            this.spinBtn.getChildByName("SpinNum").getComponent(Label).string = FontManager.getInstance().convertToAsciiString(BaseFont.number, value.toString());
        }, this);

        SettingsPage1.fadeIn.on(this.fadeIn, this);
        SettingsPage1.fadeOut.on(this.fadeOut, this);

        //顯示
        SettingsPage1.show.on(() => {
            this.show();
            this.setButtonEnabled(true);
        }, this);

        //隱藏
        SettingsPage1.hide.on(this.hide, this);

        this.node.active = true;
    }

    /**
     * 點擊自動按鈕
     * @param event 
     * @returns 
     */
    private onTouchAuto(event) {
        if (BaseDataManager.getInstance().isMenuOn == true) return;
        if (event.type == "touch-start" && BaseDataManager.getInstance().auto.isAutoPlay() == false) {
            this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).clearTracks();
            this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).setToSetupPose();
            this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).addAnimation(0, 'hit', true);
        }
        else if (event.type == "touch-end") {
            AudioManager.getInstance().play(AudioKey.BtnClick);
            SettingsPage1.clickAuto.emit();
        }
        else if (event.type == "touch-cancel") {
            if (BaseDataManager.getInstance().auto.isAutoPlay() == false) {
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).clearTracks();
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).addAnimation(0, 'normal', true);
            }
            else {
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).clearTracks();
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).addAnimation(0, 'stop', true);
            }
        }
    }

    private setTurboMode(turboMode: TurboMode) {
        switch (turboMode) {
            case TurboMode.Speed:
                this.node.getChildByName("TurboBtn").getComponent(Sprite).spriteFrame = this.Speed_act;
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).clearTracks();
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).addAnimation(0, 'loop', true);
                break;
            case TurboMode.Turbo:
                this.node.getChildByName("TurboBtn").getComponent(Sprite).spriteFrame = this.Tubro_act;
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).clearTracks();
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).addAnimation(0, 'loop', true);
                break;
            case TurboMode.Normal:
                this.node.getChildByName("TurboBtn").getComponent(Sprite).spriteFrame = this.Tubro_off;
                this.node.getChildByName("TurboBtn").getChildByName("TurboAnm").getComponent(sp.Skeleton).addAnimation(1, 'end', false);
                break;
        }
    }

    private setEnabled(enabled: boolean) {
        //非自動轉才能禁用
        let autoEnabled: boolean = enabled || BaseDataManager.getInstance().auto.isAutoPlay();
        let invisibleColor = new Color(255, 255, 255, 0);
        this.AutoBtn.getComponent(Button).interactable = autoEnabled;
        this.AutoBtn.getChildByName("AutoDis").getComponent(Sprite).color = autoEnabled ? invisibleColor : Color.WHITE;
        this.AutoBtn.getChildByName("AutoAnm").getComponent(sp.Skeleton).color = autoEnabled ? Color.WHITE : invisibleColor;

        if (this.node.getChildByPath("MenuButton/Click")) {
            this.node.getChildByPath("MenuButton/Click").getComponent(Button).interactable = autoEnabled;
        }
        else {
            this.node.getChildByName("MenuButton").getComponent(Button).interactable = enabled;
        }
    }

    private setSpinState(state) {

        AudioManager.getInstance().stop(AudioKey.SpinLoop);
        switch (state) {
            case SpinButtonState.Idle: //idle
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).clearTracks();
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setAnimation(0, SpinAnimation.idle, true);
                break;
            case SpinButtonState.Loop:  //start
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).addAnimation(1, SpinAnimation.begin, false);
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).addAnimation(2, SpinAnimation.loop, true);
                break;
            case SpinButtonState.Win:  //win
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).clearTracks();
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setAnimation(0, SpinAnimation.money, true);
                break;
            case SpinButtonState.Auto:  //auto
                this.spinBtn.getChildByName("SpinAnmAuto").active = true;
                this.spinBtn.getChildByName("SpinAnmAuto").getComponent(sp.Skeleton).clearTracks();
                this.spinBtn.getChildByName("SpinAnmAuto").getComponent(sp.Skeleton).setToSetupPose();
                if (BaseDataManager.getInstance().auto.mode == AutoPlayMode.always || BaseDataManager.getInstance().auto.mode == AutoPlayMode.tillBonus) {
                    this.spinBtn.getChildByName("SpinAnmAuto").getComponent(sp.Skeleton).addAnimation(0, 'always', true);
                }
                else if (BaseDataManager.getInstance().auto.mode == AutoPlayMode.num) {
                    this.spinBtn.getChildByName("SpinAnmAuto").getComponent(sp.Skeleton).addAnimation(0, 'auto', true);
                    this.spinBtn.getChildByName("SpinNum").getComponent(Label).string = FontManager.getInstance().convertToAsciiString(BaseFont.number, BaseDataManager.getInstance().auto.num.toString());
                    this.spinBtn.getChildByName("SpinNum").active = true;
                }
                this.spinBtn.getChildByName("SpinAnm").active = false;
                break;
            case SpinButtonState.Disabled:  //disabled
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).clearTracks();
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setToSetupPose();
                this.spinBtn.getChildByName("SpinAnm").getComponent(sp.Skeleton).setAnimation(0, SpinAnimation.disabled, true);
                break;
            default:
                break
        }
    }
}

enum SpinAnimation {
    always = 'always',
    auto = 'auto',
    begin = 'begin',
    disabled = 'disabled',
    idle = 'idle',
    loop = 'loop',
    money = 'money',
}