import { Prefab, RealCurve } from "cc";

/**
 * 軸參數
 */
export class SlotReelConfig {
    /**Symbol */
    symbolPrefab: Prefab;
    /**曲線 */
    beginCurve: RealCurve;
    endCurve: RealCurve;
    /**啟動時間 */
    beginSpeed: number = 1;
    /**循環時間 */
    loopSpeed: number = 10;
    /**結尾時間 */
    endSpeed: number = 1;
    /**畫面列數 */
    viewRow: number = 3;
    /**保留列數 */
    keepRow: number = 2;
    /**停止格數 */
    stopCount: number = 10;
    /**方向 */
    direction: number = 1;
}