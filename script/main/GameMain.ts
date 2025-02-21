//ts
import { _decorator, Component, dynamicAtlasManager, macro, SpriteFrame } from 'cc';
import { BaseConst } from '../constant/BaseConst';
import { KeyboardManager } from "../keyboard/KeyboardManager";
import { SocketEvent } from "../socket/SocketEvent";
import { SocketManager } from "../socket/SocketManager";
import { TaskManager } from "../tasks/TaskManager";
import { ErrorCode, ErrorManager } from '../utils/ErrorManager';
import { UIManager } from '../utils/UIManager';
import { BaseDataManager } from "./BaseDataManager";
import { BaseEvent } from './BaseEvent';
import { BundleLoader } from './BundleLoader';
const { ccclass, property } = _decorator;
/**
 * 共用遊戲主程式
 */
@ccclass('GameMain')
export class GameMain extends Component {

    private languageLader: BundleLoader;

    /**
     * 
     */
    async onLoad() {
        //不明的全域設定 ======================================================
        macro.CLEANUP_IMAGE_CACHE = false;
        dynamicAtlasManager.enabled = true;
        dynamicAtlasManager.maxFrameSize = 512;

        //keyboard ======================================================
        KeyboardManager.getInstance().initialize();

        //需要注意各UI onLoad時機
        UIManager.getInstance().initialize();

        //定義BundleLoader並且讓子類別添加完畢一起讀取
        this.languageLader = new BundleLoader();

        let lang: string = BaseDataManager.getInstance().urlParam.lang;
        this.loadLanguage(BaseConst.BUNDLE_BASE_LANGUAGE, `${lang}/ui3.0`, SpriteFrame);
        this.loadLanguage(BaseConst.BUNDLE_BASE_CURRENCY, "", SpriteFrame);

        this.childOnLoad();

        //Socket
        SocketEvent.open.on(this.onOpen, this);
        SocketEvent.close.on(this.onClose, this);
        SocketManager.getInstance().connect(BaseDataManager.getInstance().getSocketUrl());

        await this.languageLader.load(true);

        //讀取完成後通知LoadingScene可以關閉
        BaseEvent.initResourceComplete.emit();
    }

    // component ===========================================================================
    // component ===========================================================================
    // component ===========================================================================

    update(deltaTime: number) {
        TaskManager.getInstance().update(deltaTime);
    }

    // socket ===========================================================================
    // socket ===========================================================================
    // socket ===========================================================================

    /**
     * 開啟連線
     */
    private onOpen(): void {
        //連線完成自動登入
        SocketManager.getInstance().sendMessage(s5g.game.proto.EMSGID.eLoginCall);
    }

    /**
     * 斷線
     */
    private onClose(): void {
        ErrorManager.getInstance().showError(ErrorCode.NetDisconnect);
    }

    protected loadLanguage(bundle: string, dir: string, type: any): void {
        this.languageLader.add(bundle, dir, type);
    }

    // override ===========================================================================
    // override ===========================================================================
    // override ===========================================================================
    /**
     * 遊戲初始設定
     */
    protected childOnLoad(): void {
        //override
    }
}
