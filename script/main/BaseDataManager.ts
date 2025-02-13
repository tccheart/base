import { assetManager } from "cc";
import { BaseConst } from "../constant/BaseConst";
import { SocketManager } from "../socket/SocketManager";
import { BigWinType, CreditMode, DigitMode, FeatureBuyType, FSInfo, LoadingLogoEnableEnum, LogoEnum, PAYTYPE, playAction, SCENE_ID, SceneID, StripTable, TurboMode } from "../types/BaseType";
import { APIManager } from "../utils/APIManager";
import { ErrorCode, ErrorManager } from "../utils/ErrorManager";
import { Utils } from "../utils/Utils";
import { Auto, BaseData, Bet, UrlParam } from "./BaseData";
import { BaseEvent } from "./BaseEvent";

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
    public bet: Bet = new Bet();

    /**是否為低規手機 */
    public lowMobile = false;

    /**
     * 非Normal都是加速
     * @returns 
     */
    public isTurboOn(): boolean {
        return this.turboMode !== TurboMode.Normal;
    }
    /**加速是否可用 */
    public isTurboEnable = false;

    /**目前狀態 */
    public curState: s5g.game.proto.ESTATEID;

    /**目前場景 */
    public curScene: SCENE_ID = SCENE_ID.BASE;

    /**最低FPS */
    //TODO:先寫死, 後續要再優化計算方式
    public minFPS: number = 60;

    /**結算單位 */
    public accountingUnit: number = 0;

    /**玩家金額(真實數字要再除100) */
    public PlayerCent: number = 0;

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

    /**FS資訊 */
    public FSInfo: FSInfo = {
        play_times: 0,
        total_times: 0,
    };

    /**購買功能限制倍率(超過倍率不允許使用) */
    public luckyStrikeBlockRate: number = 0;

    /**支援語系 */
    private LanguageArray = ["eng", "esp", "ind", "jp", "kor", "mys", "por", "ru", "sch", "tai", "tch", "vie", "in", "bd", "tur"];

    /**語系資源 */
    private langRes = [];

    /**資源下載任務清單 */
    private loadLangList: { dir: string, prefix: string, type: any }[] = [];

    /**是否開啟webview */
    public webViewVisible: boolean = false;

    /**是否已呼叫過init */
    private initialize: boolean = false;

    /**是否購買FS */
    public buyFs: boolean = false;

    /**是否有loading畫面 */
    public hasLoading: boolean = false;

    /**遊戲總贏分(BS表示一轉總得分, FS表示N轉總得分) */
    public winTotal: number = 0;

    //遊戲資料 (如果沒有呼叫setData就用預設)
    private data: BaseData = new BaseData();

    /**當前模式 */
    public curModuleID: SceneID = SceneID.BS;

    /**下一模式 */
    public nextModuleID: SceneID = SceneID.BS;

    /**輪帶資料 */
    public stripTables: StripTable[] = [];

    /**盤面圖示賠率 */
    public payOfPos = [];

    /**幸運一擊最小倍率 */
    public minLuckyStrikeNum: number = 0;

    /**幸運一擊購買倍率清單(幸運一擊允許N個Bet) */
    public featureBuyMultipleList: number[] = [];

    /**最低下注額(目前僅用於印尼版) */
    public lawMinBet: number = 0;

    /**自動轉資料 */
    public auto: Auto = new Auto();

    /**數字格式化物件 */
    private fmtCent: Intl.NumberFormat;

    //TODO:待整理----------------------------------------------------------
    //TODO:不明
    public LastStripIndex = 0;
    //TODO:不明
    public LastRng = [20, 20, 20, 20, 20, 20];
    //TODO:不明
    public LastSymMap = [13, 13, 13, 0, 10, 0, 9, 3, 4, 5, 0, 10, 5, 10, 0, 6, 7, 8, 9, 10, 0, 5, 10, 0, 10, 15, 15, 15, 15, 15];
    //TODO:不明
    public isFreeGame = false;
    //TODO:不明
    public isMenuOn = false;
    //TODO:不明
    public isPayTable = false;

    //TODO:不明
    public isAutoPlay = false;
    //TODO:不明
    public AutoMode = 0;
    //TODO:不明
    public AutoModeNum = 0;
    //TODO:不明
    public ScatterMap = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    //TODO:不明
    public FeatureTotalWin = 0;

    //TODO:不明
    public FeatureMaxTimes = 200;
    //TODO:不明
    public FeatureTriggerTimes = 0;
    //TODO:不明
    public FeatureGameCurSpins = 0;
    //TODO:不明
    public FeatureGameCurTotalspins = 0;

    /**幸運一擊購買類型(一般狀況為0) */
    public featureBuyType = 0;

    /**是否收到結果才轉動 */
    public SPIN_LATE: boolean = false;

    /**軸參數 */
    public REEL_CONFIG = {
        /**欄數 */
        REEL_COL: 7,
        /**列數 */
        REEL_ROW: 7,
        /**保留列數 */
        KEEP_ROW: 0,
        /**實際物件列數 */
        REAL_REEL_ROW: 7 + 0,
        /**圖示寬度 */
        REEL_SYMBOL_W: 102,
        /**圖示高度 */
        REEL_SYMBOL_H: 120,
        /**回彈高度 */
        SWINGHEIGHT: 0,
        /**軸X中心 */
        REEL_CENTER_X: 360,
        /**軸Y中心 */
        REEL_CENTER_Y: 816,
        /**軸寬 */
        REEL_WIDTH: 714,
        /**軸高 */
        REEL_HEIGHT: 700,
        /**軸X間隔 */
        REEL_GAP_X: 0,
        /**軸Y間隔 */
        REEL_GAP_Y: -20,

        REEL_COL_FAKE: 6,
        REEL_ROW_FAKE: 6,

        REEL_ROW_LENGTH: 7,
    };

    /** TODO:不明 */
    public yieldLoad = false;
    /** TODO:不明 */
    public yieldCount: number = 0;
    public yieldAdd = (num: number) => {
        this.yieldCount += num ? num : 1;
    }
    public yieldLess = (num: number) => {
        this.yieldCount -= num ? num : 1;

        if (this.yieldCount == 0) {
            BaseEvent.langResComplete.emit(this.langRes);
        }
    }

    /**
     * 
     * @param config 
     */
    public init(config: any): void {

        //因為有可能是loadingScene或mainScene呼叫,所以只做一次
        if (this.initialize) {
            return;
        }
        this.initialize = true;
        this.gameID = config.gameID;
        this.defaultLang = config.lang;
        this.defaultSocketUrl = config.socketUrl;
        this.useAPI = config.useAPI;
        this.SPIN_LATE = APIManager.getInstance().getSpinLate();

        this.parseUrlParams();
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
        this.urlParam.subID = parseInt(this.getUrlParam("subid"));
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
     * 取得value對應BigWin類型
     * @param value 
     */
    public getBigWinTypeByValue(value: number): BigWinType {
        let bigWinLevel: BigWinType = BigWinType.non;
        let multiple: number = value / this.bet.getCurLineXCurBet();
        for (let i = 0; i < BaseConst.FIVE_LEVEL_WIN_MULTIPLE.length; i++) {
            if (multiple > BaseConst.FIVE_LEVEL_WIN_MULTIPLE[i]) {
                bigWinLevel = i;
            }
        }
        return BigWinType.non;
    }

    /**
     * 取得大獎演示跑分速度
     * @param type 
     * @returns 
     */
    public getBigWinTypeRollingSpeed(type: BigWinType): number {
        let end = BaseConst.NEW_SCORING_WIN.Range[type];
        let begin = BaseConst.NEW_SCORING_WIN.Range[type - 1] ?? 0;
        let result = ((end - begin) * this.bet.getCurLineXCurBet()) / BaseConst.NEW_SCORING_WIN.Time[type];
        return result;
    }



    public isIdle(): boolean {
        return this.curState === s5g.game.proto.ESTATEID.K_IDLE;
    }

    public setState(state: s5g.game.proto.ESTATEID): void {
        this.curState = state;
        SocketManager.getInstance().sendMessage(s5g.game.proto.EMSGID.eStateCall);
    }

    public isBaseScene(): boolean {
        return this.curScene === SCENE_ID.BASE;
    }
    public isFeatureScene(): boolean {
        return this.curScene === SCENE_ID.FEATURE0;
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
        let useOriginalLang = ["ind", "por", "tai", "vie", "in", "esp", "jp", "kor", "tur", "bd"];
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
    public getStripTable(id: SceneID) {
        for (let i = 0; i < this.stripTables.length; i++) {
            if (this.stripTables[i]._id == id) {
                return this.stripTables[i];
            }
        }
        return null;
    }

    /**
     * 讀取語系資源
     * @param dir 語系以下路徑 ex:assets/eng/a/b, 填a/b
     * @param prefix 資源下載完成前綴
     * @param type 資源class
     */
    public loadLangDir(dir: string, prefix: string, type: any): void {
        this.loadLangList.push({ dir: dir, prefix: prefix, type: type })
    }

    public startLoadLanguage(): void {
        assetManager.loadBundle('language', this.onLoadLanguageBundle2.bind(this));
    }

    private onLoadLanguageBundle2(err, bundle) {

        //跑所有task
        this.loadLangList.forEach((task) => {
            this.yieldAdd(1);
            bundle.loadDir(this.urlParam.lang + task.dir, task.type, (err, resource) => {
                resource.forEach((item) => {
                    this.langRes[task.prefix + item.name] = item;
                });
                this.yieldLess(1);
            })
        });

        this.yieldLoad = true;
    }

    public getPlayerAction(): playAction {
        let actionIndex = playAction.NormalNAutoNSpeed;
        if (this.featureBuyType == FeatureBuyType.LuckyStrick100) {
            actionIndex = playAction.LuckyStrick100;
        } else if (this.featureBuyType === FeatureBuyType.LuckyStrick80) {
            actionIndex = playAction.LuckyStrick80;
        } else if (this.featureBuyType === FeatureBuyType.LuckyStrick60) {
            actionIndex = playAction.LuckyStrick60;
        } else if (this.isAutoPlay && this.isTurboOn() === true) {
            actionIndex = playAction.NormalAutoSpeed;
        } else if (this.isAutoPlay && this.isTurboOn() === false) {
            actionIndex = playAction.NormalAutoNSpeed;
        } else if (this.isAutoPlay === false && this.isTurboOn() === true) {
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
        return Utils.getMapIndex(idx, BaseDataManager.getInstance().REEL_CONFIG.REEL_ROW);
    }

    /**
     * 設定幸運一擊購買倍率清單
     * @param data 
     */
    public setFeatureBuyMultipleList(data: number[] | number): void {
        //一律存為陣列
        if (Array.isArray(data)) {
            BaseDataManager.getInstance().featureBuyMultipleList = data.sort();
        }
        else {
            BaseDataManager.getInstance().featureBuyMultipleList = [data];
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

    /**
     * 取得目前幸運一擊購買倍率(幸運一擊允許N個Bet)
     * @returns 
     */
    public getCurFeatureBuyMultiple(): number {
        return this.featureBuyMultipleList[BaseDataManager.getInstance().featureBuyType];
    }

    public isDemoMode(): boolean {
        return BaseDataManager.getInstance().urlParam.playMode == '1';
    }


    /**
     * 測試網址 https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
     * locale決定千分位用","或"."
     * @param value 
     * @returns 帶入資料會以除100後格式化顯示 ex:123456 = 1,234.56
     */
    public NumberToCentString(value: number): string {
        if (!this.fmtCent) {
            let currency = this.creditMode == CreditMode.Dollar ? "USD" : "EUR";
            let locale = this.digitMode == DigitMode.COMMA ? "vi-VN" : "en-US";
            this.fmtCent = new Intl.NumberFormat(locale, {
                style: "decimal", // 可選：currency（貨幣）、percent（百分比）或單純數字
                currency: currency,   // 貨幣類型，如 "USD", "EUR"
                minimumFractionDigits: 2, // 最小小數位數
                maximumFractionDigits: 2  // 最大小數位數
            });
        }
        return this.fmtCent.format(this.numberToFloor(value));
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
        return this.curModuleID === SceneID.BS;
    }
    //MathConsole===========================================================================
    //MathConsole===========================================================================
    //MathConsole===========================================================================

    public isBonusTrigger(): boolean {
        let cur_windata = BaseDataManager.getInstance().getWinData();
        if (cur_windata._wintype == PAYTYPE.K_xTOTALBET_BONUSTIMES) {
            /*
            邏輯不要放查詢內
            if (this.isAutoPlay == true && this.AutoMode == AUTOPLAYMODE.AUTOPLAY_TILLBONUS) {
                UIController.instance.AutoStop();
            }
            */
            return true;
        }
        return false;
    }

    public swapWinData() {
        this.WinData_Bonus1._wintotalcredit = this.WinData1._wintotalcredit;
    }

    public getWinData() {
        if (BaseDataManager.getInstance().curScene == SCENE_ID.BASE) {
            return this.WinData1;
        } else {
            return this.WinData_Bonus1;
        }
    }

    public ResetWinData() {
        this.WinData1._wintype = -1;
        this.WinData1._triggerTimes = 0;
        this.WinData_Bonus1._wintype = -1;
        this.WinData_Bonus1._triggerTimes = 0;
    }

    public checkBonusData() {
        let WinData = this.getWinData();
        this.nextModuleID = WinData._nextmodule as SceneID;
        let triggerrounds = WinData._triggerTimes;
        if (triggerrounds && triggerrounds > 0) {
            WinData._wintype = PAYTYPE.K_xTOTALBET_BONUSTIMES;
            if (BaseDataManager.getInstance().FeatureGameCurTotalspins == BaseDataManager.getInstance().FeatureMaxTimes) {
                BaseDataManager.getInstance().FeatureTriggerTimes = 0;
                return;
            }
            if ((BaseDataManager.getInstance().FeatureGameCurTotalspins + triggerrounds) > BaseDataManager.getInstance().FeatureMaxTimes) {
                triggerrounds = BaseDataManager.getInstance().FeatureMaxTimes - BaseDataManager.getInstance().FeatureGameCurTotalspins;
            }
            BaseDataManager.getInstance().FeatureGameCurTotalspins += triggerrounds;
            BaseDataManager.getInstance().FeatureTriggerTimes = triggerrounds;
        }
    }

    public WinData1 = new WinData();
    public WinData_Bonus1 = new WinData();
    public LastBsResult = {
        Reel: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        Type: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        TotalWin: 0
    }

    /**
     * 贏分倍數
     * @returns 
     */
    public getWinMultiple(): number {
        return this.getWinData()._wintotalcredit / this.bet.getCurLineXCurBet();
    }



    //GameVariable===========================================================================
    //GameVariable===========================================================================
    //GameVariable===========================================================================

    public DropSymbolMap = {
        WinPos: [[3, 4, 5, 12, 13, 14, 15], [2, 3, 11, 12, 13, 14, 23, 24, 25, 32]],
        SymMap: [[2, 2, 2, 0, 0, 3, 4, 5, 6, 0, 0, 0, 7, 8, 9, 0, 5, 0, 0, 1, 0, 2, 0, 0, 0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 2, 2, 4, 5, 6, 0, 8, 0, 0, 9, 0, 2, 0, 2, 0, 3, 0, 0, 0, 5, 2, 0, 8, 0, 4]],
        WinCredit: [0, 375, 900],
        DragonTrigger: [-1, -1],
        DropSlmotion: [],
        Multiplier: [],
        CurrIndex: 0,
        isDrop: function () {
            if (this.SymMap.length > this.CurrIndex) {
                return true;
            }
            else {
                return false;
            }
        },
        setWinTotal: function () {
            if (this.SymMap.length > this.CurrIndex) {
                if (this.CurrIndex == 0) {
                    let WinMap = this.WinPos[0];
                    this.WinCredit[0] = BaseDataManager.getInstance().getWinData()._wintotalcredit;
                    for (let i = 0; i < BaseDataManager.getInstance().getWinData()._winpos.length; i++) {
                        BaseDataManager.getInstance().getWinData()._winpos[i].forEach(function (e) {
                            if (WinMap.includes(e) == false) {
                                WinMap.push(e);
                            }
                        });
                    }
                }
                else {
                    let totalCredit = 0;
                    for (let i = 0; i <= this.CurrIndex; i++) {
                        totalCredit = totalCredit + this.WinCredit[i];
                    }
                    BaseDataManager.getInstance().getWinData()._wintotalcredit = totalCredit;
                }

                if (BaseDataManager.getInstance().curScene == SCENE_ID.FEATURE0) {
                    BaseDataManager.getInstance().FeatureTotalWin += this.WinCredit[this.CurrIndex];
                }
            }
        }
    };

    //StateConsole===========================================================================
    //StateConsole===========================================================================
    //StateConsole===========================================================================
    public ServerRecoverData = null;

    /**加速模式(幸運一擊會強制設為Normal) */
    private turboMode: TurboMode = TurboMode.Normal;
    public setTurboMode(mode: TurboMode) {
        this.turboMode = mode;
    }
    public getTurboMode(): TurboMode {
        return this.turboMode;
    }
    /**轉動過程設定的新模式,待機時帶入 */
    public tempTurboMode: TurboMode = TurboMode.Normal;

    /**免費遊戲 */
    public FreeGameInfo = {
        played_times: 0,
        total_times: 0,
        total_win: 0,
        ini_cent: 0
    };


    //Library===========================================================================
    //Library===========================================================================
    //Library===========================================================================

    public static SPIN_PASS_CHECK: boolean = false;
    public static CREDITMODE: CreditMode = CreditMode.Cent;
    public static DIGIMODE: DigitMode = DigitMode.DOT;
    public static FIVE_LEVEL_WIN_MULTIPLE = [15, 30, 50, 100, 200];
    public static LuckyStrikeMaxBetting: number = 5;
    public static loading_logo_enable: LoadingLogoEnableEnum = LoadingLogoEnableEnum.loading_bg_5g;
    public static logo: LogoEnum = LogoEnum._5gLabel;

    public static NEW_SCORING_WIN = {
        FPS: 50,
        DelaTime: 0.025,
        Range: [0, 15, 30, 50, 100, 200],
        Time: [0, 4, 4, 7, 4, 4, 3]
    };
    public static yieldLoad = false;
    public static yieldCount: number = 0;
    public static yieldAdd = function (num: number) {
        this.yieldCount += num ? num : 1;
    }
    public static yieldLess = function (num: number) {
        this.yieldCount -= num ? num : 1;
    }
    public static MultTrigger = {
        StartMult: 1,
        EveryMult: [],
    }


    //AnimationController===========================================================================
    //AnimationController===========================================================================
    //AnimationController===========================================================================

    public LocalCent = 0;
    public _fsBack = false;
    public _preTrigger = false;
}

export class WinData {
    _rng = [];
    _winpos = [];
    _winlinenolist = [];
    _winlinesyblist = []
    _winlinecreditlist = []
    _winlinetypelist = []
    _winlinemulitplierlist = []
    _winTriggerRounds = []
    _symbolmap = []
    _wintype = 0
    _nextmodule = "non"
    _scatterWin = 0
    _wintotalcredit = 0
    _mulitplier = 1
    _scatter_sound = [-1, -1, -1, -1, -1, -1]
    _slowmotion_flag = [0, 0, 0, 0, 0, 0, 0]
    _dropslowmotionflag = false
    _reSpinTimes = []
    _symbolmapPattern = []
    _triggerTimes = 0
    strip_index = 0;
}