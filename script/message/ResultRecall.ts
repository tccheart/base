//js
//ts
import { Notice } from "db://assets/base/components/notice/Notice";
import { BaseConst } from "db://assets/base/script/constant/BaseConst";
import { BaseDataManager } from "../main/BaseDataManager";
import { BaseEvent } from "../main/BaseEvent";
import { IReceiveMessage } from "../socket/SocketManager";
import { ModuleID } from "../types/BaseType";
import { ErrorCode, ErrorManager } from "../utils/ErrorManager";
import { TimeoutManager } from "../utils/TimeoutManager";
import { Utils } from "../utils/Utils";

/**
 * Spin結果回傳
 */
export class ResultRecall implements IReceiveMessage {
    msgid: s5g.game.proto.EMSGID = s5g.game.proto.EMSGID.eResultRecall;

    public decode(uint8: Uint8Array): void {

        let message = s5g.game.proto.ResultRecall.decode(uint8);

        //收到回應移除timeout
        TimeoutManager.getInstance().remove(BaseConst.TIMEOUT_RESULT_RECALL.key);
        //要求Spin結果失敗
        message.status_code = s5g.game.proto.Status.Code.kNoEnoughCredit
        if (message.status_code !== s5g.game.proto.Status.Code.kSuccess) {
            if (message.status_code == s5g.game.proto.Status.Code.kNoEnoughCredit) {
                let cent = Utils.convertToLong(message.player_cent);
                BaseDataManager.getInstance().playerCent = cent;
                BaseEvent.refreshCredit.emit(cent);
                BaseEvent.refreshWin.emit(0);

                Notice.showNoBalance.emit();

                BaseDataManager.getInstance().auto.stopAuto();
            }
            // 錯誤
            else {
                ErrorManager.getInstance().showError(ErrorCode.GetResultError);
            }

            BaseEvent.spinResult.emit(false);
            return;
        }


        //是否通過溢位檢查(FS每一轉為0不能用)
        let cent = Utils.convertToLong(message.player_cent);
        if (BaseDataManager.getInstance().TestOverFlow(cent) == true && cent > 0) {
            BaseDataManager.getInstance().playerCent = cent;
            BaseEvent.refreshCredit.emit(BaseDataManager.getInstance().playerCent);
        }

        //儲存資料
        BaseDataManager.getInstance().curModuleID = message.result.module_id as ModuleID;
        BaseDataManager.getInstance().nextModuleID = message.next_module as ModuleID;

        //傳送SPIN結果
        BaseEvent.onResultRecall.emit(message);

        BaseEvent.spinResult.emit(true);
    }
}