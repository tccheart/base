import { IReceiveMessage } from "../socket/SocketManager";
import { PromoManager } from "../utils/PromoManager";

/**
 * 通知目前活動的相關資訊
 */
export class CampaignInfoNotify implements IReceiveMessage {
    msgid: s5g.game.proto.EMSGID = s5g.game.proto.EMSGID.eCampaignInfoNotify;

    public decode(uint8: Uint8Array): void {
        const message = s5g.game.proto.CampaignInfoNotify.decode(uint8);
        console.log("SR活動資訊: " + JSON.stringify(message));

        PromoManager.getInstance().campaign_list = message.campaign_list;
        //目前只使用第一個提示
        PromoManager.getInstance().notifiable_campaign_list = message.notifiable_campaign_list.slice(0, 1);

        PromoManager.getInstance().checkRedirect();
    }
}