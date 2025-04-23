import { _decorator, Button, Component, Label, Node, sys, WebView } from 'cc';
import { Notice } from 'db://assets/base/components/notice/Notice';
import { SettingsPage2 } from 'db://assets/base/components/settingsPage/SettingsPage2';
import { AudioKey } from 'db://assets/base/script/audio/AudioKey';
import { AudioManager } from 'db://assets/base/script/audio/AudioManager';
import { BaseDataManager } from 'db://assets/base/script/main/BaseDataManager';
import { APIManager } from 'db://assets/base/script/utils/APIManager';
import { XEvent } from 'db://assets/base/script/utils/XEvent';
const { ccclass, property } = _decorator;

@ccclass('GameHelpWebView')
export class GameHelpWebView extends Component {

    public static show: XEvent = new XEvent();

    private webViewNode: Node = null;
    private webview: WebView;

    onLoad() {

        let version = this.node.getChildByName("Version");
        version.getComponent(Label).string = APIManager.getInstance().getVersion();
        version.active = sys.isMobile;

        let btn = this.node.getChildByPath("Button");

        //點擊關閉
        btn.on(Button.EventType.CLICK, () => {

            AudioManager.getInstance().play(AudioKey.BtnClick);
            BaseDataManager.getInstance().isMenuOn = false;
            SettingsPage2.show.emit();

            this.node.active = false;
            this.webview.url = "";
        }, this)

        GameHelpWebView.show.on(this.onShow, this);

        //webview異常要特別關閉
        Notice.showError.once(() => {
            this.node.active = false;
        }, this);

        this.webViewNode = this.node.getChildByPath("WebView");
        // this.webViewNode.setPosition(-1999, -1999);

        // this.webViewNode.getComponent(UITransform).setContentSize(0, 0);

        // 監聽從 webview 發來的訊息
        this.webview = this.webViewNode.getComponent(WebView);
        //下一幀執行
        this.scheduleOnce(() => {
            this.node.active = false;
        }, 0);

        //來自vue要求
        window.addEventListener("message", (e) => {
            let request = JSON.parse(e.data);

            let response = {
                type: 'RESPONSE_DATA',
                messageId: request.messageId,
                timestamp: new Date().getTime(),
                payload: BaseDataManager.getInstance().getData().getGameHelpPayload()
            };
            document.getElementsByTagName("iframe")[1]['contentWindow'].postMessage(`${JSON.stringify(response)}`, '*');
        })

    }

    /**
     * 開啟GameHelp
     */
    public onShow(): void {
        this.node.active = true;
        //讀取完成
        this.webViewNode.once(WebView.EventType.LOADED, () => {

            this.webViewNode.setPosition(0, 95);

            // this.injectCommunicationHandlers();

        }, this);

        this.webview.url = APIManager.getInstance().getGameHelpUrl();

    }


}

