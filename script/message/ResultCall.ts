import { BaseConst } from "db://assets/base/script/constant/BaseConst";
import { ErrorCode, ErrorManager } from "db://assets/base/script/utils/ErrorManager";
import { TimeoutManager } from "db://assets/base/script/utils/TimeoutManager";
import { BaseDataManager } from "../main/BaseDataManager";
import { ISendMessage } from "../socket/SocketManager";

/**
 * 要求Spin結果
 */
export class ResultCall implements ISendMessage {
    msgid: s5g.game.proto.EMSGID = s5g.game.proto.EMSGID.eResultCall;

    public encode(): Uint8Array {

        TimeoutManager.getInstance().register(BaseConst.TIMEOUT_RESULT_RECALL.key, BaseConst.TIMEOUT_RESULT_RECALL.seconds, () => {
            ErrorManager.getInstance().showError(ErrorCode.SpinningTImeOut);
        });

        let msg: s5g.game.proto.ResultCall = new s5g.game.proto.ResultCall();
        msg.msgid = this.msgid;
        msg.token = BaseDataManager.getInstance().urlParam.accessToken;
        msg.module_id = BaseDataManager.getInstance().curModuleID;
        msg.bet = BaseDataManager.getInstance().bet.getBetIdx();
        msg.line = BaseDataManager.getInstance().bet.getLineIdx();
        msg.rate = BaseDataManager.getInstance().bet.getRateIdx();
        msg.orientation = 1;
        msg.module_command = [];
        if (BaseDataManager.getInstance().curModuleID == "BS") {
            let betCmd: s5g.math.proto.SetMultiBetCommand = new s5g.math.proto.SetMultiBetCommand();
            betCmd.id = s5g.math.proto.ModuleCommandID.kSetMultiBet;
            betCmd.MultiBetList = [BaseDataManager.getInstance().getPlayerAction(), 60];
            let betCmdUint8 = s5g.math.proto.SetMultiBetCommand.encode(betCmd).finish();
            msg.module_command.push(betCmdUint8);
        }

        let SpinType = BaseDataManager.getInstance().buyFs ? 0 : 255;
        let spinCmd: s5g.math.proto.SpinIndexCommand = new s5g.math.proto.SpinIndexCommand();
        spinCmd.id = s5g.math.proto.ModuleCommandID.kSpinIndex;
        spinCmd.spin_idx = SpinType;
        let spinCmdUint8 = s5g.math.proto.SpinIndexCommand.encode(spinCmd).finish();
        msg.module_command.push(spinCmdUint8);

        //BaseDataManager.getInstance().resultCall==================================
        {
            BaseDataManager.getInstance().buyFs = false;
            //TODO:狀態回復
            /*
            {
                if (BaseDataManager.getInstance().curState == s5g.game.proto.ESTATEID.K_FEATURE_SPIN && this.ServerRecoverData != null && this.ServerRecoverData != undefined) {
                    FSUI.show.emit();
                    InfoComponent.moveToDown.emit();
                    find("Canvas/BaseGame/Layer/Animation/Shake_Banner/Node/BannerController/BannerBg").getComponent(Sprite).spriteFrame = this.Banner[1];

                    BaseDataManager.ProtoData.FillWinData(BaseDataManager.getInstance().getWinData(), this.ServerRecoverData.bonus_result_group[0].slot_result);
                    this.scheduleOnce(() => {
                        this.NetReceiveResult();
                    }, 0.1);
                }
                else {
                    SocketManager.getInstance().sendMessage(s5g.game.proto.EMSGID.eResultCall);
                    BaseDataManager.getInstance().buyFs = false;
                }
            }
            */
        }

        return s5g.game.proto.ResultCall.encode(msg).finish();
    }
}