//ts
import { _decorator, Component, dynamicAtlasManager, macro } from 'cc';
import { KeyboardManager } from "../keyboard/KeyboardManager";
import { SocketEvent } from "../socket/SocketEvent";
import { SocketManager } from "../socket/SocketManager";
import { TaskManager } from "../tasks/TaskManager";
import { ErrorCode, ErrorManager } from '../utils/ErrorManager';
import { logger } from "../utils/Utils";
import { BaseDataManager } from "./BaseDataManager";
const { ccclass, property } = _decorator;
/**
 * 共用遊戲主程式
 */
@ccclass('GameMain')
export class GameMain extends Component {

    /**
     * 
     */
    onLoad() {
        //在一開始就帶入
        BaseDataManager.getInstance().init(window['GlobalConfig']);

        //不明的全域設定
        this.globalSetting();

        //keyboard
        KeyboardManager.getInstance().initialize();

        //Socket
        SocketEvent.open.on(this.onOpen, this);
        SocketEvent.close.on(this.onClose, this);

        //呼叫子類別onLoad
        this.childOnLoad();

        BaseDataManager.getInstance().startLoadLanguage();

        //開始連線
        SocketManager.getInstance().connect(BaseDataManager.getInstance().getSocketUrl());
    }

    private globalSetting(): void {
        macro.CLEANUP_IMAGE_CACHE = false;
        dynamicAtlasManager.enabled = true;
        dynamicAtlasManager.maxFrameSize = 512;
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
