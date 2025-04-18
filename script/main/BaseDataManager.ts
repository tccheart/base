import { EDITOR } from "cc/env";
import { BaseConst } from "../constant/BaseConst";
import { SocketManager } from "../socket/SocketManager";
import { Auto, BigWinType, CreditMode, DigitMode, FeatureBuyType, ModuleID, playAction, StripTable, TurboMode, UrlParam } from "../types/BaseType";
import { APIManager } from "../utils/APIManager";
import { ErrorCode, ErrorManager } from "../utils/ErrorManager";
import { Utils } from "../utils/Utils";
import { BaseData } from "./BaseData";
import { BetData } from "./BetData";

/**
 * 遊戲資料控制器
 */
export class BaseDataManager {

    private static instance: BaseDataManager = null;

    public static getInstance(): BaseDataManager {
        if (!BaseDataManager.instance) {
            BaseDataManager.instance = new BaseDataManager();
        }
        return BaseDataManager.instance;
    }
    /**是否要走API版本 */
    public useAPI: boolean = false;

    /**網址參數 */
    private urlParamMap: Map<string, string> = new Map();

    /**網址參數 */
    public urlParam: UrlParam = new UrlParam();

    /**下注相關資料 */
    public bet: BetData = new BetData();

    /**加速模式(幸運一擊會強制設為Normal) */
    private turboMode: TurboMode = TurboMode.Normal;

    /**轉動過程設定的新模式,待機時帶入 */
    public tempTurboMode: TurboMode = TurboMode.Normal;

    /**目前狀態 */
    public curState: s5g.game.proto.ESTATEID;

    /**玩家金額(真實數字要再除100) */
    public playerCent: number = 0;

    /**剩餘額度顯示模式 */
    public creditMode: CreditMode = CreditMode.Cent;

    /** 小數點顯示模式 */
    public digitMode: DigitMode = DigitMode.DOT;

    /**遊戲ID */
    public gameID: string;

    /**預設語系(但網址語系優先) */
    public defaultLang: string;

    /**預設socket網址(但API優先) */
    public defaultSocketUrl: string;

    /**購買功能限制倍率(超過倍率不允許使用) */
    public luckyStrikeBlockRate: number = 0;

    /**是否開啟webview */
    public webViewVisible: boolean = false;

    /**是否已呼叫過init */
    private initialize: boolean = false;

    /**是否購買FS */
    public buyFs: boolean = false;

    /**幸運一擊購買類型(一般狀況為0) */
    public featureBuyType = 0;

    /**遊戲總贏分(BS表示一轉總得分, FS表示N轉總得分) */
    public winTotal: number = 0;

    //遊戲資料 (如果沒有呼叫setData就用預設)
    private data: BaseData = new BaseData();

    /**當前模式 */
    public curModuleID: ModuleID = ModuleID.BS;

    /**下一模式 */
    public nextModuleID: ModuleID = ModuleID.BS;

    /**輪帶資料 */
    public stripTables: StripTable[] = [];

    /**盤面圖示賠率 */
    public payOfPos = [];

    /**幸運一擊購買倍率清單(幸運一擊允許N個Bet) */
    public featureBuyMultipleList: number[] = [];

    /**最低下注額(目前僅用於印尼版) */
    public lawMinBet: number = 0;

    /**自動轉資料 */
    public auto: Auto = new Auto();

    /**數字格式化物件 */
    private fmtCent: Intl.NumberFormat;
    /**數字格式化物件(不保留小數) */
    private fmtCentNoDigit: Intl.NumberFormat;

    //TODO:不明
    public isMenuOn = false;
    //TODO:不明
    public isPayTable = false;

    /**是否收到結果才轉動 */
    public SPIN_LATE: boolean = false;

    /**狀態回復資料 */
    public recoverData: s5g.game.proto.IRecoverData = null;

    /**8x12初始盤面 */
    public initFullSymbolPattern: number[] = [];

    /**輪帶索引 */
    public rng: number[] = [];

    /**登入帳號 */
    public account: string;
    /**登入密碼 */
    public password: string;


