import { _decorator, Component, instantiate, Node, tween, UIOpacity, Vec3 } from 'cc';
import { Utils } from '../../script/utils/Utils';
import { BaseSymbol } from './BaseSymbol';
import { SlotReelConfig, SymbolState } from './SlotType';
const { ccclass, property } = _decorator;


/**
 * 老虎機軸元件
 */
@ccclass('SlotReel')
export class SlotReel extends Component {

    /**啟動完成 */
    public static BEGIN_COMPLETE: string = "BEGIN_COMPLETE";
    /**停止完成 */
    public static STOP_COMPLETE: string = "STOP_COMPLETE";
    /**掉落完成 */
    public static DROP_COMPLETE: string = "DROP_COMPLETE";

    /**第一軸走的顆數,後面的軸要停輪時至少要走到相等顆數才能停, 否則有可能後面的軸先停 */
    public static firstReelCount: number = 20;

    /**節點位置 */
    private posList: Node[] = [];

    /**輪帶資料 */
    private strip: number[] = [];
    /**輪帶索引 */
    private currentRng: number = -1;
    private finalRng: number = -1;

    /**輪帶上圖示 */
    private symbolList: BaseSymbol[] = [];

    /**軸索引 */
    public reelIndex: number = -1;

    /**老虎機狀態 */
    private reelState: ReelState = ReelState.IDLE;

    /**是否已要求停止 */
    private requestStop: boolean = false;

    private config: SlotReelConfig;

    /**目前累計秒數 */
    private time = 0;

    /**loop持續時間 */
    private curSpinTime = 0;

    /**
     * 設置輪帶
     * @param strip 
     */
    public setStrip(strip: number[]): void {
        this.strip = strip;
    }

    /**
     * 初始化
     * @param reelIndex 
     * @param config 
     */
    public init(reelIndex: number, config: SlotReelConfig): void {

        this.reelIndex = reelIndex;
        this.config = config;

        //先列出所有位置
        let idx: number = 0;
        let posNode = this.node.getChildByName(`NodePos${idx}`);
        while (posNode != null) {
            posNode.removeAllChildren();
            this.posList.push(posNode);
            let symbol = instantiate(config.symbolPrefab).getComponent(BaseSymbol);
            this.node.addChild(symbol.node);
            symbol.setPosIndex(idx);
            symbol.setGrid({ col: reelIndex, row: idx });
            this.symbolList.push(symbol);
            symbol.node.setPosition(posNode.getPosition(symbol.node.position));
            symbol.node.setScale(posNode.getScale(symbol.node.scale));
            idx++;
            posNode = this.node.getChildByName(`NodePos${idx}`);
        }

        this.setupStripAndRng(JSON.parse('[7,2,6,11,9,11,2,4,10,8,10,11,1,11,10,9,9,3,11,8,11,5,3,1,5,7,10,8,6,11,11,2,5,3,3,3,1,5,6,11,3,8,7,11,2,6,10,11,9,10,11,7,6,5,3,10,9,5,11,8,11,10,9,6,11,3,4,3,8,10,7,4,4,9,12,3,9,5,8,10,9,6,5,3,7,5,1,4,9,2,10,11,11,5,6,11,4,6,4,4,7,10,5,6,8,10,9,7,8,10,9,11,6,6,5,9,4,7,1,10,2,7,10,4,4,11,11,11,10,8,11,11,11,7,8,6,2,10,11,11,11,6,11,9,4,3,11,9,10,11,2,8,3,9,6,8,3,10,8,6,10,1,9,10,2,2,9,9,6,3,5,5,10,7,7,11,11,7,8,11,9,2,8,11,4,4,2,7,10,8,6,5,8,9,10,7,11,4,8,7,1,9,8,10,11,9,8,10,6,8,4,9,5,2,10,11,9,5,3,3,9,10,10,8,5,11,6,6,11,5,7,8,2,4,11,11,12,9,9,5,5,7,9,6,8,4,9,11,7,7,7,10,3,4,8,8,4,10,3,7,9,8,8,6,10,11,1,4,7,11,6,7,7,10,2,12,11,4,9,10,6,8,11,11,10,10,11,6,7,11,11,4,10,3,6,11,10,4,8,7,9,3,3,3,10,4,11,5,11,7,10,9,10,1,7,7,3,6,4,10,11,6,5,7,3,3,9,5,4,9,10,6,11,3,6,12,6,11,3,10,6,8,9,2,7,5,5,9,10,6,7,9,4,10,2,6,6,9,5,8,10,9,2,7,4,4,10,8,9,9,11,11,4,6,8,9,8,8,10,10,9,9,1,11,8,6,7,3,3,9,5,8,7,10,11,1,6,8,8,7,7,3,8,8,2,9,7,8,11,9,8,11,6,6,7,9,10,5,8,7,1,6,2,7,9,9,9,9,10,12,11,7,7,9,9,11,6,1,10,5,8,11,11,7,6,10,10,5,5,2,11,8,4,6,11,9,9,7,8,5,9,1,4,4,2,7,10,11,9,5,12,8,9,5,6,5,5,11,11,10,7,12,11,6,4,5,10,7,7,7,5,6,9,8,10,2,5,8,12,9,9,4,10,9,10,6,6,11,9,5,2,2,9,5,4,7,8,2,4,4,12,6,5,10,10,11,11,9,4,5]')
            , 0);
    }

