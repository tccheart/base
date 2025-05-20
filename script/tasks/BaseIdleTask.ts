import { Notice } from "db://assets/base/components/notice/Notice";
import { SettingsPage1 } from "db://assets/base/components/settingsPage/SettingsPage1";
import { BaseConst } from "db://assets/base/script/constant/BaseConst";
import { TimeoutManager } from "db://assets/base/script/utils/TimeoutManager";
import { AudioManager } from "../../../base/script/audio/AudioManager";
import { BaseDataManager } from "../../../base/script/main/BaseDataManager";
import { BaseEvent } from "../../../base/script/main/BaseEvent";
import { GameTask } from "../../../base/script/tasks/GameTask";
import { AutoPlayMode, ModuleID, SpinButtonState } from "../../../base/script/types/BaseType";
import { InfoBar } from "../../components/infoBar/InfoBar";
import { AudioKey } from "../audio/AudioKey";


/**
 * 共用待機流程
 */
export abstract class BaseIdleTask extends GameTask {

    protected name: string = "IdleTask";

    execute(): void {
        BaseDataManager.getInstance().curModuleID = ModuleID.BS;

        BaseDataManager.getInstance().setState(s5g.game.proto.ESTATEID.K_IDLE);

        SettingsPage1.setSpinState.emit(SpinButtonState.Idle);

        //表示轉動過程被修改, 待機時重新帶入
        if (BaseDataManager.getInstance().getTurboMode() != BaseDataManager.getInstance().tempTurboMode) {
            BaseDataManager.getInstance().setTurboMode(BaseDataManager.getInstance().tempTurboMode);
        }

        //自動轉
        if (BaseDataManager.getInstance().auto.isAutoPlay() == true) {
            if (BaseDataManager.getInstance().auto.mode == AutoPlayMode.num) {
                BaseDataManager.getInstance().auto.num -= 1;
                SettingsPage1.setSpinNum.emit(BaseDataManager.getInstance().auto.num);
            }
            this.onSpin(false);
        }
        //待機狀態
        else {
            this.idleState();
        }
    }

    private idleState(): void {

        InfoBar.setEnabled.emit(true);

        SettingsPage1.lessEnabled.emit(BaseDataManager.getInstance().bet.getLessEnabled());
        SettingsPage1.plusEnabled.emit(BaseDataManager.getInstance().bet.getPlusEnabled());
        SettingsPage1.setEnabled.emit(true);

        BaseEvent.refreshBet.emit(BaseDataManager.getInstance().bet.getCurTotal());
        BaseEvent.buyFeatureVisible.emit(BaseDataManager.getInstance().isFeatureBuyEnabled());
        BaseEvent.buyFeatureEnabled.emit(true);

        BaseEvent.clickSpin.on(() => {
            this.onSpin(false);
        }, this)

        //購買功能
        BaseEvent.buyFeature.on(() => {
            BaseDataManager.getInstance().isMenuOn = false;
            this.onSpin(true);
        }, this);

        //待機過久淡出音樂
        TimeoutManager.getInstance().register(BaseConst.TIMEOUT_IDLE_MUTE.key, BaseConst.TIMEOUT_IDLE_MUTE.seconds, () => {
            AudioManager.getInstance().stop(AudioKey.BsMusic, 1);
        });

        this.childExecute();
    }

    /**
     * 
     * @param buyFs 
     */
    private onSpin(buyFs: boolean): void {

        let curBet = buyFs ? BaseDataManager.getInstance().getCurFeatureBuyTotal() : BaseDataManager.getInstance().bet.getCurTotal();

        BaseEvent.refreshWin.emit(0);

        //下注不足
        if (curBet < BaseDataManager.getInstance().lawMinBet) {
            let multi = BaseDataManager.getInstance().featureBuyMultipleList[0];
            let featureBuyTotal = BaseDataManager.getInstance().bet.getRateAt(0) * BaseDataManager.getInstance().bet.getBetAt(0) * multi;
            if (featureBuyTotal < BaseDataManager.getInstance().lawMinBet) {
                featureBuyTotal = BaseDataManager.getInstance().lawMinBet;
            }
            BaseDataManager.getInstance().auto.stopAuto();
            Notice.showSpinMin.emit(featureBuyTotal, BaseDataManager.getInstance().lawMinBet);
            this.idleState();
        }
        // 餘額不足
        else if (BaseDataManager.getInstance().playerCent < curBet) {
            BaseEvent.refreshCredit.emit(BaseDataManager.getInstance().playerCent);
            BaseDataManager.getInstance().auto.stopAuto();
            Notice.showNoBalance.emit(false);
            this.idleState();
        }
        // 成功SPIN
        else {
            TimeoutManager.getInstance().remove(BaseConst.TIMEOUT_IDLE_MUTE.key);

            BaseDataManager.getInstance().buyFs = buyFs;

            BaseEvent.clickSpin.off(this);
            BaseEvent.buyFeature.off(this);
            this.finish();

            this.childFinish();
        }
    }

    public update(deltaTime: number): void {
        // throw new Error("Method not implemented.");
    }

    protected childExecute(): void {
        //由子類別覆寫, 處理閒置狀態額外需要的動作
    }
    protected childFinish(): void {
        //由子類別覆寫, 自行決定任務完成後要添加什麼Task或執行其他動作
    }
}