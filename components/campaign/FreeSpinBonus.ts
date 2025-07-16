import { _decorator, Button, Component, Node, WebView } from 'cc';
import { Notice } from 'db://assets/base/components/notice/Notice';
import { AudioKey } from 'db://assets/base/script/audio/AudioKey';
import { AudioManager } from 'db://assets/base/script/audio/AudioManager';
import { BaseDataManager } from 'db://assets/base/script/main/BaseDataManager';
import { APIManager } from 'db://assets/base/script/utils/APIManager';
import { XEvent, XEvent1 } from 'db://assets/base/script/utils/XEvent';
import { FreeSpinInfoBtn } from './FreeSpinInfoBtn';
const { ccclass, property } = _decorator;

/**
 * 免費旋轉次數活動
 */
@ccclass('FreeSpinBonus')
export class FreeSpinBonus extends Component {

    /**顯示提醒訊息(campaignID) */
    public static showReminder: XEvent1<string> = new XEvent1();
    /**顯示活動資訊 */
    public static showInfo: XEvent = new XEvent();
    /**關閉活動資訊 */
    public static hide: XEvent = new XEvent();
    /**點擊開始遊戲 */
    public static clickPlayNow: XEvent = new XEvent();
    /**點擊關閉 */
    public static clickClose: XEvent = new XEvent();
    /**點擊繼續遊戲 */
    public static clickContinue: XEvent = new XEvent();

    /** webView實體 */
    private webView: WebView;

    /** 載入WebView讀取畫面 */
    private loading: Node = null;

    /**活動ID */
    private campaignID: string;

    /**
     * 
     */
    onLoad() {
        //決定用哪種S5GLoading
        this.loading = this.node.getChildByName("S5GLoading");
        let useLogo: boolean = APIManager.getInstance().getLoadingLogoEnabled();
        this.loading.getChildByPath('TxtLoading').active = !useLogo;
        this.loading.getChildByPath('LogoLoading').active = useLogo;

        //點擊關閉按鈕
        let btn = this.node.getChildByPath("Button");
        btn.on(Button.EventType.CLICK, () => {
            AudioManager.getInstance().play(AudioKey.BtnClick);
            this.onHide();
        }, this)

        FreeSpinBonus.showReminder.on(this.onShowReminder, this);
        FreeSpinBonus.showInfo.on(this.onShowInfo, this);

        //異常要特別關閉webview
        Notice.showError.once(this.onHide, this);

        // 監聽從 webview 發來的訊息
        this.webView = this.node.getChildByPath("WebView").getComponent(WebView);

        //來自vue要求
        window.addEventListener("message", this.webViewMessageHandler.bind(this));

        FreeSpinBonus.hide.on(this.onHide, this);

        //下一幀執行
        this.scheduleOnce(() => {
            this.node.active = false;
        }, 0);

        //開啟Info
        FreeSpinInfoBtn.clickInfo.on(() => {
            this.onShowInfo();
        }, this);
    }

    /**
     * WebView資料處理
     * @param e 
     */
    private webViewMessageHandler(e): void {
        let webViewData;
        try {
            webViewData = JSON.parse(e.data);
        }
        catch (error) {
            //無法解析json
            return;
        }

        if (!webViewData) {
            return;
        }

        this.loading.active = false;

        //取得活動相關數值
        if (webViewData.type === Web2Game.GET_PROMO_VALUE) {
            let response = {
                type: Game2Web.RESPONSE_DATA,
                messageId: webViewData.messageId,
                timestamp: new Date().getTime(),
                payload: {
                    campaign_id: this.campaignID,
                    operator_id: BaseDataManager.getInstance().operatorID,
                    member_id: BaseDataManager.getInstance().memberID,
                    game_id: BaseDataManager.getInstance().gameID,
                }
            };
            document.getElementsByTagName("iframe")[1]['contentWindow'].postMessage(`${JSON.stringify(response)}`, '*');
        }
        //webView 向遊戲告知繼續進行遊戲 (關閉活動 webView)
        else if (webViewData.type === Web2Game.CONTINUE_GAME) {
            FreeSpinBonus.clickContinue.emit();
            this.onHide();
        }
        //webView 向遊戲告知執行活動的免費旋轉 (關閉活動 webView，觸發免費旋轉)
        else if (webViewData.type === Web2Game.PROMO_FREE_SPIN) {
            // FreeSpinBonus.clickPlayNow.emit();
            window.location.replace(window.location.href.replace(BaseDataManager.getInstance().gameID, 'S5G-H5-99956'));
        }
    }

    /**
     * 開啟
     */
    private onShowReminder(campaignID: string): void {
        this.campaignID = campaignID;
        this.onShowUrl(APIManager.getInstance().getPromoUrl());
    }

    /**
     * 開啟
     */
    private onShowInfo(): void {
        this.onShowUrl(APIManager.getInstance().getPromoUrl());
    }

    private onShowUrl(url: string): void {
        this.node.active = true;
        this.loading.active = true;

        this.webView.url = url;
    }

    /**
     * 關閉
     */
    private onHide(): void {
        BaseDataManager.getInstance().isMenuOn = false;
        this.node.active = false;
        this.webView.url = "";
    }
}

enum Web2Game {
    /**取得活動相關數值 */
    GET_PROMO_VALUE = 'GET_PROMO_VALUE',
    /**webView 向遊戲告知繼續進行遊戲 (關閉活動 webView) */
    CONTINUE_GAME = 'CONTINUE_GAME',
    /**webView 向遊戲告知執行活動的免費旋轉 (關閉活動 webView，觸發免費旋轉) */
    PROMO_FREE_SPIN = 'PROMO_FREE_SPIN',
}

enum Game2Web {
    /**遊戲回傳資料給 webView 時，傳的資料 */
    RESPONSE_DATA = 'RESPONSE_DATA',
}