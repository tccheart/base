import { _decorator, Component, instantiate, Node, UIOpacity, Vec3 } from 'cc';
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

    /**目前階段表演時長 */
    private currentSpeed: number;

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

    /**目前已走顆數 */
    private currentCount = 0;

    private config: SlotReelConfig;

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
            this.posList.push(posNode);
            let symbol = instantiate(config.symbolPrefab).getComponent(BaseSymbol);
            symbol.posIndex = idx;
            this.symbolList.push(symbol);
            this.node.addChild(symbol.node);
            symbol.node.setPosition(posNode.getPosition(symbol.node.position));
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

        this.requestStop = false;
        this.currentCount = 0;
        this.reelState = ReelState.BEGIN;
        this.currentSpeed = this.config.beginSpeed;
        this.symbolList.forEach((symbol, idx) => {
            let hidePos: number = this.config.direction > 0 ? this.posList.length - 1 : 0;
            symbol.getComponent(UIOpacity).opacity = (symbol.posIndex === hidePos) ? 0 : 255;
        });
        this.curveX = 0;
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
            SlotReel.firstReelCount = this.currentCount + this.config.stopCount;
        }
    }

    private curveX = 0;
    public update(deltaTime: number): void {
        this.curveX += this.currentSpeed * deltaTime;//決定curve曲線移動速度
        let curveY = 0;//目前curveX對應Y值
        let maxX = 1;
        //啟動
        if (this.reelState === ReelState.BEGIN) {
            maxX = this.config.beginCurve.rangeMax;
            curveY = this.config.beginCurve.evaluate(this.curveX) / 0.5;//cocos曲線沒辦法超過1,所以end曲線上限為0.5
            this.refreshPos(curveY);
        }
        //循環
        if (this.reelState === ReelState.LOOP) {
            curveY = this.curveX;
            this.refreshPos(curveY);

        }
        //煞車
        if (this.reelState === ReelState.END) {
            maxX = this.config.endCurve.rangeMax;
            curveY = this.config.endCurve.evaluate(this.curveX) / 0.5;//cocos曲線沒辦法超過1,所以end曲線上限為0.5
            this.refreshPos(curveY);

        }

        //走完一格
        if (this.curveX >= maxX) {
            this.currentCount++;
            this.curveX = 0;//累計時間歸零
            this.symbolList.forEach((symbol, idx) => {
                symbol.posIndex = this.getPosIdx(symbol.posIndex + this.config.direction);
                symbol.getComponent(UIOpacity).opacity = (symbol.posIndex === this.symbolList.length - 1) ? 0 : 255;
                let correctPos = this.posList[symbol.posIndex].getPosition();
                symbol.node.setPosition(new Vec3(correctPos.x, correctPos.y, 0));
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
                this.currentSpeed = this.config.loopSpeed;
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
                    this.currentSpeed = this.config.endSpeed;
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
            symbol.node.setPosition(new Vec3(curveX, curveY, 0));
        });
    }

    public toggleDir(): void {
        this.config.direction = this.config.direction == 1 ? -1 : 1;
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
    /**結尾 */
    END
}