    /**
     * 
     * @param strip 
     * @param rng 
     */
    public setupStripAndRng(strip: number[], rng: number): void {

        this.setStrip(strip);

        this.currentRng = (rng + this.strip.length) % this.strip.length;
        this.symbolList.forEach((symbol, idx) => {
            let stripIdx = (this.currentRng - this.config.keepRow + symbol.getPosIndex() + this.strip.length) % this.strip.length;
            symbol.setSymbolID(this.strip[stripIdx], stripIdx);
        })
    }


    private getPosIdx(idx: number): number {
        return (idx + this.posList.length) % this.posList.length;
    }

    /**
     * 開始轉動
     * @returns 
     */
    public spin(): void {
        if (this.reelState !== ReelState.IDLE) {
            return;
        }
        if (this.reelIndex === 0) {
            SlotReel.firstReelCount = 0;
        }

        this.requestStop = false;
        this.reelState = ReelState.BEGIN;
        this.symbolList.forEach((symbol, idx) => {
            let hidePos: number = this.config.direction > 0 ? this.posList.length - 1 : 0;
            symbol.getComponent(UIOpacity).opacity = (symbol.getPosIndex() === hidePos) ? 0 : 255;
            symbol.drop = false;
        });
        this.time = 0;
        this.curSpinTime = 0;
    }

    /**
     * 要求停止
     * @param rng 
     */
    public stop(rng: number): void {
        this.requestStop = true;
        this.finalRng = (rng - 1 + this.strip.length) % this.strip.length;
        if (this.reelIndex === 0) {
            SlotReel.firstReelCount = this.config.spinTime;
        }
    }

    public update(deltaTime: number): void {

        //累積時間
        this.time += deltaTime;
        //閒置
        if (this.reelState === ReelState.IDLE) {
        }
        //啟動
        else if (this.reelState === ReelState.BEGIN) {
            this.debug("BEGIN");
            this.updateBeginState();
        }
        //循環(線性)
        else if (this.reelState === ReelState.LOOP) {
            this.debug("LOOP");
            //累積spin時間
            this.curSpinTime += deltaTime;
            this.updateLoopState();
        }
        //最後N顆(線性)
        else if (this.reelState === ReelState.STOPPING) {
            this.debug("STOPPING");
            this.updateStoppingState();
        }
        //煞車
        else if (this.reelState === ReelState.END) {
            this.debug("END");
            this.updateEndState();
        }

    }

