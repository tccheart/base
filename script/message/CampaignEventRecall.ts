import { IReceiveMessage } from "../socket/SocketManager";

/**
 * 通知玩家觸發的活動內容
 */
export class CampaignEventRecall implements IReceiveMessage {
    msgid: s5g.game.proto.EMSGID = s5g.game.proto.EMSGID.eCampaignEventRecall;

    public decode(uint8: Uint8Array): void {
        const message = s5g.game.proto.CampaignEventRecall.decode(uint8);
        message.campaign_id
        message.campaign_status
        message.campaign_type
    }
}