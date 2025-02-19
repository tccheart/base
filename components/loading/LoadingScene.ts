import { _decorator, assetManager, AudioClip, AudioSource, Button, Component, director, EventKeyboard, find, game, input, Input, JavaScript, KeyCode, Label, log, macro, Mask, Node, screen, sp, Sprite, SpriteFrame, sys, UITransform, View } from 'cc';
import { BaseConst } from '../../script/constant/BaseConst';
import { BaseDataManager } from '../../script/main/BaseDataManager';
import { BaseEvent } from '../../script/main/BaseEvent';
import { APIManager } from '../../script/utils/APIManager';
import { ErrorCode, ErrorManager } from '../../script/utils/ErrorManager';
import { TimeoutManager } from '../../script/utils/TimeoutManager';
import { Notice } from '../notice/Notice';

const { ccclass, property } = _decorator;
@ccclass('LoadingScene')
export class LoadingScene extends Component {

    @property({ type: SpriteFrame })
    public bgDesktop: SpriteFrame = null;

    @property({ type: AudioClip })
    public btnSound: AudioClip = null;

    private loadMaskDown: Node = null;
    private loadMaskUp: Node = null;
    private loadNum: Node = null;
    private loadText: Node = null;

    /**第一層讀取(%數) */
    private Loader: Node = null;

    /**開始遊戲按鈕(就算沒讀取完成也允許點擊) */
    private startBtnNode: Node = null;
    private BtnMask: Node = null;
    private BtnMask_r: Node = null;
    private BtnWake: Node = null;
    private BtnMaskWake: boolean = false;

    /**版本號 */
    private GameVersion: Node = null;

    /**第二層讀取(模糊遊戲畫面) */
    private FakeLoad: Node = null;

    private BtnMaskPos = 0;

    private _fakeupdate = 1;
    private _fakedelaytime = 8;

    /**底圖 */
    private widthBg: Node;

    /**初始化封包是否完成 */
    private isInitMessageComplete: boolean = false;

    /**loading是否已關閉 */
    private isHideLoading: boolean = false;

