import { FreeSpinBonus } from "../../components/campaign/FreeSpinBonus";
import { FreeSpinInfoBtn } from "../../components/campaign/FreeSpinInfoBtn";
import { BaseDataManager } from "../main/BaseDataManager";
import { BaseEvent } from "../main/BaseEvent";
import { SocketManager } from "../socket/SocketManager";

/**
 * 活動管理
 */
export class PromoManager {
    private static instance: PromoManager;

    /**進行中活動清單 */
    public campaign_list: string[] = [];
    /**要通知活動清單 */
    public notifiable_campaign_list: s5g.game.proto.INotifiableCampaignInfo[] = [];
    /**目前活動ID */
    public curCampaignID: string = '';
    /**剩餘次數 */
    public curCampaignRemainCount: number = 0;

    /**是否正在顯示webview */
    public isWebViewOpen: boolean = false;

    public static getInstance(): PromoManager {
        if (!PromoManager.instance) {
            PromoManager.instance = new PromoManager();
        }
        return PromoManager.instance;
    }

    /**
     * 檢查是否要轉導遊戲
     */
    public checkRedirect(): void {
        //非當前遊戲, 跳出提示訊息, 並重新導向遊戲
        let curCampaign = this.notifiable_campaign_list[0];
        if (curCampaign && curCampaign.redirect_game_id && curCampaign.redirect_game_id !== BaseDataManager.getInstance().gameID) {
            FreeSpinBonus.clickPlayNow.once(() => {
                window.location.replace(window.location.href.replace(BaseDataManager.getInstance().gameID, curCampaign.redirect_game_id));
            }, this);
            BaseDataManager.getInstance().isMenuOn = true;
            this.isWebViewOpen = true;
            FreeSpinBonus.showReminder.emit(curCampaign.campaign_id, curCampaign.redirect_game_id);
        }
    }

    /**
     * 遊戲開始
     */
    public checkInfoBtn(): void {

        if (this.hasCampaign() === false) {
            return;
        }

        //顯示活動資訊按鈕
        FreeSpinInfoBtn.show.emit();
        FreeSpinInfoBtn.clickInfo.on(() => {
            BaseDataManager.getInstance().isMenuOn = true;
            this.isWebViewOpen = true;
            FreeSpinBonus.showInfo.emit();

            FreeSpinBonus.clickClose.once(() => {
                this.hideFreeSpinBonus();
            }, this);

        }, this);
    }

    public reset(): void {
        this.curCampaignID = '';
        this.curCampaignRemainCount = 0;
        BaseDataManager.getInstance().bet.setPromoRate(-1);
    }

    /**
     * 活動回應
     * @param campaign_id 活動ID
     * @param campaign_type 活動狀態
     * @param campaign_status 活動類型
     * @param remain_count 活動剩餘次數
     */
    public responseCampaign(campaign_id: string, campaign_type: number, campaign_status: number, remain_count: number, bet_rate: number): void {

        //送出免費轉Spin
        this.curCampaignRemainCount = remain_count;
        this.curCampaignID = campaign_id;
        BaseDataManager.getInstance().bet.setPromoRate(bet_rate);
        //送出Spin
        BaseEvent.clickSpin.emit(false);
    }

    /**
     * 刷新當前活動狀態
     * @param campaignData 
     */
    public updateResultCallCampaign(campaignData: s5g.game.proto.ICampaignData): void {
        this.curCampaignRemainCount = campaignData.fsb_remaining_count;
    }

    /**
     * 刷新當前活動狀態
     * @param campaignData 
     */
    public updateCampaignEvent(campaign_id: string, campaign_type: number, campaign_status: number): void {

        //正在開啟就刷新資訊
        if (this.isWebViewOpen) {
            FreeSpinBonus.update.emit(campaign_id);
        }
        //放到通知清單, 如果待機狀態就直接跳, 否則等回待機再跳
        else {
            this.notifiable_campaign_list.push({ campaign_id: campaign_id });

            if (BaseDataManager.getInstance().isIdle() === true) {
                this.checkReminder();
            }
        }
    }

    /**
     * 通知玩家獲得贏分
     * @param campaign_id 
     * @param campaign_type 
     * @param total_win 
     */
    public notifyWin(campaign_id: string, campaign_type: number, total_win: number): void {
        //目前也是走提示流程
        this.updateCampaignEvent(campaign_id, campaign_type, -1);
    }

    /**
     * 檢查是否需要主動提示
     */
    public checkReminder(): void {
        console.log("檢查reminder:" + JSON.stringify(this.notifiable_campaign_list));

        if (this.notifiable_campaign_list.length > 0) {
            let curCampaign = this.notifiable_campaign_list.shift();
            BaseDataManager.getInstance().isMenuOn = true;
            this.isWebViewOpen = true;
            FreeSpinBonus.showReminder.emit(curCampaign.campaign_id, '');
            //開啟reminder後, 只有可能"關閉"或"開始Spin"
            FreeSpinBonus.clickClose.once(() => {
                this.hideFreeSpinBonus();

                this.checkReminder();
            }, this);
            FreeSpinBonus.clickPlayNow.once(() => {
                this.hideFreeSpinBonus();

                SocketManager.getInstance().sendMessage(s5g.game.proto.EMSGID.eCampaignCall, curCampaign.campaign_id);
            }, this);
        }
    }

    /**
     * 顯示活動結算
     */
    public showSettle(): void {
        BaseDataManager.getInstance().isMenuOn = true;
        this.isWebViewOpen = true;
        FreeSpinBonus.showReminder.emit(PromoManager.getInstance().curCampaignID, '');
        //開啟reminder後, 只有可能"關閉"或"開始Spin"
        FreeSpinBonus.clickClose.once(() => {
            this.hideFreeSpinBonus();
        }, this);
    }

    private hideFreeSpinBonus(): void {
        FreeSpinBonus.clickPlayNow.off(this);
        FreeSpinBonus.clickClose.off(this);

        BaseDataManager.getInstance().isMenuOn = false;
        this.isWebViewOpen = false;
        FreeSpinBonus.hide.emit();
    }

    public hasCampaign(): boolean {
        return this.campaign_list.length > 0;
    }

    public isFreeSpin(): boolean {
        return this.curCampaignID !== "";
    }

    public hasNotifyCampaign(): boolean {
        return this.notifiable_campaign_list.length > 0;
    }
}