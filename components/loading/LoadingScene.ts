import { _decorator, Component, director, EventKeyboard, game, input, Input, instantiate, KeyCode, Label, macro, Mask, Node, Prefab, screen, Sprite, SpriteFrame, sys, UITransform, View } from 'cc';
import { BaseConst } from '../../script/constant/BaseConst';
import { BaseDataManager } from '../../script/main/BaseDataManager';
import { BaseEvent } from '../../script/main/BaseEvent';
import { BundleLoader } from '../../script/main/BundleLoader';
import { APIManager } from '../../script/utils/APIManager';
import { ErrorCode, ErrorManager } from '../../script/utils/ErrorManager';
import { TimeoutManager } from '../../script/utils/TimeoutManager';
import { logger } from '../../script/utils/Utils';
import { Notice } from '../notice/Notice';
import { BaseStartButton } from './BaseStartButton';

const { ccclass, property } = _decorator;
@ccclass('LoadingScene')
export class LoadingScene extends Component {

    @property({ type: SpriteFrame, tooltip: "遊戲滿版背景" })
    public bgDesktop: SpriteFrame = null;

    @property({ type: SpriteFrame, tooltip: "遊戲模糊底圖" })
    public blurBg: SpriteFrame = null;

    @property({ type: Prefab, tooltip: "開始按鈕Prefab" })
    public btnPrefab: Prefab = null;

    private loadMaskDown: Node = null;
    private loadMaskUp: Node = null;
    private loadNum: Node = null;
    private loadText: Node = null;

    /**第一層讀取(%數) */
    private Loader: Node = null;

    /**開始遊戲按鈕(就算沒讀取完成也允許點擊) */
    private startBtn: BaseStartButton = null;
    private BtnMask: Node = null;
    private BtnMask_r: Node = null;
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

    /**遊戲資源是否讀取完成 */
    private isInitResourceComplete: boolean = false;
    /**初始化封包是否完成 */
    private isInitMessageComplete: boolean = false;

    /**loading是否已關閉 */
    private isHideLoading: boolean = false;

    /**DEMO */
    private demoConfig: any = {
        "sch": "试玩",
        "tai": "สาธิต",
        "eng": "Demo",
    };
    private demoLabel: Label;

