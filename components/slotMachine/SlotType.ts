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
    beginTime: number = 1;
    /**循環時間 */
    loopTime: number = 10;
    /**結尾時間 */
    endTime: number = 1;
    /**畫面列數 */
    viewRow: number = 3;
    /**保留列數 */
    keepRow: number = 2;
    /**至少滾動N秒 */
    spinTime: number = 10;
    /**方向 */
    direction: number = 1;
    /**掉落時間 */
    dropTime: number = 0.1;
}

export enum SymbolState {
    Normal = 0,
    Blur = 1
}