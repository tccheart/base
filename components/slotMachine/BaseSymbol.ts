import { _decorator, Component } from 'cc';
import { Grid } from '../../script/types/BaseType';
import { SymbolState } from './SlotType';

const { ccclass, property } = _decorator;

/**
 * Symbol介面
 */
@ccclass('BaseSymbol')
export class BaseSymbol extends Component {

    /**圖示編號 */
    public symbolID = 0;

    /**對應pos節點索引 */
    public posIndex: number = 0;

    /**盤面欄列位置 */
    protected grid: Grid = { col: 0, row: 0 };

    /**
     * 設定圖示ID
     * @param newSymbolID 
     */
    public setSymbolID(newSymbolID: number, stripIdx?: number): void {
        //override
    }

    /**
     * 設定圖示狀態
     * @param newSymbolID 
     */
    public setState(state: SymbolState): void {
        //override
    }

    public setGrid(grid: Grid): void {
        this.grid = grid;
        this.node.name = `symbol_${grid.col}_${grid.row}`;
    }

    public getGrid(): Grid {
        return this.grid;
    }

    public setPosIndex(index: number): void {
        this.posIndex = index;
    }
}