    /**
     * 
     */
    async onLoad() {

        //尝试使当前屏幕进入全屏模式，很多浏览器不允许程序触发这样的行为，必须在一个用户交互回调中才会生效。 如果进入全屏失败，会在下一次用户发生交互时，再次尝试进入全屏。
        if (sys.isMobile == true && sys.os != sys.OS.IOS && screen.fullScreen() == false) {
            screen.autoFullScreen(null, null);
        }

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

        this.BtnMask = this.node.getChildByPath("Loader/StartGame");
        this.BtnMask_r = this.node.getChildByPath("Loader/StartGame/StartGame_r/");

        this.startBtn = instantiate(this.btnPrefab).getComponent(BaseStartButton);
        this.BtnMask_r.getChildByName("Node").addChild(this.startBtn.node);
        this.startBtn.setEnabled(false);
        BaseEvent.clickStart.on(this.onClickStartGame, this);

        this.loadNum = this.node.getChildByPath("Loader/StartBefore/BarNum");
        this.loadNum.getComponent(Label).string = "1%";

        this.loadText = this.node.getChildByPath("Loader/StartBefore/LoadingText");
        this.FakeLoad = this.node.getChildByPath("FakeLoad");
        this.FakeLoad.getComponent(Sprite).spriteFrame = this.blurBg;

        this.widthBg = this.node.getChildByPath("WidthBg");
        this.widthBg.getComponent(Sprite).spriteFrame = this.bgDesktop;

        //logo先關, 等確定能開再開啟
        this.node.getChildByPath('FakeLoad/S5GLoading').active = false;
        this.node.getChildByPath('Loader/AdBg').active = false;
        this.node.getChildByPath('Loader/StartBefore').active = false;

        this.demoLabel = this.node.getChildByName('DemoLabel').getComponent(Label);
        this.demoLabel.node.active = false;

        //監聽強制關閉loading
        BaseEvent.initMessageComplete.on(() => {
            this.isInitMessageComplete = true;
            //如果是狀態回復要強制關閉loading, 直接設定對應flag
            this.tryHideLoading(BaseDataManager.getInstance().recoverData !== null);
        }, this);

        //監聽遊戲資源讀取完成通知
        BaseEvent.initResourceComplete.on(() => {
            this.isInitResourceComplete = true;
            this.openStartBtn();
            this.tryHideLoading();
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

        //逾時跳錯
        TimeoutManager.getInstance().register(BaseConst.TIMEOUT_LOADING.key, BaseConst.TIMEOUT_LOADING.seconds, () => {
            ErrorManager.getInstance().showError(ErrorCode.Timeout);
        });

        logger("[LoadingScene] bundle 讀取完成!");

        let dir: string = BaseDataManager.getInstance().urlParam.lang + '/' + BaseConst.DIR_LOADING;
        BundleLoader.onLoaded(BaseConst.BUNDLE_BASE_LANGUAGE, dir, (langRes: any) => {
            let bannerIdx = Math.floor(Math.random() * 5);
            this.node.getChildByPath("Loader/StartBefore/Banner").getComponent(Sprite).spriteFrame = langRes[`loading_banner_0${bannerIdx}`]

            this.node.getChildByPath("Loader/StartBefore/LoadingText").getComponent(Sprite).spriteFrame = langRes['loading_text'];
            this.node.getChildByPath("Loader/StartBefore/LoadingText").getComponent(UITransform).setAnchorPoint(1, 0.5);
            this.node.getChildByPath("Loader/StartBefore/LoadingText").setPosition(10, -433);
        })
        BundleLoader.onLoaded(BaseConst.BUNDLE_LANGUAGE, dir, (langRes: any) => {
            this.node.getChildByPath("Loader/LoadBg").getComponent(Sprite).spriteFrame = langRes['loading_bg_01'];
        })

        //await等待資源讀取完成再跑後續流程 ==================================================
        const baseLoadingLoader = new BundleLoader();
        baseLoadingLoader.add(BaseConst.BUNDLE_BASE_LANGUAGE, BaseDataManager.getInstance().urlParam.lang + '/' + BaseConst.DIR_LOADING, SpriteFrame);
        await baseLoadingLoader.load(true);

        const gameLoadingLoader = new BundleLoader();
        gameLoadingLoader.add(BaseConst.BUNDLE_LANGUAGE, BaseDataManager.getInstance().urlParam.lang + '/' + BaseConst.DIR_LOADING, SpriteFrame);
        await gameLoadingLoader.load(true);

        //不走API版本
        if (BaseDataManager.getInstance().useAPI === false) {
            this.loadGame();
            return;
        }
        //API版本
        else {
            (function () {
                var param = {};
                window.location.search.replace(/([^?=&]+)(=([^&]*))?/g, (a, b, e, d) => {
                    param[b] = d//存到map
                    return a;// Return the original string
                });
                (function (a) {
                    var b = document.createElement("script");
                    b.src = a;
                    b.async = !0;
                    document.getElementsByTagName("head")[0].appendChild(b)
                }
                )(function () {
                    var a = param.hasOwnProperty("origin") ? decodeURIComponent(param['origin']) : "";
                    return "" == a ? location.protocol + "//" + location.hostname : a
                }() + "/Scripts/api-bootstrap.min.js")
            }
            )();
            //不斷嘗試, 直到window.hostInitialize被掛上
            this.tryLoadAPI();
        }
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
        //是否使用logo
        let useLogo: boolean = APIManager.getInstance().getLoadingLogoEnabled();
        this.node.getChildByPath('FakeLoad/S5GLoading').active = true;
        this.node.getChildByPath('Loader/AdBg').active = true;
        this.node.getChildByPath('Loader/StartBefore').active = true;

        this.node.getChildByPath('FakeLoad/S5GLoading/TxtLoading').active = !useLogo;
        this.node.getChildByPath('FakeLoad/S5GLoading/LogoLoading').active = useLogo;
        this.node.getChildByPath('Loader/AdBg/TxtBg').active = !useLogo;
        this.node.getChildByPath('Loader/AdBg/LogoBg').active = useLogo;
        this.node.getChildByPath('Loader/StartBefore/LoadingBar').setPosition(-360, useLogo ? 0 : -50);
        this.node.getChildByPath('GameHistory/S5GLoading/TxtLoading').active = !useLogo;
        this.node.getChildByPath('GameHistory/S5GLoading/LogoLoading').active = useLogo;

        //是否DEMO
        this.demoLabel.node.active = BaseDataManager.getInstance().isDemoMode();
        this.demoLabel.string = this.demoConfig[BaseDataManager.getInstance().urlParam.lang] || "DEMO";

        this.schedule(this.updateFakeLoad);

        let scene = "main";
        //預載scene資源
        director.preloadScene(scene, this.onPreloadProgress.bind(this), () => {
            logger("[LoadingScene] preloadScene 完成!");
        });

        //轉換scene
        director.loadScene(scene, () => {
            logger("[LoadingScene] loadScene 完成!");
        });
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

        //通知開始遊戲
        BaseEvent.showStartBtn.emit();

        this.BtnMaskWake = true;
    }

    // ope side = 12px
    update(deltaTime: number) {
        if (this.BtnMaskWake == true) {
            this.BtnMaskPos = this.BtnMaskPos + 360 * (deltaTime / 1.2);
            if (this.BtnMaskPos >= 360) {
                this.BtnMaskPos = 360;
                this.BtnMaskWake = false;
                this.BtnMask.getComponent(Mask).enabled = false;
                this.BtnMask_r.getComponent(Mask).enabled = false;
                this.startBtn.setEnabled(true);
            }
            this.BtnMask.setPosition((235 - this.BtnMaskPos), -398 + 12 * ((Math.floor(this.BtnMaskPos / 12) % 2)));
            this.BtnMask_r.setPosition((235 - this.BtnMaskPos) * (-2), 12 * ((Math.floor(this.BtnMaskPos / 12) % 2)) * (-2));
            this.startBtn.node.setPosition((235 - this.BtnMaskPos), 12 * ((Math.floor(this.BtnMaskPos / 12) % 2)));
        }
    }

    /**
     * 點擊開始遊戲(若資源尚未讀取完成只能先開第一層讀取畫面)
     */
    private onClickStartGame() {
        //關閉第一層讀取畫面
        this.Loader.active = false;

        this.tryHideLoading();
    }

    /**
     * 嘗試關閉第二層讀取畫面(資源完成 & 封包完成)
     * 狀態回復要強制關閉loading
     */
    private tryHideLoading(forceHide: boolean = false): void {

        //資源和封包都好了就要移除Timeout
        if (this.isInitResourceComplete && this.isInitMessageComplete) {
            TimeoutManager.getInstance().remove(BaseConst.TIMEOUT_LOADING.key);
        }

        //非強制關閉裁判斷其他flag
        if (forceHide === false) {
            //第一層都沒關, 就不處理, 等玩家自行關閉
            if (this.Loader.active) {
                return;
            }

            //資源尚未下載完畢
            if (this.isInitResourceComplete === false) {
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

        this.widthBg.active = false;

        this.Loader.active = false;

        this.FakeLoad.active = false;

        BaseEvent.clickStart.off(this);

        //進入遊戲隱藏版本號
        this.GameVersion.active = false;

        BaseEvent.startGame.emit();
    }
}