    /**
     * 
     * @param config 
     */
    public init(config: any): void {

        if (this.initialize) {
            return;
        }
        this.initialize = true;
        this.gameID = config.gameID;
        this.defaultLang = config.lang;
        this.defaultSocketUrl = config.socketUrl;
        this.useAPI = config.useAPI;
        if (EDITOR) {
            this.useAPI = false;
        }
        this.account = config.account || "guest";
        this.password = config.password || "1234";
        this.SPIN_LATE = APIManager.getInstance().getSpinLate();

        this.parseUrlParams();

        //測試用token
        if (this.useAPI === false) {
            this.urlParam.accessToken = config.token || "";
        }

        if (!this.fmtCent) {
            let currency = this.creditMode == CreditMode.Dollar ? "USD" : "EUR";
            let locale = this.digitMode == DigitMode.COMMA ? "vi-VN" : "en-US";
            this.fmtCent = new Intl.NumberFormat(locale, {
                style: "decimal", // 可選：currency（貨幣）、percent（百分比）或單純數字
                currency: currency,   // 貨幣類型，如 "USD", "EUR"
                minimumFractionDigits: 2, // 最小小數位數
                maximumFractionDigits: 2  // 最大小數位數
            });
            this.fmtCentNoDigit = new Intl.NumberFormat(locale, {
                style: "decimal", // 可選：currency（貨幣）、percent（百分比）或單純數字
                currency: currency,   // 貨幣類型，如 "USD", "EUR"
                minimumFractionDigits: 0, // 最小小數位數
                maximumFractionDigits: 2  // 最大小數位數
            });
        }
    }

    /**
     * 設置客製化資料
     * @param data 
     */
    public setData<T extends BaseData>(data: T): void {
        this.data = data;
    }

    public getData<T extends BaseData>(): T {
        return this.data as T;
    }

    /**
     * 解析網址
     * @param sParam 
     * @returns 
     */
    private parseUrlParams() {
        let sPageURL = window.location.search.substring(1);
        let sURLVariables: string[] = sPageURL.split('&');
        for (let i = 0; i < sURLVariables.length; i++) {
            let param = sURLVariables[i].split('=');
            this.urlParamMap.set(param[0], param[1]);
        }

        this.creditMode = this.parseCreditMode(this.getUrlParam("sm"));
        this.digitMode = this.parseDigitMode(this.getUrlParam("sm"));
        this.urlParam.lang = this.parseLang(this.getUrlParam("lang")) || this.defaultLang;
        this.urlParam.currency = this.getUrlParam("ccy").toUpperCase() || "USD";
        this.urlParam.return_url = this.getUrlParam("return_url");
        this.urlParam.return_target = this.getUrlParam("return_target");
        this.urlParam.playMode = this.getUrlParam("pm");
        this.urlParam.accessToken = this.getUrlParam("access_token");
        this.urlParam.langCode = this.getUrlParam("lc");
    }

    /**
     * 
     * @param key 
     * @returns 
     */
    private getUrlParam(key: string): string {
        return this.urlParamMap.get(key) || '';
    }

    /**
     * 金額模式
     */
    public parseCreditMode(param: string): CreditMode {
        let mode: CreditMode;
        if (param.length == 0) {
            mode = CreditMode.Cent;
        }
        if (param.substring(0, 1) == '0') {
            mode = CreditMode.Cent;
        }
        else if (param.substring(0, 1) == '1') {
            mode = CreditMode.Dollar;
        }
        else if (param.substring(0, 1) == '2') {
            mode = CreditMode.Credit;  //so far do no support
        }
        return mode;
    }

    /**
     * 取得贏錢倍數
     * @param value 
     * @returns 
     */
    public getWinMultipleByValue(value: number): number {
        return value / this.bet.getCurBetXCurLine();
    }

    /**
     * 取得橫幅等級
     * @param value 
     */
    public getBannerLevelByValue(value: number): number {
        let multiple: number = this.getWinMultipleByValue(value);
        let level: number = 0;
        for (let i = 0; i < BaseConst.BANNER_WIN_RANGE.length; i++) {
            if (multiple > BaseConst.BANNER_WIN_RANGE[i]) {
                level = i;
            }
        }
        return level;
    }

    /**
     * 取得value對應BigWin類型
     * @param value 
     */
    public getBigWinTypeByValue(value: number): BigWinType {
        let bigWinLevel: BigWinType = BigWinType.non;
        let multiple: number = this.getWinMultipleByValue(value);
        for (let i = 0; i < this.data.BIG_WIN_MULTIPLE.length; i++) {
            if (multiple > this.data.BIG_WIN_MULTIPLE[i]) {
                bigWinLevel = i;
            }
        }
        return bigWinLevel;
    }

