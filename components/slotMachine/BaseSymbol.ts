import { _decorator, Component } from 'cc';
import { Grid } from '../../script/types/BaseType';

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

    protected grid: Grid = { col: 0, row: 0 }

    public setGrid(grid: Grid) {
        this.grid = grid;
    }

    public getGird(): Grid {
        return this.grid;
    }
    /**
     * 設定圖示ID
     * @param newSymbolID 
     */
    public setSymbolID(newSymbolID: number): void {
        //override
    }

    /**
     * 設定圖示狀態
     * @param newSymbolID 
     */
    public setState(state: number): void {
        //override
    }
}


