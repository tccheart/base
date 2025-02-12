import { Asset, AssetManager, assetManager, director, Scheduler, sp } from "cc";
import { BaseConst } from "../constant/BaseConst";
import { Grid, SpreadObject } from "../types/BaseType";

/**
 * 共用工具方法類
 */
export class Utils {

    /**
     * 轉換Long
     * @param low 
     * @param high 
     * @param unsigned 
     * @returns 
     */
    public static convertToLong(data: number | { low: number, high: number, unsigned: boolean }): number {
        if (typeof data === 'object' && 'low' in data && 'high' in data) {
            const { low, high, unsigned } = data;
            data.low = data.low | 0;
            data.high = data.high | 0;
            data.unsigned = !!data.unsigned;
            if (data.unsigned)
                return ((data.high >>> 0) * 4294967296) + (data.low >>> 0);
            return data.high * 4294967296 + (data.low >>> 0);
        }
        else {
            return data;
        }
    }

    /**
     * 從陣列隨機取出一筆資料
     * @param list 
     * @returns 
     */
    public static getRandomFromList<T>(list: T[]): T {
        return list[Math.floor(Math.random() * list.length)];
    }


    /**
     * 資料索引轉換為視覺盤面索引
     * @param mapCol 
     * @param mapRow 
     * @param index 
     */
    public static getMapIndex(idx: number, maxRow: number): number {
        let row = idx % maxRow;
        let col = Math.floor(idx / maxRow);
        let mapIdx = row * BaseConst.MAP_MAX_COLUMN + col;
        return mapIdx;
    }

    /**
     * 視覺盤面索引轉為資料索引
     * @param mapIdx 
     * @param maxCol 
     * @returns 
     */
    public static mapIndexToIndex(mapIdx: number, maxCol: number): number {
        let row = mapIdx % BaseConst.MAP_MAX_COLUMN;
        let col = Math.floor(mapIdx / BaseConst.MAP_MAX_COLUMN);
        let idx = row * maxCol + col;
        return idx;
    }

    public static FontMap = {
        '0': 'AB',
        '1': 'CD',
        '2': 'EF',
        '3': 'GH',
        '4': 'IJ',
        '5': 'KL',
        '6': 'MN',
        '7': 'OP',
        '8': 'QR',
        '9': 'ST',
        '.': 'U',
        ',': 'V'
    }

    public static SpriteNumberInNumber(num: any) {
        let NumberString = num.toString();
        let ReturnString = "";
        for (let i = 0; i < NumberString.length; i++) {
            ReturnString += Utils.FontMap[NumberString[i]];
        }
        return ReturnString;
    };

    private static FontMapMult = {
        '0': 'A',
        '1': 'B',
        '2': 'C',
        '3': 'D',
        '4': 'E',
        '5': 'F',
        '6': 'G',
        '7': 'H',
        '8': 'I',
        '9': 'J'
    }

    public static SpriteNumberInNumberMult(num: number) {
        let NumberString = num.toString();
        let ReturnString = "";
        for (let i = 0; i < NumberString.length; i++) {
            ReturnString += Utils.FontMapMult[NumberString[i]];
        }
        return ReturnString;
    };

    /**
     * 切割文字
     * @param text 被切割的文字
     * @param split 切割的文字
     * @param index 陣列第幾個(負的為倒數)
     * @returns 
     */
    public static getSplit(text: string, split: string = '', index: number = 0): string {
        let textArr = text.split(split);
        if (index < 0) {
            index = textArr.length + index;
        }
        return textArr[index];
    }
    /**
     * 載入資源config
     * @returns 資源config
     */
    public static LoadBundle(url: string): Promise<AssetManager.Bundle> {
        return new Promise<AssetManager.Bundle>((resolve, reject) => {
            assetManager.loadBundle(url, (error: Error, bundle: AssetManager.Bundle) => {
                if (error === null) {
                    resolve(bundle);
                } else {
                    reject(error);
                }
            });
        });
    }
    /**
     * 載入
     * @param bundle 資源config
     * @param dir 檔案位置
     * @returns 檔案
     */
    public static Load<T extends Asset>(bundle: AssetManager.Bundle, dir: string): Promise<Array<T>> {
        return new Promise<Array<T>>((resolve, reject) => {
            bundle.loadDir<T>(dir, (finished: number, total: number, item: AssetManager.RequestItem) => {
            }, (error: Error, data: Array<T>) => {
                if (error == null) {
                    let TArr: Array<T> = [];
                    data.forEach((e: T) => {
                        if (e.name) {
                            TArr.push(e);
                        }
                    });
                    resolve(TArr);
                } else {
                    reject(error);
                }
            });
        });
    }