    public isIdle(): boolean {
        return this.curState === s5g.game.proto.ESTATEID.K_IDLE;
    }

    public setState(state: s5g.game.proto.ESTATEID): void {
        this.curState = state;
        SocketManager.getInstance().sendMessage(s5g.game.proto.EMSGID.eStateCall);
    }

    /**
     * 
     */
    private parseDigitMode(param: string): DigitMode {
        let mode: DigitMode;
        if (param.length == 0) {
            mode = DigitMode.DOT;
        }
        else if (param.substr(1, 1) == '1') {
            mode = DigitMode.COMMA;
        }
        else {
            mode = DigitMode.DOT;
        }
        return mode;
    }

    private parseLang(lang: string): string {
        let convertToSch = ["sch", "tch"];
        let useOriginalLang = ["ind", "por", "tai", "vie", "in", "esp", "jp", "kor", "tur", "bd", "eng"];
        if (convertToSch.indexOf(lang) !== -1) {
            return "sch";
        }
        else if (useOriginalLang.indexOf(lang) != -1) {
            return lang;
        }
        else {
            return "";
        }
    }

    /**
     * 取得輪帶
     * @param id 
     * @returns 
     */
    public getStripTable() {
        for (let i = 0; i < this.stripTables.length; i++) {
            if (this.stripTables[i]._id == this.curModuleID) {
                return this.stripTables[i];
            }
        }
        return null;
    }

    public getPlayerAction(): playAction {
        let actionIndex = playAction.NormalNAutoNSpeed;
        if (this.featureBuyType == FeatureBuyType.LuckyStrick100) {
            actionIndex = playAction.LuckyStrick100;
        } else if (this.featureBuyType === FeatureBuyType.LuckyStrick80) {
            actionIndex = playAction.LuckyStrick80;
        } else if (this.featureBuyType === FeatureBuyType.LuckyStrick60) {
            actionIndex = playAction.LuckyStrick60;
        } else if (this.auto.isAutoPlay() && this.isTurboOn() === true) {
            actionIndex = playAction.NormalAutoSpeed;
        } else if (this.auto.isAutoPlay() && this.isTurboOn() === false) {
            actionIndex = playAction.NormalAutoNSpeed;
        } else if (this.auto.isAutoPlay() === false && this.isTurboOn() === true) {
            actionIndex = playAction.NormalNAutoSpeed;
        } else {
            actionIndex = playAction.NormalNAutoNSpeed;
        }
        return actionIndex;
    }

    public isBlockKeyboard(): boolean {
        return this.webViewVisible || this.isPayTable;
    }

    public getSocketUrl(): string {
        return APIManager.getInstance().getSocketUrl() || this.defaultSocketUrl;
    }

    public getMapIndex(idx: number): number {
        return Utils.getMapIndex(idx, this.getData().REEL_ROW);
    }

    /**
     * 設定幸運一擊購買倍率清單
     * @param data 
     */
    public setFeatureBuyMultipleList(data: number[] | number): void {
        //一律存為陣列
        if (Array.isArray(data)) {
            this.featureBuyMultipleList = data.sort();
        }
        else {
            this.featureBuyMultipleList = [data];
        }

    }
    /**
     * 幸運一擊是否可用
     * @returns 幸運一擊購買金額 <= 幸運一擊限制購買金額(最大投注 x 幸運一擊限制倍率)
     */
    public isFeatureBuyEnabled(): boolean {
        return this.getCurFeatureBuyTotal() <= this.bet.getMaxTotal() * this.luckyStrikeBlockRate;
    }

    /**
     * 幸運一擊購買金額
     * @returns 幸運一擊購買金額 = 幸運一擊購買倍率 x 總下注
     */
    public getCurFeatureBuyTotal(): number {
        return this.getCurFeatureBuyMultiple() * this.bet.getCurRateXCurBet();
    }

    public getFeatureBuyCostAt(type: number): number {
        return this.featureBuyMultipleList[type] * this.bet.getCurRateXCurBet();
    }

    /**
     * 取得目前幸運一擊購買倍率(幸運一擊允許N個Bet)
     * @returns 
     */
    public getCurFeatureBuyMultiple(): number {
        return this.featureBuyMultipleList[this.featureBuyType];
    }