    private interpolate(a: Vec3, b: Vec3, ratio: number): Vec3 {
        let newX: number = (a.x + (b.x - a.x) * ratio);
        let newY: number = (a.y + (b.y - a.y) * ratio);
        let newZ: number = (a.z + (b.z - a.z) * ratio);
        return new Vec3(newX, newY, newZ);
    }
    private getCurveValue(time: number): number {
        let curve;
        let curveTime;
        let curveValue;
        switch (this.reelState) {
            case ReelState.BEGIN:
                curve = this.config.beginCurve;
                curveTime = time / this.config.beginTime;
                break;
            case ReelState.LOOP:
            case ReelState.STOPPING:
                curve = null;
                curveTime = time / this.config.loopTime;
                break;
            case ReelState.END:
                curve = this.config.endCurve;
                curveTime = time / this.config.endTime;
                break;
        }
        //曲線
        if (curve) {
            //cocos曲線沒辦法超過1,所以end曲線上限為0.5
            curveValue = curve.evaluate(curveTime) / 0.5;
        }
        //線性
        else {
            curveValue = curveTime;
        }

        return curveValue;
    }

    /**
     * 啟動
     */
    private updateBeginState(): void {
        //超過begin就切換到loop
        if (this.time >= this.config.beginTime) {
            this.node.emit(SlotReel.BEGIN_COMPLETE, this.reelIndex);
            this.reelState = ReelState.LOOP;
            this.time = this.time % this.config.beginTime;
            this.updateSymbols(1, this.getCurveValue(this.time));
            this.setSymbolState(SymbolState.Blur);
            this.setCurrentRng(this.currentRng - this.config.direction);
        }
        else {
            let curveValue = this.getCurveValue(this.time);
            this.debug(curveValue);
            this.updateSymbols(0, curveValue);

        }
    }

    /**
     * 循環
     */
    private updateLoopState(): void {

        //滿足停軸條件
        if (this.curSpinTime >= this.config.spinTime && this.requestStop) {
            //開始替換最終輪帶
            let lastCount: number = this.config.keepRow + this.config.viewRow;
            this.setCurrentRng((this.finalRng + lastCount + this.strip.length) % this.strip.length);
            this.reelState = ReelState.STOPPING;
        }
        //繼續loop
        else {
            if (this.time >= this.config.loopTime) {
                this.time = this.time % this.config.loopTime;
                this.updateSymbols(1, this.getCurveValue(this.time));
                this.setCurrentRng(this.currentRng - this.config.direction);
            }
            else {
                this.updateSymbols(0, this.getCurveValue(this.time));
            }
        }
    }

    /**
     * 最後N顆
     */
    private updateStoppingState(): void {

        //到達終點
        if (this.currentRng === this.finalRng + this.config.direction) {
            this.reelState = ReelState.END;
        }
        //繼續loop
        else {
            if (this.time >= this.config.loopTime) {
                this.time = this.time % this.config.loopTime;
                this.updateSymbols(1, this.getCurveValue(this.time));
                this.setCurrentRng(this.currentRng - this.config.direction);
            }
            else {
                this.updateSymbols(0, this.getCurveValue(this.time));
            }
        }
    }

    /**
     * 剎車
     */
    private updateEndState(): void {

        if (this.time >= this.config.endTime) {
            this.reelState = ReelState.IDLE;
            this.updateSymbols(1, 0);
            this.node.emit(SlotReel.STOP_COMPLETE, this.reelIndex);
        }
        else {
            this.updateSymbols(0, this.getCurveValue(this.time));
        }
    }

    private setCurrentRng(rng: number): void {
        this.currentRng = rng;

        let symbol = this.symbolList.find(symbol => symbol.getPosIndex() === 0);
        let symbol0Rng = (this.currentRng - (this.config.direction * this.config.keepRow) + this.strip.length) % this.strip.length;//轉換成拿來換圖的那一顆索引
        symbol.setSymbolID(this.strip[symbol0Rng], symbol0Rng);
    }

    private updateSymbols(step: number, ratio: number): void {
        this.symbolList.forEach((symbol, idx) => {
            //這次update要走的步數刷新posIndex
            symbol.setPosIndex(this.getPosIdx(symbol.getPosIndex() + this.config.direction * step));
            symbol.node.setSiblingIndex(symbol.getPosIndex());//由上至下,深度排序
            symbol.getComponent(UIOpacity).opacity = (symbol.getPosIndex() === this.symbolList.length - 1) ? 0 : 255;

            let curNode = this.posList[this.getPosIdx(symbol.getPosIndex())];
            let nextNode = this.posList[this.getPosIdx(symbol.getPosIndex() + this.config.direction)];

            //座標
            symbol.node.setPosition(this.interpolate(curNode.getPosition(), nextNode.getPosition(), ratio));

            //縮放
            symbol.node.setScale(this.interpolate(curNode.getScale(), nextNode.getScale(), ratio));
        });
    }

