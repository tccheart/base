import { FreeSpinBonus } from "../../components/campaign/FreeSpinBonus";
import { BaseDataManager } from "../main/BaseDataManager";
import { IReceiveMessage } from "../socket/SocketManager";

/**
 * 通知目前活動的相關資訊
 */
export class CampaignInfoNotify implements IReceiveMessage {
    msgid: campaign.proto.EMSGID = campaign.proto.EMSGID.eCampaignInfoNotify;

    public decode(uint8: Uint8Array): void {
        const message = campaign.proto.CampaignInfoNotify.decode(uint8);
        message.campaign_list
        message.notifiable_campaign_list

        let curCampaign = message.notifiable_campaign_list[0];
        //非當前遊戲, 跳出提示訊息, 並重新導向遊戲
        if (curCampaign && curCampaign.redirect_game_id !== BaseDataManager.getInstance().gameID) {
            FreeSpinBonus.showReminder.emit(curCampaign.redirect_game_id);
        }
    }
}