    /**
     * 幸運一擊金額為N個Bet
     * @returns 
     */
    public getFeatureBuyNumOfCost(): number {
        return this.getCurFeatureBuyMultiple() / this.bet.getLineAt(0);
    }
    /**
     * 取得幸運一擊最大購買金額
     */
    public getFeatureBuyMaxBet(): number {
        let lk = this.luckyStrikeBlockRate;
        let max = this.bet.getMaxTotal();
        let numCost = this.getFeatureBuyNumOfCost();
        let len = this.bet.getTotalLength();
        let featureBuyLimit = (lk * max) / numCost;
        let totalIdx: number = 0;
        for (let i = 0; i < len; i++) {
            if (this.bet.getTotalAt(i) <= featureBuyLimit) {
                totalIdx = i;
            }
        }
        return this.numberToFloor(this.bet.getTotalAt(totalIdx));
    }

    public isDemoMode(): boolean {
        return this.urlParam.playMode == '1';
    }


    /**
     * 測試網址 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
     * locale決定千分位用","或"."
     * @param value 
     * @param 是否保留小數
     * @returns 帶入資料會以除100後格式化顯示 ex:123456 = 1,234.56
     */
    public NumberToCentString(value: number, keepDigit: boolean = true): string {
        if (keepDigit) {
            return this.fmtCent.format(this.numberToFloor(value));
        }
        else {
            return this.fmtCentNoDigit.format(this.numberToFloor(value));
        }
    }
    public numberToFloor(value: number): number {
        return Math.floor(value * 100) / 10000;
    }

    //TODO:太多地方用, 還不確定明確用途, 暫時保留
    public TestOverFlow(value: number): boolean {
        if (value < 1000000000000) {
            return true;
        }
        else {
            ErrorManager.getInstance().showError(ErrorCode.Overflow);
            return false;
        }
    }

    public isBS(): boolean {
        return this.curModuleID === ModuleID.BS;
    }

    public setTurboMode(mode: TurboMode) {
        this.turboMode = mode;
    }
    public getTurboMode(): TurboMode {
        if (this.curModuleID != ModuleID.BS) {
            return TurboMode.Normal;
        }
        else {
            return this.turboMode;
        }
    }

    /**
     * 非Normal都是加速
     * @returns 
     */
    public isTurboOn(): boolean {
        return this.getTurboMode() !== TurboMode.Normal;
    }


    /**
     * Rng是1-base所以要-1
     * @param rngList 
     * @returns 
     */
    public getMapByRng(rngList: number[]): number[] {
        let stripTable = this.getStripTable();
        let strips = stripTable._strips;
        let map: number[] = [];
        for (let row: number = 0; row < 8; ++row) {
            for (let col: number = 0; col < 8; ++col) {
                let symbol: number = -1;
                let reel_strip = strips[col];
                if (reel_strip && row < this.data.REEL_ROW) {
                    let rng = (rngList[col] - 1 + row + strips[col].length) % strips[col].length;
                    symbol = strips[col][rng];
                }
                else {
                    symbol = 255;
                }

                map.push(symbol);
            }
        }
        return map;
    }



    private ascii: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
    private fontMap: { [key: string]: { [key: string]: string } } = {};

    /**
     * 註冊labelAtlas
     * @param fontName 
     * @param fontSetting 字串陣列,依圖片順序設定字串|ascii長度(ex:"012|2" 表示0,1,2對應的ascii長度為2)
     */
    public registerFont(fontName: string, fontSetting: string[]) {
        let map: { [key: string]: string } = {}
        let asciiIdx: number = 0;
        fontSetting.forEach((setting, settingIdx) => {
            let settingData = setting.split('|');
            let content = settingData[0];
            let len = parseInt(settingData[1]);
            let contentList = content.split('');
            contentList.forEach((content, index) => {
                map[content] = this.ascii.substring(asciiIdx, asciiIdx + len);
                asciiIdx += len;
            }, this);

        });
        this.fontMap[fontName] = map;
    }
    public convertToAsciiString(fontName: string, str: string): string {
        let strList = str.split('');
        let result = '';
        let map = this.fontMap[fontName];
        strList.forEach((str, index) => {
            result += map[str];
        })
        return result;
    }
}