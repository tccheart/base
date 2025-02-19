import { KeyCode } from "cc";
import { ModuleID } from "../types/BaseType";
import { XEvent, XEvent1, XEvent2 } from "../utils/XEvent";

/**
 * 共用遊戲事件
 */
export class BaseEvent {

    /**開啟"開始遊戲"按鈕 */
    public static showStartBtn: XEvent = new XEvent();

    public static langResComplete: XEvent1<any> = new XEvent1();

    public static loadBundleDirComplete: XEvent2<string, any> = new XEvent2();

    /**初始化封包完成 */
    public static initMessageComplete: XEvent = new XEvent();

    /**點擊SPIN */
    public static clickSpin: XEvent1<boolean> = new XEvent1();

    /**購買功能 */
    public static buyFeature: XEvent = new XEvent();


    /**刷新獲得 */
    public static refreshWin: XEvent1<number> = new XEvent1<number>();
    /**刷新額度 */
    public static refreshCredit: XEvent1<number> = new XEvent1<number>();
    /**刷新額度 */
    public static refreshBet: XEvent1<number> = new XEvent1<number>();

    /**切換場景 */
    public static changeScene: XEvent1<ModuleID> = new XEvent1();

    /**按下鍵盤 */
    public static keyDown: XEvent1<KeyCode> = new XEvent1<KeyCode>();
}