    /**
     * 中獎位置軸索引清單
     * @param pos 
     * @returns 
     */
    public static getWinPosColumns(pos: number[]): number[] {
        let result: number[] = [];
        pos.forEach((pos, index) => {
            let col: number = Math.floor(pos / 10);
            result.indexOf(col) == -1 && result.push(col);
        })
        return result;
    }

    /**
     * winPos轉換col,row
     * @param pos 
     * @returns 
     */
    public static posToGrid(pos: number): Grid {
        let col = Math.floor(pos / 10);
        let row = (pos % 10) - 1;
        return { col: col, row: row };
    }

    public static chunk<T>(arr: T[], size: number): T[][] {
        let result: T[][] = [];
        for (let i = 0; i < arr.length; i += size) {
            let chunk = arr.slice(i, i + size);
            result.push(chunk);
        }
        return result;
    }

    public static ShowSpine(obj: sp.Skeleton, trackIndex: number, anmName: string, loop: boolean, skin: string) {
        obj.clearTracks();
        obj.setToSetupPose();
        obj.addAnimation(trackIndex, anmName, loop);
        if (skin !== null)
            obj.setSkin(skin);
    }

    public static ClearSpine(obj: sp.Skeleton) {
        obj.clearTracks();
        obj.setToSetupPose();
    }

    public static isEqual(obj1, obj2) {
        return JSON.stringify(obj1) === JSON.stringify(obj2);
    }

    public static scheduleOnce(callback: (dt?: number) => void, delay: number, scope: any) {
        Utils.schedule(callback, scope, 0, 0, delay);
    }
    public static schedule(callback: (dt?: number) => void, scope: any, interval: number, repeat?: number, delay?: number) {
        Scheduler.enableForTarget(scope);
        director.getScheduler().schedule(callback, scope, interval, repeat, delay, false);
    }

    /**
     * 載入
     * @param bundleName bundle名稱
     * @param dir 檔案位置
     * @returns 檔案
     */
    public static Loading<T extends Asset>(bundleName: string, dir: string = ''): Promise<Array<T>> {
        return new Promise<Array<T>>(async (resolve, reject) => {
            try {
                let bundle = await Utils.LoadBundle(bundleName);
                let Load = await Utils.Load<T>(bundle, dir);
                resolve(Load);
            } catch (error) {
                reject(error);
            }
        });
    }

    /**
     * 將N筆WinLine轉換為Spread2維陣列動作清單
     * 第一層表示N回合, 用來控制動畫間隔
     * 第二層表示該回合所有需要表演的節點位置及動畫方向(up, down, left, right)
     * 先從第一欄找出起點, 再從起點向右擴展找出後續起點, 依此類推
     * @param winLine 
     * @returns 
     */
    public static winLineToSpread(winLine: number[]): SpreadObject[][] {
        let result: SpreadObject[][] = [];
        let round: SpreadObject[] = [];
        //不重覆處理已檢查過的節點
        let checkedPos: number[] = [];

        let findNextRoots = (root: SpreadObject) => {
            let result: SpreadObject[] = [];
            let target: number = 0;
            //加入右邊節點
            target = root.pos + 10;
            if (winLine.indexOf(target) != -1 && checkedPos.indexOf(target) == -1) {
                result.push(new SpreadObject(target, "right"));
                checkedPos.push(target);
            }
            //加入左邊節點
            target = root.pos - 10;
            if (winLine.indexOf(target) != -1 && checkedPos.indexOf(target) == -1) {
                result.push(new SpreadObject(target, "left"));
                checkedPos.push(target);
            }
            //加入上方節點
            target = root.pos - 1;
            if (winLine.indexOf(target) != -1 && checkedPos.indexOf(target) == -1) {
                result.push(new SpreadObject(target, "up"));
                checkedPos.push(target);
            }
            //加入下方節點
            target = root.pos + 1;
            if (winLine.indexOf(target) != -1 && checkedPos.indexOf(target) == -1) {
                result.push(new SpreadObject(target, "down"));
                checkedPos.push(target);
            }
            return result;

        }
        //第一欄起點
        let roots = [];
        winLine.forEach(pos => {
            //第一欄動畫方向為right
            if (pos < 11) {
                roots.push(new SpreadObject(pos, "right"));
                checkedPos.push(pos);
            }
        }, this);
        let nextRoots: SpreadObject[] = [];
        while (roots.length > 0) {
            roots.forEach(root => {
                //先加入當前節點, 並找出可擴展節點下一回合使用
                round.push(root);
                nextRoots = nextRoots.concat(findNextRoots(root));
            })
            result.push(round);
            //替換roots,直到再無節點為止
            roots = nextRoots;
            round = [];
            nextRoots = [];
        }

        return result;
    }

    /**
     * 複製到剪貼簿
     * @param value 
     */
    public static copyToClipboard(value: string) {
        const el = document.createElement('textarea');
        el.value = value;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
    }
}

export function logger(str: string) {
    console.warn(`logger:${str}`);
}

