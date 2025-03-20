import { _decorator, Component, instantiate, Node, UIOpacity, Vec3 } from 'cc';
import { Symbol } from 'db://assets/game/script/components/Symbol';
import { BaseSymbol } from './BaseSymbol';
import { SlotReelConfig } from './SlotType';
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
    private loopTime = 0;

    private isSpinning: boolean = false;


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
            symbol.posIndex = idx;
            symbol.setGrid({ col: reelIndex, row: idx });
            this.symbolList.push(symbol);
            this.node.addChild(symbol.node);
            symbol.node.setPosition(posNode.getPosition(symbol.node.position));
            symbol.node.setScale(posNode.getScale(symbol.node.scale));
            idx++;
            posNode = this.node.getChildByName(`NodePos${idx}`);
        }
    }

    /**
     * 
     * @param strip 
     * @param rng 
     */
    public setupStripAndRng(strip: number[], rng: number): void {
        this.setStrip(strip);

        this.currentRng = (rng - 1 + this.strip.length) % this.strip.length;
        this.symbolList.forEach((symbol, idx) => {
            let stripIdx = (this.currentRng - this.config.keepRow + symbol.posIndex + this.strip.length) % this.strip.length;
            symbol.setSymbolID(this.strip[stripIdx]);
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

        this.isSpinning = true;
        this.requestStop = false;
        this.reelState = ReelState.BEGIN;
        this.symbolList.forEach((symbol, idx) => {
            let hidePos: number = this.config.direction > 0 ? this.posList.length - 1 : 0;
            symbol.getComponent(UIOpacity).opacity = (symbol.posIndex === hidePos) ? 0 : 255;
        });
        this.time = 0;
        this.loopTime = 0;
        // this.spinTween();
    }

    /**
     * 要求停止
     * @param rng 
     */
    public stop(rng: number): void {
        this.requestStop = true;
        this.finalRng = rng - 1;
        if (this.reelIndex === 0) {
            SlotReel.firstReelCount = this.config.spinTime;
        }
    }

    public update(deltaTime: number): void {
        if (!this.isSpinning) {
            return;
        }

        //累積時間
        this.time += deltaTime;
        //目前curveX對應Y值
        let curveTime: number = 0;
        //0-1比例值
        let curveValue: number = 0;
        let maxX: number = 1;
        //這次update要走的步數
        let step: number = 0;
        //啟動
        if (this.reelState === ReelState.BEGIN) {
            //超過begin就切換到loop
            if (this.time >= this.config.beginTime) {
                this.node.emit(SlotReel.BEGIN_COMPLETE, this.reelIndex);
                this.reelState = ReelState.LOOP;
                this.time = this.time % this.config.beginTime;
                this.symbolList.forEach((symbol, idx) => {
                    symbol.setState(1);
                })
                step++;
            }
            else {
                maxX = this.config.beginCurve.rangeMax;
                curveTime = this.time / this.config.beginTime;
                curveValue = this.config.beginCurve.evaluate(curveTime) / 0.5;//cocos曲線沒辦法超過1,所以end曲線上限為0.5
            }
        }
        //循環(線性)
        if (this.reelState === ReelState.LOOP) {
            if (this.time >= this.config.loopTime) {
                this.time = this.time % this.config.loopTime;
                step++;
            }

            curveTime = this.time / this.config.loopTime;
            curveValue = curveTime;

            this.loopTime += deltaTime;

            //滿足停軸條件
            if (this.loopTime >= this.config.spinTime && this.requestStop) {
                //開始替換最終輪帶
                let lastCount: number = this.config.keepRow + this.config.viewRow;
                if (this.config.direction > 0) {
                    this.currentRng = (this.finalRng + lastCount + this.strip.length) % this.strip.length;
                }
                else if (this.config.direction < 0) {
                    this.currentRng = (this.finalRng - lastCount + 1 + this.strip.length) % this.strip.length;
                }
                this.reelState = ReelState.STOPPING;
            }
        }
        //最後N顆
        if (this.reelState === ReelState.STOPPING) {
            if (this.time >= this.config.loopTime) {
                this.time = this.time % this.config.loopTime;
                step++;
            }

            curveTime = this.time / this.config.loopTime;
            curveValue = curveTime;

            if (this.currentRng === this.finalRng) {
                this.reelState = ReelState.END;
                this.symbolList.forEach((symbol, idx) => {
                    symbol.setState(0);
                })
            }
        }
        //煞車
        if (this.reelState === ReelState.END) {

            curveTime = this.time / this.config.endTIme;
            maxX = this.config.endCurve.rangeMax;
            curveValue = this.config.endCurve.evaluate(curveTime) / 0.5;//cocos曲線沒辦法超過1,所以end曲線上限為0.5
            if (curveTime >= 1) {
                this.reelState = ReelState.IDLE;
                this.isSpinning = false;
                this.currentRng = this.finalRng;
                step = 1;
                curveValue = 0;
                this.node.emit(SlotReel.STOP_COMPLETE, this.reelIndex);
            }

        }

        this.symbolList.forEach((symbol, idx) => {
            //這次update要走的步數刷新posIndex
            symbol.setPosIndex(this.getPosIdx(symbol.posIndex + this.config.direction * step));
            symbol.node.setSiblingIndex(symbol.posIndex);//由上至下,深度排序
            symbol.getComponent(UIOpacity).opacity = (symbol.posIndex === this.symbolList.length - 1) ? 0 : 255;

            let curNode = this.posList[this.getPosIdx(symbol.posIndex)];
            let nextNode = this.posList[this.getPosIdx(symbol.posIndex + this.config.direction)];

            //座標
            let curPos: Vec3 = curNode.getPosition();
            let nextPos: Vec3 = nextNode.getPosition();
            let newX: number = (curPos.x + (nextPos.x - curPos.x) * curveValue);
            let newY: number = (curPos.y + (nextPos.y - curPos.y) * curveValue);
            let newZ: number = (curPos.z + (nextPos.z - curPos.z) * curveValue);
            symbol.node.setPosition(new Vec3(newX, newY, newZ));

            //縮放
            let curScale = curNode.getScale();
            let nextScale = nextNode.getScale();
            symbol.node.setScale(new Vec3((curScale.x + (nextScale.x - curScale.x) * curveValue), (curScale.y + (nextScale.y - curScale.y) * curveValue), (curScale.z + (nextScale.z - curScale.z) * curveValue)));


            //只對posIdx為0的塞新的symbol
            if (symbol.posIndex === 0) {
                this.currentRng = (this.currentRng - (this.config.direction * step) + this.strip.length) % this.strip.length;//下一顆新圖示輪帶索引
                let stripIdx = (this.currentRng - (this.config.direction * this.config.keepRow) + this.strip.length) % this.strip.length;//轉換成拿來換圖的那一顆索引
                symbol.setSymbolID(this.strip[stripIdx]);
            }
        });


        /*
        //走完一格
        if (this.time >= maxX) {
            this.symbolList.forEach((symbol, idx) => {
                symbol.posIndex = this.getPosIdx(symbol.posIndex + this.config.direction);
                symbol.getComponent(UIOpacity).opacity = (symbol.posIndex === this.symbolList.length - 1) ? 0 : 255;
                let correctPos = this.posList[symbol.posIndex].getPosition();
                let correctScale = this.posList[symbol.posIndex].getScale();
                symbol.node.setPosition(correctPos);
                symbol.node.setScale(correctScale);
                symbol.node.setSiblingIndex(symbol.posIndex);//由上至下,深度排序

                //只對posIdx為0的塞新的symbol
                if (symbol.posIndex === 0) {
                    this.currentRng = (this.currentRng - (this.config.direction * 1) + this.strip.length) % this.strip.length;//下一顆新圖示輪帶索引
                    let stripIdx = (this.currentRng - (this.config.direction * this.config.keepRow) + this.strip.length) % this.strip.length;//轉換成拿來換圖的那一顆索引
                    symbol.setSymbolID(this.strip[stripIdx]);
                }
            });

            //啟動
            if (this.reelState === ReelState.BEGIN) {
                this.node.emit(SlotReel.BEGIN_COMPLETE, this.reelIndex);
                this.reelState = ReelState.LOOP;
                this.currentSpeed = this.config.loopTime;
                this.symbolList.forEach((symbol, idx) => {
                    symbol.setState(1);
                })
            }
            //循環
            else if (this.reelState === ReelState.LOOP) {
                //已要求停止 & 距離小於保留顆數(最後走N步)
                let lastCount: number = this.config.keepRow + this.config.viewRow;
                let remainCount: number = SlotReel.firstReelCount - this.currentCount;
                if (this.requestStop && remainCount === lastCount) {
                    //開始替換最終輪帶
                    if (this.config.direction > 0) {
                        this.currentRng = (this.finalRng + lastCount + this.strip.length) % this.strip.length;
                    }
                    else if (this.config.direction < 0) {
                        this.currentRng = (this.finalRng - lastCount + 1 + this.strip.length) % this.strip.length;
                    }
                }
                //TODO:走幾格還沒弄得很清楚, 需要再優化
                //準備剎車
                else if (this.requestStop && remainCount <= 1) {
                    this.reelState = ReelState.END;
                    this.currentSpeed = this.config.endTIme;
                    //還原一般狀態
                    this.symbolList.forEach((symbol, idx) => {
                        symbol.setState(0);
                    })
                }
            }
            //煞車
            else if (this.reelState === ReelState.END) {
                this.reelState = ReelState.IDLE;
                this.currentSpeed = -1;
                //全部圖示不透明
                this.symbolList.forEach((symbol, idx) => {
                    // symbol.getComponent(UIOpacity).opacity = 255;
                })
                this.node.emit(SlotReel.STOP_COMPLETE, this.reelIndex);
            }
        }
            */
    }

    /**
     * 
     * @param ratio 
     */
    private refreshPos(ratio: number): void {
        this.symbolList.forEach((symbol, idx) => {
            let oldPos: Vec3;
            let newPos: Vec3;
            oldPos = this.posList[this.getPosIdx(symbol.posIndex)].getPosition();
            newPos = this.posList[this.getPosIdx(symbol.posIndex + this.config.direction)].getPosition();
            let curveX: number = oldPos.x + (newPos.x - oldPos.x) * ratio;
            let curveY: number = oldPos.y + (newPos.y - oldPos.y) * ratio;
            let curveZ: number = oldPos.z + (newPos.z - oldPos.z) * ratio;

            let oldScale = this.posList[this.getPosIdx(symbol.posIndex)].getScale();
            let newScale = this.posList[this.getPosIdx(symbol.posIndex + this.config.direction)].getScale();
            let curveScaleX: number = oldScale.x + (newScale.x - oldScale.x) * ratio;
            let curveScaleY: number = oldScale.y + (newScale.y - oldScale.y) * ratio;
            let curveScaleZ: number = oldScale.z + (newScale.z - oldScale.z) * ratio;
            symbol.node.setPosition(new Vec3(curveX, curveY, curveZ));
            symbol.node.setScale(new Vec3(curveScaleX, curveScaleY, curveScaleZ));
        });
    }

    public toggleDir(): void {
        this.config.direction = this.config.direction == 1 ? -1 : 1;
    }

    public setPerspective(perspective: boolean): void {
        this.symbolList.forEach((symbol, idx) => {
            symbol.node.getComponent(Symbol).setPerspective(perspective);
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