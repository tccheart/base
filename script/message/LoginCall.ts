import { BaseDataManager } from "../main/BaseDataManager";
import { ISendMessage } from "../socket/SocketManager";

/**
 * 登入
 */
export class LoginCall implements ISendMessage {
    msgid: s5g.game.proto.EMSGID = s5g.game.proto.EMSGID.eLoginCall;

    public encode(): Uint8Array {
        let msg: s5g.game.proto.ILoginCall = new s5g.game.proto.LoginCall();
        msg.msgid = this.msgid;
        msg.member_id = "guest";
        msg.password = "1234";
        msg.machine_id = "LK00010";
        msg.token = BaseDataManager.getInstance().urlParam.accessToken;
        return s5g.game.proto.LoginCall.encode(msg).finish();
    }
}