    /**
     * 
     */
    onLoad() {
        BaseDataManager.getInstance().hasLoading = true;

        //在一開始就帶入(用localhost判斷是否要用api)
        BaseDataManager.getInstance().init(window['gameConfig']);

        if (sys.isMobile == true) {
            View.instance.setOrientation(macro.ORIENTATION_PORTRAIT);
        }
        this.GameVersion = this.node.getChildByPath("Version");

        this.Loader = this.node.getChildByPath("Loader");
        this.loadMaskDown = this.node.getChildByPath("Loader/StartBefore/LoadingBar/MaskDown");
        this.loadMaskUp = this.node.getChildByPath("Loader/StartBefore/LoadingBar/MaskUp");

        this.startBtnNode = this.node.getChildByPath("Loader/StartGame/StartGame_r/Btn");
        this.startBtnNode.on(Button.EventType.CLICK, this.onClickStartGame, this);
        this.startBtnNode.getComponent(Button).enabled = false;
        this.startBtnNode.getComponent(AudioSource).clip = this.btnSound;

        this.BtnMask = this.node.getChildByPath("Loader/StartGame");
        this.BtnMask_r = this.node.getChildByPath("Loader/StartGame/StartGame_r/");
        this.BtnWake = this.node.getChildByPath("Loader/StartGame/StartGame_r/Btn/WakeAnm");

        this.loadNum = this.node.getChildByPath("Loader/StartBefore/BarNum");
        this.loadNum.getComponent(Label).string = "1%";

        this.loadText = this.node.getChildByPath("Loader/StartBefore/LoadingText");
        this.FakeLoad = this.node.getChildByPath("FakeLoad");

        this.widthBg = this.node.getChildByPath("WidthBg");
        this.widthBg.getComponent(Sprite).spriteFrame = this.bgDesktop;

        //監聽強制關閉loading
        BaseEvent.initMessageComplete.on(() => {
            this.isInitMessageComplete = true;
            //如果是狀態回復要強制關閉loading, 直接設定對應flag
            this.tryHideLoading(BaseDataManager.getInstance().recoverData !== null);
        }, this);

        //跳錯時顯示底圖, 遮蔽遊戲畫面
        Notice.showError.on(() => {
            this.widthBg.active = true;
        }, this);

        let rect = game.canvas.getBoundingClientRect();
        if (sys.isMobile == true) {
            if ((rect.width / rect.height) > 720 / 1280) {
                this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 20, -(rect.height * (1280 / rect.height) / 2));
            }
            else {
                this.GameVersion.setPosition((rect.width * (720 / rect.width) / 2) - 20, -(rect.height * (720 / rect.width) / 2));
            }
        }
        else {
            if (rect.width / rect.height > 720 / 1280) {
                if (rect.width / rect.height < 1) {
                    this.GameVersion.getComponent(Label).fontSize = 15;
                    this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 10, -660);
                }
                else {
                    this.GameVersion.getComponent(Label).fontSize = 20;
                    this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 10, -640);
                }
            }
            else {
                this.GameVersion.getComponent(Label).fontSize = 15;
                this.GameVersion.setPosition(350, -(rect.height * (720 / rect.width) / 2 + 40));
            }
        }

        View.instance.setResizeCallback(() => {
            let rect = game.canvas.getBoundingClientRect();
            if (sys.isMobile == true) {
                if ((rect.width / rect.height) > 720 / 1280) {
                    this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 20, -(rect.height * (1280 / rect.height) / 2 + 100));
                }
                else {
                    this.GameVersion.setPosition((rect.width * (720 / rect.width) / 2) - 20, -(rect.height * (720 / rect.width) / 2 + 100));
                }
            }
            else {
                if (rect.width / rect.height > 720 / 1280) {
                    if (rect.width / rect.height < 1) {
                        this.GameVersion.getComponent(Label).fontSize = 15;
                        this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 10, -660);
                    }
                    else {
                        this.GameVersion.getComponent(Label).fontSize = 20;
                        this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 10, -640);
                    }
                }
                else {
                    this.GameVersion.getComponent(Label).fontSize = 15;
                    this.GameVersion.setPosition(350, -(rect.height * (720 / rect.width) / 2 + 40));
                }
            }
        });

        input.on(Input.EventType.KEY_DOWN, (event: EventKeyboard) => {
            if (sys.isMobile == true && sys.os != sys.OS.IOS) {
                switch (event.keyCode) {
                    case KeyCode.MOBILE_BACK:
                        screen.exitFullScreen();
                        break;
                }
            }
        }, this);

        //加入常駐節點
        director.addPersistRootNode(this.node);

        assetManager.loadBundle(BaseConst.BUNDLE_LANGUAGE, this.onLoadBundle.bind(this));

        //逾時跳錯
        TimeoutManager.getInstance().register(BaseConst.TIMEOUT_LOADING.key, BaseConst.TIMEOUT_LOADING.seconds, () => {
            ErrorManager.getInstance().showError(ErrorCode.Timeout);
        });
    }


    /**
     * 
     * @param err 
     * @param bundle 
     */
    private onLoadBundle(err, bundle): void {
        bundle.loadDir(`${BaseDataManager.getInstance().urlParam.lang}/loading`, SpriteFrame, (err, spriteFrame) => {
            let banner = Math.floor(Math.random() * 5);
            spriteFrame.forEach((item) => {
                if (item.name === "loading_bg_01") {
                    this.node.getChildByPath("Loader/LoadBg").getComponent(Sprite).spriteFrame = item;
                }
                else if (item.name === "loading_banner_0" + banner) {
                    this.node.getChildByPath("Loader/StartBefore/Banner").getComponent(Sprite).spriteFrame = item;
                }
                else if (item.name === "transitionStartN") {
                    this.node.getChildByPath("Loader/StartGame/StartGame_r/Btn").getComponent(Sprite).spriteFrame = item;
                }
                else if (item.name === "loading_text") {
                    this.node.getChildByPath("Loader/StartBefore/LoadingText").getComponent(Sprite).spriteFrame = item;
                    this.node.getChildByPath("Loader/StartBefore/LoadingText").getComponent(UITransform).setAnchorPoint(1, 0.5);
                    this.node.getChildByPath("Loader/StartBefore/LoadingText").setPosition(10, -433);
                }
            });

            //不走API版本
            if (BaseDataManager.getInstance().useAPI === false) {
                this.loadGame();
                return;
            }

            //API版本
            assetManager.loadRemote<JavaScript>("./bootstrap.min.js", (err) => {
                if (err) {
                    alert('Error : ' + err);
                    return;
                }

                //不斷嘗試, 直到window.hostInitialize被掛上
                this.tryLoadAPI();
            });
        });
    }
    private tryLoadAPI() {
        if (APIManager.getInstance().isReady() === true) {
            APIManager.getInstance().setup();
            this.GameVersion.getComponent(Label).string = APIManager.getInstance().getVersion();
            this.loadGame();
        }
        else {
            setTimeout(() => {
                this.tryLoadAPI();
            }, 100);
        }
    }

    loadGame() {
        this.schedule(this.updateFakeLoad);

        let scene = "main";
        //預載scene資源
        BaseDataManager.getInstance().yieldAdd(2);
        director.preloadScene(scene, this.onPreloadProgress.bind(this), this.onPreloadSceneComplete.bind(this));

        //轉換scene
        director.loadScene(scene, this.onLoadSceneComplete.bind(this));
    }


    /**
     * 
     * @param now 
     * @param total 
     */
    private onPreloadProgress(now, total) {
        let pre = now / total;
        if (pre >= 0.99) {
            pre = 0.99;
            this.loadNum.getComponent(Label).string = Math.floor(pre * 100) + "%";
            this.loadMaskDown.setPosition(-360 + 720 * pre, -540);
            this.loadMaskDown.getChildByName('loading').setPosition(720 - 720 * pre, 540);
            this.loadMaskUp.setPosition(-360 + 720 * pre, -540);
            this.loadMaskUp.getChildByName('loading').setPosition(720 - 720 * pre, 540);
        }
    }

    /**
     * 資源讀取完成, 提早開啟按鈕
     */
    private onPreloadSceneComplete(): void {
        BaseDataManager.getInstance().yieldLess(1);

        log("enter Preload");
        let updateWait = () => {
            if (this.isResourceLoadComplete() === true) {
                this.unschedule(updateWait);
                this.openStartBtn();
            }
        };
        this.schedule(updateWait);
    }

    /**
     * 
     */
    private onLoadSceneComplete(err, scene): void {
        BaseDataManager.getInstance().yieldLess(1);
        log("enter OnFinish")
    }

    /**
     * 假讀取進度
     * @param deltaTime 
     */
    private updateFakeLoad(deltaTime) {
        this._fakeupdate += deltaTime * (100 / this._fakedelaytime);
        if (this._fakeupdate > 100) {
            this._fakeupdate = 100;
            //跑到100%強制開啟按鈕
            this.openStartBtn();
        }
        this.loadNum.getComponent(Label).string = Math.floor(this._fakeupdate) + "%";
        this.loadMaskDown.setPosition(-360 + 7.2 * this._fakeupdate, -540);
        this.loadMaskDown.getChildByName('loading').setPosition(720 - 7.2 * this._fakeupdate, 540);
        if (this._fakeupdate < 90) {
            this.loadMaskUp.setPosition(-360 + 7.2 * (this._fakeupdate + 10), -540);
            this.loadMaskUp.getChildByName('loading').setPosition(720 - 7.2 * (this._fakeupdate + 10), 540);
        }
        else {
            this.loadMaskUp.getComponent(Mask).enabled = false;
        }
    }

    /**
     * 開啟按鈕
     */
    private openStartBtn(): void {

        //只開一次
        if (this.BtnMaskWake) {
            return;
        }

        this.unschedule(this.updateFakeLoad);

        //關閉讀取%
        this.loadNum.active = false;
        this.loadText.active = false;

        this.loadMaskDown.getComponent(Mask).enabled = false;
        this.loadMaskUp.getComponent(Mask).enabled = false;
        this.BtnWake.getComponent(sp.Skeleton).addAnimation(0, 'btn', false);
        this.BtnWake.getComponent(sp.Skeleton).timeScale = 1;
        this.BtnMaskWake = true;
    }

    // ope side = 12px
    update(deltaTime: number) {
        this.BtnMaskPos = this.BtnMaskPos + 360 * (deltaTime / 1.2);
        if (this.BtnMaskWake == true) {
            if (this.BtnMaskPos >= 360) {
                this.BtnMaskPos = 360;
                this.BtnMaskWake = false;
                this.BtnMask.getComponent(Mask).enabled = false;
                this.BtnMask_r.getComponent(Mask).enabled = false;
                this.startBtnNode.getComponent(Button).enabled = true;
            }
            this.BtnMask.setPosition((235 - this.BtnMaskPos), -398 + 12 * ((Math.floor(this.BtnMaskPos / 12) % 2)));
            this.BtnMask_r.setPosition((235 - this.BtnMaskPos) * (-2), 12 * ((Math.floor(this.BtnMaskPos / 12) % 2)) * (-2));
            this.startBtnNode.setPosition((235 - this.BtnMaskPos), 12 * ((Math.floor(this.BtnMaskPos / 12) % 2)));
        }
    }

    /**
     * 點擊開始遊戲(若資源尚未讀取完成只能先開第一層讀取畫面)
     */
    private onClickStartGame() {
        this.startBtnNode.getComponent(AudioSource).play();
        //關閉第一層讀取畫面
        this.Loader.active = false;

        //尝试使当前屏幕进入全屏模式，很多浏览器不允许程序触发这样的行为，必须在一个用户交互回调中才会生效。 如果进入全屏失败，会在下一次用户发生交互时，再次尝试进入全屏。
        if (sys.isMobile == true && sys.os != sys.OS.IOS && screen.fullScreen() == false) {
            screen.requestFullScreen();
            screen.autoFullScreen(null, null);
        }

        //關閉第一層再把版本文字放到Help內
        if (sys.isMobile == true) {
            find("Canvas/shake/BaseGame/Page/HelpPage").addChild(this.GameVersion);
            let rect = game.canvas.getBoundingClientRect();
            if ((rect.width / rect.height) > 720 / 1280) {
                this.GameVersion.setPosition((rect.width * (1280 / rect.height) / 2) - 20, -(rect.height * (1280 / rect.height) / 2 + 100));
            }
            else {
                this.GameVersion.setPosition((rect.width * (720 / rect.width) / 2) - 20, -(rect.height * (720 / rect.width) / 2 + 100));
            }
        }
        else {
            find("Canvas").addChild(this.GameVersion);
        }

        this.tryHideLoading();
    }

    /**
     * 嘗試關閉第二層讀取畫面(資源完成 & 封包完成)
     * 狀態回復要強制關閉loading
     */
    private tryHideLoading(forceHide: boolean = false): void {

        //非強制關閉裁判斷其他flag
        if (forceHide === false) {
            //第一層都沒關, 就不處理, 等玩家自行關閉
            if (this.Loader.active) {
                return;
            }

            //資源尚未下載完畢
            if (this.isResourceLoadComplete() === false) {
                return;
            }

            //初始化封包尚未完成
            if (this.isInitMessageComplete === false) {
                return;
            }
        }


        //避免2次關閉
        if (this.isHideLoading) {
            return;
        }
        this.isHideLoading = true;

        TimeoutManager.getInstance().remove(BaseConst.TIMEOUT_LOADING.key);

        this.widthBg.active = false;

        this.Loader.active = false;

        this.FakeLoad.active = false;

        this.scheduleOnce(() => {
            if (sys.localStorage.getItem('teach') != "true") {
                // find("Canvas/Teacher").active = true;
                // find("Canvas/Teacher/VideoPlayer").getComponent(VideoPlayer).play();
            }
        }, 0.1);
    }

    /**
     * 資源是否讀取完成
     * @returns 
     */
    private isResourceLoadComplete(): boolean {
        return BaseDataManager.getInstance().yieldCount == 0 && BaseDataManager.getInstance().yieldLoad == true;
    }
}