    /**
     * 設定symbol狀態
     * @param state 
     */
    private setSymbolState(state: SymbolState): void {
        this.symbolList.forEach((symbol, idx) => {
            symbol.setState(state);
        })
    }

    public toggleDir(): void {
        this.config.direction = this.config.direction == 1 ? -1 : 1;
    }

    private debug(data: any): void {
        // console.warn(data);
    }

    public drop(toMap: number[]): void {

        let dropCount: number = 0;
        //由下往上, 檢查可見的5格(4~0)
        let len = this.symbolList.length;
        for (let i = len - 1; i > 0; i--) {

            let toPos = i;
            let fromPos: number;

            let current: BaseSymbol = this.findSymbolByPosIndex(toPos);
            let from: BaseSymbol;
            //表示此格已空, 要從上方尋找掉落
            if (current.drop == true) {
                console.log(`${this.reelIndex} 位置 ${toPos} 已空`)


                //從上方開始找可用的掉落物件(實心)
                fromPos = toPos - 1;
                let tmpPos = fromPos;
                while (true) {
                    from = this.findSymbolByPosIndex(tmpPos);
                    if (!from) {
                        //全部都空了
                        break;
                    }
                    //繼續找
                    else if (from.drop) {
                        tmpPos = tmpPos - 1;
                    }
                    //找到可用
                    else {
                        //計算要掉落個數
                        dropCount++;
                        break;
                    }
                }

                if (!from) {
                    continue;
                }

                //把空的向上移動
                current.copyDataFrom(from);
                console.log(`target 拿 ${from.getPosIndex()} 來補`);
                current.copyPositionAndScaleFrom(this.posList[current.getPosIndex()]);

                //先校正回掉落前的位置, 再開始掉落
                from.drop = true;
                from.setPosIndex(toPos);
                // from.copyPositionAndScaleFrom(this.posList[fromPos]);
                if (i >= 5 && i <= 9) {
                    from.setSymbolID(toMap[i - 5]);
                }

                tween(from.node)
                    .to(0.5, {
                        position: this.posList[toPos].getPosition(),
                        scale: this.posList[toPos].getScale()
                    })
                    .call(() => {
                        from.drop = false;
                        dropCount--;
                        if (dropCount <= 0) {
                            this.node.emit(SlotReel.DROP_COMPLETE, this.reelIndex);
                        }

                    })
                    .start();
            }
        }

        //沒有要掉落
        if (dropCount <= 0) {
            this.node.emit(SlotReel.DROP_COMPLETE, this.reelIndex);
        }
    }

    private findSymbolByPosIndex(posIndex: number): BaseSymbol {
        return this.symbolList.find(symbol => symbol.getPosIndex() == posIndex);
    }

    public explode(pos: number[]): void {

        console.log(pos);
        let explodeRow = [];
        pos.forEach((v) => {
            let grid = Utils.posToGrid(v);
            explodeRow.push(grid.row + 5);
        });

        this.symbolList.forEach((symbol) => {
            let posIdx = symbol.getPosIndex();
            if (explodeRow.indexOf(posIdx) !== -1) {
                console.log(`explode ${this.reelIndex} 第 ${posIdx} 格`);
                symbol.node.getComponent(UIOpacity).opacity = 0;
                symbol.drop = true;
                symbol.setSymbolID(0);
            }
        }, this);
    }
}

/**
 * 軸狀態定義
 */
export enum ReelState {
    /**待機 */
    IDLE = 0,
    /**啟動 */
    BEGIN,
    /**循環 */
    LOOP,
    /**最後N顆 */
    STOPPING,
    /**結尾 */
    END
}
